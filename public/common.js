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
