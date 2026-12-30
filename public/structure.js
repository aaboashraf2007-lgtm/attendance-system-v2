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

// مواد أولى/ثانية: علوم وCS102 مؤكدة من جدول/كشوفات الجامعة. باقي الكليات
// مناهج مصرية مشتركة موثقة من جامعات أخرى (صيدلة فارم دي، بيطري المنصورة/
// كفر الشيخ، تمريض بني سويف، أعمال/نظم معلومات، أمن سيبراني الإسكندرية) —
// غير مؤكدة كجدول رسمي لدمنهور الأهلية، والدكتور يقدر يعدّل الاسم بإيده.
const SUBJECT_CATALOG = {
  "كلية العلوم": {
    "حوسبة وصناعة البرمجيات": {
      1: { 1: ["علم الحيوان (ZOO 101)", "تأهيلي رياضيات (MAT001)",
        "رياضيات (1) (MAT101)", "جيولوجيا عامة (GEO 101)",
        "فيزياء (1) (PHY 101)", "كيمياء (1) (CHE 101)",
        "اللغة الإنجليزية للعلوم (URC101)"],
        2: ["رياضيات (2)", "فيزياء (2)", "كيمياء (2)", "أساسيات البرمجة",
        "إلكترونيات", "حقوق الإنسان"] },
      2: { 1: ["الثقافة البيئية (URC107)", "Programming Fundamentals (COM201)",
        "Introduction to Probability (MAT203)", "Computer Architecture (COM215)",
        "Basic Web (COM219)", "Digital circuits (PHY201)",
        "Information system (COM205)", "Discrete structures (COM203)"],
        2: ["Object Oriented Programming", "Data Structures", "Database Systems",
        "Operating Systems", "Statistics", "Software Engineering"] },
      3: { 1: [], 2: [] }, 4: { 1: [], 2: [] },
    },
    "التحاليل البيولوجية والكيميائية التطبيقية": {
      1: { 1: ["علم الحيوان (ZOO 101)", "رياضيات (1) (MAT101)",
        "جيولوجيا عامة (GEO 101)", "فيزياء (1) (PHY 101)",
        "كيمياء (1) (CHE 101)", "اللغة الإنجليزية للعلوم (URC101)"],
        2: ["علم النبات", "كيمياء عضوية", "كيمياء (2)", "فيزياء (2)",
        "رياضيات (2)", "حقوق الإنسان"] },
      2: { 1: ["كيمياء حيوية", "ميكروبيولوجي", "علم الأنسجة", "فسيولوجي",
        "كيمياء تحليلية", "إحصاء حيوي"],
        2: ["مناعة", "طفيليات", "بيولوجيا جزيئية", "تحاليل طبية",
        "كيمياء حيوية إكلينيكية", "علم الأمراض"] },
      3: { 1: [], 2: [] }, 4: { 1: [], 2: [] },
    },
  },
  "كلية الحاسبات والمعلومات والذكاء الاصطناعي": {
    "الذكاء الاصطناعي والروبوتات": {
      1: { 1: ["CS102", "Calculus", "Programming I", "Introduction to Computer Systems",
        "Discrete Structures", "Linear Algebra", "اللغة الإنجليزية"],
        2: ["Programming II", "Probability and Statistics I", "Data Structures",
        "Physics", "Electronics", "حقوق الإنسان"] },
      2: { 1: ["Object Oriented Programming", "Introduction to Databases",
        "Introduction to Artificial Intelligence", "Probability and Statistics II",
        "Algorithms", "مقدمة في الروبوتات"],
        2: ["Machine Learning", "Operating Systems", "Computer Vision",
        "Data Mining", "Computer Networks", "Numerical Computations"] },
      3: { 1: [], 2: [] }, 4: { 1: [], 2: [] },
    },
    "الأمن السيبراني والأدلة الجنائية": {
      1: { 1: ["CS102", "Calculus", "Programming I", "Introduction to Computer Systems",
        "Discrete Structures", "Linear Algebra", "اللغة الإنجليزية"],
        2: ["Programming II", "Probability and Statistics I", "Number Theory",
        "Introduction to Cybersecurity", "حقوق الإنسان"] },
      2: { 1: ["Data Structures and Algorithms", "Introduction to Databases",
        "Introduction to Artificial Intelligence", "Probability and Statistics II",
        "Numerical Computations"],
        2: ["Cryptography", "Operating Systems", "Machine Learning",
        "Data Mining and Analytics", "Secure Software Development"] },
      3: { 1: [], 2: [] }, 4: { 1: [], 2: [] },
    },
  },
  "كلية الطب البيطري": { "الطب البيطري": {
    1: { 1: ["تشريح عام (Anatomy)", "فسيولوجي عام (Physiology)",
      "كيمياء حيوية وكيمياء التغذية", "هستولوجي عام (Histology)",
      "وراثة وهندسة وراثية", "لغة إنجليزية ومصطلحات طبية"],
      2: ["تشريح مقارن", "إحصاء حيوي", "بيولوجي", "كيمياء عامة",
      "فيزياء حيوية", "حقوق الإنسان"] },
    2: { 1: ["تشريح مقارن وتطبيقي", "فسيولوجي خاص", "إنتاج حيواني",
      "إنتاج وإدارة الحيوان والدواجن", "سلوك وإدارة الحيوان", "تغذية إكلينيكية"],
      2: ["إنتاج وتربية الحيوان والدواجن والأسماك", "كيمياء حيوية (2)",
      "باثولوجي عام", "اقتصاد بيطري", "رعاية الحيوان"] },
    3: { 1: [], 2: [] }, 4: { 1: [], 2: [] }, 5: { 1: [], 2: [] } } },
  "كلية التمريض": { "علوم التمريض": {
    1: { 1: ["أساسيات التمريض", "تشريح", "فسيولوجي",
      "ميكروبيولوجي ومكافحة العدوى", "كيمياء حيوية وتغذية",
      "تواصل وعلاقات إنسانية", "لغة إنجليزية (1)"],
      2: ["تمريض باطني جراحي", "جراحة عامة", "طب باطني", "علم الأدوية",
      "تقييم صحي", "فسيولوجيا مرضية", "تغذية تطبيقية", "لغة إنجليزية (2)"] },
    2: { 1: ["تمريض صحة الأم وحديثي الولادة", "نساء وتوليد", "تمريض الأطفال",
      "طب الأطفال", "استراتيجيات التعليم والتثقيف الصحي", "إحصاء حيوي",
      "لغة إنجليزية (3)"],
      2: ["تمريض صحة المجتمع", "وبائيات", "تمريض الصحة النفسية والعقلية",
      "تمريض مسنين", "طب نفسي", "إدارة في التمريض", "طرق البحث في التمريض",
      "لغة إنجليزية (4)"] },
    3: { 1: [], 2: [] }, 4: { 1: [], 2: [] }, 5: { 1: [], 2: [] } } },
  "كلية الأعمال": {
    "المحاسبة والتمويل": {
      1: { 1: ["مبادئ الاقتصاد", "لغة إنجليزية (1)", "مبادئ المحاسبة المالية",
        "مبادئ إدارة الأعمال", "مبادئ القانون"],
        2: ["السلوك التنظيمي", "طرق ومهارات الاتصال", "رياضيات الأعمال",
        "التفكير الابتكاري", "حقوق الإنسان"] },
      2: { 1: ["مبادئ الاقتصاد الجزئي", "محاسبة شركات", "مبادئ محاسبة التكاليف",
        "مبادئ التسويق", "القانون التجاري"],
        2: ["مبادئ المحاسبة الإدارية", "مبادئ الإدارة المالية", "تحليلات الأعمال",
        "إدارة الإنتاج والعمليات", "لغة إنجليزية (2)"] },
      3: { 1: [], 2: [] }, 4: { 1: [], 2: [] } },
    "نظم معلومات الأعمال": {
      1: { 1: ["مبادئ الاقتصاد", "لغة إنجليزية (1)", "مبادئ المحاسبة المالية",
        "مبادئ إدارة الأعمال", "مبادئ القانون", "مقدمة في علوم الحاسب"],
        2: ["السلوك التنظيمي", "طرق ومهارات الاتصال", "رياضيات الأعمال",
        "التفكير الابتكاري", "أساسيات البرمجة"] },
      2: { 1: ["قواعد البيانات (1)", "برمجة متقدمة", "محاسبة شركات",
        "إدارة الإنتاج", "القانون التجاري"],
        2: ["نظم المعلومات الإدارية", "تطبيقات الإنترنت والوسائط المتعددة",
        "مبادئ التسويق", "رياضيات مالية", "إحصاء"] },
      3: { 1: [], 2: [] }, 4: { 1: [], 2: [] } },
    // القانون التجاري مؤكد من كشف امتحان الجامعة 2026/2027، وباقي المواد
    // مناهج أعمال مصرية مشتركة غير مؤكدة كجدول رسمي، قابلة للتعديل.
    "التجارة الخارجية والخدمات اللوجستية": {
      1: { 1: ["القانون التجاري (UM.LAW-101)", "مبادئ الاقتصاد",
        "لغة إنجليزية (1)", "مبادئ المحاسبة المالية", "مبادئ إدارة الأعمال",
        "مقدمة في التجارة الخارجية"],
        2: ["السلوك التنظيمي", "طرق ومهارات الاتصال", "رياضيات الأعمال",
        "التفكير الابتكاري", "حقوق الإنسان"] },
      2: { 1: ["مبادئ الاقتصاد الجزئي", "محاسبة شركات", "مبادئ التسويق",
        "إدارة سلاسل الإمداد", "التجارة الدولية"],
        2: ["مبادئ الإدارة المالية", "تحليلات الأعمال", "إدارة الإنتاج والعمليات",
        "الخدمات اللوجستية", "لغة إنجليزية (2)"] },
      3: { 1: [], 2: [] }, 4: { 1: [], 2: [] } },
  },
  "كلية الصيدلة": { "الصيدلة": {
    1: { 1: ["كيمياء تحليلية (1)", "كيمياء عضوية (1)", "نباتات طبية",
      "توجيه صيدلي", "مصطلحات طبية", "بيولوجيا الخلية", "رياضيات"],
      2: ["كيمياء عضوية (2)", "كيمياء تحليلية (2)", "عقاقير (1)",
      "تشريح وهستولوجي", "صيدلة فيزيائية", "حقوق الإنسان"] },
    2: { 1: ["فسيولوجي", "كيمياء حيوية", "ميكروبيولوجي ومناعة",
      "أشكال صيدلية (1)", "باثولوجي"],
      2: ["علم الأدوية (1)", "كيمياء عضوية (3)", "عقاقير (2)",
      "تحليل آلي", "صيدلانيات"] },
    3: { 1: [], 2: [] }, 4: { 1: [], 2: [] },
    5: { 1: [], 2: [] }, 6: { 1: [], 2: [] } } },
};
const normTerm = (t) => (+t === 2 ? 2 : 1);
const termLabel = (t, en = false) => en ? `Term ${normTerm(t)}` : (normTerm(t) === 2 ? "الترم الثاني" : "الترم الأول");
// أسماء قديمة من قبل جدول المواد (فيزكس/ماث): ما تظهرش في الاقتراحات تاني،
// وبياناتها القديمة ما بتتمسحش من هنا.
const LEGACY_SUBJECTS = new Set(["فيزكس", "ماث", "physics", "math", "maths"]);
const isLegacySubject = (s) => LEGACY_SUBJECTS.has(normSubject(s).toLowerCase());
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
  const seen = new Set(), out = [];
  [...subjectsForScope(scope, term), ...(existing || [])].forEach((x) => {
    const name = normSubject(x), key = name.toLowerCase();
    if (name && !isLegacySubject(name) && !seen.has(key)) { seen.add(key); out.push(name); }
  });
  listEl.innerHTML = out.map((x) =>
    `<option data-no-i18n value="${x.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"></option>`).join("");
}
const courseDocId = (ownerUid, courseKey, studentId) =>
  [ownerUid, courseKey, studentId].join("_");
