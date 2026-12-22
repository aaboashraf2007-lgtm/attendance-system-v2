// v3: التحقق من الكود والهوية والموقع في قواعد Firestore (مش في المتصفح بس).
// وضع الاختبار المحلي (localhost + ?emu=1) بيوصل بمحاكي Firebase على نفس الجهاز بس.
const EMU = ["localhost", "127.0.0.1"].includes(location.hostname) && /[?&]emu=1/.test(location.search);
firebase.initializeApp(EMU ? { apiKey: "emu", authDomain: "demo-att.firebaseapp.com", projectId: "demo-att", appId: "emu" } : FIREBASE_CONFIG);
const db = firebase.firestore();
const auth = firebase.auth();
if (EMU) {
  auth.useEmulator("http://127.0.0.1:9099", { disableWarnings: true });
  db.useEmulator("127.0.0.1", 8181);
}
const DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const $ = (id) => document.getElementById(id);

// مدة ظهور كل كود: 20 ثانية. صلاحيته في القواعد 60 ثانية من لحظة إصداره (للنت الضعيف).
const SLOT_MS = (EMU && +(location.search.match(/[?&]slot=(\d+)/) || [])[1]) || 20000;
// بعد كام دقيقة من فتح الجلسة يتعلّم الطالب "متأخر" تلقائيًا (الدكتور يقدر يغيّرها يدوي)
const LATE_MIN = 15;
// أقل نسبة حضور مقبولة (قاعدة الـ 75%)
const MIN_PCT = 75;

const fmtTime = (ms) => new Date(ms).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });
const tsMs = (v) => (v && v.toMillis ? v.toMillis() : v);

function distanceM(lat1, lon1, lat2, lon2) {
  const R = 6371000, rad = (x) => (x * Math.PI) / 180;
  const dLat = rad(lat2 - lat1), dLon = rad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

// الموقع بقى شرط للتسجيل الذاتي: بنطلبه بدري عشان الكود (20 ثانية) ما يخلصش واحنا مستنيين الـ GPS.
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
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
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
  bar.innerHTML =
    '<img src="' + UNI_LOGO + '" alt="جامعة دمنهور الأهلية">' +
    '<div class="uni-name"><b>جامعة دمنهور الأهلية</b><span>نظام حضور المحاضرات</span></div>' +
    '<nav><a href="index.html">الرئيسية</a><a href="professor.html">لوحة الدكتور</a>' +
    '<a href="student.html">تسجيل طالب</a><a href="#" id="uniOut">خروج</a></nav>';
  document.body.prepend(bar);
  const fav = document.querySelector("link[rel=icon]");
  if (fav) fav.href = UNI_LOGO;
  document.getElementById("uniOut").onclick = function (e) {
    e.preventDefault();
    try { sessionStorage.removeItem("attAdmin"); } catch (err) {}
    if (typeof logout === "function") logout();
    location.href = "index.html";
  };
}
/* بوابة دخول الأدمن/الدكتور زي سِجِل، قبل لوحة الدكتور */
function uniGate() {
  if (!/professor\.html/.test(location.pathname)) return;
  let ok = null;
  try { ok = sessionStorage.getItem("attAdmin"); } catch (e) {}
  if (ok) return;
  const gate = document.createElement("div");
  gate.className = "gate login-body";
  gate.style.display = "flex";
  gate.innerHTML =
    '<div class="login-card"><div class="login-logo"><img src="' + UNI_LOGO + '" alt=""></div>' +
    '<h1>الدخول إلى نظام الحضور<br>جامعة دمنهور الأهلية</h1>' +
    '<div class="login-error" id="gateError"></div>' +
    '<label>كود المستخدم</label><div class="login-field"><span>👤</span>' +
    '<input id="gateCode" placeholder="كود المستخدم"></div>' +
    '<label>كلمة المرور</label><div class="login-field"><span>🔒</span>' +
    '<input id="gatePass" type="password" placeholder="كلمة المرور">' +
    '<button class="eye" id="gateEye" type="button">👁️</button></div>' +
    '<a class="login-forgot" href="index.html">رجوع للرئيسية</a>' +
    '<button class="login-btn" id="gateBtn">تسجيل الدخول</button>' +
    '<p class="login-hint">للتجربة: الأدمن admin / 1234 — الدكتور doctor / 1234</p></div>';
  document.body.appendChild(gate);
  const users = { admin: "1234", doctor: "1234" };
  function tryLogin() {
    const code = document.getElementById("gateCode").value.trim().toLowerCase();
    const pass = document.getElementById("gatePass").value;
    if (!users[code] || users[code] !== pass) {
      const e = document.getElementById("gateError");
      e.textContent = "كود المستخدم أو كلمة المرور غلط، جرّب تاني";
      e.classList.add("show");
      return;
    }
    try { sessionStorage.setItem("attAdmin", code); } catch (err) {}
    gate.remove();
  }
  document.getElementById("gateBtn").onclick = tryLogin;
  document.getElementById("gatePass").addEventListener("keydown", function (e) { if (e.key === "Enter") tryLogin(); });
  document.getElementById("gateEye").onclick = function () {
    const p = document.getElementById("gatePass");
    p.type = p.type === "password" ? "text" : "password";
  };
}
/* كروت حاضر/متأخر/غائب/النسبة + بحث في القوائم */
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
  const search = document.createElement("input");
  search.placeholder = "ابحث بالاسم أو الرقم الجامعي أو الجروب…";
  search.oninput = function () {
    const q = search.value.trim();
    document.querySelectorAll(".list .item").forEach(function (it) {
      it.style.display = !q || it.textContent.includes(q) ? "" : "none";
    });
  };
  list.before(row); list.before(search);
  function update() {
    const items = list.querySelectorAll(".item");
    let present = 0, late = 0;
    items.forEach(function (it) {
      const sel = it.querySelector("select.mini");
      const st = sel ? sel.value : (it.classList.contains("in") ? "present" : "absent");
      if (st === "present") present++;
      if (st === "late") late++;
    });
    const total = items.length, absent = Math.max(0, total - present - late);
    document.getElementById("stPresent").textContent = present;
    document.getElementById("stLate").textContent = late;
    document.getElementById("stAbsent").textContent = absent;
    document.getElementById("stPct").textContent =
      (total ? Math.round(((present + late) / total) * 100) : 0) + "%";
  }
  new MutationObserver(update).observe(list, { childList: true, subtree: true });
  update();
}
document.addEventListener("DOMContentLoaded", function () {
  uniHeader(); uniGate(); uniStats();
});
