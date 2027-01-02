// v3: التحقق من الكود والهوية والموقع في قواعد Firestore (مش في المتصفح بس).
// وضع الاختبار المحلي (localhost + ?emu=1) بيوصل بمحاكي Firebase على نفس الجهاز بس.
const EMU = ["localhost", "127.0.0.1"].includes(location.hostname) && /[?&]emu=1/.test(location.search);
firebase.initializeApp(EMU ? { apiKey: "emu", authDomain: "demo-att.firebaseapp.com", projectId: "demo-att", appId: "emu" } : FIREBASE_CONFIG);
const db = firebase.firestore();
const auth = firebase.auth();
// الجلسة تفضل محفوظة بعد تحديث الصفحة (اللوجو/refresh) وما تطلعش لصفحة الدخول
auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(function () {});
if (EMU) {
  auth.useEmulator("http://127.0.0.1:9099", { disableWarnings: true });
  db.useEmulator("127.0.0.1", 8181);
}
const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const $ = (id) => document.getElementById(id);

// مدة ظهور كل كود: 60 ثانية (أداء: نص كتابات التدوير). صلاحيته في القواعد 60 ثانية + 15 للكود اللي قبله.
const SLOT_MS = (EMU && +(location.search.match(/[?&]slot=(\d+)/) || [])[1]) || 60000;
// بعد كام دقيقة من فتح الجلسة يتعلّم الطالب "متأخر" تلقائيًا (الدكتور يقدر يغيّرها يدوي)
const LATE_MIN = 15;
// أقل نسبة حضور مقبولة (قاعدة الـ 75%)
const MIN_PCT = 75;

const attLang = () => { try { return localStorage.getItem("att_lang") === "en" ? "en" : "ar"; } catch (e) { return "ar"; } };
const fmtTime = (ms) => new Date(ms).toLocaleTimeString(attLang() === "en" ? "en-GB" : "ar-EG", { hour: "2-digit", minute: "2-digit" });
// أي بيانات جاية من المستخدم/الملفات تتعرض كنص، مش HTML
const escHtml = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tsMs = (v) => (v && v.toMillis ? v.toMillis() : v);

function distanceM(lat1, lon1, lat2, lon2) {
  const R = 6371000, rad = (x) => (x * Math.PI) / 180;
  const dLat = rad(lat2 - lat1), dLon = rad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

// الموقع بقى شرط للتسجيل الذاتي: بنطلبه بدري عشان الكود (60 ثانية) ما يخلصش واحنا مستنيين الـ GPS.
function getPosition(timeout = 6000) {
  return new Promise((res, rej) => {
    if (!("geolocation" in navigator)) return rej(new Error("nogps"));
    navigator.geolocation.getCurrentPosition(res, rej, { enableHighAccuracy: true, timeout, maximumAge: 0 });
  });
}

const randToken = (n = 16) => {
  const a = new Uint8Array(n); crypto.getRandomValues(a);
  return Array.from(a, (b) => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36]).join("");
};

// كود تفعيل: 8 حروف/أرقام من غير الحروف المتشابهة
const ACT_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const randCode = () => {
  const a = new Uint8Array(8); crypto.getRandomValues(a);
  return Array.from(a, (b) => ACT_ALPHABET[b % ACT_ALPHABET.length]).join("");
};

// معرّف الجهاز: بيتحفظ في المتصفح أول مرة، والتفعيل بيربطه بالطالب.
// لو الطالب غيّر موبايله أو مسح بيانات المتصفح، الدكتور بيفك الربط من صفحته ويديه كود جديد.
function deviceId() {
  try {
    let d = localStorage.getItem("att_dev");
    if (!d || d.length < 8) { d = randToken(24); localStorage.setItem("att_dev", d); }
    return d;
  } catch (e) { return "nodev" + randToken(16); }
}

// حدود صندوق القاعة بالدرجات (بيتحسب مرة واحدة وقت فتح الجلسة، والقواعد بتتحقق منه)
function boxFor(lat, lng, radius) {
  return {
    dLatMax: radius / 111320,
    dLngMax: radius / (111320 * Math.max(0.2, Math.cos((lat * Math.PI) / 180))),
  };
}

const STATUS_AR = { present: "حاضر", late: "متأخر", excused: "بعذر", absent: "غائب" };

// الحالة الفعلية: التسجيل الذاتي بيتعلّم "متأخر" لو بعد LATE_MIN دقيقة من فتح الجلسة.
// التسجيل اليدوي من الدكتور بيتاخد زي ما هو.
function effStatus(a, startMs) {
  if (!a) return "absent";
  if (a.manual) return a.status || "present";
  const t = tsMs(a.time);
  if (startMs && t && t > startMs + LATE_MIN * 60000) return "late";
  return "present";
}

// تنزيل ملف CSV بيفتح في إكسل بالعربي
function csvDownload(filename, rows) {
  const esc = (v) => {
    const s = v === null || v === undefined ? "" : String(v);
    // الرقم الجامعي الطويل بيظهر في إكسل بصيغة علمية (2.51E+08) لو اتكتب كرقم،
    // فبنكتبه كنص إجباري ="..." عشان يظهر كامل ويحافظ على أي صفر في الأول.
    if (typeof v === "string" && /^\d{4,}$/.test(s)) return '="' + s + '"';
    // منع CSV Formula Injection: اسم/مادة تبدأ بـ = أو + أو - أو @ ما تتنفذش كصيغة في Excel
    const safe = /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
    return /[",\n]/.test(safe) ? '"' + safe.replace(/"/g, '""') + '"' : safe;
  };
  const body = rows.map((r) => r.map(esc).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF" + body], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}

/* ===== إضافات الجامعة: اللوجو والدخول والإحصائيات ===== */
const UNI_LOGO = "https://dnu.edu.eg/images/logo.webp";
function uniHeader() {
  if (document.querySelector(".uni-bar")) return;
  const bar = document.createElement("header");
  bar.className = "uni-bar";
  const brand =
    '<img src="' + UNI_LOGO + '" alt="جامعة دمنهور الأهلية" width="52" height="52">' +
    '<div class="uni-name"><b>جامعة دمنهور الأهلية</b><span>نظام حضور المحاضرات</span></div>';
  // زي سِجِل: الضغط على اللوجو/اسم الجامعة في لوحة الدكتور يعمل تحديث ويرجع لبداية اللوحة من غير خروج.
  // في صفحة الطالب يفضل ثابت عشان ضغطة غلط ما تطلعوش من تسجيل الحضور.
  const onProfessor = /(^|\/)professor\.html$/.test(location.pathname);
  bar.innerHTML =
    (onProfessor
      ? '<a class="uni-home" href="professor.html" title="لوحة الدكتور" aria-label="لوحة الدكتور">' + brand + "</a>"
      : brand) +
    '<nav><a href="#" id="uniOut" class="uni-out">خروج</a></nav>';
  document.body.prepend(bar);
  // الضغط على اللوجو = تحديث نفس الصفحة والجلسة زي ما هي، مش تنقّل ممكن يبان كخروج
  const home = bar.querySelector(".uni-home");
  if (home) home.onclick = function (e) { e.preventDefault(); location.reload(); };
  const fav = document.querySelector("link[rel=icon]");
  if (fav) fav.href = UNI_LOGO;
  document.getElementById("uniOut").onclick = function (e) {
    e.preventDefault();
    // logout نفسها بتنقّل بعد ما signOut يخلص؛ التنقّل قبلها كان
    // بيرجع للوحة لأن الجلسة لسه موجودة
    if (typeof logout === "function") logout();
    else location.href = "index.html";
  };
}
/* كروت حاضر/متأخر/غائب/النسبة */
function uniStats() {
  const list = document.getElementById("studentsList");
  if (!list || document.getElementById("uniStats")) return;
  const row = document.createElement("div");
  row.className = "stat-row"; row.id = "uniStats";
  row.innerHTML =
    '<div class="stat-card present"><b id="stPresent">0</b><span>حاضر</span></div>' +
    '<div class="stat-card late"><b id="stLate">0</b><span>متأخر</span></div>' +
    '<div class="stat-card absent"><b id="stAbsent">0</b><span>غائب</span></div>' +
    '<div class="stat-card"><b id="stPct">0%</b><span>نسبة الحضور</span></div>';
  list.before(row);
  function update() {
    const items = list.querySelectorAll(".item");
    let present = 0, late = 0, excused = 0;
    items.forEach(function (it) {
      const sel = it.querySelector("select.mini");
      const st = sel ? sel.value : (it.classList.contains("in") ? "present" : "absent");
      if (st === "present") present++;
      if (st === "late") late++;
      if (st === "excused") excused++;
    });
    const total = items.length, absent = Math.max(0, total - present - late - excused);
    const set = (id, v) => { const el = document.getElementById(id); if (el && el.textContent !== String(v)) el.textContent = v; };
    set("stPresent", present);
    set("stLate", late);
    set("stAbsent", absent);
    set("stPct", (total ? Math.round(((present + late + excused) / total) * 100) : 0) + "%");
  }
  // تجميع: رسم القائمة بيولّد mutations كتير؛ بنحدّث الكروت مرة واحدة
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  }).observe(list, { childList: true, subtree: true });
  update();
}
// لافتة انقطاع النت: تظهر وتختفي لوحدها في كل الصفحات
function offlineBanner() {
  if (document.getElementById("offlineBar")) return;
  const bar = document.createElement("div");
  bar.id = "offlineBar"; bar.className = "offline-bar hidden"; bar.setAttribute("role", "alert");
  bar.textContent = "مفيش اتصال بالإنترنت دلوقتي. استنى النت يرجع قبل ما تسجل أو تحفظ.";
  document.body.prepend(bar);
  const sync = () => bar.classList.toggle("hidden", navigator.onLine);
  addEventListener("offline", sync); addEventListener("online", sync); sync();
}
document.addEventListener("DOMContentLoaded", function () {
  uniHeader(); uniStats(); offlineBanner();
});

window.__attCommonReady = true;
