(() => {
  const cfg = window.PLATFORM_CONFIG || {};
  const $ = id => document.getElementById(id);
  const dict = {
    en: {
      navRestaurants:"Restaurants", navMenu:"Menus", navHow:"How it works", orderNow:"Order now",
      heroEyebrow:"FOOD DELIVERY NEAR MAKKAH CLOCK TOWER", heroTitle:'Food delivery near Makkah Clock Tower.<br><em>More choices. One easy order.</em>',
      heroText:"Browse real restaurant menus supplied by us. Choose food from different restaurants and send one hotel delivery request on WhatsApp.",
      explore:"Explore restaurants", howItWorks:"How it works", hotelDelivery:"Hotel delivery", localService:"Personal ordering service",
      manyRestaurants:"Multiple restaurants", oneCart:"One WhatsApp request", benefit1:"More food choices", benefit1sub:"Browse restaurant menus",
      benefit2:"Hotel delivery", benefit2sub:"Delivered to your hotel", benefit3:"Simple ordering", benefit3sub:"Confirm on WhatsApp",
      restaurantEyebrow:"CHOOSE YOUR RESTAURANTS", restaurantTitle:'Good food, <em>great choices.</em>',
      restaurantIntro:"Browse the restaurant menus below. More restaurants can be added later.", menuEyebrow:"REAL MENUS", menuTitle:'Explore the <em>menus.</em>',
      menuIntro:"Open the menu images to check available dishes and prices. Restaurant prices and availability may change.",
      howEyebrow:"HOW IT WORKS", howTitle:'You choose.<br><em>We pick it up.</em>',
      howText:"Choose dishes from the menu images, write your order with hotel details and send it. We confirm availability and the delivery service charge with you on WhatsApp before purchasing.",
      startOrder:"Start your order", ctaEyebrow:"READY TO ORDER?", ctaTitle:"Your favourites,<br>from more than one place.", browse:"Browse restaurants",
      footerText:"Your food, picked up and delivered with care.", rights:"All rights reserved.", viewMenu:"View menu image", orderFrom:"Order request",
      noMenu:"No menu image has been added yet.",
faqTitle:"Frequently asked questions",
faqIntro:"Everything you need to know about Food Hub.",
faqQ1:"Do you deliver food to hotels in Makkah?",
faqA1:"Yes. Food Hub provides food pickup and delivery requests for hotels in Makkah.",
faqQ2:"How can I place an order?",
faqA2:"Browse restaurant menus, write your food order and hotel details, then send your request through WhatsApp.",
faqQ3:"Can I order from multiple restaurants?",
faqA3:"Yes. You can request food from multiple restaurant menus in one WhatsApp order.",
faqQ4:"How much is the delivery service charge?",
faqA4:"The service charge depends on the distance to your hotel. We confirm the final charge on WhatsApp before purchasing.",
faqQ5:"Are food prices and availability guaranteed?",
faqA5:"No. Restaurant prices and item availability may change. We confirm them before purchasing.",

seoEyebrow:"FOOD HUB • MAKKAH",
seoTitle:"Food Delivery to Hotels in Makkah",
seoP1:"Looking for convenient food delivery to your hotel in Makkah? Food Hub helps you request food from multiple restaurant menus and arrange delivery to your hotel.",
seoP2:"Browse menus from restaurants including Al Romansiah, KFC, McDonald's, Pizza Hut and other available restaurants. Choose your dishes, provide your hotel details and send one order request through WhatsApp.",
seoP3:"Food Hub is an independent food pickup and hotel delivery service. We confirm restaurant availability and the distance-based service charge with you on WhatsApp before purchasing your food.",
seoH3:"How Food Hub works",
seoP4:"Choose your restaurant and food, send your order with your hotel information, and wait for confirmation. We arrange the restaurant pickup and hotel delivery.",
seoP5:"Food Hub focuses on independent food pickup and hotel delivery around the Abraj Al Bait (Clock Tower) area and nearby hotels in central Makkah.",
seoP6:"Food Hub can arrange food pickup and hotel delivery to Swissôtel Makkah, Fairmont Makkah Clock Royal Tower, Pullman ZamZam Makkah, Mövenpick Hajar Tower, Hilton Suites Makkah and Conrad Makkah, subject to order confirmation.",
orderSectionTitle:"Send your order request.",
orderSectionIntro:"Write the restaurant names, dishes and quantities from the menus above. You can include items from multiple restaurants in one request.",
customerLabel:"Your name",
hotelLabel:"Hotel name",
roomLabel:"Room number",
foodOrderLabel:"Your food order",
notesLabel:"Notes (optional)",
feeNote:"Delivery service charge depends on the hotel distance. We will confirm the fee and food availability on WhatsApp before purchase.",
sendOrder:"Send order request on WhatsApp",
customerPlaceholder:"Name",
roomPlaceholder:"Room number",
hotelPlaceholder:"Hotel name",
orderPlaceholder:"Example: Al Romansiah — Chicken Mandi × 1",
notesPlaceholder:"Any special instructions"


    },
    ar: {
      navRestaurants:"المطاعم", navMenu:"القوائم", navHow:"كيف نعمل", orderNow:"اطلب الآن",
      heroEyebrow:"توصيل الطعام بالقرب من برج الساعة بمكة", heroTitle:'توصيل الطعام بالقرب من برج الساعة بمكة.<br><em>خيارات أكثر. طلب واحد سهل.</em>',      heroText:"تصفح قوائم المطاعم الحقيقية المضافة. اختر من مطاعم مختلفة وأرسل طلب توصيل واحدًا إلى الفندق عبر واتساب.",
      explore:"استكشف المطاعم", howItWorks:"كيف نعمل", hotelDelivery:"توصيل للفنادق", localService:"خدمة طلب شخصية",
      manyRestaurants:"مطاعم متعددة", oneCart:"طلب واحد عبر واتساب", benefit1:"خيارات طعام أكثر", benefit1sub:"تصفح قوائم المطاعم",
      benefit2:"توصيل للفندق", benefit2sub:"نوصل طلبك إلى الفندق", benefit3:"طلب سهل", benefit3sub:"التأكيد عبر واتساب",
      restaurantEyebrow:"اختر المطاعم", restaurantTitle:'طعام لذيذ، <em>خيارات رائعة.</em>',
      restaurantIntro:"تصفح قوائم المطاعم أدناه. يمكن إضافة المزيد من المطاعم لاحقًا.", menuEyebrow:"القوائم الأصلية", menuTitle:'تصفح <em>القوائم.</em>',
      menuIntro:"افتح صور القوائم لمعرفة الأطباق والأسعار. قد تتغير الأسعار والتوفر لدى المطعم.",
      howEyebrow:"كيف نعمل", howTitle:'أنت تختار.<br><em>ونحن نستلم.</em>',
      howText:"اختر الأطباق من صور القوائم، واكتب طلبك وبيانات الفندق ثم أرسله. نؤكد التوفر ورسوم التوصيل عبر واتساب قبل الشراء.",
      startOrder:"ابدأ طلبك", ctaEyebrow:"هل أنت مستعد للطلب؟", ctaTitle:"مفضلاتك من<br>أكثر من مطعم.", browse:"تصفح المطاعم",
      footerText:"نستلم طعامك ونوصله إليك بعناية.", rights:"جميع الحقوق محفوظة.", viewMenu:"عرض صورة القائمة", orderFrom:"طلب الطعام",
      noMenu:"لم تتم إضافة صورة قائمة بعد.",
faqTitle:"الأسئلة الشائعة",
faqIntro:"كل ما تحتاج إلى معرفته عن Food Hub.",
faqQ1:"هل توصلون الطعام إلى الفنادق في مكة؟",
faqA1:"نعم، نوفر خدمة استلام الطعام وتوصيله إلى الفنادق في مكة.",
faqQ2:"كيف يمكنني تقديم طلب؟",
faqA2:"تصفح قوائم المطاعم واكتب طلبك وبيانات الفندق ثم أرسل الطلب عبر واتساب.",
faqQ3:"هل يمكنني الطلب من عدة مطاعم؟",
faqA3:"نعم، يمكنك طلب الطعام من قوائم عدة مطاعم في طلب واحد عبر واتساب.",
faqQ4:"كم تبلغ رسوم خدمة التوصيل؟",
faqA4:"تعتمد رسوم الخدمة على المسافة إلى الفندق، ونؤكد الرسوم النهائية عبر واتساب قبل الشراء.",
faqQ5:"هل أسعار الطعام والتوفر مضمونان؟",
faqA5:"لا، قد تتغير الأسعار ومدى توفر الأصناف. نؤكد ذلك قبل الشراء.",

seoEyebrow:"FOOD HUB • MAKKAH",
seoTitle:"توصيل الطعام إلى الفنادق في مكة",
seoP1:"هل تبحث عن خدمة توصيل الطعام إلى فندقك في مكة؟ يساعدك Food Hub على طلب الطعام من قوائم عدة مطاعم وترتيب توصيله إلى فندقك.",
seoP2:"تصفح قوائم مطاعم مثل الرومانسية وKFC وماكدونالدز وبيتزا هت وغيرها من المطاعم المتاحة. اختر أطباقك وأدخل بيانات الفندق وأرسل طلبك عبر واتساب.",
seoP3:"Food Hub خدمة مستقلة لاستلام الطعام وتوصيله إلى الفنادق. نؤكد توفر الطعام ورسوم الخدمة حسب المسافة عبر واتساب قبل الشراء.",
seoH3:"كيف تعمل خدمة Food Hub؟",
seoP4:"اختر المطعم والأطباق، وأرسل طلبك مع بيانات الفندق وانتظر التأكيد. نقوم باستلام الطعام من المطعم وترتيب توصيله إلى الفندق.",
seoP5:"تركز خدمة Food Hub على استلام الطعام وتوصيله إلى الفنادق في منطقة أبراج البيت (برج الساعة) والفنادق القريبة في وسط مكة المكرمة.",
seoP6:"يمكن لـ Food Hub ترتيب استلام الطعام وتوصيله إلى فنادق سويس أوتيل مكة، وفيرمونت برج ساعة مكة الملكي، وبولمان زمزم مكة، وموفنبيك برج هاجر، وهيلتون سويتس مكة، وكونراد مكة، وذلك بعد تأكيد الطلب.",
orderSectionTitle:"أرسل طلبك",
orderSectionIntro:"اكتب أسماء المطاعم والأطباق والكميات من القوائم أعلاه. يمكنك طلب الطعام من عدة مطاعم في طلب واحد.",
customerLabel:"اسمك",
hotelLabel:"اسم الفندق",
roomLabel:"رقم الغرفة",
foodOrderLabel:"طلب الطعام",
notesLabel:"ملاحظات (اختياري)",
feeNote:"تعتمد رسوم خدمة التوصيل على المسافة إلى الفندق. سنؤكد الرسوم وتوفر الطعام عبر واتساب قبل الشراء.",
sendOrder:"إرسال طلب الطعام عبر واتساب",
customerPlaceholder:"الاسم",
roomPlaceholder:"رقم الغرفة",
hotelPlaceholder:"اسم الفندق",
orderPlaceholder:"مثال: الرومانسية — مندي الدجاج × 1",
notesPlaceholder:"أي تعليمات خاصة"

    }
  };
  const restaurants = cfg.restaurants || [];
  let lang = "en";
  const t = key => dict[lang][key] || key;
  $("brandName").textContent = cfg.brandName || "Food Hub";
  $("footerBrand").textContent = cfg.brandName || "Food Hub";
  $("copyrightName").textContent = cfg.brandName || "Food Hub";
  $("footerLocation").textContent = cfg.location || "";
  $("year").textContent = new Date().getFullYear();
  $("announcement").textContent = cfg.announcement || "";
  const number = String(cfg.whatsapp || "").replace(/\D/g, "");
  $("footerPhone").href = number ? `https://wa.me/${number}` : "#order";

  function renderRestaurants() {
    $("restaurantList").innerHTML = restaurants.map(r => `
      <a class="restaurant-tile" href="#restaurant-${r.id}">
        <span class="restaurant-logo" role="img" aria-label="${r.name} restaurant logo">${r.name.slice(0,1)}</span>
        <span><strong>${r.name}</strong><small>${lang === "ar" ? (r.categoryAr || r.category) : r.category}</small></span>
      </a>`).join("");
  }
  function renderMenus() {
    $("menuGrid").innerHTML = restaurants.map(r => `
      <article class="food-card restaurant-menu-card" id="restaurant-${r.id}">
        <div class="restaurant-menu-heading"><div><span class="restaurant-label">${lang === "ar" ? (r.categoryAr || r.category) : r.category}</span><h3>${r.name}</h3></div><a class="small-order-link" href="#order" data-restaurant="${r.name}">${t("orderFrom")} ↗</a></div>
        <div class="menu-image-stack">${(r.menuImages || []).map((src, i) => `<a class="menu-image-link" href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${r.name} restaurant menu in Makkah, page ${i+1}" loading="lazy" decoding="async"><span>${t("viewMenu")}</span></a>`).join("") || `<p>${t("noMenu")}</p>`}</div>
      </article>`).join("");
    document.querySelectorAll("[data-restaurant]").forEach(link => link.addEventListener("click", () => {
      const box = $("orderForm");
      const order = box.elements.order;
      if (!order.value.trim()) order.value = `${link.dataset.restaurant} — `;
      else if (!order.value.includes(link.dataset.restaurant)) order.value += `\n${link.dataset.restaurant} — `;
    }));
  }
  function applyLanguage() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $("langToggle").textContent = lang === "en" ? "عربي" : "English";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (dict[lang][key]) el.innerHTML = dict[lang][key];
    });
    
document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
  const key = el.dataset.i18nPlaceholder;
  if (dict[lang][key]) el.placeholder = dict[lang][key];
});

    renderRestaurants(); renderMenus();
  }
  $("langToggle").addEventListener("click", () => { lang = lang === "en" ? "ar" : "en"; applyLanguage(); });
  $("menuToggle").addEventListener("click", () => document.querySelector(".desktop-nav").classList.toggle("mobile-open"));
  $("orderForm").addEventListener("submit", event => {
    event.preventDefault();
    if (!number) { alert("WhatsApp number is missing in config.js."); return; }
    const data = new FormData(event.currentTarget);
    

const msg = (
  lang === "ar" ? [
    "مرحباً Food Hub! أريد طلب توصيل الطعام إلى الفندق.",
    `الاسم: ${data.get("customer")}`,
    `الفندق: ${data.get("hotel")}`,
    `رقم الغرفة: ${data.get("room") || "غير محدد"}`,
    "طلب الطعام:",
    data.get("order"),
    data.get("notes") ? `ملاحظات: ${data.get("notes")}` : "",
    "يرجى تأكيد توفر الأصناف ورسوم الخدمة النهائية حسب المسافة قبل الشراء."
  ] : [
    "Hello Food Hub! I would like to place a hotel food delivery request.",
    `Name: ${data.get("customer")}`,
    `Hotel: ${data.get("hotel")}`,
    `Room: ${data.get("room") || "Not provided"}`,
    "Food order:",
    data.get("order"),
    data.get("notes") ? `Notes: ${data.get("notes")}` : "",
    "Please confirm item availability and the final distance-based service charge before purchase."
  ]
).filter(Boolean).join("\n");


    const url = `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
    window.location.href = url;
  });
  renderRestaurants(); renderMenus();
})();
