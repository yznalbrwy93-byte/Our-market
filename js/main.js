/* =========================================================
   سوقنا — الملف المشترك بين جميع الصفحات (JavaScript)
   يحتوي على: السلة، المفضلة، الوضع الليلي، القائمة،
   الإشعارات، حركات الظهور، وبناء بطاقة المنتج.
   ========================================================= */

/* ---------- أدوات مساعدة ---------- */
const CART_KEY = "souqna_cart";
const FAV_KEY = "souqna_favs";
const THEME_KEY = "souqna_theme";

// تنسيق السعر بالأرقام مع العملة
function formatPrice(value) {
  return value.toLocaleString("ar-SA") + " ر.س";
}

// قراءة بيانات من التخزين المحلي بأمان
function readStore(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch (error) {
    return fallback;
  }
}

function findProduct(id) {
  return PRODUCTS.find(function (p) { return p.id === Number(id); });
}

/* ---------- السلة ---------- */
// السلة مصفوفة عناصر بالشكل: { id: رقم المنتج, qty: الكمية }
function getCart() { return readStore(CART_KEY, []); }

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount(true);
}

function addToCart(id, qty) {
  const cart = getCart();
  const item = cart.find(function (i) { return i.id === id; });
  if (item) { item.qty += qty || 1; } else { cart.push({ id: id, qty: qty || 1 }); }
  saveCart(cart);
  showToast("تمت إضافة «" + findProduct(id).name + "» إلى السلة");
}

function cartItemsCount() {
  return getCart().reduce(function (sum, i) { return sum + i.qty; }, 0);
}

function updateCartCount(animate) {
  const badge = document.getElementById("cartCount");
  if (!badge) return;
  badge.textContent = cartItemsCount();
  if (animate) {
    badge.classList.remove("bump");
    void badge.offsetWidth; // إعادة تشغيل الحركة
    badge.classList.add("bump");
  }
}

/* ---------- المفضلة ---------- */
function getFavs() { return readStore(FAV_KEY, []); }

function toggleFav(id) {
  let favs = getFavs();
  const exists = favs.includes(id);
  favs = exists ? favs.filter(function (f) { return f !== id; }) : favs.concat(id);
  localStorage.setItem(FAV_KEY, JSON.stringify(favs));
  showToast(exists ? "تمت الإزالة من المفضلة" : "تمت الإضافة إلى المفضلة");
  return !exists;
}

/* ---------- الإشعارات (Toast) ---------- */
function showToast(message) {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.className = "toast-wrap";
    wrap.setAttribute("role", "status");
    document.body.appendChild(wrap);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  wrap.appendChild(toast);
  setTimeout(function () { toast.classList.add("hide"); }, 2400);
  setTimeout(function () { toast.remove(); }, 2800);
}

/* ---------- بناء بطاقة منتج ---------- */
function starsText(rating) {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

function productCardHTML(p) {
  const isFav = getFavs().includes(p.id);
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return (
    '<article class="product-card reveal">' +
      '<a class="product-media" href="product.html?id=' + p.id + '">' +
        '<img src="' + p.image + '" alt="' + p.name + '" loading="lazy" width="600" height="600">' +
        (discount ? '<span class="badge">خصم ' + discount + "٪</span>" : "") +
      "</a>" +
      '<div class="product-body">' +
        '<span class="product-cat">' + p.category + "</span>" +
        '<h3><a href="product.html?id=' + p.id + '">' + p.name + "</a></h3>" +
        '<div class="rating">' + starsText(p.rating) + " <span>(" + p.reviews + ")</span></div>" +
        '<div class="price-row">' +
          '<span class="price">' + formatPrice(p.price) +
            (p.oldPrice ? "<del>" + formatPrice(p.oldPrice) + "</del>" : "") + "</span>" +
          '<button class="btn btn-primary btn-sm" data-add="' + p.id + '">أضف للسلة</button>' +
        "</div>" +
      "</div>" +
      '<button class="fav-btn' + (isFav ? " active" : "") + '" data-fav="' + p.id + '" aria-label="إضافة ' + p.name + ' إلى المفضلة">' +
        '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.4-9.5 9-9.5 9z"/></svg>' +
      "</button>" +
    "</article>"
  );
}

// عرض مجموعة منتجات داخل عنصر ثم تفعيل حركة الظهور
function renderProducts(container, list) {
  container.innerHTML = list.map(productCardHTML).join("");
  // زر المفضلة موضوع فوق الصورة
  container.querySelectorAll(".product-card").forEach(function (card) {
    card.style.position = "relative";
  });
  observeReveal();
}

/* ---------- حركة الظهور عند التمرير ---------- */
let revealObserver = null;
function observeReveal() {
  const items = document.querySelectorAll(".reveal:not(.visible)");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }
  items.forEach(function (el) { revealObserver.observe(el); });
}

/* ---------- الوضع الليلي ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.textContent = theme === "dark" ? "☀" : "☾";
    btn.setAttribute("aria-pressed", theme === "dark");
  }
}

/* ---------- تشغيل كل شيء بعد تحميل الصفحة ---------- */
document.addEventListener("DOMContentLoaded", function () {
  // 1) الوضع الليلي
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  let theme = localStorage.getItem(THEME_KEY) || (prefersDark ? "dark" : "light");
  applyTheme(theme);
  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      theme = theme === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, theme);
      applyTheme(theme);
    });
  }

  // 2) قائمة الجوال
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open);
    });
  }

  // 3) عدد عناصر السلة
  updateCartCount(false);

  // 4) أزرار "أضف للسلة" و"المفضلة" في أي مكان بالصفحة (تفويض الأحداث)
  document.addEventListener("click", function (event) {
    const addBtn = event.target.closest("[data-add]");
    if (addBtn) { addToCart(Number(addBtn.dataset.add), 1); return; }
    const favBtn = event.target.closest("[data-fav]");
    if (favBtn) { favBtn.classList.toggle("active", toggleFav(Number(favBtn.dataset.fav))); }
  });

  // 5) زر العودة للأعلى
  const toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("show", window.scrollY > 500);
    });
    toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  // 6) السنة الحالية في التذييل
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  observeReveal();
});
