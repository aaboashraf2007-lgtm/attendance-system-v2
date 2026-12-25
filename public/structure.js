// هيكل الجامعة: كلية ← قسم ← سنة. اللي بيتحفظ في البيانات هو سنة الالتحاق
// (cohort) زي ما هو، والواجهة بتعرضها سنة أولى/ثانية/ثالثة... حسب السنة
// الدراسية الحالية، فالطلاب القدام (من غير الحقول دي) بيتحسبوا حوسبة
// التحاق 2025 وبيظهروا في سنتهم الصح من غير ما بياناتهم تتغير.
const UNI_STRUCTURE = {
  "كلية العلوم": ["حوسبة وصناعة البرمجيات", "التحاليل البيولوجية والكيميائية التطبيقية"],
  "كلية الحاسبات والمعلومات والذكاء الاصطناعي": ["الذكاء الاصطناعي والروبوتات", "الأمن السيبراني والأدلة الجنائية"],
  "كلية الطب البيطري": ["الطب البيطري"],
  "كلية التمريض": ["علوم التمريض"],
  "كلية الأعمال": ["المحاسبة والتمويل", "نظم معلومات الأعمال"],
  "كلية الصيدلة": ["الصيدلة"],
};
const DEFAULT_FACULTY = "كلية العلوم";
const DEFAULT_DEPARTMENT = "حوسبة وصناعة البرمجيات";
const DEFAULT_COHORT = 2025;
const normScope = (x) => ({
  faculty: String((x && x.faculty) || DEFAULT_FACULTY),
  department: String((x && x.department) || DEFAULT_DEPARTMENT),
  cohort: +(x && x.cohort) || DEFAULT_COHORT,
  group: String((x && x.group) || ""),
});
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
  f.onchange = fillDept;
  fillDept();
  // سنة أولى لحد سادسة (قيمتها سنة الالتحاق)، وأي قيمة قديمة برا النطاق
  // بتفضل موجودة عشان بياناتها ما تضيعش.
  const start = academicYearStart();
  const years = [];
  for (let n = 1; n <= 6; n++) years.push(start - n + 1);
  if (!years.includes(sel.cohort)) years.push(sel.cohort);
  c.innerHTML = years.map((y) => `<option value="${y}">${yearLabel(y)}</option>`).join("");
  c.value = sel.cohort;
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
