/* قراءة ملف كشف الطلاب: PDF أو Excel أو Word أو CSV/TXT/JSON.
   المكتبات بتتحمّل من CDN وقت الحاجة بس، عشان الصفحة ما تتقلش.
   النتيجة دايمًا قائمة {name, uid, group}، والمعاينة قبل الاستيراد
   مسؤولية الصفحة: الطالب ما يدخلش الكشف غير بضغطة الاستيراد. */
(function () {
  "use strict";

  var ACCEPT = {
    auto: ".pdf,.xlsx,.xls,.docx,.doc,.csv,.txt,.json,application/pdf,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword,text/csv,text/plain,application/json",
    pdf: ".pdf,application/pdf",
    excel: ".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel",
    word: ".docx,.doc,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword",
    csv: ".csv,.txt,.json,text/csv,text/plain,application/json"
  };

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

  /* صفوف جدول (Excel/Word/CSV): بنتعرف على العناوين الأول لو موجودة،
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
      name = name.replace(/^(?:الاسم|اسم الطالب)\s*[:：]\s*/, "").trim();
      if (uid && name && /[A-Za-z؀-ۿ]/.test(name))
        out.push({ name: name, uid: uid, group: group || currentGroup || "" });
    });
    return out;
  }

  function splitCsvLine(line) {
    var out = [], cur = "", q = false;
    for (var i = 0; i < line.length; i++) {
      var c = line[i];
      if (q) {
        if (c === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; }
        else cur += c;
      } else if (c === '"') q = true;
      else if (c === "," || c === ";" || c === "\t") { out.push(cur); cur = ""; }
      else cur += c;
    }
    out.push(cur);
    return out;
  }

  function parseText(text) {
    var t = normalizeDigits(text).replace(/^\uFEFF/, "").trim();
    if (!t) return [];
    if (t[0] === "[") {
      return JSON.parse(t).map(function (x) {
        return { name: x.name || "", uid: cleanCell(x.uid || x.id || ""),
          faculty: x.faculty, department: x.department, cohort: x.cohort,
          group: groupLetter(x.group) || cleanCell(x.group || "") };
      }).filter(function (x) { return x.name && isUid(x.uid); });
    }
    var rows = t.split(/\r?\n/).map(function (line) {
      if (/[,;\t]/.test(line)) return splitCsvLine(line);
      return line.trim().split(/\s{2,}|\s*\|\s*/);
    });
    var list = parseRows(rows);
    if (list.length) return list;
    /* سطور حرة (Word من غير جدول): الرقم والاسم في نفس السطر */
    var out = [], currentGroup = "";
    t.split(/\r?\n/).forEach(function (line) {
      var s = line.trim();
      if (!s) return;
      var marker = s.match(/^(?:مجموعة|جروب|GROUP)\s*([1-8A-Ha-h])\s*[:：]?$/i);
      if (marker) { currentGroup = groupLetter(marker[1]) || currentGroup; return; }
      var uid = (s.match(/\d{4,12}/) || [""])[0];
      if (!uid) return;
      var gm = s.match(/(?:مجموعة|جروب|GROUP)\s*([1-8A-Ha-h])\b/i);
      var name = s.replace(uid, " ")
        .replace(/(?:مجموعة|جروب|GROUP)\s*[1-8A-Ha-h]\b/gi, " ")
        .replace(/^\s*\d{1,3}\s*[-.)]?\s*/, " ")
        .replace(/[,;\t|]/g, " ").replace(/\s+/g, " ").trim();
      if (name && /[A-Za-z؀-ۿ]/.test(name))
        out.push({ name: name, uid: uid,
          group: (gm ? groupLetter(gm[1]) : "") || currentGroup || "" });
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
      if (marker) { currentGroup = groupLetter(marker[1]) || currentGroup; return; }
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
          if (!group && /^[1-8]$/.test(tok)) { group = groupLetter(tok); return false; }
          return false;
        }
        return true;
      });
      var name = tokens.join(" ").trim();
      /* طبقة نص بعض PDF بتطلع الاسم معكوس الحروف (دمحا بدل احمد):
         بنرجّعه صح قبل ما يدخل الكشف. */
      if (/(دمحا|دمحم|دملم|ملمد|ملمود|نيسح|ميهاربا)/.test(name))
        name = Array.from(name).reverse().join("").replace(/\s+/g, " ").trim();
      if (name && /[A-Za-z؀-ۿ]/.test(name))
        out.push({ name: name, uid: uid, group: group || currentGroup || "" });
    });
    return out;
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var el = document.createElement("script");
      el.src = src;
      el.onload = resolve;
      el.onerror = function () { reject(new Error("load")); };
      document.head.appendChild(el);
    });
  }

  function detectType(file, chosen) {
    if (chosen && chosen !== "auto") return chosen;
    var name = String((file && file.name) || "").toLowerCase();
    if (/\.pdf$/.test(name)) return "pdf";
    if (/\.(xlsx|xls)$/.test(name)) return "excel";
    if (/\.docx?$/.test(name)) return "word";
    return "csv";
  }

  async function parseExcel(file) {
    if (!window.XLSX)
      await loadScript("https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js");
    var wb = window.XLSX.read(await file.arrayBuffer(), { type: "array" });
    var rows = [];
    wb.SheetNames.forEach(function (sn) {
      window.XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, raw: true, defval: "" })
        .forEach(function (r) { rows.push(r); });
    });
    return parseRows(rows);
  }

  async function parseWord(file) {
    var name = String(file.name || "").toLowerCase();
    if (/\.docx$/.test(name)) {
      if (!window.mammoth)
        await loadScript("https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js");
      var res = await window.mammoth.convertToHtml({ arrayBuffer: await file.arrayBuffer() });
      var doc = new DOMParser().parseFromString(res.value || "", "text/html");
      var rows = [];
      doc.querySelectorAll("table tr").forEach(function (tr) {
        rows.push(Array.prototype.map.call(tr.querySelectorAll("td,th"),
          function (td) { return td.textContent; }));
      });
      var list = parseRows(rows);
      if (list.length) return list;
      return parseText(doc.body ? doc.body.innerText : "");
    }
    /* .doc القديم: بنطلع النصوص المقروءة منه على قد ما نقدر */
    var buf = new Uint8Array(await file.arrayBuffer());
    var text = "";
    try { text = new TextDecoder("utf-16le").decode(buf); } catch (e) { text = ""; }
    var runs = text.match(/[؀-ۿA-Za-z0-9][؀-ۿA-Za-z0-9 \t,;|.\-]{3,}/g) || [];
    return parseText(runs.join("\n"));
  }

  async function parsePdf(file) {
    if (!window.pdfjsLib)
      await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    var pdf = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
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
        });
    }
    return parsePdfLines(lines);
  }

  async function parseFile(file, chosenType) {
    var type = detectType(file, chosenType);
    var list;
    if (type === "pdf") list = await parsePdf(file);
    else if (type === "excel") list = await parseExcel(file);
    else if (type === "word") list = await parseWord(file);
    else list = parseText(await file.text());
    list = list || [];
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
      text += " تنبيه: أسماء الـPDF طالعة مشوّشة من طبقة النص، فالأحسن ترفع نفس الكشف Excel أو Word أو CSV عشان الأسماء تدخل صح.";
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

  var api = { ACCEPT: ACCEPT, parseFile: parseFile, parseText: parseText,
    parseRows: parseRows, parsePdfLines: parsePdfLines,
    previewText: previewText, bindTypeSelect: bindTypeSelect,
    detectType: detectType, normalizeDigits: normalizeDigits };
  if (typeof window !== "undefined") window.RosterImport = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
