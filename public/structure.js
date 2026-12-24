// هيكل الجامعة: كلية ← قسم ← دفعة. الطلاب القدام (من غير الحقول دي)
// بيتحسبوا حوسبة دفعة 2025، وهي دفعة الكشف الحالي، فمفيش بيانات بتضيع.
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
const scopeLabel = (x) => {
  const s = normScope(x);
  return `${s.department} - دفعة ${s.cohort} - جروب ${s.group}`;
};
// يملأ قوائم كلية/قسم/دفعة ويربط القسم بالكلية
function initScopeSelects(fId, dId, cId, selected) {
  const f = document.getElementById(fId), d = document.getElementById(dId), c = document.getElementById(cId);
  if (!f || !d || !c) return;
  const sel = normScope(selected || {});
  f.innerHTML = Object.keys(UNI_STRUCTURE).map((x) => `<option>${x}</option>`).join("");
  f.value = UNI_STRUCTURE[sel.faculty] ? sel.faculty : DEFAULT_FACULTY;
  const fillDept = () => {
    const depts = UNI_STRUCTURE[f.value] || [];
    const cur = d.value;
    d.innerHTML = depts.map((x) => `<option>${x}</option>`).join("");
    d.value = depts.includes(cur) ? cur : (depts.includes(sel.department) ? sel.department : depts[0]);
  };
  f.onchange = fillDept;
  fillDept();
  const years = [];
  for (let y = 2025; y <= 2032; y++) years.push(y);
  if (!years.includes(sel.cohort)) years.push(sel.cohort);
  c.innerHTML = years.sort().map((y) => `<option value="${y}">دفعة ${y}</option>`).join("");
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
