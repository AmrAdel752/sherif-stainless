/* =========================================================
   CONFIG — كل البيانات اللي ممكن تتغير موجودة هنا
   ========================================================= */
const CONFIG = {
  // رقم الواتساب بالصيغة الدولية من غير + أو مسافات (مصر = 20)
  whatsapp: "201148386968",
  phoneDisplay: "011 4838 6968",

  stats: [
    { n: "+5", t: "سنين خبرة" },
    { n: "+300", t: "مشروع منفذ" },
    { n: "27", t: "محافظة بنغطيها" },
  ],

  // img = رقم صورة الكارت
  services: [
    { ic: "gear",  img: 13, t: "تصنيع وتجهيز المطابخ التجارية", d: "تصميم وتنفيذ مطابخ المطاعم والفنادق بالكامل من الاستانلس." },
    { ic: "fork",  img: 1,  t: "تجهيزات المطاعم والكافيهات", d: "بارات، كاونترات، وبين ماري ووحدات خدمة بشكل شيك وعملي." },
    { ic: "trash", img: 12, t: "تراشات داخلية للقمامة", d: "تراشات استانلس داخلية للقمامة مدمجة في الترابيزات والدواليب — صحية وسهلة التنضيف ومتفصّلة على مقاس مكانك." },
    { ic: "rack",  img: 7,  t: "تصنيع استندات الغرف", d: "استندات وأرفف استانلس لغرف التبريد والتجميد والمخازن، متينة وبمقاسات الغرفة بالظبط." },
    { ic: "hood",  img: 18, t: "شفاطات وتهوية", d: "شفاطات وفلاتر دهون ومجاري هواء حسب المواصفات والاشتراطات." },
    { ic: "cart",  img: 9,  t: "تصنيع تروليات الطلبيات", d: "تروليات وعربيات طلبيات استانلس متينة بعجل قوي، تشيل وتتحرك بسهولة وبمقاسات حسب الطلب." },
    { ic: "wrench", img: "welding", t: "صيانة المطاعم", d: "لحامات الشبك، وحدات الفلترة، هاندات الشبك والأسانسيرات، وتغيير عجل التروليات وكل أنواع عجل المعدات." },
    { ic: "ruler", img: 10, t: "تصنيع حسب الطلب", d: "دواليب وعربيات وترابيزات تحضير على مقاس مساحتك، بلحام أرجون وتشطيب دقيق." },
  ],

  categories: { all: "الكل", prep: "ترابيزات وتحضير", cabinets: "استندات ودواليب", hoods: "شفاطات وفلاتر" },

  // f = رقم الصورة في media/img/work-XX.jpg ، ar = أبعاد العرض
  gallery: [
    { f: 13, c: "prep",     t: "كاونتر بين ماري", ar: "4/3" },
    { f: 18, c: "hoods",    t: "شفاط مطبخ تجاري", ar: "3/4" },
    { f: 10, c: "cabinets", t: "استند بأرفف مخرّمة", ar: "9/16" },
    { f: 7,  c: "cabinets", t: "استند غرفة بأرفف قابلة للتعديل", ar: "9/16" },
    { f: 9,  c: "cabinets", t: "عربية صواني", ar: "3/4" },
    { f: 11, c: "cabinets", t: "دولاب تسخين", ar: "9/16" },
    { f: 19, c: "hoods",    t: "فلاتر دهون للشفاط", ar: "3/4" },
    { f: 12, c: "prep",     t: "ترابيزة تحضير بفتحات", ar: "3/4" },
    { f: 1,  c: "prep",     t: "ترابيزة تجميع بأرفف", ar: "3/4" },
    { f: 20, c: "hoods",    t: "فلتر شفاط حسب الطلب", ar: "3/4" },
    { f: 2,  c: "hoods",    t: "شبكة فلاتر استانلس", ar: "3/4" },
    { f: 5,  c: "prep",     t: "صاج شوي استانلس", ar: "4/3" },
  ],

  videos: [
    { src: "media/vid/clip-1.mp4", o: "v", t: "جولة في مطبخ من تنفيذنا" },
    { src: "media/vid/clip-4.mp4", o: "h", t: "تركيب أحواض لزوم الكويلات" },
    { src: "media/vid/clip-0.mp4", o: "v", t: "من الورشة" },
    { src: "media/vid/clip-2.mp4", o: "h", t: "تفاصيل التصنيع" },
    { src: "media/vid/clip-3.mp4", o: "h", t: "بعد التركيب" },
  ],

  // آراء حقيقية من محادثات واتساب شريف مع العملاء (بدون أسماء)
  testimonials: [
    { tag: "تجهيز مطبخ مطعم", chat: [
      { w: "s", t: "حبيبي يا هندسة\nيارب بس نكون عند حسن الظن", tm: "2:21 ص" },
      { w: "c", t: "يا ريس شغلك بيكلم\nالله يصلح ما بين إيدك يا رب", tm: "2:21 ص", hi: 1 },
    ]},
    { tag: "صيانة شواية وحوض وبيت نار", chat: [
      { w: "s", t: "المهندسين خلص يا كبير\nوشغّلت لحضرتك الحوض وعجل الشواية وبيت النار والبريدينج\nوكله الحمد لله", tm: "12:35 ص" },
      { w: "c", t: "الله ينوّر يا هندسة", tm: "12:52 ص", hi: 1, re: "🙏" },
    ]},
    { tag: "متابعة بعد التسليم", chat: [
      { w: "c", v: "0:07", tm: "12:45 ص" },
      { w: "s", v: "0:21", tm: "12:45 ص" },
      { w: "c", t: "ربنا يصلح ما بين إيدك يا رب", tm: "12:56 ص", hi: 1, re: "❤️" },
    ]},
  ],

  faq: [
    { q: "هل المعاينة مجانية؟", a: "أيوه، المعاينة وعرض السعر مجانًا. بننزل الموقع ناخد المقاسات ونقترح عليك أفضل توزيع." },
    { q: "بتستخدموا أنهي نوع استانلس؟", a: "بنشتغل بالاستانلس 304 للأجزاء اللي بتلمس الأكل والمياه، و201 حسب الطلب والميزانية — وبنوضحلك الفرق قبل التنفيذ." },
    { q: "التنفيذ بياخد قد إيه؟", a: "حسب حجم الطلب؛ القطع الفردية من أيام قليلة، والمطابخ الكاملة بيتحدد لها جدول واضح من أول يوم." },
    { q: "بتشتغلوا في محافظتي؟", a: "بنغطي جميع أنحاء مصر — ابعتلنا المنطقة في نموذج الحجز ونرتب معاك." },
    { q: "في ضمان؟", a: "أيوه، في ضمان على التصنيع واللحام، وبنتابع معاك بعد التسليم." },
  ],
};

/* ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const icon = id => `<svg><use href="#i-${id}"/></svg>`;
const waLink = text => `https://wa.me/${CONFIG.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;

// contact
document.querySelectorAll(".js-phone").forEach(e => e.textContent = CONFIG.phoneDisplay);
$("#c-wa").href = waLink("السلام عليكم، عايز أستفسر عن تجهيزات مطبخ");
$("#c-call").href = "tel:+" + CONFIG.whatsapp;
$("#wa-float").href = waLink("السلام عليكم، عايز أستفسر عن تجهيزات مطبخ");
document.querySelectorAll("#year, .js-year").forEach(e => e.textContent = new Date().getFullYear());

// stats / marquee / services
const img = n => typeof n === "string" ? `media/img/${n}.jpg` : `media/img/work-${String(n).padStart(2, "0")}.jpg`;
$("#stats").innerHTML = CONFIG.stats.map(s => `<div><b>${s.n}</b><span>${s.t}</span></div>`).join("");
const mq = CONFIG.services.map(s => `<span>${s.t}</span>`).join("");
$("#marquee").innerHTML = mq + mq;
$("#services-grid").innerHTML = CONFIG.services.map((s, i) =>
  `<div class="svc rv">
     <div class="svc-img shot-frame"><img class="shot" src="${img(s.img)}" alt="${s.t}" loading="lazy"><span class="num">0${i + 1}</span></div>
     <div class="svc-ic">${icon(s.ic)}</div><h3>${s.t}</h3><p>${s.d}</p></div>`).join("");

// gallery + filters
$("#filters").innerHTML = Object.entries(CONFIG.categories).map(([k, v], i) =>
  `<button data-c="${k}" class="${i ? "" : "on"}">${v}</button>`).join("");
$("#gallery").innerHTML = CONFIG.gallery.map((g, i) =>
  `<figure class="g-item shot-frame rv" data-c="${g.c}" data-i="${i}" style="--ar:${g.ar}">
     <img class="shot" src="${img(g.f)}" alt="${g.t}" loading="lazy">
     <figcaption class="g-cap"><div><b>${g.t}</b><small>${CONFIG.categories[g.c]}</small></div><i>⤢</i></figcaption>
   </figure>`).join("");
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("on", x === b));
  document.querySelectorAll(".g-item").forEach(it =>
    it.classList.toggle("hide", b.dataset.c !== "all" && it.dataset.c !== b.dataset.c));
});

// lightbox
const lb = $("#lb"); let cur = 0;
const visible = () => [...document.querySelectorAll(".g-item:not(.hide)")].map(x => +x.dataset.i);
const show = i => { const g = CONFIG.gallery[i]; cur = i; $("img", lb).src = img(g.f); $(".lb-cap", lb).textContent = g.t; };
const step = d => { const v = visible(), p = v.indexOf(cur); show(v[(p + d + v.length) % v.length]); };
$("#gallery").addEventListener("click", e => {
  const it = e.target.closest(".g-item"); if (!it) return;
  show(+it.dataset.i); lb.classList.add("open"); document.body.style.overflow = "hidden";
});
const closeLb = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };
$(".lb-x", lb).onclick = closeLb;
$(".lb-prev", lb).onclick = () => step(-1);
$(".lb-next", lb).onclick = () => step(1);
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", e => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") step(1);
  if (e.key === "ArrowRight") step(-1);
});

// videos
$("#videos-grid").innerHTML = CONFIG.videos.map(v =>
  `<div class="vid ${v.o} shot-frame rv">
     <video src="${v.src}#t=0.5" preload="metadata" playsinline></video>
     <span class="play">${icon("play")}</span>
     <div class="g-cap"><div><b>${v.t}</b></div></div>
   </div>`).join("");
document.querySelectorAll(".vid").forEach(card => {
  const v = $("video", card);
  card.addEventListener("click", () => {
    if (v.paused) {
      document.querySelectorAll(".vid video").forEach(o => { if (o !== v) { o.pause(); o.controls = false; } });
      v.controls = true; v.play();
    } else if (!v.controls) v.pause();
  });
  v.addEventListener("play", () => card.classList.add("playing"));
  v.addEventListener("pause", () => card.classList.remove("playing"));
});

// testimonials / faq
$("#testi").innerHTML = CONFIG.testimonials.map(t =>
  `<figure class="t-chat rv">
     <figcaption class="tc-head"><span class="tc-ico"><svg><use href="#i-wa"/></svg></span>
       <div><b>محادثة مع عميل</b><small>${t.tag}</small></div><span class="tc-real">✓ رسالة حقيقية</span></figcaption>
     <div class="tc-body">${t.chat.map(m => `<div class="bub ${m.w}${m.hi ? " hi" : ""}">${m.v
       ? `<span class="voice"><svg><use href="#i-play"/></svg><i></i><em>${m.v}</em></span>`
       : `<p>${m.t.replace(/\n/g, "<br>")}</p>`}<time>${m.tm}${m.w === "s" ? ' <span class="ticks">✓✓</span>' : ""}</time>${m.re ? `<span class="react">${m.re}</span>` : ""}</div>`).join("")}</div>
   </figure>`).join("");
$("#faq").innerHTML = CONFIG.faq.map(f => `<details class="rv"><summary>${f.q}</summary><p>${f.a}</p></details>`).join("");

// booking form -> WhatsApp
$("#f-services").innerHTML = CONFIG.services.map(s =>
  `<label><input type="checkbox" name="svc" value="${s.t}"><span>${s.t}</span></label>`).join("");
$("#f-date").min = new Date().toISOString().slice(0, 10);

$("#book-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, val = n => f.elements[n].value.trim();
  const svcs = [...f.querySelectorAll("[name=svc]:checked")].map(x => x.value);
  const phoneOk = /^(\+?20|0)?1[0125]\d{8}$/.test(val("phone").replace(/[\s-]/g, ""));
  const checks = [["name", !!val("name")], ["phone", phoneOk], ["city", !!val("city")]];
  let ok = true;
  checks.forEach(([n, good]) => { f.elements[n].closest(".field").classList.toggle("bad", !good); ok &&= good; });
  $("#f-services").closest(".field").classList.toggle("bad", !svcs.length);
  ok &&= svcs.length > 0;
  if (!ok) { f.querySelector(".bad").scrollIntoView({ behavior: "smooth", block: "center" }); return; }

  const now = new Date(), pad = n => String(n).padStart(2, "0");
  const ref = `SH-${String(now.getFullYear()).slice(2)}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
  const sentAt = now.toLocaleString("ar-EG", { timeZone: "Africa/Cairo", weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit" });
  const visitDate = val("date")
    ? new Date(val("date") + "T12:00").toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    : "مرن — يتحدد بالاتفاق";
  const rawPhone = val("phone").replace(/[\s-]/g, "");
  const intlPhone = rawPhone.replace(/^\+/, "").replace(/^0/, "20").replace(/^(?!20)/, "20");
  // RLM keeps each line right-to-left even when it starts with English; LRM keeps codes/numbers in order
  const SEP = "━━━━━━━━━━━━━━━", RLM = "\u200F", LRM = "\u200E";

  const lines = [
    "✦ *طلب معاينة جديد* ✦",
    "_وارد من موقع Sherif Stainless Steel_",
    SEP,
    `▸ *رقم الطلب:* ${LRM}${ref}${LRM}`,
    `▸ *وقت الإرسال:* ${sentAt}`,
    SEP,
    "◆ *بيانات العميل*",
    `• الاسم: ${val("name")}`,
    `• الموبايل: ${LRM}+${intlPhone}${LRM}`,
    "",
    "◆ *الخدمات المطلوبة*",
    ...svcs.map(s => `   ✓ ${s}`),
    "",
    "◆ *تفاصيل المكان*",
    `• نوع المكان: ${val("type")}`,
    `• المحافظة / المنطقة: ${val("city")}`,
    "",
    "◆ *ميعاد المعاينة*",
    `• اليوم: ${visitDate}`,
    `• الوقت المفضل: ${val("time")}`,
    val("notes") ? "" : null,
    val("notes") ? "◆ *ملاحظات العميل*" : null,
    val("notes") ? val("notes") : null,
    SEP,
    "_الطلب ده اتبعت أوتوماتيك من نموذج الحجز في موقع شريف أشرف لتجهيزات المطابخ والمطاعم_",
  ].filter(l => l !== null).map(l => l && RLM + l);
  window.open(waLink(lines.join("\n")), "_blank", "noopener");
});

// nav + reveal
const nav = $("#nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 30), { passive: true });
$("#burger").onclick = () => $("#links").classList.toggle("open");
$("#links").addEventListener("click", e => { if (e.target.tagName === "A") $("#links").classList.remove("open"); });

const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
}), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".rv").forEach(el => io.observe(el));

// flyer viewer (reuses the lightbox)
$("#flyer-btn").onclick = () => {
  $("img", lb).src = "media/img/flyer.jpg";
  lb.classList.add("open", "flyer"); document.body.style.overflow = "hidden";
};
$(".lb-x", lb).addEventListener("click", () => lb.classList.remove("flyer"));
lb.addEventListener("click", e => { if (e.target === lb) lb.classList.remove("flyer"); });
$("#gallery").addEventListener("click", () => lb.classList.remove("flyer"), true);

// light / dark theme
$("#theme-btn").onclick = () => {
  const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = t;
  $('meta[name="theme-color"]').content = t === "dark" ? "#131418" : "#f6f4ef";
  try { localStorage.setItem("theme", t); } catch (e) {}
};
