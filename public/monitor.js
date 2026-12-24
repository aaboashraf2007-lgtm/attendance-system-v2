// مراقبة الأخطاء: أي خطأ في المتصفح يتبعت لـ Firestore (clientErrors)
// ويظهر للأدمن في لوحته. بيشتغل بس لو المستخدم مسجّل دخول
// (طالب مجهول / دكتور / أدمن) عشان القواعد تمنع السبام من برا.
(function () {
  var sent = 0, lastMsg = "", lastAt = 0;
  function logError(message) {
    try {
      if (typeof firebase === "undefined" || !firebase.apps.length) return;
      var user = firebase.auth().currentUser;
      if (!user) return;
      var msg = String(message || "خطأ غير معروف").slice(0, 300);
      var now = Date.now();
      if (msg === lastMsg && now - lastAt < 60000) return; // نفس الخطأ مرة في الدقيقة
      if (sent >= 10) return; // حد أقصى 10 أخطاء في فتح الصفحة الواحدة
      lastMsg = msg; lastAt = now; sent++;
      firebase.firestore().collection("clientErrors").add({
        message: msg,
        page: location.pathname.split("/").pop() || "index.html",
        ua: String(navigator.userAgent || "").slice(0, 200),
        uid: user.uid,
        at: firebase.firestore.FieldValue.serverTimestamp(),
      }).catch(function () {});
    } catch (e) {}
  }
  window.addEventListener("error", function (e) {
    logError((e.message || "خطأ") + (e.filename ? " @ " + e.filename.split("/").pop() + ":" + (e.lineno || "") : ""));
  });
  window.addEventListener("unhandledrejection", function (e) {
    var r = e.reason;
    logError("Promise: " + ((r && (r.message || r.code)) || r || "رفض غير معروف"));
  });
  window.logClientError = logError;
})();
