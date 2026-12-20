/* =========================================================
   سوقنا — سكربت صفحة السلة (cart.html)
   قواعد الحساب:
   - الشحن 25 ر.س، ومجاني للطلبات من 300 ر.س فأكثر
   - كود الخصم SOUQNA10 يعطي خصم 10٪
   ========================================================= */
const SHIPPING_FEE = 25;
const FREE_SHIPPING_FROM = 300;
const COUPON_CODE = "SOUQNA10";
const COUPON_RATE = 0.1;

// دالة حساب الفاتورة (منفصلة ليسهل اختبارها)
function calcTotals(cart, couponApplied) {
  const subtotal = cart.reduce(function (sum, item) {
    const product = findProduct(item.id);
    return product ? sum + product.price * item.qty : sum;
  }, 0);
  const discount = couponApplied ? Math.round(subtotal * COUPON_RATE) : 0;
  const afterDiscount = subtotal - discount;
  const shipping = subtotal === 0 || afterDiscount >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  return { subtotal: subtotal, discount: discount, shipping: shipping, total: afterDiscount + shipping };
}

document.addEventListener("DOMContentLoaded", function () {
  const itemsBox = document.getElementById("cartItems");
  if (!itemsBox) return;
  const layout = document.getElementById("cartLayout");
  const emptyBox = document.getElementById("cartEmpty");
  const doneBox = document.getElementById("orderDone");
  const couponInput = document.getElementById("couponInput");
  const couponHint = document.getElementById("couponHint");
  let couponApplied = false;

  function render() {
    // تجاهل أي منتج لم يعد موجوداً في البيانات
    const cart = getCart().filter(function (item) { return findProduct(item.id); });
    layout.hidden = cart.length === 0;
    emptyBox.hidden = cart.length > 0 || !doneBox.hidden;

    itemsBox.innerHTML = cart.map(function (item) {
      const p = findProduct(item.id);
      return (
        '<div class="cart-item">' +
          '<img src="' + p.image + '" alt="' + p.name + '" width="96" height="96">' +
          '<div><h3><a href="product.html?id=' + p.id + '">' + p.name + "</a></h3>" +
          '<span class="muted">' + formatPrice(p.price) + " للقطعة</span></div>" +
          '<div class="cart-item-end">' +
            '<strong class="price">' + formatPrice(p.price * item.qty) + "</strong>" +
            '<div class="qty">' +
              '<button type="button" data-qty="-1" data-id="' + p.id + '" aria-label="إنقاص كمية ' + p.name + '">−</button>' +
              "<span>" + item.qty + "</span>" +
              '<button type="button" data-qty="1" data-id="' + p.id + '" aria-label="زيادة كمية ' + p.name + '">+</button>' +
            "</div>" +
            '<button type="button" class="link-danger" data-remove="' + p.id + '">حذف</button>' +
          "</div>" +
        "</div>"
      );
    }).join("");

    const totals = calcTotals(cart, couponApplied);
    document.getElementById("sumSubtotal").textContent = formatPrice(totals.subtotal);
    document.getElementById("sumDiscount").textContent = "− " + formatPrice(totals.discount);
    document.getElementById("sumShipping").textContent = totals.shipping === 0 ? "مجاني" : formatPrice(totals.shipping);
    document.getElementById("sumTotal").textContent = formatPrice(totals.total);

    // شريط التقدّم نحو الشحن المجاني
    const paid = totals.subtotal - totals.discount;
    const remaining = FREE_SHIPPING_FROM - paid;
    document.getElementById("shipBar").style.width = Math.min(100, (paid / FREE_SHIPPING_FROM) * 100) + "%";
    document.getElementById("shipHint").textContent =
      remaining > 0 ? "أضف بقيمة " + formatPrice(remaining) + " لتحصل على شحن مجاني" : "مبروك! حصلت على شحن مجاني";
  }

  // أزرار الكمية والحذف
  itemsBox.addEventListener("click", function (event) {
    const cart = getCart();
    const qtyBtn = event.target.closest("[data-qty]");
    const removeBtn = event.target.closest("[data-remove]");
    if (qtyBtn) {
      const item = cart.find(function (i) { return i.id === Number(qtyBtn.dataset.id); });
      item.qty = Math.max(1, Math.min(10, item.qty + Number(qtyBtn.dataset.qty)));
      saveCart(cart);
      render();
    } else if (removeBtn) {
      saveCart(cart.filter(function (i) { return i.id !== Number(removeBtn.dataset.remove); }));
      showToast("تم حذف المنتج من السلة");
      render();
    }
  });

  // كود الخصم
  document.getElementById("couponForm").addEventListener("submit", function (event) {
    event.preventDefault();
    couponApplied = couponInput.value.trim().toUpperCase() === COUPON_CODE;
    couponHint.textContent = couponApplied ? "تم تطبيق خصم 10٪ بنجاح" : "كود الخصم غير صحيح";
    couponHint.className = "hint " + (couponApplied ? "ok" : "err");
    render();
  });

  // إتمام الطلب (تجريبي: لا توجد عملية دفع حقيقية)
  document.getElementById("checkoutBtn").addEventListener("click", function () {
    const orderNumber = "SQ-" + Math.floor(10000 + Math.random() * 90000);
    document.getElementById("orderNumber").textContent = orderNumber;
    doneBox.hidden = false;
    saveCart([]);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.getElementById("clearBtn").addEventListener("click", function () {
    saveCart([]);
    render();
  });

  render();
});
