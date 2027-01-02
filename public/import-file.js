/* قراءة ملف كشف الطلاب: PDF أو Excel بس.
   المكتبات بتتحمّل من CDN وقت الحاجة بس، عشان الصفحة ما تتقلش.
   النتيجة دايمًا قائمة {name, uid, group}، والمعاينة قبل الاستيراد
   مسؤولية الصفحة: الطالب ما يدخلش الكشف غير بضغطة الاستيراد. */
(function () {
  "use strict";

  var ACCEPT = {
    auto: ".pdf,.xlsx,.xls,application/pdf,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel",
    pdf: ".pdf,application/pdf",
    excel: ".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
  };

  /* حدود أمان الاستيراد: ملف كشف حقيقي أصغر من كده بكتير،
     والحد بيمنع ملف ضخم أو مضغوط يجمّد الصفحة وقت القراءة. */
  var LIMITS = {
    maxBytes: 5 * 1024 * 1024,
    maxSheets: 10,
    maxRows: 5000,
    maxPages: 50,
    maxLines: 20000,
    maxStudents: 3000,
    maxNameLength: 120
  };
  var SRI = {
    sheetjs: "sha384-EnyY0/GSHQGSxSgMwaIPzSESbqoOLSexfnSMN2AP+39Ckmn92stwABZynq1JyzdT",
    pdfjs: "sha512-q+4liFwdPC/bNdhUpZx6aXDx/h77yEQtn4I1slHydcbZK34nLaR3cAeYSJshoxIOq3mjEf7xJE8YWIUHMn+oCQ==",
    pdfWorker: "sha384-SnzOobpRMLXZ52iJvZm/C0fYw0OQemTXzTjIsdsfMcrCtCEe9qgzxTd3RSklO5x2"
  };
  function limitError(text) { return new Error(text); }
  function checkFileSize(file) {
    if (!file || !file.size) throw limitError("الملف فاضي. اختار ملف PDF أو Excel فيه كشف الطلاب.");
    if (file.size > LIMITS.maxBytes)
      throw limitError("الملف أكبر من 5 ميجا. كشف الطلاب الحقيقي أصغر من كده، قسّم الملف أو اختار ملف الكشف بس.");
  }
  function cleanName(name) {
    return String(name || "").replace(/[<>\u0000-\u001f\u007f]/g, " ")
      .replace(/\s+/g, " ").trim().slice(0, LIMITS.maxNameLength).trim();
  }

  function normalizeDigits(s) {
    /* NFKC بيحوّل حروف العرض العربية (ﺃﺣﻤﺪ) اللي بتطلع من طبقة نص
       ملفات PDF المولّدة لحروف عادية (أحمد)، وإلا فحص الاسم بيرفضها
       والملف يطلع «مفيهوش طلاب» رغم إن الأسماء والأرقام موجودة. */
    return String(s == null ? "" : s).normalize("NFKC")
      .replace(/[٠-٩]/g, function (c) { return String(c.charCodeAt(0) - 0x660); })
      .replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 0x6f0); })
      .replace(/[‎‏‪-‮⁦-⁩﻿]/g, "");
  }
  function cleanCell(v) {
    if (v == null) return "";
    if (typeof v === "number") return Number.isInteger(v) ? String(v) : String(v);
    return normalizeDigits(v).trim()
      .replace(/^="(\d+)"$/, "$1").replace(/^'(\d+)$/, "$1")
      .replace(/\s+/g, " ");
  }
  function groupLetter(v) {
    var s = cleanCell(v).toUpperCase();
    var m = s.match(/^(?:مجموعة|جروب|GROUP)?\s*([A-H])$/);
    if (m) return m[1];
    m = s.match(/^(?:مجموعة|جروب|GROUP)\s*([1-8])$/);
    if (m) return "ABCDEFGH"[+m[1] - 1];
    if (/^[1-8]$/.test(s)) return "ABCDEFGH"[+s - 1];
    return "";
  }
  function isUid(s) { return /^\d{4,12}$/.test(s); }

  /* صفوف جدول Excel: بنتعرف على العناوين الأول لو موجودة،
     فعمود المجموعة الرقمي (1/2/3) ما يتلخبطش مع عمود المسلسل (م). */
  function parseRows(rows) {
    var out = [], cols = null, currentGroup = "";
    (rows || []).forEach(function (row) {
      var cells = (row || []).map(cleanCell);
      if (!cells.some(Boolean)) return;
      var joined = cells.join(" ");
      var marker = joined.match(/^(?:مجموعة|جروب|GROUP)\s*([1-8A-Ha-h])\s*[:：]?$/);
      if (marker && cells.filter(Boolean).length === 1) {
        currentGroup = groupLetter(marker[1]) || currentGroup;
        return;
      }
      if (!cols && !cells.some(isUid) &&
          /(الرقم|رقم الطالب|الكود|الاسم|اسم الطالب|المجموعة|الجروب|\bname\b|\bid\b|\bgroup\b)/i.test(joined)) {
        cols = { uid: -1, name: -1, group: -1 };
        cells.forEach(function (c, i) {
          if (cols.uid < 0 && /(الرقم|رقم الطالب|الكود|الرقم الجامعي|\bid\b|\buid\b|code)/i.test(c)) cols.uid = i;
          else if (cols.name < 0 && /(الاسم|اسم الطالب|\bname\b)/i.test(c)) cols.name = i;
          else if (cols.group < 0 && /(المجموعة|الجروب|\bgroup\b)/i.test(c)) cols.group = i;
        });
        if (cols.uid < 0 && cols.name < 0) cols = null;
        return;
      }
      var uid = "", name = "", group = "";
      if (cols && cols.uid >= 0 && isUid(cells[cols.uid] || "")) {
        uid = cells[cols.uid];
        name = cols.name >= 0 ? (cells[cols.name] || "") : "";
        group = cols.group >= 0 ? groupLetter(cells[cols.group]) : "";
        if (!name) {
          name = cells.filter(function (c, i) {
            return c && i !== cols.uid && i !== cols.group && !isUid(c) && !/^\d{1,3}$/.test(c);
          }).sort(function (a, b) { return b.length - a.length; })[0] || "";
        }
      } else {
        uid = cells.filter(isUid)[0] || "";
        if (!uid) return;
        var rest = cells.filter(function (c) { return c && c !== uid; });
        var letterCell = rest.filter(function (c) { return /^[A-Ha-h]$/.test(c); })[0];
        group = letterCell ? letterCell.toUpperCase() : "";
        name = rest.filter(function (c) {
          return c !== letterCell && !/^\d{1,3}$/.test(c) &&
            !/^(?:مجموعة|جروب|GROUP)\s*[1-8A-Ha-h]$/i.test(c);
        }).sort(function (a, b) { return b.length - a.length; })[0] || "";
        if (!group) {
          var gm = rest.map(function (c) {
            var m = c.match(/^(?:مجموعة|جروب|GROUP)\s*([1-8])$/i);
            return m ? groupLetter(m[1]) : "";
          }).filter(Boolean)[0];
          group = gm || "";
        }
      }
      name = cleanName(name.replace(/^(?:الاسم|اسم الطالب)\s*[:：]\s*/, ""));
      if (uid && name && /[A-Za-z؀-ۿ]/.test(name))
        out.push({ name: name, uid: uid, group: group || currentGroup || "" });
    });
    return out;
  }



  /* سطور PDF: كل سطر فيه المسلسل والرقم والاسم، والمجموعة ممكن تكون
     عنوان قسم (مجموعة 1) أو عمود. الاسم الملفوف على سطرين بيتلحق
     بالطالب اللي قبله. */
  function parsePdfLines(lines) {
    var out = [], currentGroup = "", expectedSerial = 1;
    (lines || []).forEach(function (raw) {
      var s = normalizeDigits(raw).replace(/\s+/g, " ").trim();
      if (!s) return;
      var marker = s.match(/^(?:مجموعة|جروب|GROUP)\s*([1-8A-Ha-h])\s*[:：]?$/i);
      if (marker) {
        currentGroup = groupLetter(marker[1]) || currentGroup;
        // الترقيم بيبدأ من 1 تاني مع كل مجموعة، فالمسلسل يتصفّر هنا
        // وإلا أول طالب في مجموعة 2 (مسلسله 1) يتحسب جروب A.
        expectedSerial = 1;
        return;
      }
      if (/^(م|مسلسل|الاسم|اسم الطالب|الرقم|رقم الطالب|المجموعة|الجروب|المستوى|المستوي)\b/.test(s) &&
          !/\d{4,12}/.test(s)) return;
      var uid = (s.match(/\d{4,12}/) || [""])[0];
      if (!uid) {
        /* تكملة اسم ملفوف: سطر عربي من غير رقم بعد طالب */
        if (out.length && /[؀-ۿ]/.test(s) && s.length <= 40 &&
            !/(جامعة|كلية|قسم|كشف|قائمة|طلاب)/.test(s))
          out[out.length - 1].name += " " + s;
        return;
      }
      var gm = s.match(/(?:مجموعة|جروب|GROUP)\s*([1-8A-Ha-h])\b/i);
      var tokens = s.replace(uid, " ").split(/\s+/).filter(Boolean);
      var group = gm ? groupLetter(gm[1]) : "";
      tokens = tokens.filter(function (tok) {
        if (/^(?:مجموعة|جروب|GROUP)$/i.test(tok)) return false;
        if (gm && tok === gm[1]) return false;
        if (/^[A-Ha-h]$/.test(tok) && !group) { group = tok.toUpperCase(); return false; }
        if (/^\d{1,3}$/.test(tok)) {
          if (+tok === expectedSerial) { expectedSerial++; return false; }
          // رقم لوحده يبقى جروب بس لو مفيش عنوان مجموعة شغال؛
          // طول ما احنا جوه قسم مجموعة، الرقم الصغير مسلسل مش جروب.
          if (!group && !currentGroup && /^[1-8]$/.test(tok)) { group = groupLetter(tok); return false; }
          return false;
        }
        return true;
      });
      var name = tokens.join(" ").trim();
      /* طبقة نص بعض PDF بتطلع الاسم معكوس الحروف (دمحا بدل احمد):
         بنرجّعه صح قبل ما يدخل الكشف. */
      if (/(دمحا|دمحم|دملم|ملمد|ملمود|نيسح|ميهاربا)/.test(name))
        name = Array.from(name).reverse().join("").replace(/\s+/g, " ").trim();
      name = cleanName(name);
      if (name && /[A-Za-z؀-ۿ]/.test(name))
        out.push({ name: name, uid: uid, group: group || currentGroup || "" });
    });
    return out;
  }

  function loadScript(src, integrity) {
    return new Promise(function (resolve, reject) {
      var el = document.createElement("script");
      if (integrity) {
        el.integrity = integrity;
        el.crossOrigin = "anonymous";
        el.referrerPolicy = "no-referrer";
      }
      el.src = src;
      el.onload = resolve;
      el.onerror = function () { reject(new Error("load")); };
      document.head.appendChild(el);
    });
  }
  /* Worker الـPDF ما بيقبلش integrity كسمة، فبنجيبه بـfetch
     بنفس البصمة ونشغّله من Blob بعد ما المتصفح يتحقق منه. */
  var pdfWorkerUrl = "";
  async function verifiedPdfWorkerUrl() {
    if (pdfWorkerUrl) return pdfWorkerUrl;
    var res = await fetch(
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js",
      { integrity: SRI.pdfWorker, credentials: "omit", referrerPolicy: "no-referrer" });
    if (!res.ok) throw new Error("load");
    pdfWorkerUrl = URL.createObjectURL(await res.blob());
    return pdfWorkerUrl;
  }

  function detectType(file, chosen) {
    if (chosen && chosen !== "auto") return chosen;
    var name = String((file && file.name) || "").toLowerCase();
    if (/\.pdf$/.test(name)) return "pdf";
    if (/\.(xlsx|xls)$/.test(name)) return "excel";
    return "";
  }

  async function parseExcel(file) {
    checkFileSize(file);
    if (!window.XLSX)
      await loadScript("https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js", SRI.sheetjs);
    var wb = window.XLSX.read(await file.arrayBuffer(), { type: "array" });
    if (!wb.SheetNames || wb.SheetNames.length > LIMITS.maxSheets)
      throw limitError("ملف Excel فيه أوراق كتير. اختار ملف فيه كشف الطلاب بس.");
    var rows = [];
    wb.SheetNames.forEach(function (sn) {
      window.XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, raw: true, defval: "" })
        .forEach(function (r) {
          rows.push(r);
          if (rows.length > LIMITS.maxRows)
            throw limitError("ملف Excel فيه صفوف أكتر من " + LIMITS.maxRows + ". قسّم الكشف على ملفات أصغر.");
        });
    });
    return parseRows(rows);
  }


  async function parsePdf(file) {
    checkFileSize(file);
    if (!window.pdfjsLib)
      await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", SRI.pdfjs);
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = await verifiedPdfWorkerUrl();
    var pdf = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
    if (pdf.numPages > LIMITS.maxPages)
      throw limitError("ملف PDF فيه صفحات أكتر من " + LIMITS.maxPages + ". اختار ملف كشف الطلاب بس أو قسّمه.");
    var lines = [];
    for (var p = 1; p <= pdf.numPages; p++) {
      var page = await pdf.getPage(p);
      var tc = await page.getTextContent();
      var byY = {};
      tc.items.forEach(function (it) {
        if (!it.str || !it.str.trim()) return;
        var y = Math.round(it.transform[5] / 4) * 4;
        (byY[y] = byY[y] || []).push({ x: it.transform[4], s: it.str });
      });
      Object.keys(byY).map(Number).sort(function (a, b) { return b - a; })
        .forEach(function (y) {
          lines.push(byY[y].sort(function (a, b) { return b.x - a.x; })
            .map(function (i) { return i.s; }).join(" "));
          if (lines.length > LIMITS.maxLines)
            throw limitError("ملف PDF كبير على القراءة. قسّم الكشف على ملفات أصغر.");
        });
    }
    return parsePdfLines(lines);
  }

  async function parseFile(file, chosenType) {
    checkFileSize(file);
    var type = detectType(file, chosenType);
    var list;
    if (type === "pdf") list = await parsePdf(file);
    else if (type === "excel") list = await parseExcel(file);
    else throw new Error("unsupported-file-type");
    list = list || [];
    if (list.length > LIMITS.maxStudents)
      throw limitError("الملف فيه طلاب أكتر من " + LIMITS.maxStudents + ". قسّم الكشف على ملفات أصغر.");
    /* طبقة نص بعض ملفات PDF بتطلع الأسماء مشوّشة؛ بنحذّر في المعاينة
       بدل ما ندخل أسماء غلط الكشف من غير ما حد ياخد باله. */
    var garbled = list.filter(function (x) {
      return /(دملم|دملح|ملمد|حلام|ملمود)/.test(x.name);
    }).length;
    list.garbledNames = list.length > 0 && garbled / list.length > 0.2;
    list.fileType = type;
    return list;
  }

  function previewText(list) {
    var groups = {};
    list.forEach(function (x) {
      var g = x.group || "من غير جروب";
      groups[g] = (groups[g] || 0) + 1;
    });
    var bits = Object.keys(groups).sort().map(function (g) {
      return g + ": " + groups[g];
    }).join(" · ");
    var first = list.slice(0, 3).map(function (x) { return x.name; }).join("، ");
    var text = "الملف فيه " + list.length + " طالب (" + bits + "). أول أسماء: " +
      first + ". راجع الأسماء، وبعدين اضغط (استيراد الطلاب من الملف) عشان يضافوا.";
    if (list.garbledNames)
      text += " تنبيه: أسماء الـPDF طالعة مشوّشة من طبقة النص، فالأحسن ترفع نفس الكشف Excel عشان الأسماء تدخل صح.";
    return text;
  }

  /* سهم نوع الملف جنب اختيار الملف: تغييره بيظبط الامتدادات
     المسموحة ويمسح أي ملف مختار، عشان ما يحصلش لخبطة. */
  function bindTypeSelect(selectId, fileId, onClear) {
    var sel = document.getElementById(selectId);
    var input = document.getElementById(fileId);
    if (!sel || !input) return;
    function apply() { input.accept = ACCEPT[sel.value] || ACCEPT.auto; }
    sel.addEventListener("change", function () {
      apply();
      input.value = "";
      if (onClear) onClear();
    });
    apply();
  }

  var api = { ACCEPT: ACCEPT, parseFile: parseFile,
    parseRows: parseRows, parsePdfLines: parsePdfLines,
    previewText: previewText, bindTypeSelect: bindTypeSelect, LIMITS: LIMITS, SRI: SRI, checkFileSize: checkFileSize, cleanName: cleanName,
    detectType: detectType, normalizeDigits: normalizeDigits };
  if (typeof window !== "undefined") window.RosterImport = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
