/* =========================================================
   سوقنا — سكربت صفحة المنتجات (products.html)
   البحث + التصفية حسب القسم + الترتيب
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  const grid = document.getElementById("productsGrid");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const chipsBox = document.getElementById("chips");
  const countBox = document.getElementById("resultCount");
  const emptyBox = document.getElementById("emptyBox");

  // قراءة القسم من الرابط مثل: products.html?cat=عطور
  const params = new URLSearchParams(window.location.search);
  let activeCategory = CATEGORIES.includes(params.get("cat")) ? params.get("cat") : "الكل";

  // إنشاء أزرار الأقسام
  ["الكل", "المفضلة"].concat(CATEGORIES).forEach(function (name) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = name;
    chip.addEventListener("click", function () { activeCategory = name; update(); });
    chipsBox.appendChild(chip);
  });

  function update() {
    const query = searchInput.value.trim();
    const favs = getFavs();

    // 1) التصفية
    let list = PRODUCTS.filter(function (p) {
      const matchCat =
        activeCategory === "الكل" ||
        (activeCategory === "المفضلة" ? favs.includes(p.id) : p.category === activeCategory);
      const matchText = p.name.includes(query) || p.description.includes(query);
      return matchCat && matchText;
    });

    // 2) الترتيب
    const sort = sortSelect.value;
    if (sort === "price-asc") list.sort(function (a, b) { return a.price - b.price; });
    if (sort === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
    if (sort === "rating") list.sort(function (a, b) { return b.rating - a.rating; });

    // 3) العرض
    renderProducts(grid, list);
    countBox.textContent = "عدد النتائج: " + list.length.toLocaleString("ar-SA");
    emptyBox.hidden = list.length > 0;
    chipsBox.querySelectorAll(".chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.textContent === activeCategory);
    });
  }

  searchInput.addEventListener("input", update);
  sortSelect.addEventListener("change", update);
  document.getElementById("resetBtn").addEventListener("click", function () {
    searchInput.value = "";
    activeCategory = "الكل";
    update();
  });

  update();
});
