/* =========================================================
   سوقنا — سكربت صفحة تفاصيل المنتج (product.html?id=1)
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  const box = document.getElementById("detailBox");
  const id = new URLSearchParams(window.location.search).get("id");
  const product = findProduct(id);

  // إذا كان رقم المنتج غير موجود
  if (!product) {
    box.innerHTML =
      '<div class="empty"><h3>المنتج غير موجود</h3>' +
      '<p class="muted">ربما تم حذف هذا المنتج أو أن الرابط غير صحيح.</p>' +
      '<a class="btn btn-primary" href="products.html">تصفّح المنتجات</a></div>';
    document.getElementById("relatedSection").hidden = true;
    return;
  }

  document.title = product.name + " | سوقنا";
  let qty = 1;

  // معرض الصور: إذا كان للمنتج أكثر من صورة تظهر صور مصغّرة أسفل الصورة الرئيسية
  const gallery = product.images && product.images.length ? product.images : [product.image];
  const thumbsHtml = gallery.length > 1
    ? '<div class="thumbs">' + gallery.map(function (src, i) {
        return '<button type="button" class="thumb' + (i === 0 ? " active" : "") + '" data-src="' + src +
          '" aria-label="صورة ' + (i + 1) + " من " + gallery.length + '" aria-pressed="' + (i === 0) + '">' +
          '<img src="' + src + '" alt="" width="120" height="120"></button>';
      }).join("") + "</div>"
    : "";

  box.innerHTML =
    '<p class="breadcrumb"><a href="index.html">الرئيسية</a> / <a href="products.html">المنتجات</a> / ' + product.name + "</p>" +
    '<div class="detail">' +
      '<div><div class="detail-media"><img id="mainImage" src="' + gallery[0] + '" alt="' + product.name + '" width="720" height="720"></div>' + thumbsHtml + "</div>" +
      "<div>" +
        '<span class="eyebrow">' + product.category + "</span>" +
        "<h1>" + product.name + "</h1>" +
        '<div class="rating">' + starsText(product.rating) + " <span>" + product.rating.toLocaleString("ar-SA") +
          " (" + product.reviews.toLocaleString("ar-SA") + " تقييم)</span></div>" +
        '<p class="price">' + formatPrice(product.price) +
          (product.oldPrice ? "<del>" + formatPrice(product.oldPrice) + "</del>" : "") + "</p>" +
        "<p>" + product.description + "</p>" +
        '<ul class="detail-list">' + product.features.map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul>" +
        '<div class="detail-actions">' +
          '<div class="qty"><button type="button" id="qtyMinus" aria-label="إنقاص الكمية">−</button>' +
          '<span id="qtyValue">1</span>' +
          '<button type="button" id="qtyPlus" aria-label="زيادة الكمية">+</button></div>' +
          '<button type="button" class="btn btn-primary" id="addBtn">أضف إلى السلة</button>' +
          '<a class="btn btn-ghost" href="cart.html">عرض السلة</a>' +
        "</div>" +
      "</div>" +
    "</div>";

  // تبديل الصورة الرئيسية عند الضغط على صورة مصغّرة
  const thumbs = box.querySelectorAll(".thumb");
  thumbs.forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      document.getElementById("mainImage").src = thumb.dataset.src;
      thumbs.forEach(function (t) {
        t.classList.toggle("active", t === thumb);
        t.setAttribute("aria-pressed", String(t === thumb));
      });
    });
  });

  const qtyValue = document.getElementById("qtyValue");
  document.getElementById("qtyPlus").addEventListener("click", function () {
    qty = Math.min(10, qty + 1);
    qtyValue.textContent = qty;
  });
  document.getElementById("qtyMinus").addEventListener("click", function () {
    qty = Math.max(1, qty - 1);
    qtyValue.textContent = qty;
  });
  document.getElementById("addBtn").addEventListener("click", function () {
    addToCart(product.id, qty);
  });

  // منتجات مشابهة: من نفس القسم أولاً ثم الباقي
  const related = PRODUCTS
    .filter(function (p) { return p.id !== product.id; })
    .sort(function (a, b) { return (b.category === product.category) - (a.category === product.category); })
    .slice(0, 4);
  renderProducts(document.getElementById("relatedGrid"), related);
});
