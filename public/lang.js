// تبديل اللغة عربي / English — بيترجم الواجهة كلها وبيفتكر اختيارك
(function () {
  var DICT = {
    "نظام الحضور — جامعة دمنهور الأهلية": "Attendance System — Damanhour National University",
    "تسجيل الحضور - الطالب": "Attendance Check-in - Student",
    "لوحة الدكتور - إدارة الحضور": "Doctor Dashboard - Attendance",
    "جامعة دمنهور الأهلية": "Damanhour National University",
    "نظام حضور المحاضرات": "Lecture Attendance System",
    "الدخول إلى نظام الحضور": "Sign in to the Attendance System",
    "كلمة المرور": "Password",
    "إظهار كلمة المرور": "Show password",
    "نسيت كلمة المرور؟": "Forgot password?", "نسيت كلمة المرور": "Forgot password",
    "تسجيل الدخول": "Sign in", "دخول": "Sign in", "خروج": "Log out",
    "الدخول بالبصمة": "Sign in with fingerprint",
    "فعّل الدخول بالبصمة": "Enable fingerprint sign-in",
    "أو ادخل بكلمة المرور": "Or sign in with your password",
    "إلغاء البصمة من الجهاز ده": "Remove fingerprint from this device",
    "حط صباعك على البصمة…": "Place your finger on the sensor…",
    "ادخل بالإيميل وكلمة المرور مرة واحدة، وبعدها هنفعّل البصمة على الجهاز ده.": "Sign in with your email and password once, then we will enable fingerprint on this device.",
    "البصمة اشتغلت، بس كلمة المرور شكلها اتغيرت. ادخل بكلمة المرور الجديدة مرة واحدة وهنحدّث البصمة.": "Fingerprint worked, but your password seems to have changed. Sign in with the new password once and we will update the fingerprint.",
    "جلستك خلصت. ادخل بكلمة المرور مرة واحدة، وبعدها البصمة هتفتح على طول.": "Your session ended. Sign in with your password once, then fingerprint will open it right away.",
    "جلستك خلصت. ادخل بكلمة المرور مرة واحدة.": "Your session ended. Sign in with your password once.",
    "البصمة ما اتأكدتش. جرب تاني أو ادخل بكلمة المرور.": "Fingerprint was not confirmed. Try again or sign in with your password.",
    "الدخول بالبصمة ما نفعش على الجهاز ده. ادخل بكلمة المرور.": "Fingerprint sign-in did not work on this device. Sign in with your password.",
    "بعد كده هتدخل بصباعك على طول، من غير ما تكتب كلمة المرور كل مرة. كلمة المرور هتفضل موجودة كبديل.": "From now on you will sign in with your finger, without typing your password every time. Your password stays as a backup.",
    "تفعيل بالبصمة": "Enable with fingerprint", "تخطي دلوقتي": "Skip for now",
    "أكد بالبصمة مرة كمان": "Confirm with fingerprint once more",
    "اضغط الزرار وحط صباعك تاني عشان نكمل التفعيل.": "Press the button and place your finger again to finish enabling.",
    "اتفعّلت البصمة ✅": "Fingerprint enabled ✅",
    "من المرة الجاية ادخل بصباعك على طول.": "Next time, sign in with your finger right away.",
    "من المرة الجاية البصمة هتفتح جلستك على طول.": "Next time, fingerprint will open your session right away.",
    "البصمة ما اتأكدتش. جرب تاني أو تخطي وادخل بكلمة المرور عادي.": "Fingerprint was not confirmed. Try again, or skip and sign in with your password as usual.",
    "التفعيل ما نفعش على الجهاز ده. تقدر تخطي وتدخل بكلمة المرور عادي.": "Enabling did not work on this device. You can skip and sign in with your password as usual.",
    "تسجيل خروج": "Log out", "تسجيل الخروج": "Log out", "الرئيسية": "Home", "رجوع للرئيسية": "Back to home",
    "🎓 تسجيل حضور (طالب)": "🎓 Student check-in",
    "تسجيل طالب": "Student check-in", "🎓 تسجيل الحضور": "🎓 Attendance Check-in",
    "كود QR بيتغيّر كل 30 ثانية": "The QR code changes every 30 seconds",
    "👨‍🏫 لوحة الدكتور": "👨‍🏫 Doctor Dashboard", "لوحة الدكتور": "Doctor Dashboard",
    "لوحة الأدمن": "Admin Dashboard", "نظام الحضور — لوحة الأدمن": "Attendance System — Admin Dashboard",
    "صفحة الدخول": "Sign-in page",
    "سجّل دخولك بإيميلك وكلمة المرور": "Sign in with your email and password",
    "الإيميل": "Email", "دكتور جديد؟ إنشاء حساب": "New doctor? Create an account",
    "اكتب اسمك وإيميلك وكلمة مرور فوق، وبعدين اضغط الزر. الحساب مش هيشتغل لحد ما الأدمن يوافق عليه.": "Enter your name, email and a password above, then press the button. The account stays inactive until the admin approves it.",
    "الاسم الكامل": "Full name", "اسم الدكتور بالإنجليزي": "Doctor name in English", "اكتب الاسم الكامل بالإنجليزي، وهيظهر كده في لوحة الدكتور والأدمن.": "Write the full name in English; it will appear this way in the doctor and admin panels.", "إرسال طلب حساب دكتور": "Send doctor account request",
    "املأ بياناتك هنا واضغط إرسال الطلب. الحساب مش هيشتغل لحد ما الأدمن يوافق عليه.": "Fill in your details here and send the request. The account stays inactive until the admin approves it.",
    "الكلية": "Faculty", "القسم": "Department", "السنة": "Year", "حوسبة وصناعة البرمجيات": "Computing and Software Industry", "التحاليل البيولوجية والكيميائية التطبيقية": "Applied Biological and Chemical Analysis", "الذكاء الاصطناعي والروبوتات": "AI and Robotics", "الأمن السيبراني والأدلة الجنائية": "Cybersecurity and Forensics", "الطب البيطري": "Veterinary Medicine", "علوم التمريض": "Nursing Sciences", "المحاسبة والتمويل": "Accounting and Finance", "نظم معلومات الأعمال": "Business Information Systems", "الصيدلة": "Pharmacy", "اختار الكلية": "Choose your faculty",
    "كلية الطب البيطري": "Faculty of Veterinary Medicine", "كلية التمريض": "Faculty of Nursing",
    "كلية العلوم": "Faculty of Science", "كلية الحاسبات والمعلومات والذكاء الاصطناعي": "Faculty of Computers, Information and AI",
    "كلية الأعمال": "Faculty of Business", "كلية الصيدلة": "Faculty of Pharmacy",
    "اكتب الاسم الكامل": "Enter your full name", "اكتب الإيميل": "Enter your email",
    "كلمة المرور 6 حروف على الأقل": "Password must be at least 6 characters",
    "جاري إرسال الطلب…": "Sending request…",
    "طلبات حسابات الدكاترة": "Doctor account requests",
    "موافقة": "Approve", "رفض": "Reject",
    "حدد بيانات المحاضرة ثم ابدأ الجلسة. التحقق من الموقع (GPS) اختياري: لو شغّلته، حدد مكان القاعة من موقعك الحالي وانت واقف فيها، والطالب لازم يكون جوه النطاق عشان يسجل. ولو سيبته مقفول، الطالب هيسجل بالكود بس.": "Enter the lecture details, then start the session. The GPS location check is optional: if you turn it on, set the hall location from where you are standing, and students must be within range to check in. If you leave it off, students check in with the code only.",
    "المادة": "Subject", "اكتب اسم المادة": "Enter the subject name", "اختار من القائمة أو اكتب/عدّل اسم المادة": "Pick from the list or type/edit the subject name",
    "المادة الحالية": "Current subject",
    "الترم": "Term", "الترم الأول": "Term 1", "الترم الثاني": "Term 2",
    "اختار الكلية والقسم والسنة والترم، وبعدين اختار المادة من القائمة (مواد الترم ده، والمواد اللي ليها كشف موجود بتفضل ظاهرة) أو اكتبها وعدّلها بإيدك. كل اللي تحت خاص بالمادة دي وطلابها بس.": "Choose the faculty, department, year and term, then pick the subject from the list (this term's subjects, plus subjects that already have a roster) or type and edit it yourself. Everything below belongs to this subject and its students only.",
    "اكتب اسم الطالب وهيظهر (رقمه الجامعي)": "Type the student name and pick them (university ID)",
    "اختار الطالب من اللي هيظهروا، ولو عايز تعدّل اسمه عدّله في نفس الخانة دي.": "Pick the student from the suggestions; to edit their name, edit it in this same field.",
    "بيجمع المحاضرات المنتهية للمادة الحالية في الترم المختار في جدول واحد: حالة كل طالب في كل محاضرة، ومجموع الحضور والغياب والنسبة بس، من غير درجة — الدرجات الدكتور بيحسبها بنفسه.": "Combines the finished lectures of the current subject in the selected term in one table: each student's status in every lecture, totals and rate only, with no grade — doctors calculate grades themselves.",
    "لو طالب واقف معاه مشكلة الربط، اكتب اسمه وهيظهر (رقمه الجامعي) وفك الربط من هنا، والجلسة والباركود هيفضلوا شغالين.": "If a student has a linking problem, type their name, pick them (university ID) and unlink here; the session and QR code keep running.",
    "اختار الكلية والقسم والسنة، وبعدين اختار المادة من القائمة (مواد علوم أولى وتانية جاهزة من الجدول) أو اكتبها وعدّلها بإيدك. كل اللي تحت خاص بالمادة دي وطلابها بس.": "Choose the faculty, department and year, then pick the subject from the list (Science Year 1 and 2 subjects are ready from the schedule) or type and edit it yourself. Everything below belongs to this subject and its students only.",
    "التقرير المجمع": "Aggregate report",
    "لإضافة طالب جديد لكشف المادة الحالية يدويًا.": "Add a new student to the current subject roster manually.",
    "اختار الكلية والقسم والسنة والترم، وبعدين ارفع ملف طلاب المادة الحالية.": "Choose the faculty, department, year and term, then upload the current subject student file.",
    "الطلاب الجدد بس هيتضافوا لكشف المادة الحالية، والموجود فيها قبل كده مش هيتغير، وكشوفات الدكاترة والمواد التانية مش هتتأثر.": "Only new students are added to the current subject roster; existing ones stay unchanged, and other doctors' and subjects' rosters are not affected.",
    "محاضراتك انت بس في المادة الحالية وكل موادك، وتقاريرها وسجلاتها.": "Only your own lectures, with their reports and records.",
    "التقرير المجمع لكل المحاضرات (لآخر السنة)": "Aggregate report for all lectures (end of year)",
    "بيجمع المحاضرات المنتهية للمادة الحالية في جدول واحد لآخر السنة: حالة كل طالب في كل محاضرة، ومجموع الحضور والغياب والنسبة بس، من غير درجة — الدرجات الدكتور بيحسبها بنفسه.": "Combines the finished lectures of the current subject in one end-of-year table: each student's status in every lecture, totals and rate only, with no grade — doctors calculate grades themselves.",
    "🖨️ PDF مجمع آخر السنة": "🖨️ End-of-year aggregate PDF", "Excel مجمع آخر السنة": "End-of-year aggregate Excel",
    "مسح محاضراتي وسجلات حضورها": "Delete my lectures and their attendance records",
    "مسح كشوفات طلابي بالكامل": "Delete all my student rosters",
    "مسح بياناتي والبدء من جديد": "Delete my data and start over",
    "كشوفات الدكاترة وموادهم": "Doctors' subject rosters",
    "الدكاترة وموادهم — متابعة الحضور": "Doctors and their subjects — attendance tracking",
    "اختار الكلية الأول، وبعدين السنة، هتظهر موادها بس مرتبة حسب القسم. تحت كل مادة: PDF النهاردة فيه مين حضر النهاردة، وPDF وExcel مجمعين بيجمعوا كل المحاضرات اللي خلصت (حضور وغياب ونسبة بس، من غير درجة — الدرجات الدكاترة بيحسبوها بنفسهم).": "Choose the faculty first, then the year, and only its subjects appear, grouped by department. Under each subject: today's PDF shows who attended today, and aggregate PDF/Excel combine all finished lectures (attendance, absence and rate only, no grade — doctors calculate grades themselves).",
    "مفيش مواد في السنة دي لسه. اختار سنة تانية من فوق.": "No subjects in this year yet. Choose another year above.",
    "لسه مفيش مواد. أول ما دكتور يستورد كشف مادة أو يبدأ محاضرة هتظهر هنا تحت سنتها.": "No subjects yet. As soon as a doctor imports a subject roster or starts a lecture, it will appear here under its year.",
    "السنة الدراسية": "Study year",
    "كل الكليات": "All faculties", "الكلية": "Faculty",
    "🖨️ PDF النهاردة": "🖨️ Today's PDF", "🖨️ PDF مجمع": "🖨️ Aggregate PDF", "Excel مجمع": "Aggregate Excel", "مجمع": "Aggregate", "محاضرة محاضرة": "Lecture by lecture",
    "جاري تحميل المواد…": "Loading subjects…",
    "الدكتور صاحب الكشف": "Roster owner (doctor)",
    "اختار الدكتور والمادة الأول، وبعدين ملف الكشف (PDF أو Excel: الرقم الجامعي والاسم والجروب). الملف هيدخل في كشف الدكتور والمادة دول بس، ومش هيتلخبط مع أي دكتور أو مادة تانية.": "Choose the doctor and subject first, then the roster file (PDF or Excel: university ID, name and group). The file goes into that doctor's roster for that subject only.",
    "طالب من كشف دكتور ومادة": "Student from a doctor's subject roster",
    "فك ربط أو حذف طالب": "Unlink or remove a student",
    "اختار بالترتيب: الكلية ← القسم ← السنة ← المادة ← الجروب، وبعدين الطالب. فك الربط لو الطالب غيّر موبايله، والحذف يشيله من كشف المادة المختارة بس، ووجوده في مواد تانية وربط موبايله مش هيتأثروا.": "Choose in order: faculty, department, year, subject, group, then the student. Unlink if the student changed phones; deleting removes them from the selected subject roster only, and other subjects and their phone link are not affected.",
    "مفيش طلاب لسه": "No students yet", "مفيش طلاب في كشوفات الدكاترة": "No students in doctors' rosters",
    "فك الربط لو الطالب غيّر موبايله. الحذف يشيله من كشف الدكتور والمادة المختارين بس، ووجوده في مواد تانية وربط موبايله مش هيتأثروا.": "Unlink if the student changed phones. Deleting removes them from the selected doctor's subject roster only; other subjects and their phone link are not affected.",
    "حذف من كشف المادة": "Remove from subject roster",
    "ترحيل البيانات القديمة لعزل الدكاترة": "Migrate old data to doctor isolation",
    "مرة واحدة قبل نشر العزل: بينسب المحاضرات القديمة للدكتور المختار فوق في كشف الطلاب، وبيعمل كشوفات مواد من الكشف القديم. اكتب المادة فوق لو عايز الكشف القديم كله يدخل فيها.": "Once before publishing isolation: assigns old lectures to the doctor selected above and builds subject rosters from the old roster. Enter a subject above to put the whole old roster into it.",
    "ترحيل البيانات القديمة": "Migrate old data",
    "امسح باركود المادة": "Scan the subject QR code",
    "النسبة بتتحسب لكل مادة لوحدها": "The rate is calculated per subject",
    "الجروب / القسم": "Group / Department", "الجروب": "Group",
    "اكتب الجروب زي ما هو في الكشف": "Enter the group as in the roster",
    "اكتب الجروب (اختياري)": "Enter the group (optional)", "اكتب الجروب": "Enter the group",
    "اختار أو اكتب الجروب (A لحد H أو أي اسم)": "Choose or enter the group (A to H, or any name)",
    "اختار أو اكتب الجروب (A لحد H)": "Choose or enter the group (A to H)",
    "رقم المحاضرة": "Lecture number", "نطاق القاعة (متر)": "Hall range (meters)",
    "التحقق من الموقع (GPS) جوا القاعة (اختياري)": "GPS location check inside the hall (optional)",
    "إحداثيات القاعة": "Hall coordinates", "مثال: 30.04440, 31.23570": "e.g. 30.04440, 31.23570",
    "📍 استخدم موقعي الحالي كمكان القاعة": "📍 Use my current location as the hall",
    "اقف جوا القاعة ودوس الزر، أو سيب الإحداثيات فاضية وهناخد موقعك الحالي عند بدء الجلسة. الطالب لازم يسجل من جوه النطاق ده (الافتراضي 200 متر). لو موبايله مش لاقي موقع، سجّله انت يدوي من الجلسة.": "Stand inside the hall and press the button, or leave the coordinates empty and we will use your location when the session starts. Students must check in from within this range (default 200 m). If a phone cannot find its location, mark the student manually in the session.",
    "ابدأ الجلسة": "Start session", "الطلاب": "Students",
    "حدد بيانات المحاضرة، وبعدين دوس «ابدأ الجلسة».": "Enter the lecture details, then press “Start session”.",
    "إضافة طالب واحد": "Add one student", "لإضافة طالب جديد للكشف يدويًا.": "Add a new student to the roster manually.",
    "اختار الكلية والقسم والسنة، وبعدين ارفع ملف طلابهم.": "Choose the faculty, department and year, then upload their student file.",
    "سنة أولى": "Year 1", "سنة ثانية": "Year 2", "سنة ثالثة": "Year 3", "سنة رابعة": "Year 4", "سنة خامسة": "Year 5", "سنة سادسة": "Year 6", "سنة سابعة": "Year 7", "سنة ثامنة": "Year 8", "سنة أولى (قادمة)": "Incoming first year",
    "ملف الكشف PDF أو Excel: الرقم الجامعي والاسم والجروب. الطلاب الجدد بس هيتضافوا، والموجود قبل كده مش هيتغير.": "Roster file in PDF or Excel: university ID, name and group. Only new students are added; existing ones stay unchanged.",
    "ملف الكشف": "Roster file", "الطالب": "Student",
    "نوع الملف": "File type",
    "تلقائي (حسب الملف)": "Automatic (by file)",
    "اختار نوع الملف من السهم: PDF أو Excel، وارفع الكشف كله مرة واحدة. الطلاب الجدد بس هيتضافوا لكشف المادة الحالية، والموجود فيها قبل كده مش هيتغير، وكشوفات الدكاترة والمواد التانية مش هتتأثر.": "Choose the file type from the arrow: PDF or Excel, then upload the whole roster at once. Only new students are added to the current subject roster; existing ones stay unchanged, and other doctors' and subjects' rosters are not affected.",
    "اختار الدكتور والكلية والقسم والسنة، وبعدين المادة من القائمة (مواد علوم أولى وتانية جاهزة من الجدول) أو اكتبها وعدّلها بإيدك، وبعدين اختار نوع الملف من السهم (PDF أو Excel) وارفع الكشف كله مرة واحدة. الملف هيدخل في كشف الدكتور والمادة دول بس، ومش هيتلخبط مع أي دكتور أو مادة تانية.": "Choose the doctor, faculty, department and year, then the subject from the list (Science year 1 and 2 subjects are ready from the timetable) or type and edit it yourself, then choose the file type from the arrow (PDF or Excel) and upload the whole roster at once. The file goes into that doctor's roster for that subject only.",
    "جاري قراءة الملف…": "Reading the file…",
    "مش قادر أقرا الملف. اتأكد إن نوع الملف من السهم مطابق للملف، وإن فيه الرقم الجامعي والاسم.": "Could not read the file. Make sure the file type from the arrow matches the file, and that it contains the university ID and name.",
    "اختار الطالب الأول، وبعدين عدّل بياناته أو احذفه.": "Choose the student first, then edit their details or delete them.",
    "لو غيّرت الرقم الجامعي، حضور الطالب بينتقل مع الرقم الجديد، وموبايله بيتفك ربطه عشان يكتب الرقم الجديد مرة واحدة.": "If you change the university ID, the student's attendance moves to the new ID and their phone is unlinked so they enter the new ID once.",
    "اختار الطالب وفك ربط موبايله القديم.": "Choose the student and unlink their old phone.",
    "تقارير وسجلات المحاضرات اللي خلصت.": "Reports and records for finished lectures.",
    "حضور المحاضرة": "Lecture attendance", "الطلاب اللي سجلوا واللي لسه ما سجلوش.": "Students who checked in and those who have not yet.",
    "اسم الطالب (مطلوب)": "Student name (required)", "اسم الطالب": "Student name",
    "مثال: أحمد محمود سيد": "e.g. Ahmed Mahmoud Sayed",
    "الرقم الجامعي (اختياري)": "University ID (optional)", "الرقم الجامعي": "University ID",
    "لو مش عارف الرقم الجامعي، سيبه فاضي وهيتحط رقم داخلي مؤقت، وتقدر تحطه بعدين من (تعديل بيانات طالب).": "If you do not know the university ID, leave it empty and a temporary internal number will be used; you can add the real one later from (Edit student).",
    "إضافة الطالب للكشف": "Add student to roster",
    "استيراد كشف كامل من ملف": "Import a full roster from a file",
    "كشف الطلاب": "Student roster",
    "مش قادر أقرأ الكشف الحالي (النت؟). جرب تاني.": "Cannot read the current roster (internet?). Try again.",
    "اختار ملف الأول": "Choose a file first",
    "اختار ملف الكشف (PDF أو Excel: الرقم الجامعي والاسم والجروب). الطلاب الجدد بس هيتضافوا، والموجود قبل كده مش هيتغير.": "Choose the roster file (PDF or Excel: university ID, name and group). Only new students are added; existing ones stay unchanged.",
    "استيراد الطلاب من الملف": "Import students from file",
    "طالب من الكشف": "Student from the roster",
    "جاري تحميل الطلاب…": "Loading students…",
    "مفيش طلاب في الكشف": "No students on the roster",
    "فك الربط لو الطالب غيّر موبايله. الحذف يشيله من الكشف ويفك ربط موبايله، وسجلات الحضور القديمة بتفضل في المحاضرات.": "Unlink if the student changed their phone. Deleting removes them from the roster and unlinks their phone; old attendance records stay in the lectures.",
    "تعديل أو حذف طالب": "Edit or delete a student",
    "غيّر الاسم أو الرقم الجامعي أو الجروب. لو غيّرت الرقم، حضور الطالب بينتقل مع الرقم الجديد، وموبايله بيتفك ربطه عشان يكتب الرقم الجديد مرة واحدة.": "Change the name, university ID or group. If you change the ID, the student's attendance moves to the new ID and their phone is unlinked so they enter the new ID once.",
    "حفظ التعديل": "Save changes", "حذف الطالب من الكشف": "Delete student from roster",
    "تحديث": "Refresh",
    "فك ربط حساب طالب (موبايل ضاع / غيّر تليفونه)": "Unlink a student account (lost / changed phone)",
    "فك ربط الموبايل": "Unlink phone", "المحاضرات السابقة": "Past lectures",
    "فك ربط موبايل طالب": "Unlink a student's phone",
    "لو طالب واقف معاه مشكلة الربط، اكتب أو اختار رقمه الجامعي وفك الربط من هنا، والجلسة والباركود هيفضلوا شغالين.": "If a student has a linking problem, enter or choose their university ID and unlink here; the session and QR code keep running.",
    "اكتب الرقم الجامعي الأول": "Enter the university ID first",
    "فك الربط ماحصلش (النت؟). جرب تاني.": "Unlinking failed (internet?). Try again.",
    "فك ربط الموبايل؟": "Unlink the phone?", "فك الربط": "Unlink",
    "فك ربط الكل": "Unlink all", "فك ربط الكل؟": "Unlink everyone?",
    "مفيش طلاب مربوطين أصلًا": "No students are linked yet",
    "جاري فك ربط الكل…": "Unlinking everyone…",
    "فك ربط الكل ماحصلش (النت؟). جرب تاني.": "Unlinking everyone failed (internet?). Try again.",
    "فك ربط الكل وقف في النص (النت؟). جرب تاني.": "Unlinking everyone stopped midway (internet?). Try again.",
    "مسح وبدء من جديد": "Delete and start over",
    "الحذف نهائي ومفيش رجوع. كل زرار بيطلب منك تكتب كلمة التأكيد الأول.": "Deletion is permanent. Each button asks you to type a confirmation word first.",
    "مسح كل المحاضرات وسجلات الحضور": "Delete all lectures and attendance records",
    "مسح قائمة الطلاب بالكامل": "Delete the whole student roster",
    "مسح كل حاجة والبدء من جديد": "Delete everything and start over",
    "الكود بيتغير كل": "The code changes every", "ثانية": "seconds",
    "🖨️ طباعة PDF": "🖨️ Print PDF", "إنهاء الجلسة": "End session", "إلغاء": "Cancel",
    "حاضر": "Present", "متأخر": "Late", "غائب": "Absent", "بعذر": "Excused",
    "نسبة الحضور": "Attendance rate",
    "أول مرة: اكتب رقمك الجامعي. هيتربط بموبايلك ده، وبعد كده كل اللي عليك تمسح الكود بكاميرا الموبايل وتسجل.": "First time: enter your university ID. It will be linked to this phone; after that, just scan the code with your camera to check in.",
    "تأكيد الرقم": "Confirm ID", "حضورك:": "Your attendance:", "بيتحسب…": "Calculating…",
    "التفاصيل:": "Details:", "حالة الكود:": "Code status:",
    "امسح الكود اللي على شاشة الدكتور بكاميرا الموبايل ⏳": "Scan the code on the doctor's screen with your phone camera ⏳",
    "حالة الـ GPS:": "GPS status:", "لازم تكون جوا القاعة": "You must be inside the hall", "حسب إعدادات الجلسة": "Depends on the session settings", "التحقق من الموقع مقفول في الجلسة دي": "Location check is off for this session",
    "تأكيد الحضور الآن": "Confirm attendance now",
    "تم قراءة الكود ✅": "Code scanned ✅",
    "مش قادر أتصل. اتأكد من النت وحدّث الصفحة.": "Cannot connect. Check your internet and refresh the page.",
    "حصل خطأ، حدّث الصفحة": "Something went wrong, refresh the page",
    "لسه مفيش محاضرات منتهية": "No finished lectures yet",
    "اكتب الرقم الجامعي (أرقام بس)": "Enter your university ID (digits only)",
    "استنى ثانية وحاول تاني": "Wait a second and try again",
    "الرقم ده مربوط بموبايل تاني. كلّم الدكتور عشان يفك الربط.": "This ID is linked to another phone. Ask the doctor to unlink it.",
    "انت فاتح هنا بحساب دكتور/أدمن على نفس المتصفح. افتح صفحة الطالب من موبايل الطالب أو متصفح تاني.": "You are signed in here with a doctor/admin account in this browser. Open the student page on the student's phone or another browser.",
    "الرقم ده مش موجود في كشف الطلاب. راجع الرقم، أو كلّم الدكتور يضيفك في الكشف.": "This ID is not in the student roster. Check the ID, or ask the doctor to add you to the roster.",
    "جاري التسجيل...": "Checking in...", "الجلسة غير موجودة": "Session not found",
    "الجلسة انتهت": "The session has ended",
    "جاري تحديد الموقع ⏳": "Locating you ⏳", "الموقع مش متاح ❌": "Location unavailable ❌",
    "انت رافض إذن الموقع. اسمح بالموقع (GPS) للمتصفح من إعدادات الموبايل، وانت جوا القاعة، وبعدين امسح الكود تاني. لو مش راضي يشتغل، قول للدكتور يسجلك يدوي.": "You denied location permission. Allow GPS for the browser in your phone settings while inside the hall, then scan again. If it still fails, ask the doctor to mark you manually.",
    "مش قادر أحدد موقعك. افتح الموقع (GPS) وانت جوا القاعة وحاول تاني، أو قول للدكتور يسجلك يدوي.": "Cannot determine your location. Turn on GPS inside the hall and try again, or ask the doctor to mark you manually.",
    "🎉 تم تسجيل حضورك": "🎉 Your attendance is recorded",
    "ماتسجلش. غالبًا الكود انتهى (بيتغير كل 30 ثانية، والكود اللي قبله بيتقبل 10 ثواني كمان) — امسح الكود اللي على شاشة الدكتور دلوقتي.": "Not recorded. The code probably expired (it changes every 30 seconds and the previous code is accepted for 10 more seconds) — scan the code on the doctor's screen now.",
    "✅ حضورك متسجل في المحاضرة دي خلاص": "✅ You are already marked in this lecture",
    "حصل خطأ، حاول تاني": "Something went wrong, try again",
    "البريد أو كلمة المرور غلط": "Wrong email or password",
    "طلبك لسه مستني موافقة الأدمن. جرب تدخل بعد ما يوافق.": "Your request is still waiting for admin approval. Try again after approval.",
    "الحساب ده مش دكتور. لو انت دكتور جديد، اضغط (دكتور جديد؟ إنشاء حساب).": "This account is not a doctor account. If you are a new doctor, press (New doctor? Create an account).",
    "اكتب الاسم والإيميل وكلمة مرور 6 حروف على الأقل": "Enter your name, email and a password of at least 6 characters",
    "اتبعت الطلب ✅ استنى موافقة الأدمن وبعدها ادخل بنفس الإيميل والباسورد.": "Request sent ✅ Wait for admin approval, then sign in with the same email and password.",
    "الإيميل ده مسجّل قبل كده. اضغط دخول.": "This email is already registered. Press Sign in.",
    "كلمة المرور ضعيفة (6 حروف على الأقل)": "Weak password (at least 6 characters)",
    "الحساب ماحصلش، جرب تاني": "Account creation failed, try again",
    "اكتب الإيميل فوق الأول وبعدين اضغط نسيت كلمة المرور": "Enter your email above first, then press Forgot password",
    "الإيميل مش مكتوب صح": "The email is not written correctly",
    "لو الإيميل ده مسجّل، هيوصله لينك لتغيير كلمة المرور (شوف السبام كمان).": "If this email is registered, a password reset link will be sent (check spam too).",
    "مفيش طلاب لسه. استورد القائمة.": "No students yet. Import the roster.",
    "اكتب اسم الطالب كامل": "Enter the student's full name",
    "الرقم الجامعي لازم يكون أرقام بس (4 لـ 12 رقم) أو تسيبه فاضي": "The university ID must be digits only (4 to 12 digits) or left empty",
    "جاري الإضافة…": "Adding…", "الإضافة ماحصلتش (النت؟). جرب تاني.": "Adding failed (internet?). Try again.",
    "اختار طالب الأول": "Choose a student first",
    "جاري الحفظ…": "Saving…", "الحفظ ماحصلش (النت؟). جرب تاني.": "Saving failed (internet?). Try again.",
    "جاري الحذف…": "Deleting…", "الحذف ماحصلش (النت؟). جرب تاني.": "Deleting failed (internet?). Try again.",
    "اختار ملف الأول": "Choose a file first",
    "الملف مفيهوش طلاب. لازم يكون فيه الرقم الجامعي والاسم.": "The file has no students. It must contain university ID and name.",
    "جاري الاستيراد…": "Importing…", "الاستيراد ماحصلش (النت؟). جرب تاني.": "Import failed (internet?). Try again.",
    "مش قادر أقرا الملف. لو JSON اتأكد إنه مكتوب صح.": "Cannot read the file. If it is JSON, make sure it is valid.",
    "مفيش طلاب": "No students", "الطالب ده مش مفعّل أصلًا": "This student is not activated yet",
    "تم فك الربط. الطالب يفتح الصفحة ويكتب رقمه تاني.": "Unlinked. The student can open the page and enter their ID again.",
    "اكتب اسم المادة الأول (زي ما هي في جدول المحاضرات)": "Enter the subject name first (as in the lecture schedule)",
    "اكتب اسم الجروب/القسم زي ما هو في كشف الطلاب": "Enter the group/department name as in the student roster",
    "الكشف مفيهوش طلاب بالجروب ده، فالجلسة هتفتح من غير أسماء. اتأكد إن اسم الجروب مكتوب زي ما هو في كشف الطلاب.": "The roster has no students in this group, so the session will open without names. Make sure the group name matches the roster.",
    "الإحداثيات غلط. اكتبها كده: 30.04440, 31.23570 (انسخها من خرائط جوجل)": "Wrong coordinates. Write them like: 30.04440, 31.23570 (copy from Google Maps)",
    "لازم تسمح بالموقع (GPS) عشان نحدد القاعة": "You must allow GPS so we can locate the hall",
    "جاري تحديد موقع القاعة...": "Locating the hall...",
    "جاري تحديد موقعك...": "Locating you...",
    "مش قادر أحدد موقعك. اسمح بالموقع (GPS) للمتصفح وانت جوا القاعة وحاول تاني.": "Cannot determine your location. Allow GPS for the browser inside the hall and try again.",
    "جاري بدء الجلسة...": "Starting the session...",
    "الجلسة اتفتحت في تبويب تاني. الكود هناك هو الشغال، وهنا اتوقف.": "The session was opened in another tab. The code there is the active one; this one stopped.",
    "مش قادر أحدّث الكود (النت؟). الطلاب مش هيقدروا يسجلوا لحد ما يرجع.": "Cannot refresh the code (internet?). Students cannot check in until it is back.",
    "تأكيد إنهاء الجلسة؟ الطلاب مش هيقدروا يسجلوا بعد كده.": "End the session? Students will not be able to check in after that.",
    "مش قادر أجيب المحاضرات (النت؟)": "Cannot load lectures (internet?)",
    "مفيش محاضرات أصلًا": "No lectures yet",
    "حذف المحاضرة؟": "Delete this lecture?", "امسح المحاضرة": "Delete lecture",
    "حذف سجل الحضور؟": "Delete attendance record?", "حذف سجل الحضور": "Delete attendance record",
    "امسح السجل": "Delete record", "حذف طالب من القائمة؟": "Delete student from roster?",
    "احذف الطالب": "Delete student", "تغيير الرقم الجامعي؟": "Change university ID?",
    "غيّر الرقم": "Change ID", "مسح كل المحاضرات؟": "Delete all lectures?",
    "امسح المحاضرات": "Delete lectures", "مسح قائمة الطلاب بالكامل؟": "Delete the whole roster?",
    "امسح القائمة": "Delete roster", "مسح كل حاجة والبدء من جديد؟": "Delete everything and start over?",
    "امسح كل حاجة": "Delete everything", "امسح": "Delete", "حذف": "Delete",
    "كمّل برضه": "Continue anyway",
    "قائمة الطلاب فاضية أصلًا": "The roster is already empty",
    "اتمسح كل حاجة. استورد الكشف وابدأ جلسة جديدة.": "Everything deleted. Import the roster and start a new session.",
    "اتمسحت قائمة الطلاب. استورد الكشف الجديد من فوق.": "Roster deleted. Import the new roster above.",
    "المسح وقف في النص (النت؟). جرب تاني.": "Deletion stopped midway (internet?). Try again.",
    "المسح وقف في النص (النت؟). شوف المحاضرات اللي فضلت وجرب تاني.": "Deletion stopped midway (internet?). Check the remaining lectures and try again.",
    "جاري مسح قائمة الطلاب…": "Deleting the roster…",
    "الاسم": "Name", "التاريخ": "Date", "الحالة": "Status", "المحاضرة": "Lecture",
    "المسافة (متر)": "Distance (m)", "وقت التسجيل": "Check-in time",
    "النسبة %": "Rate %", "عدد المحاضرات": "Lectures",
    "✍️ يدوي": "✍️ Manual", "🆕 ربط جديد، اتأكد من الطالب": "🆕 New binding, verify the student", "📍 بعيد عن القاعة": "📍 Far from hall",
    "📱 جهاز مختلف": "📱 Different device", "🔁 نفس الجهاز": "🔁 Same device",
    "📍 بدون موقع": "📍 No location",
    "مفيش طلبات جديدة": "No new requests", "مفيش محاضرات لسه": "No lectures yet",
    "استكمال": "Resume", "سجلات الحضور": "Attendance records",
    "لوحة الأدمن — نظام الحضور | جامعة دمنهور الأهلية": "Admin Dashboard — Attendance System | Damanhour National University",
    "لوحة الأدمن نظام الحضور — جامعة دمنهور الأهلية": "Admin Dashboard Attendance System — Damanhour National University",
    "إيميل الأدمن": "Admin email", "دخول الأدمن": "Admin sign in",
    "الصفحة دي للأدمن بس: موافقة على الدكاترة الجداد وإدارة حساباتهم.": "This page is for the admin only: approving new doctors and managing their accounts.",
    "رجوع لصفحة الدخول": "Back to sign-in page",
    "ابحث عن دكتور بالاسم أو الكلية…": "Search for a doctor by name or faculty…",
    "اسم الدكتور": "Doctor name", "اكتب اسم الدكتور الكامل": "Enter the doctor's full name",
    "دكتور من غير اسم": "Doctor with no name", "أدمن": "Admin",
    "البحث عن دكتور": "Search for a doctor",
    "الأدمن": "Admins",
    "ضيف أدمن تاني بإيميله عشان تسلّم المشروع للكلية. يعمل حساب بنفس الإيميل من صفحة الدخول، وبعدين يدخل من هنا. الأدمن له صلاحيات كاملة، فمتضيفش غير حد موثوق.": "Add another admin by email to hand the project to the faculty. They create an account with the same email from the sign-in page, then sign in here. An admin has full powers, so only add someone trusted.",
    "النظام والنسخ الاحتياطي": "System and backup",
    "حالة النظام": "System status", "جاري الفحص…": "Checking…", "فحص تاني": "Check again",
    "نسخة احتياطية من كل البيانات": "Backup of all data",
    "ملف واحد فيه الكشف والحضور والدكاترة. احفظه في مكان آمن ومتشاركهوش.": "One file with the roster, attendance and doctors. Keep it somewhere safe and do not share it.",
    "تنزيل النسخة": "Download backup",
    "أخطاء المتصفحات": "Browser errors",
    "مفيش طلبات جديدة مستنية": "No new pending requests",
    "مفيش أخطاء مسجلة": "No recorded errors",
    "النظام شغال": "System is running",
    "طالب في الكشف": "students on the roster", "دكتور معتمد": "approved doctors", "محاضرة": "lectures",
    "مش قادر أفحص النظام دلوقتي. جرب «فحص تاني».": "Cannot check the system right now. Try Check again.",
    "طلبات دكاترة جداد": "New doctor requests", "الدكاترة المعتمدين": "Approved doctors",
    "جاري التحميل…": "Loading…", "إيميل الأدمن الجديد": "New admin email",
    "إضافة أدمن": "Add admin", "+ إضافة أدمن": "+ Add admin", "إغلاق": "Close", "ده انت": "This is you", "أدمن": "Admin",
    "أدمن أساسي": "Main admin", "لسه مفيش أدمن ظاهرين": "No admins shown yet",
    "اكتب إيميل صحيح للأدمن الجديد": "Enter a valid email for the new admin",
    "الإيميل ده أدمن أصلًا": "This email is already an admin",
    "قائمة الأدمن لسه مش متاحة (قواعد Firestore الجديدة ما اتنشرتش).": "The admin list is not available yet (the new Firestore rules have not been published).",
    "إضافة الأدمن ما تمتش. غالبًا قواعد Firestore لسه ما اتنشرتش بالتعديل الجديد.": "Adding the admin failed. The updated Firestore rules are probably not published yet.",
    "إزالة الأدمن ما تمتش. غالبًا قواعد Firestore لسه ما اتنشرتش بالتعديل الجديد.": "Removing the admin failed. The updated Firestore rules are probably not published yet.",
    "مش هتقدر تشيل نفسك. خلي أدمن تاني يشيلك بعد ما تتأكد إنه دخل.": "You cannot remove yourself. Let another admin remove you after you confirm they can sign in.",
    "ده آخر أدمن، مش هيتشال عشان النظام ميفضلش من غير أدمن.": "This is the last admin and cannot be removed, so the system is never left without an admin.",
    "اتشال الأدمن": "Admin removed",
    "مسح سجل الأخطاء": "Clear error log",
    "إزالة": "Remove", "من غير اسم": "No name", "كلية غير مذكورة": "Faculty not specified",
    "لسه مفيش دكاترة معتمدين": "No approved doctors yet",
    "كود QR بيتغيّر كل 30 ثانية — فاضل": "The QR code changes every 30 seconds —",
    "اختار الكلية والقسم والسنة والترم الأول، وبعدين اكتب أي جزء من اسم الطالب. الجروب اختياري: البحث في كل الجروبات، وجروب الطالب الحقيقي بيظهر جنب اسمه.": "Choose the faculty, department, year and term first, then type any part of the student name. Group is optional: search covers all groups, and the student's real group shows next to their name.",
    "بيجمع محاضرات المادة الحالية المنتهية في الترم المختار في جدول واحد فيه 12 محاضرة (م1 لحد م12، واللي لسه ما اتعملتش بتظهر غائب ✗): حالة كل طالب في كل محاضرة، ومجموع الحضور والغياب، والنسبة من 12 محاضرة بس، من غير درجة — الدرجات الدكتور بيحسبها بنفسه.": "Combines the finished lectures of the current subject in the selected term in one table of 12 lectures (L1 to L12; lectures not held yet show as absent ✗): each student's status in every lecture, attendance and absence totals, and the rate out of 12 lectures only, with no grade — doctors calculate grades themselves.",
    "النسبة من 12 محاضرة": "Rate out of 12 lectures",
    "أكّد إيميلك الأول من رسالة التأكيد اللي اتبعتت، وبعدين ادخل تاني. صلاحية الأدمن بالإيميل مش بتشتغل من غير تأكيد.": "Verify your email first from the verification message sent to you, then sign in again. Admin access by email does not work without verification.",
    "جاري تسجيل الدخول…": "Signing in…",
    "مفيش اتصال بالإنترنت. اتأكد من النت وجرب تاني.": "No internet connection. Check your connection and try again.",
    "مفيش اتصال بالإنترنت دلوقتي. استنى النت يرجع قبل ما تسجل أو تحفظ.": "You are offline. Wait for the connection before checking in or saving.",
    "جاري التأكيد…": "Confirming…", "إعادة المحاولة": "Try again",
    "أقسام لوحة الدكتور": "Doctor dashboard sections",
    "جلسة جديدة": "New session", "الكشف": "Roster",
    "اختار نوع الملف من السهم: PDF أو Excel بس، وارفع الكشف كله مرة واحدة. الطلاب الجدد بس هيتضافوا لكشف المادة الحالية، والموجود فيها قبل كده مش هيتغير، وكشوفات الدكاترة والمواد التانية مش هتتأثر.": "Choose the file type from the arrow: PDF or Excel only, then upload the whole roster at once. Only new students are added to the current subject roster; existing ones stay unchanged, and other doctors' and subjects' rosters are not affected.", "الحذف": "Delete",
    "في جلسة زي دي النهاردة": "A similar session exists today", "افتح جديدة": "Open a new one",
    "الجلسة ما بدأتش (النت أو الصلاحيات). جرب تاني.": "The session did not start (internet or permissions). Try again.",
    "إنهاء الجلسة؟": "End the session?",
    "الطلاب مش هيقدروا يسجلوا بعد كده، وهيتفتح تقرير الحضور للطباعة.": "Students will not be able to check in after that, and the attendance report will open for printing.",
    "إنهاء الجلسة ماحصلش (النت؟). الجلسة لسه شغالة، جرب تاني.": "Ending the session failed (internet?). It is still running; try again.",
    "المحاضرات السابقة ما اتحملتش (النت؟). دوس على اللوجو للتحديث.": "Past lectures did not load (internet?). Press the logo to refresh.",
    "التقرير ما اتجهزش (النت؟). جرب تاني.": "The report could not be prepared (internet?). Try again.",
    "ملف CSV ما اتجهزش (النت؟). جرب تاني.": "The CSV file could not be prepared (internet?). Try again.",
    "مش قادر أتحقق من الحساب دلوقتي (النت؟). دوس إعادة تحميل.": "Cannot verify the account right now (internet?). Press reload.",
    "البحث": "Search",
    "النسخة الاحتياطية فيها بيانات حساسة (كشف الطلاب وربط الموبايلات وبيانات سِجِل). احفظها في مكان آمن ومتشاركهاش.": "The backup contains sensitive data (student roster, phone links and Sijil data). Keep it somewhere safe and do not share it.",
    "تفعيل الدخول بالبصمة": "Enable fingerprint sign-in",
    "أقسام لوحة الدكتور": "Doctor dashboard sections", "عرض المواد": "Show subjects",
    "البحث عن دكتور": "Search for a doctor", "ملف كشف الطلاب": "Student roster file",
    "تعديل الاسم": "Edit name", "عرض دكتور كمان": "Show one more doctor",
    "إخفاء وارجع لاتنين": "Hide and back to two",
    "الأحد": "Sunday", "الاثنين": "Monday", "الثلاثاء": "Tuesday", "الأربعاء": "Wednesday",
    "الخميس": "Thursday", "الجمعة": "Friday", "السبت": "Saturday"
  };
  // أنماط فيها أرقام وأسماء بتتغير
  var PATTERNS = [
    [/رقمك الجامعي (\S+) مربوط بالموبايل ده/g, "Your university ID $1 is linked to this phone"],
    [/الموبايل ده مربوط برقم تاني \((\S+)\)\. كلّم الدكتور يفك ربطه الأول\./g, "This phone is linked to another ID ($1). Ask the doctor to unlink it first."],
    [/حضر (\d+) · متأخر (\d+) · بعذر (\d+) · غاب (\d+) من (\d+)/g, "Present $1 · Late $2 · Excused $3 · Absent $4 of $5"],
    [/لازم تكون جوا القاعة \(نطاق (\d+) متر\)/g, "You must be inside the hall (range $1 m)"],
    [/انت برا القاعة: بعدك (\d+) متر والنطاق (\d+) متر/g, "You are outside the hall: $1 m away, range is $2 m"],
    [/مش هينفع تسجل وانت برا القاعة\. بعدك عن القاعة (\d+) متر، ولازم تكون جوه نطاق (\d+) متر\. ادخل القاعة وامسح الكود تاني\./g, "You cannot check in outside the hall. You are $1 m away and must be within $2 m. Enter the hall and scan again."],
    [/انت جوا القاعة ✅ بعدك (\d+) متر من مركزها \(النطاق (\d+) متر\)/g, "You are inside the hall ✅ $1 m from its center (range $2 m)"],
    [/عدد الطلاب المسجلين: (\d+)/g, "Registered students: $1"],
    [/الرقم (\S+) موجود في الكشف أصلًا/g, "ID $1 is already in the roster"],
    [/الرقم (\S+) مستخدم لطالب تاني/g, "ID $1 is used by another student"],
    [/اتضاف (.+) - (\S+) في جروب (.+)\./g, "Added $1 - $2 to group $3."],
    [/اتضاف (.+) في جروب (.+) برقم داخلي (\S+)\. مش هيعرف يسجل من موبايله غير لما تحط رقمه الجامعي من \(تعديل أو حذف طالب\)\./g, "Added $1 to group $2 with internal number $3. They cannot check in from their phone until you add their university ID from (Edit or delete a student)."],
    [/اتحفظت بيانات (.+)\./g, "Saved $1."],
    [/اتحفظ\. الرقم بقى (\S+)، والطالب يكتبه من موبايله مرة واحدة\./g, "Saved. The ID is now $1; the student enters it once from their phone."],
    [/اتحذف (.+) من القائمة\./g, "Deleted $1 from the roster."],
    [/الملف فيه (\d+) طالب\. اضغط \(استيراد الطلاب من الملف\) عشان يضافوا\./g, "The file has $1 students. Press (Import students from file) to add them."],
    [/اتضاف (\d+) طالب/g, "Added $1 students"],
    [/(\d+) موجودين قبل كده/g, "$1 already existed"],
    [/(\d+) سطر ناقص أو غلط/g, "$1 incomplete or wrong rows"],
    [/مفيش طلاب في جروب "(.+)"/g, 'No students in group "$1"'],
    [/اتحدد مكان القاعة من موقعك الحالي ✅ \(الدقة ±(\d+) متر\)/g, "Hall location set from your current location ✅ (accuracy ±$1 m)"],
    [/دقة الموقع ضعيفة \(±(\d+) متر\)\. الأفضل تبدأ الجلسة من الموبايل وانت جوه القاعة\. تكمل؟/g, "Location accuracy is low (±$1 m). Better to start the session from your phone inside the hall. Continue?"],
    [/طالب رقم (\S+)/g, "Student $1"],
    [/حاضر (\d+) · متأخر (\d+) · بعذر (\d+) · غائب (\d+) \(من (\d+)\)/g, "Present $1 · Late $2 · Excused $3 · Absent $4 (of $5)"],
    [/اكتب كلمة "(.+)" عشان تأكد/g, 'Type "$1" to confirm'],
    [/لازم تكتب "(.+)" بالظبط/g, 'You must type "$1" exactly'],
    [/جاري مسح (\d+) محاضرة…/g, "Deleting $1 lectures…"],
    [/اتمسحت (\d+) محاضرة\. ابدأ جلسة جديدة من فوق\./g, "Deleted $1 lectures. Start a new session above."],
    [/هتتمسح (\d+) محاضرة وكل سجلات الحضور اللي جواها\. مش هيرجع تاني، وكشف الطلاب مش هيتأثر\./g, "$1 lectures and all their attendance records will be deleted. This cannot be undone; the roster is not affected."],
    [/هتتمسح (\d+) محاضرة وكل سجلات الحضور، و(\d+) طالب من الكشف مع ربط الموبايل والنسب\. مفيش رجوع بعد كده\./g, "$1 lectures, all attendance records, and $2 roster students with phone links and rates will be deleted. No undo."],
    [/هيتشال (\d+) طالب من الكشف، ومعاهم ربط موبايلهم ونسبهم\. سجلات الحضور القديمة بتفضل في المحاضرات\./g, "$1 students will be removed from the roster with their phone links and rates. Old attendance records stay in the lectures."],
    [/هيتشال (\d+) طالب من الكشف، ومعاهم ربط الموبايل والنسب، عشان تستورد كشف جديد من الأول\. المحاضرات وسجلات الحضور مش هتتمسح\./g, "$1 students will be removed from the roster with phone links and rates so you can import a fresh roster. Lectures and attendance records stay."],
    [/اتمسح سجل (.+) من محاضرة (\S+)\./g, "Deleted $1's record from the $2 lecture."],
    [/هيتشال سجل (.+) من محاضرة (\S+)\. الطالب هيرجع غايب في المحاضرة دي\./g, "$1's record will be removed from the $2 lecture. The student becomes absent in it."],
    [/هيتشال سجل (.+) من الجلسة الحالية\. الطالب هيرجع غايب في المحاضرة دي\./g, "$1's record will be removed from the current session. The student becomes absent in this lecture."],
    [/هيتشال سجل (.+) من الجلسة الحالية\./g, "$1's record will be removed from the current session."],
    [/هيتشال (\S+) - (.+) من كشف الطلاب، ومعاه ربط موبايله ونسبته\. سجلات الحضور القديمة بتفضل في المحاضرات\./g, "$1 - $2 will be removed from the roster with their phone link and rate. Old attendance records stay in the lectures."],
    [/هيتغير رقم (.+) من (\S+) لـ (\S+)\. حضوره في المحاضرات هينتقل للرقم الجديد، وموبايله هيتفك ربطه عشان يكتب الرقم الجديد مرة واحدة\./g, "$1's ID will change from $2 to $3. Their attendance moves to the new ID and their phone is unlinked to enter the new ID once."],
    [/فك ربط (.+)؟ \(هيكتب رقمه من الموبايل الجديد\. خلّي بالك: أول موبايل يكتب الرقم هو اللي بيتربط\)/g, "Unlink $1? (They will enter their ID from the new phone. Note: the first phone to enter the ID gets linked)"],
    [/هيتفك ربط (.+)\. الطالب يمسح الباركود ويكتب رقمه من موبايله، وأول موبايل يكتب الرقم هو اللي بيتربط\./g, "$1 will be unlinked. The student scans the QR code and enters their ID from their phone; the first phone to enter the ID gets linked."],
    [/هيتفك ربط (\d+) طالب، وكل طالب هيكتب رقمه الجامعي من موبايله تاني أول مرة\. الجلسة والباركود هيفضلوا شغالين\./g, "$1 students will be unlinked; each will enter their university ID from their phone again the first time. The session and QR code keep running."],
    [/تم فك ربط الكل \((\d+) طالب\)\. كل طالب يمسح الباركود ويكتب رقمه تاني\./g, "Everyone unlinked ($1 students). Each student scans the QR code and enters their ID again."],
    [/، ومعاها (\d+) سجل حضور/g, ", with $1 attendance records"],
    [/\. مش هترجع تاني، والنسب هتتحسب من غيرها\./g, ". It cannot come back, and rates will be calculated without it."],
    [/ - جروب (.+?) - محاضرة (\d+)/g, " - Group $1 - Lecture $2"],
    [/جروب (.+?) - محاضرة (\d+)/g, "Group $1 - Lecture $2"],
    [/\(مفتوحة\)/g, "(open)"],
    [/(\d+) متر/g, "$1 m"], [/(\d+) م(?![\u0600-\u06FF])/g, "$1 m"],
    [/حضور_جروب/g, "attendance_group"], [/نسب_الحضور_جروب/g, "attendance_rates_group"],
    [/_محاضرة/g, "_lecture"]
  ];
  var KEYS = Object.keys(DICT).sort(function (a, b) { return b.length - a.length; });
  function tr(s) {
    if (!s || !/[\u0600-\u06FF]/.test(s)) return s;
    var t = s.trim();
    if (DICT[t]) return s.replace(t, DICT[t]);
    var out = s;
    PATTERNS.forEach(function (p) { out = out.replace(p[0], p[1]); });
    KEYS.forEach(function (k) { if (out.indexOf(k) > -1) out = out.split(k).join(DICT[k]); });
    return out;
  }
  var lang = "ar";
  try { lang = localStorage.getItem("att_lang") || "ar"; } catch (e) {}
  var orig = new WeakMap(), shown = new WeakMap();
  function walk(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(function (n) {
      if (n.parentElement && n.parentElement.closest(".lang-toggle,script,style,[data-no-i18n]")) return;
      if (shown.get(n) !== n.nodeValue) orig.set(n, n.nodeValue);
      var v = lang === "en" ? tr(orig.get(n)) : orig.get(n);
      shown.set(n, v);
      if (n.nodeValue !== v) n.nodeValue = v;
    });
    root.querySelectorAll("[placeholder],[title],[alt],[aria-label]").forEach(function (el) {
      if (el.closest && el.closest("[data-no-i18n]")) return;
      ["placeholder", "title", "alt", "aria-label"].forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var k = "data-ar-" + a;
        if (!el.hasAttribute(k)) el.setAttribute(k, el.getAttribute(a));
        var v = lang === "en" ? tr(el.getAttribute(k)) : el.getAttribute(k);
        if (el.getAttribute(a) !== v) el.setAttribute(a, v);
      });
    });
  }
  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    if (!document.title.dataset) {}
    if (!apply._t) apply._t = document.title;
    document.title = lang === "en" ? tr(apply._t) : apply._t;
    walk(document.body);
    document.querySelectorAll(".lang-toggle button").forEach(function (b) {
      b.classList.toggle("on", b.dataset.lang === lang);
    });
  }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem("att_lang", l); } catch (e) {}
    apply();
  }
  function makeToggle() {
    var box = document.createElement("span");
    box.className = "lang-toggle";
    box.innerHTML = '<button type="button" data-lang="ar">العربية</button><button type="button" data-lang="en">English</button>';
    box.querySelectorAll("button").forEach(function (b) {
      b.onclick = function () { setLang(b.dataset.lang); };
    });
    return box;
  }
  document.addEventListener("DOMContentLoaded", function () {
    var loginLang = document.querySelector(".login-lang");
    if (loginLang) { loginLang.textContent = ""; loginLang.appendChild(makeToggle()); }
    var nav = document.querySelector(".uni-bar nav");
    if (nav) nav.appendChild(makeToggle());
    if (!loginLang && !nav) document.body.prepend(makeToggle());
    apply();
    // تجميع التحديثات: رسم قائمة الطلاب أو الرجوع من تاب الطباعة بيولّد
    // mutations كتير ورا بعض؛ بنعالجها مرة واحدة بدل ما نمشي على الصفحة
    // كلها مع كل mutation ونعلّق الواجهة
    var pending = new Set(), scheduled = false;
    function flush() {
      scheduled = false;
      var roots = Array.from(pending); pending.clear();
      // قائمة كبيرة: نمشي مرة واحدة على الجسم بدل مئات العناصر المتداخلة
      if (roots.length > 20) { walk(document.body); return; }
      roots.forEach(function (r) { if (r && r.isConnected) walk(r); });
    }
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "characterData") pending.add(m.target.parentElement || document.body);
        m.addedNodes && m.addedNodes.forEach(function (n) {
          if (n.nodeType === 1 && !n.classList.contains("lang-toggle")) pending.add(n);
          if (n.nodeType === 3 && n.parentElement) pending.add(n.parentElement);
        });
      });
      if (!scheduled) { scheduled = true; setTimeout(flush, 50); }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  });
  window.setAttendanceLang = setLang;
})();
