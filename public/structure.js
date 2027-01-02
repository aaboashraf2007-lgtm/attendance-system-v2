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
const escStruct = (v) => String(v ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const scopeLabel = (x) => {
  const s = normScope(x);
  const term = x && x.term != null && x.term !== "" ? ` - ${termLabel(x.term)}` : "";
  return `${s.department} - ${yearLabel(s.cohort)}${term} - جروب ${s.group}`;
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
  f.innerHTML = Object.keys(UNI_STRUCTURE).map((x) => `<option value="${escStruct(x)}">${escStruct(x)}</option>`).join("");
  f.value = UNI_STRUCTURE[sel.faculty] ? sel.faculty : DEFAULT_FACULTY;
  const fillDept = () => {
    const depts = UNI_STRUCTURE[f.value] || [];
    const cur = d.value;
    d.innerHTML = depts.map((x) => `<option value="${escStruct(x)}">${escStruct(x)}</option>`).join("");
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
    c.innerHTML = years.map((y) => `<option value="${escStruct(y)}">${escStruct(yearLabel(y))}</option>`).join("");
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

// المواد الحقيقية من لائحة كلية العلوم 2025 اللي بعتها محمد 2027-01-02:
// حوسبة وصناعة البرمجيات الذكية + التحاليل البيولوجية والكيميائية
// التطبيقية، الأربع سنين بالترمين، إجباري واختياري (الاختياري معلّم
// بـ«اختياري»). ده المصدر الوحيد للمواد في المشروع كله: لوحة الدكتور
// والأدمن والاستيراد وفك الربط والمجمع كلهم بياخدوا منه. باقي الكليات
// هيكل بس من غير مواد لحد ما توصل جداولها الحقيقية.
const SUBJECT_CATALOG = {
  "كلية العلوم": {
    "حوسبة وصناعة البرمجيات": {
      1: {
        1: ["تأهيلي رياضيات (MAT001)", "رياضيات (1) (MAT101)", "كيمياء (1) (CHE101)", "أحياء (1) (علم الحيوان) (ZOO101)", "فيزياء (1) (PHY101)", "جيولوجيا عامة (GEO101)", "اللغة الإنجليزية للعلوم (URC101)"],
        2: ["رياضيات (2) (MAT102)", "كيمياء (2) (CHE102)", "أحياء (2) (علم النبات) (BOT101)", "فيزياء (2) (PHY102)", "مقدمة في علوم الحاسب (COM101)", "تكنولوجيا المعلومات (URC102)"],
      },
      2: {
        1: ["Programming Fundamentals (COM201)", "Discrete Structures for Computing (COM203)", "Introduction to Probability (MAT203)", "Introduction to Information Systems (COM205)", "Computer Architecture (COM215)", "Digital Circuits (PHY201)", "Ordinary Differential Equations (MAT217) — اختياري", "Basic Web Programming (COM219) — اختياري", "Linear Algebra for Machine Learning (MAT201) — اختياري", "Computational Mathematics with MATLAB (MAT231) — اختياري", "تاريخ وفلسفة العلوم (URC103) — اختياري", "الولاء والانتماء والمواطنة (URC105) — اختياري", "الثقافة البيئية (URC107) — اختياري"],
        2: ["Computing Theory (COM214)", "Database Fundamentals (COM206)", "Data Structures and File Processing (COM204)", "Advanced Programming (OOP) (COM202)", "Introduction to Software Engineering (COM216)", "Mathematical Logic of Computing (MAT218) — اختياري", "Probability & Statistics for Data Science (MAT209) — اختياري", "Software Design and Engineering (COM222) — اختياري", "Online Multimedia and Information Access (COM224) — اختياري", "الأمان المعملي (URC104) — اختياري", "مهارات التواصل (URC106) — اختياري", "أساليب البحث العلمي (URC108) — اختياري"],
      },
      3: {
        1: ["Introduction to Algorithm Design (COM317)", "Introduction to Artificial Intelligence (COM301)", "Introduction to Image Processing (COM311)", "Computer Networks (COM321)", "Object Oriented Design (COM313) — اختياري", "Robotics Programming (COM327) — اختياري", "Mobile Application Development (COM315) — اختياري", "System Programming (COM325) — اختياري"],
        2: ["Advanced Algorithms (COM312)", "Operating Systems (COM314)", "Pattern Recognition and Computer Vision (COM320)", "Training (COM350)", "Systems Analysis and Design (COM316) — اختياري", "Cyber Security Fundamentals (COM322) — اختياري", "Introduction to Cloud Computing (COM318) — اختياري", "Information Storage and Retrieval (COM324) — اختياري", "Numerical Optimization (MAT334) — اختياري"],
      },
      4: {
        1: ["Cloud Programming (COM411)", "Machine Learning (COM413)", "Data Analysis (COM415)", "Information Security (COM421)", "Capstone Project I (COM451-A)", "Internet of Things (IoT) (COM417) — اختياري", "Software Testing and Quality (COM423) — اختياري", "Intelligent Machines (COM425) — اختياري", "Parallel Computation (COM427) — اختياري"],
        2: ["Introduction to Deep Learning (COM412)", "System Simulation and Modeling (COM414)", "Software Project Management (COM416)", "Capstone Project II (COM451-B)", "Data Mining (COM420)", "Advance Operating Systems (COM422) — اختياري", "Selected Topic in Artificial Intelligence (COM418) — اختياري", "Digital Libraries (COM424) — اختياري", "Distributed Systems (COM426) — اختياري"],
      },
    },
    "التحاليل البيولوجية والكيميائية التطبيقية": {
      1: {
        1: ["رياضيات (1) (MAT101)", "كيمياء (1) (CHE101)", "أحياء (1) (علم الحيوان) (ZOO101)", "فيزياء (1) (PHY101)", "جيولوجيا عامة (GEO101)", "اللغة الإنجليزية للعلوم (URC101)"],
        2: ["رياضيات (2) (MAT102)", "كيمياء (2) (CHE102)", "أحياء (2) (علم النبات) (BOT101)", "فيزياء (2) (PHY102)", "مقدمة في علوم الحاسب (COM101)", "تكنولوجيا المعلومات (URC102)"],
      },
      2: {
        1: ["Physiology & Anatomy (ZOO201)", "General Organic Chemistry (1) (CHE201)", "Embryology (ZOO203)", "Analytical Chemistry 1 (CHE203)", "Medical Entomology (ZOO205) — اختياري", "Infection Control (MIC201) — اختياري", "Probability & Statistics for Data Science (MAT209) — اختياري", "تاريخ وفلسفة العلوم (URC103) — اختياري", "الولاء والانتماء والمواطنة (URC105) — اختياري", "الثقافة البيئية (URC107) — اختياري"],
        2: ["Organic Chemistry (2) (CHE202)", "Chemistry of Biomolecules (CHE204)", "Molecular Biology (1) (ZOO204)", "Analytical Chemistry (2) (CHE206)", "Basics of Immunology (ZOO206)", "Toxicology (ZOO210)", "Human Genetics (ZOO208) — اختياري", "Bacteriology (MIC202) — اختياري", "Bioethics (ZOO212) — اختياري", "الأمان المعملي (URC104) — اختياري", "مهارات التواصل (URC106) — اختياري", "أساليب البحث العلمي (URC108) — اختياري"],
      },
      3: {
        1: ["Pathophysiology (ZOO301)", "Biology of Metabolism (ZOO303)", "Molecular Biology (2) (ZOO305)", "Diagnostic Immunology (ZOO307)", "Parasitology (ZOO309)", "Laboratory Techniques (ZOO311) — اختياري", "Occupational Safety (CHE303) — اختياري", "Bioinformatics (ZOO313) — اختياري", "Epigenetics (ZOO315) — اختياري"],
        2: ["Hematology (ZOO302)", "Endocrinology (ZOO304)", "Biological Fluids Analysis (ZOO306)", "Histopathology (ZOO310)", "Virology (MIC302)", "Metabolic Disorders (ZOO308) — اختياري", "Genomics & Proteomics (ZOO312) — اختياري", "AI Programming Basics (COM302) — اختياري"],
      },
      4: {
        1: ["Advanced Embryology & IVF (ZOO401)", "Molecular Basis of Disease (ZOO403)", "Enzymology 1 (ZOO405)", "Research Project (ZOO489)", "Computational Biology (COM401) — اختياري", "Molecular Genetics (ZOO407) — اختياري", "Stem Cell Biology and Tissue Culture (ZOO409) — اختياري", "Food and Nutrition Chemistry (CHE401) — اختياري"],
        2: ["Forensic Chemistry (CHE402)", "Cancer Biology & Tumor Markers (ZOO402)", "Enzymology (2) (ZOO404)", "Hemostasis & Coagulopathy (ZOO406)", "Research Project (ZOO490)", "Neuroscience (ZOO408) — اختياري", "Quality Control and Method Validation (CHE404) — اختياري", "Molecular Therapeutics (ZOO410) — اختياري"],
      },
    },
  },
};
const normTerm = (t) => (+t === 2 ? 2 : 1);
const termLabel = (t, en = false) => en ? `Term ${normTerm(t)}` : (normTerm(t) === 2 ? "الترم الثاني" : "الترم الأول");
// كشف السنة: سجلات تنظيمية بس، مش مادة دراسية، واسمها ما يدخلش
// قوائم المواد ولا كروت التقارير. طلاب السنة هم نفسهم في الترمين،
// فمفتاح الكشف من غير ترم أصلًا: سجل واحد للطالب يشتغل في الترم
// الأول والتاني، من غير نسخ ولا إعادة استيراد.
const TERM_ROSTER_SUBJECT = "كشف السنة";
const isTermRosterSubject = (s) => normSubject(s) === TERM_ROSTER_SUBJECT;
const termRosterCourseKey = (scope) => courseKeyOf(TERM_ROSTER_SUBJECT, scope);
// الكشف مشترك بين كل دكاترة الكلية: سجلاته مالكها ثابت «shared-roster»
// مش دكتور بعينه، فأي دكتور معتمد يشوف نفس الطلاب ويسجّل حضورهم في
// جلساته، وجلسات وتقارير ونسب كل دكتور تفضل بتاعته هو بس.
const SHARED_ROSTER_OWNER = "shared-roster";
const isSharedRoster = (x) => !!x && x.ownerUid === SHARED_ROSTER_OWNER;
// الكشف الرئيسي: طلاب الكلية/القسم/السنة/الترم/الجروب هم طلاب كل مواد
// الترم، من غير نسخ لكل مادة. السجل الرئيسي هو سجل «كشف السنة» للترم،
// والبيانات القديمة المستوردة تحت مادة واحدة بتتقرا ككشف رئيسي للترم
// لحد ما تتجهز مرة واحدة بسجل رئيسي صريح.
const masterRosterCourseKey = termRosterCourseKey;
const masterRosterStudents = (rows, scope, term, group) => {
  const x = normScope(scope || {}), seen = new Set();
  return (rows || []).filter((r) => {
    const y = normScope(r), uid = String(r.uid || r.studentId || "");
    if (!uid || seen.has(uid)) return false;
    if (y.faculty !== x.faculty || y.department !== x.department || y.cohort !== x.cohort) return false;
    if (group && String(r.group || "") !== String(group)) return false;
    seen.add(uid); return true;
  });
};
// أسماء قديمة من قبل جدول المواد (فيزكس/ماث): ما تظهرش في الاقتراحات تاني،
// وبياناتها القديمة ما بتتمسحش من هنا.
const LEGACY_SUBJECTS = new Set(["فيزكس", "ماث", "physics", "math", "maths"]);
const isLegacySubject = (s) => LEGACY_SUBJECTS.has(normSubject(s).toLowerCase());
// اسم المادة من غير كودها بين القوسين، عشان «Probability» المسجلة في
// كشف و«Introduction to Probability (MAT203)» في الجدول ما يظهروش مرتين.
const subjectBase = (v) => normSubject(v).toLowerCase().replace(/\([^)]*\)/g, " ")
  .replace(/—\s*اختياري/g, " ").replace(/\bintroduction to\b/g, " ")
  .replace(/\s+/g, " ").trim().replace(/s\b/g, "");
const subjectCodeOf = (v) => {
  const m = normSubject(v).match(/\(([A-Za-z]{2,}\d[\w-]*)\)/);
  return m ? m[1].toUpperCase() : "";
};
// المقارنة بكود المادة لو موجود في الطرفين (MAT001 تأهيلي ≠ MAT101
// رياضيات 1)، ولو مفيش كود مطابقة كاملة للاسم الأساسي من غير includes
// عشان «رياضيات» ما تبلعش «تأهيلي رياضيات».
const sameSubjectName = (a, b) => {
  const ca = subjectCodeOf(a), cb = subjectCodeOf(b);
  if (ca && cb) return ca === cb;
  const x = subjectBase(a), y = subjectBase(b);
  return !!x && !!y && x === y;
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
  const otherTerm = subjectsForScope(scope, normTerm(term) === 2 ? 1 : 2);
  [...subjectsForScope(scope, term),
   ...(existing || []).filter((x) => !otherTerm.some((y) => sameSubjectName(y, x)))]
    .forEach((x) => {
    const name = normSubject(x);
    if (name && !isLegacySubject(name) && !isTermRosterSubject(name) &&
        !out.some((y) => sameSubjectName(y, name))) out.push(name);
  });
  listEl.innerHTML = out.map((x) =>
    `<option data-no-i18n value="${escStruct(x)}"></option>`).join("");
}
// تقارير الأدمن: نفس المادة والجروب عند دكتورين = تقريرين منفصلين،
// كل واحد بجلسات دكتوره بس، والطلاب من الكشف المشترك للسنة. من غير
// جلسات لسه بيظهر صندوق واحد بالكشف عشان PDF يطلع والكل غايب.
const buildAdminReportCourses = (rosterRows, sessionRows, entry, year, term) => {
  const studentsByGroup = {}, sessionsByGroupDoctor = {};
  (rosterRows || []).forEach((x) => {
    const sc = normScope(x);
    if (sc.faculty !== entry.faculty || sc.department !== entry.department) return;
    if (yearNumber(sc.cohort) !== year) return;
    const g = sc.group || "";
    if (!studentsByGroup[g]) studentsByGroup[g] = [];
    if (!studentsByGroup[g].some((y) => String(y.uid || y.studentId) === String(x.uid || x.studentId)))
      studentsByGroup[g].push(x);
  });
  (sessionRows || []).forEach((x) => {
    const sc = normScope(x);
    if (!sameSubjectName(x.subject, entry.subject)) return;
    if (normTerm(x.term) !== term) return;
    if (sc.faculty !== entry.faculty || sc.department !== entry.department) return;
    if (yearNumber(sc.cohort) !== year) return;
    const g = sc.group || "", owner = x.ownerUid || "";
    const k = g + "|" + owner;
    if (!sessionsByGroupDoctor[k]) sessionsByGroupDoctor[k] = { group: g, ownerUid: owner, sessions: [] };
    sessionsByGroupDoctor[k].sessions.push(x);
  });
  const groups = [...new Set([...Object.keys(studentsByGroup),
    ...Object.values(sessionsByGroupDoctor).map((x) => x.group)])];
  if (!groups.length) groups.push("");
  const out = [];
  groups.forEach((g) => {
    const doctors = Object.values(sessionsByGroupDoctor).filter((x) => x.group === g);
    const base = { subject: entry.subject, faculty: entry.faculty,
      department: entry.department, cohort: entry.cohort, group: g, term,
      students: studentsByGroup[g] || [] };
    if (!doctors.length) out.push({ ...base, ownerUid: "", sessions: [] });
    else doctors.forEach((d) => out.push({ ...base, ownerUid: d.ownerUid, sessions: d.sessions }));
  });
  return out;
};
const courseDocId = (ownerUid, courseKey, studentId) =>
  [ownerUid, courseKey, studentId].join("_");
