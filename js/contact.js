/* =========================================================
   سوقنا — سكربت صفحة اتصل بنا (contact.html)
   التحقق من صحة النموذج قبل الإرسال
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const success = document.getElementById("contactSuccess");

  // قواعد التحقق لكل حقل
  const rules = {
    name: function (v) { return v.length >= 3 ? "" : "الرجاء كتابة الاسم (3 أحرف على الأقل)"; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "الرجاء كتابة بريد إلكتروني صحيح"; },
    message: function (v) { return v.length >= 10 ? "" : "الرسالة قصيرة جداً (10 أحرف على الأقل)"; }
  };

  function validateField(name) {
    const field = form.elements[name];
    const message = rules[name](field.value.trim());
    field.classList.toggle("invalid", message !== "");
    document.getElementById(name + "Error").textContent = message;
    return message === "";
  }

  Object.keys(rules).forEach(function (name) {
    form.elements[name].addEventListener("blur", function () { validateField(name); });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const allValid = Object.keys(rules).map(validateField).every(Boolean);
    if (!allValid) return;
    // مشروع تجريبي: لا يتم إرسال الرسالة إلى خادم حقيقي
    success.hidden = false;
    success.textContent = "شكراً " + form.elements.name.value.trim() + "! استلمنا رسالتك وسنرد عليك قريباً.";
    form.reset();
  });
});
