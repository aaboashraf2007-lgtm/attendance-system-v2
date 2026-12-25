// الدخول بالبصمة (WebAuthn / Passkey) بدل كلمة المرور كل مرة.
//
// الموقع ثابت (GitHub Pages) ومفيش سيرفر يتحقق من توقيع البصمة ويدّي جلسة Firebase،
// فبنستخدم امتداد PRF: البصمة بتطلّع مفتاح على الجهاز نفسه، بنشفّر بيه كلمة المرور
// ونحفظ النسخة المشفرة بس في المتصفح. وقت الدخول البصمة تفك التشفير وندخل عادي.
// كلمة المرور نفسها مش بتتحفظ مكشوفة، ومش بتطلع برا الجهاز.
// لو الجهاز/المتصفح مش بيدعم PRF، بنرجع لوضع "فتح الجلسة": البصمة تفتح الجلسة
// الموجودة أصلًا، ولو الجلسة خلصت الدكتور يدخل بكلمة المرور مرة واحدة.
// في كل الحالات كلمة المرور موجودة كبديل.
(function () {
  "use strict";
  var STORE_KEY = "att_passkey_v1";
  var FLAG_KEY = "att_passkey_enroll";
  var cfg = null; // { auth, loginWith(email, passOrNull), showMsg(text, ok) }

  /* ===== أدوات صغيرة ===== */
  function b64u(buf) {
    var bytes = new Uint8Array(buf), s = "";
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function unb64u(str) {
    var s = String(str).replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    var bin = atob(s), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes.buffer;
  }
  function rand(n) { var a = new Uint8Array(n); crypto.getRandomValues(a); return a; }
  function enc(s) { return new TextEncoder().encode(s); }
  function dec(buf) { return new TextDecoder().decode(buf); }

  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return null;
      var d = JSON.parse(raw);
      return d && d.email && d.credId ? d : null;
    } catch (e) { return null; }
  }
  function save(d) { try { localStorage.setItem(STORE_KEY, JSON.stringify(d)); } catch (e) {} }
  function clearSaved() { try { localStorage.removeItem(STORE_KEY); } catch (e) {} }

  function supported() {
    return !!(window.isSecureContext && window.PublicKeyCredential &&
      navigator.credentials && navigator.credentials.create && navigator.credentials.get &&
      location.hostname);
  }
  function platformAvailable() {
    if (!supported() || !PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable)
      return Promise.resolve(supported());
    return PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()
      .catch(function () { return false; });
  }

  /* ===== تشفير كلمة المرور بمفتاح البصمة (PRF) ===== */
  async function deriveKey(prfOut, hkdfSalt) {
    var base = await crypto.subtle.importKey("raw", prfOut, "HKDF", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "HKDF", hash: "SHA-256", salt: hkdfSalt, info: enc("att-passkey-v1") },
      base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  async function encryptPass(prfOut, hkdfSalt, pass) {
    var key = await deriveKey(prfOut, hkdfSalt);
    var iv = rand(12);
    var data = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, key, enc(pass));
    return { iv: b64u(iv), data: b64u(data) };
  }
  async function decryptPass(prfOut, saved) {
    var key = await deriveKey(prfOut, unb64u(saved.hkdfSalt));
    var plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: unb64u(saved.iv) }, key, unb64u(saved.data));
    return dec(plain);
  }
  function prfFrom(cred) {
    try {
      var ext = cred.getClientExtensionResults();
      var r = ext && ext.prf && ext.prf.results;
      return r && r.first ? r.first : null;
    } catch (e) { return null; }
  }

  /* ===== تسجيل بصمة جديدة ===== */
  // بيرجع { saved, needConfirm } — needConfirm يعني لسه محتاجين لمسة بصمة تانية
  // عشان نطلّع مفتاح PRF ونشفّر كلمة المرور.
  async function createCredential(email) {
    var salt = rand(32);
    var userId = await crypto.subtle.digest("SHA-256", enc(email.toLowerCase()));
    var cred = await navigator.credentials.create({
      publicKey: {
        challenge: rand(32),
        rp: { name: "نظام حضور جامعة دمنهور الأهلية", id: location.hostname },
        user: { id: userId, name: email, displayName: email },
        pubKeyCredParams: [
          { type: "public-key", alg: -7 },   // ES256
          { type: "public-key", alg: -257 }, // RS256
        ],
        authenticatorSelection: {
          authenticatorAttachment: "platform",
          residentKey: "preferred",
          userVerification: "required",
        },
        attestation: "none",
        timeout: 60000,
        extensions: { prf: { eval: { first: salt } } },
      },
    });
    if (!cred) throw new Error("no-credential");
    return {
      credId: b64u(cred.rawId),
      salt: salt,
      prfOut: prfFrom(cred),
    };
  }

  async function assertCredential(saved, withPrf) {
    var opts = {
      challenge: rand(32),
      rpId: location.hostname,
      allowCredentials: [{ type: "public-key", id: unb64u(saved.credId) }],
      userVerification: "required",
      timeout: 60000,
    };
    if (withPrf) opts.extensions = { prf: { eval: { first: unb64u(saved.salt) } } };
    var cred = await navigator.credentials.get({ publicKey: opts });
    if (!cred) throw new Error("no-assertion");
    return cred;
  }

  async function finishEnroll(email, pass, created, prfOut) {
    var saved = {
      v: 1, email: email, credId: created.credId,
      salt: b64u(created.salt), mode: "session", at: Date.now(),
    };
    if (prfOut) {
      var hkdfSalt = rand(16);
      var sealed = await encryptPass(prfOut, hkdfSalt, pass);
      saved.mode = "prf";
      saved.hkdfSalt = b64u(hkdfSalt);
      saved.iv = sealed.iv;
      saved.data = sealed.data;
    }
    save(saved);
    return saved;
  }

  /* ===== واجهة صفحة الدخول ===== */
  var FINGER_SVG =
    '<svg class="passkey-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">' +
    '<path d="M12 11a3 3 0 0 1 3 3c0 2.5-.5 4.5-1 6"/><path d="M9 14c0 3-.3 5-1 7"/>' +
    '<path d="M12 8a6 6 0 0 1 6 6c0 2-.2 4-.6 6"/><path d="M6.3 10.5A6 6 0 0 1 12 8"/>' +
    '<path d="M6 14c0 2.5-.2 4.5-.8 6.5"/><path d="M12 5a9 9 0 0 1 9 9c0 1.5-.1 3-.3 4.5"/>' +
    '<path d="M3.6 8.5A9 9 0 0 1 12 5"/><path d="M3 14c0 1.8-.1 3.4-.4 5"/></svg>';

  function el(html) {
    var d = document.createElement("div");
    d.innerHTML = html;
    return d.firstElementChild;
  }

  function renderBox() {
    var slot = document.getElementById("passkeySlot");
    var oldRemove = document.getElementById("passkeyRemoveBtn");
    if (oldRemove) oldRemove.remove();
    if (!slot || !cfg) return;
    slot.innerHTML = "";
    platformAvailable().then(function (ok) {
      if (!ok) { slot.innerHTML = ""; return; }
      var saved = load();
      if (saved) {
        var btn = el('<button type="button" class="passkey-field-btn" id="passkeyLoginBtn" ' +
          'title="الدخول بالبصمة" aria-label="الدخول بالبصمة">' +
          FINGER_SVG + '<span class="passkey-sr">الدخول بالبصمة</span></button>');
        var remove = el('<button type="button" class="passkey-remove" id="passkeyRemoveBtn">إلغاء البصمة من الجهاز ده</button>');
        btn.onclick = function () { fingerprintLogin(btn); };
        remove.onclick = function () {
          if (confirm("تلغي الدخول بالبصمة من الجهاز ده؟ هتدخل بكلمة المرور بعد كده.")) {
            clearSaved(); renderBox();
          }
        };
        slot.appendChild(btn);
        var field = slot.closest(".login-field");
        if (field && field.parentNode) field.parentNode.insertBefore(remove, field.nextSibling);
        var emailInput = document.getElementById("loginEmail");
        if (emailInput && !emailInput.value) emailInput.value = saved.email;
      } else {
        var enable = el('<button type="button" class="passkey-field-btn passkey-field-btn-ghost" id="passkeyEnableBtn" ' +
          'title="فعّل الدخول بالبصمة" aria-label="فعّل الدخول بالبصمة">' +
          FINGER_SVG + '<span class="passkey-sr">فعّل الدخول بالبصمة</span></button>');
        enable.onclick = function () {
          try { sessionStorage.setItem(FLAG_KEY, "1"); } catch (e) {}
          cfg.showMsg("ادخل بالإيميل وكلمة المرور مرة واحدة، وبعدها هنفعّل البصمة على الجهاز ده.", true);
          var emailInput = document.getElementById("loginEmail");
          if (emailInput) emailInput.focus();
        };
        slot.appendChild(enable);
      }
    });
  }

  async function fingerprintLogin(btn) {
    var saved = load();
    if (!saved || btn.disabled) return;
    btn.disabled = true;
    var label = btn.querySelector("span");
    var oldText = label.textContent;
    label.textContent = "حط صباعك على البصمة…";
    try {
      var cred = await assertCredential(saved, saved.mode === "prf");
      if (saved.mode === "prf") {
        var prfOut = prfFrom(cred);
        if (!prfOut) throw new Error("prf-missing");
        var pass = await decryptPass(prfOut, saved);
        var ok = await cfg.loginWith(saved.email, pass, true);
        if (!ok) {
          // كلمة المرور اتغيرت غالبًا: نخلي التفعيل يتعرض تاني بعد الدخول اليدوي
          try { sessionStorage.setItem(FLAG_KEY, "1"); } catch (e) {}
          cfg.showMsg("البصمة اشتغلت، بس كلمة المرور شكلها اتغيرت. ادخل بكلمة المرور الجديدة مرة واحدة وهنحدّث البصمة.");
        }
      } else {
        var user = cfg.auth && cfg.auth.currentUser;
        if (!user || (user.email || "").toLowerCase() !== saved.email.toLowerCase()) {
          cfg.showMsg("جلستك خلصت. ادخل بكلمة المرور مرة واحدة، وبعدها البصمة هتفتح على طول.");
          var passInput = document.getElementById("loginPass");
          if (passInput) passInput.focus();
          return;
        }
        await cfg.loginWith(saved.email, null, true);
      }
    } catch (e) {
      var name = (e && e.name) || "";
      cfg.showMsg(name === "NotAllowedError"
        ? "البصمة ما اتأكدتش. جرب تاني أو ادخل بكلمة المرور."
        : "الدخول بالبصمة ما نفعش على الجهاز ده. ادخل بكلمة المرور.");
    } finally {
      btn.disabled = false;
      label.textContent = oldText;
    }
  }

  /* ===== شاشة التفعيل بعد دخول ناجح بكلمة المرور ===== */
  function afterPasswordLogin(email, pass) {
    var flagged = false;
    try { flagged = sessionStorage.getItem(FLAG_KEY) === "1"; } catch (e) {}
    if (!flagged || !supported()) return Promise.resolve();
    var saved = load();
    if (saved && saved.email.toLowerCase() === email.toLowerCase() && saved.mode === "prf") {
      try { sessionStorage.removeItem(FLAG_KEY); } catch (e) {}
      return Promise.resolve();
    }
    return new Promise(function (resolve) {
      var overlay = el(
        '<div class="passkey-overlay" role="dialog" aria-modal="true" aria-label="تفعيل الدخول بالبصمة">' +
        '<div class="passkey-card">' + FINGER_SVG +
        '<h2>فعّل الدخول بالبصمة</h2>' +
        '<p>بعد كده هتدخل بصباعك على طول، من غير ما تكتب كلمة المرور كل مرة. كلمة المرور هتفضل موجودة كبديل.</p>' +
        '<p class="passkey-msg" role="alert" aria-live="polite"></p>' +
        '<button type="button" class="login-btn" id="passkeyEnrollBtn">تفعيل بالبصمة</button>' +
        '<button type="button" class="passkey-skip" id="passkeySkipBtn">تخطي دلوقتي</button>' +
        "</div></div>");
      document.body.appendChild(overlay);
      var enrollBtn = overlay.querySelector("#passkeyEnrollBtn");
      var skipBtn = overlay.querySelector("#passkeySkipBtn");
      var msg = overlay.querySelector(".passkey-msg");
      var created = null;
      function done() {
        try { sessionStorage.removeItem(FLAG_KEY); } catch (e) {}
        overlay.remove();
        resolve();
      }
      skipBtn.onclick = done;
      enrollBtn.onclick = async function () {
        if (enrollBtn.disabled) return;
        enrollBtn.disabled = true;
        msg.textContent = "";
        try {
          if (!created) {
            enrollBtn.textContent = "حط صباعك على البصمة…";
            created = await createCredential(email);
            if (!created.prfOut) {
              // لمسة تانية عشان مفتاح PRF
              enrollBtn.textContent = "أكد بالبصمة مرة كمان";
              msg.textContent = "اضغط الزرار وحط صباعك تاني عشان نكمل التفعيل.";
              enrollBtn.disabled = false;
              return;
            }
          } else {
            enrollBtn.textContent = "حط صباعك على البصمة…";
            var draft = { credId: created.credId, salt: b64u(created.salt) };
            var cred = await assertCredential(draft, true);
            created.prfOut = prfFrom(cred);
          }
          await finishEnroll(email, pass, created, created.prfOut);
          enrollBtn.textContent = "اتفعّلت البصمة ✅";
          msg.textContent = created.prfOut
            ? "من المرة الجاية ادخل بصباعك على طول."
            : "من المرة الجاية البصمة هتفتح جلستك على طول.";
          setTimeout(done, 900);
        } catch (e) {
          created = null;
          enrollBtn.disabled = false;
          enrollBtn.textContent = "تفعيل بالبصمة";
          msg.textContent = (e && e.name) === "NotAllowedError"
            ? "البصمة ما اتأكدتش. جرب تاني أو تخطي وادخل بكلمة المرور عادي."
            : "التفعيل ما نفعش على الجهاز ده. تقدر تخطي وتدخل بكلمة المرور عادي.";
        }
      };
      enrollBtn.focus();
    });
  }

  window.AttPasskey = {
    init: function (options) {
      cfg = options;
      renderBox();
    },
    afterPasswordLogin: afterPasswordLogin,
    enrolledEmail: function () { var s = load(); return s ? s.email : null; },
  };
})();
