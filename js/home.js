/* =========================================================
   سوقنا — سكربت صفحة الهبوط (index.html)
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  // 1) عرض أول أربعة منتجات كمنتجات مميزة
  renderProducts(document.getElementById("featuredGrid"), PRODUCTS.slice(0, 4));

  // 2) عدّاد الأرقام المتحركة في قسم الإحصائيات
  document.querySelectorAll("[data-count]").forEach(function (el) {
    const target = Number(el.dataset.count);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.textContent = target.toLocaleString("ar-SA"); return; }
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const timer = setInterval(function () {
      current = Math.min(target, current + step);
      el.textContent = current.toLocaleString("ar-SA");
      if (current === target) clearInterval(timer);
    }, 25);
  });

  // 3) عدّاد تنازلي لعرض اليوم (ينتهي عند منتصف الليل)
  function pad(n) { return String(n).padStart(2, "0"); }
  function tick() {
    const now = new Date();
    const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const left = Math.floor((end - now) / 1000);
    document.getElementById("tHours").textContent = pad(Math.floor(left / 3600));
    document.getElementById("tMinutes").textContent = pad(Math.floor((left % 3600) / 60));
    document.getElementById("tSeconds").textContent = pad(left % 60);
  }
  tick();
  setInterval(tick, 1000);

  // 4) نموذج النشرة البريدية
  const form = document.getElementById("newsletterForm");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    showToast("شكراً لاشتراكك في نشرة سوقنا!");
    form.reset();
  });
});
