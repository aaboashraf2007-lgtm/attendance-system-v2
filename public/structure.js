// هيكل الجامعة: كلية ← قسم ← سنة. اللي بيتحفظ في البيانات هو سنة الالتحاق
// (cohort) زي ما هو، والواجهة بتعرضها سنة أولى/ثانية/ثالثة... حسب السنة
// الدراسية الحالية، فالطلاب القدام (من غير الحقول دي) بيتحسبوا حوسبة
// التحاق 2025 وبيظهروا في سنتهم الصح من غير ما بياناتهم تتغير.
const UNI_STRUCTURE = {
  "كلية العلوم": ["حوسبة وصناعة البرمجيات", "التحاليل البيولوجية والكيميائية التطبيقية"],
  "كلية الحاسبات والمعلومات والذكاء الاصطناعي": ["الذكاء الاصطناعي والروبوتات", "الأمن السيبراني والأدلة الجنائية"],
  "كلية الطب البيطري": ["الطب البيطري"],
  "كلية التمريض": ["علوم التمريض"],
  "كلية الأعمال": ["المحاسبة والتمويل", "نظم معلومات الأعمال", "التجارة الخارجية والخدمات اللوجستية"],
  "كلية الصيدلة": ["الصيدلة"],
};
// مدة الدراسة بكل كلية (شاملة سنة الامتياز/التدريب حيث توجد):
// علوم وحاسبات وأعمال 4، تمريض 4 + امتياز، طب بيطري 5، صيدلة 5 + امتياز.
const FACULTY_YEARS = {
  "كلية العلوم": 4,
  "كلية الحاسبات والمعلومات والذكاء الاصطناعي": 4,
  "كلية الطب البيطري": 5,
  "كلية التمريض": 5,
  "كلية الأعمال": 4,
  "كلية الصيدلة": 6,
};
const facultyYears = (faculty) => FACULTY_YEARS[faculty] || 6;
const DEFAULT_FACULTY = "كلية العلوم";
const DEFAULT_DEPARTMENT = "حوسبة وصناعة البرمجيات";
const DEFAULT_COHORT = 2025;
// أسماء مختصرة/بديلة للكلية والقسم (زي ما ممكن تتخزن من استيراد قديم:
// «تحاليل» بدل الاسم الكامل، «ذكاء اصطناعي» من غير «الروبوتات»...).
// بنوحّدها للاسم الرسمي في المقارنة، فالبحث باختيارات القوائم يلاقي
// الكشف مهما كانت صيغة الاسم المتخزنة، من غير ما نخلط قسم بقسم تاني.
const canonScopeText = (v) => String(v || "").normalize("NFKC")
  .replace(/[\u064B-\u0652\u0640]/g, "")
  .replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
  .replace(/ؤ/g, "و").replace(/ئ/g, "ي")
  .replace(/[^\u0600-\u06FFa-zA-Z0-9 ]/g, " ")
  .replace(/\s+/g, " ").trim().toLowerCase()
  .split(" ").map((w) => (w.length > 3 && w.startsWith("ال") ? w.slice(2) : w)).join(" ");
const FACULTY_ALIASES = {
  "علوم": "كلية العلوم", "كليه علوم": "كلية العلوم",
  "حاسبات": "كلية الحاسبات والمعلومات والذكاء الاصطناعي",
  "حاسبات ومعلومات": "كلية الحاسبات والمعلومات والذكاء الاصطناعي",
  "حاسبات ومعلومات وذكاء اصطناعي": "كلية الحاسبات والمعلومات والذكاء الاصطناعي",
  "اعمال": "كلية الأعمال", "تجاره": "كلية الأعمال", "كليه اعمال": "كلية الأعمال",
  "طب بيطري": "كلية الطب البيطري", "بيطري": "كلية الطب البيطري",
  "تمريض": "كلية التمريض", "صيدله": "كلية الصيدلة",
};
const DEPARTMENT_ALIASES = {
  "حوسبه": ["حوسبة وصناعة البرمجيات", "كلية العلوم"],
  "حوسبه وصناعه برمجيات": ["حوسبة وصناعة البرمجيات", "كلية العلوم"],
  "تحاليل": ["التحاليل البيولوجية والكيميائية التطبيقية", "كلية العلوم"],
  "تحاليل بيولوجيه وكيميائيه تطبيقيه": ["التحاليل البيولوجية والكيميائية التطبيقية", "كلية العلوم"],
  "ذكاء اصطناعي": ["الذكاء الاصطناعي والروبوتات", "كلية الحاسبات والمعلومات والذكاء الاصطناعي"],
  "ذكاء اصطناعي وروبوتات": ["الذكاء الاصطناعي والروبوتات", "كلية الحاسبات والمعلومات والذكاء الاصطناعي"],
  "امن سيبراني": ["الأمن السيبراني والأدلة الجنائية", "كلية الحاسبات والمعلومات والذكاء الاصطناعي"],
  "امن سيبراني وادله جنائيه": ["الأمن السيبراني والأدلة الجنائية", "كلية الحاسبات والمعلومات والذكاء الاصطناعي"],
  "محاسبه": ["المحاسبة والتمويل", "كلية الأعمال"],
  "محاسبه وتمويل": ["المحاسبة والتمويل", "كلية الأعمال"],
  "نظم معلومات": ["نظم معلومات الأعمال", "كلية الأعمال"],
  "نظم معلومات اعمال": ["نظم معلومات الأعمال", "كلية الأعمال"],
  "bis": ["نظم معلومات الأعمال", "كلية الأعمال"],
  "تجاره خارجيه": ["التجارة الخارجية والخدمات اللوجستية", "كلية الأعمال"],
  "تجاره خارجيه وخدمات لوجستيه": ["التجارة الخارجية والخدمات اللوجستية", "كلية الأعمال"],
  "لوجستيات": ["التجارة الخارجية والخدمات اللوجستية", "كلية الأعمال"],
  "علوم تمريض": ["علوم التمريض", "كلية التمريض"],
  "تمريض": ["علوم التمريض", "كلية التمريض"],
  "طب بيطري": ["الطب البيطري", "كلية الطب البيطري"],
  "بيطري": ["الطب البيطري", "كلية الطب البيطري"],
  "صيدله": ["الصيدلة", "كلية الصيدلة"],
};
const cohortValue = (v) => {
  const t = canonScopeText(v);
  const names = { "اولي": 1, "ثانيه": 2, "ثالثه": 3, "رابعه": 4, "خامسه": 5, "سادسه": 6 };
  const m = t.match(/\d{1,4}/);
  const n = names[t.replace(/^سنه\s*/, "")] || (m ? +m[0] : 0);
  if (n >= 2000) return n;
  if (n >= 1 && n <= 8) return academicYearStart() - n + 1;
  return DEFAULT_COHORT;
};
const groupValue = (v) => {
  const t = String(v || "").trim().toUpperCase().replace(/^(?:جروب|مجموعة|GROUP)\s*/i, "").trim();
  if (/^[A-H]$/.test(t)) return t;
  if (/^[1-8]$/.test(t)) return "ABCDEFGH"[+t - 1];
  return t;
};
const normScope = (x) => {
  const deptHit = DEPARTMENT_ALIASES[canonScopeText(x && x.department)];
  const faculty = deptHit ? deptHit[1]
    : (FACULTY_ALIASES[canonScopeText(x && x.faculty)] ||
       String((x && x.faculty) || DEFAULT_FACULTY));
  return {
    faculty,
    department: deptHit ? deptHit[0]
      : String((x && x.department) || DEFAULT_DEPARTMENT),
    cohort: cohortValue(x && x.cohort),
    group: groupValue(x && x.group),
  };
};
const sameScope = (a, b) => {
  const x = normScope(a), y = normScope(b);
  return x.faculty === y.faculty && x.department === y.department &&
    x.cohort === y.cohort && x.group === y.group;
};
// السنة الدراسية بتبدأ في سبتمبر: من سبتمبر 2026 لحد أغسطس 2027
// اسمها 2026/2027، واللي التحق 2026 يبقى سنة أولى واللي التحق 2025 ثانية.
const academicYearStart = (now = new Date()) =>
  now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
const yearNumber = (cohort, now = new Date()) =>
  academicYearStart(now) - (+cohort || DEFAULT_COHORT) + 1;
const YEAR_NAMES = ["أولى", "ثانية", "ثالثة", "رابعة", "خامسة", "سادسة", "سابعة", "ثامنة"];
const yearLabel = (cohort, en = false, now = new Date()) => {
  const n = yearNumber(cohort, now);
  if (n < 1) return en ? "Incoming first year" : "سنة أولى (قادمة)";
  if (en) return `Year ${n}`;
  return `سنة ${YEAR_NAMES[n - 1] || n}`;
};
const scopeLabel = (x) => {
  const s = normScope(x);
  return `${s.department} - ${yearLabel(s.cohort)} - جروب ${s.group}`;
};
// يملأ قوائم كلية/قسم/سنة ويربط القسم بالكلية
function initScopeSelects(fId, dId, cId, selected) {
  const f = document.getElementById(fId), d = document.getElementById(dId), c = document.getElementById(cId);
  if (!f || !d || !c) return;
  // إعادة التهيئة من غير اختيار جديد ما ترجعش الدكتور لسنة الالتحاق الافتراضية:
  // بنحتفظ بالكلية والقسم والسنة اللي هو مختارهم دلوقتي.
  const current = f.value ? { faculty: f.value, department: d.value, cohort: c.value } : null;
  const sel = normScope(selected || current || {});
  // value صريحة: ترجمة English بتغيّر النص الظاهر بس، والقيمة العربية
  // اللي بتتحفظ وتتقارن في Firestore تفضل ثابتة.
  f.innerHTML = Object.keys(UNI_STRUCTURE).map((x) => `<option value="${x}">${x}</option>`).join("");
  f.value = UNI_STRUCTURE[sel.faculty] ? sel.faculty : DEFAULT_FACULTY;
  const fillDept = () => {
    const depts = UNI_STRUCTURE[f.value] || [];
    const cur = d.value;
    d.innerHTML = depts.map((x) => `<option value="${x}">${x}</option>`).join("");
    d.value = depts.includes(cur) ? cur : (depts.includes(sel.department) ? sel.department : depts[0]);
  };
  // السنين حسب مدة الكلية المختارة: علوم أولى لحد رابعة بس، وصيدلة لحد
  // سادسة. قيمة قديمة برا النطاق بتفضل موجودة عند التهيئة عشان بياناتها
  // ما تضيعش، لكن تغيير الكلية يدويًا بيظبط السنة جوه مدة الكلية الجديدة.
  const fillYears = (keepExtra) => {
    const start = academicYearStart();
    const max = facultyYears(f.value);
    const years = [];
    for (let n = 1; n <= max; n++) years.push(start - n + 1);
    const cur = +c.value || sel.cohort;
    if (keepExtra && !years.includes(cur)) years.push(cur);
    c.innerHTML = years.map((y) => `<option value="${y}">${yearLabel(y)}</option>`).join("");
    c.value = years.includes(cur) ? cur : years[years.length - 1];
  };
  f.onchange = () => { fillDept(); fillYears(false); };
  fillDept();
  c.value = sel.cohort;
  fillYears(true);
}
const readScope = (fId, dId, cId) => {
  const { faculty, department, cohort } = normScope({
    faculty: document.getElementById(fId).value,
    department: document.getElementById(dId).value,
    cohort: document.getElementById(cId).value,
  });
  return { faculty, department, cohort };
};
const setScope = (fId, dId, cId, x) => initScopeSelects(fId, dId, cId, x);

// عزل كل دكتور بمادته وطلابه: المفتاح ثابت من اسم المادة + الكلية/القسم/
// السنة/الجروب، فالطالب اللي ساقط في مادة يظهر في كشف المادة دي بس،
// ومش بيتلخبط مع نفس الطالب عند دكتور تاني أو في مادة تانية.
const normSubject = (s) => String(s || "").trim().replace(/\s+/g, " ");
const subjectKeyOf = (s) => {
  const t = normSubject(s).toLowerCase();
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < t.length; i++) {
    const c = t.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 + c, 0x85ebca6b) >>> 0;
  }
  return "s" + h1.toString(36) + h2.toString(36);
};
const courseKeyOf = (subject, scope) => {
  const x = normScope(scope || {});
  return subjectKeyOf(subject) + "-" + subjectKeyOf(
    [x.faculty, x.department, x.cohort, x.group].join("|"));
};

// المواد الحقيقية المؤكدة بس (قرار محمد 2027-01-01): علوم أولى وثانية
// (حوسبة وتحليل) هي الجزء المطبق فعليًا، وباقي الكليات والأقسام والسنين
// هيكل بس من غير أسماء مواد لحد ما توصل جداولها الحقيقية — مفيش مواد
// متخمنة. تحاليل أولى ترم ثاني وثانية، وحوسبة ثانية ترم ثاني، فاضيين
// لحد ما محمد يبعت الجداول الحقيقية (معاه جدول تحاليل الأربع سنين).
const SUBJECT_CATALOG = {
  "كلية العلوم": {
    "حوسبة وصناعة البرمجيات": {
      1: { 1: ["علم الحيوان (ZOO 101)", "تأهيلي رياضيات (MAT001)",
        "رياضيات (1) (MAT101)", "جيولوجيا عامة (GEO 101)",
        "فيزياء (1) (PHY 101)", "كيمياء (1) (CHE 101)",
        "اللغة الإنجليزية للعلوم (URC101)"],
        2: ["رياضيات (2)", "فيزياء (2)", "كيمياء (2)", "أساسيات البرمجة",
        "إلكترونيات", "علم النبات"] },
      2: { 1: ["الثقافة البيئية (URC107)", "Programming Fundamentals (COM201)",
        "Introduction to Probability (MAT203)", "Computer Architecture (COM215)",
        "Basic Web (COM219)", "Digital circuits (PHY201)",
        "Information system (COM205)", "Discrete structures (COM203)"],
        2: [] },
      3: { 1: [], 2: [] }, 4: { 1: [], 2: [] },
    },
    "التحاليل البيولوجية والكيميائية التطبيقية": {
      1: { 1: ["علم الحيوان (ZOO 101)", "رياضيات (1) (MAT101)",
        "جيولوجيا عامة (GEO 101)", "فيزياء (1) (PHY 101)",
        "كيمياء (1) (CHE 101)", "اللغة الإنجليزية للعلوم (URC101)"],
        2: [] },
      2: { 1: [], 2: [] },
      3: { 1: [], 2: [] }, 4: { 1: [], 2: [] },
    },
  },
};
const normTerm = (t) => (+t === 2 ? 2 : 1);
const termLabel = (t, en = false) => en ? `Term ${normTerm(t)}` : (normTerm(t) === 2 ? "الترم الثاني" : "الترم الأول");
// أسماء قديمة من قبل جدول المواد (فيزكس/ماث): ما تظهرش في الاقتراحات تاني،
// وبياناتها القديمة ما بتتمسحش من هنا.
const LEGACY_SUBJECTS = new Set(["فيزكس", "ماث", "physics", "math", "maths"]);
const isLegacySubject = (s) => LEGACY_SUBJECTS.has(normSubject(s).toLowerCase());
// اسم المادة من غير كودها بين القوسين، عشان «Probability» المسجلة في
// كشف و«Introduction to Probability (MAT203)» في الجدول ما يظهروش مرتين.
const subjectBase = (v) => normSubject(v).replace(/\([^)]*\)/g, " ")
  .replace(/\s+/g, " ").trim().toLowerCase();
const sameSubjectName = (a, b) => {
  const x = subjectBase(a), y = subjectBase(b);
  return !!x && !!y && (x === y || x.includes(y) || y.includes(x));
};
const subjectsForScope = (scope, term) => {
  const x = normScope(scope || {});
  const byDept = (SUBJECT_CATALOG[x.faculty] || {})[x.department] || {};
  const byYear = byDept[yearNumber(x.cohort)] || {};
  return Array.isArray(byYear) ? (normTerm(term) === 1 ? byYear : []) : (byYear[normTerm(term)] || []);
};
// يملأ قائمة اقتراحات المادة: مواد الجدول للكلية/القسم/السنة الأول،
// وبعدها مواد الدكتور المسجلة أصلًا، من غير تكرار.
function fillSubjectOptions(listEl, scope, existing, term) {
  if (!listEl) return;
  const out = [];
  [...subjectsForScope(scope, term), ...(existing || [])].forEach((x) => {
    const name = normSubject(x);
    if (name && !isLegacySubject(name) &&
        !out.some((y) => sameSubjectName(y, name))) out.push(name);
  });
  listEl.innerHTML = out.map((x) =>
    `<option data-no-i18n value="${x.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"></option>`).join("");
}
const courseDocId = (ownerUid, courseKey, studentId) =>
  [ownerUid, courseKey, studentId].join("_");
