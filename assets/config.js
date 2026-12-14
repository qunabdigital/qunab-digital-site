/* =========================================================
   QuNab Digital — SITE SETTINGS
   Change these values only. Everything else updates itself.
   ========================================================= */
window.QUNAB = {
  brand: "QuNab Digital",
  tagline: "Imagine. Create. Go Live.",
  domain: "qunabdigital.com",

  // WhatsApp number with country code, digits only (no +, no spaces).
  // Rana Nabeel (+966 55 692 9516)
  whatsapp: "966556929516",

  email: "info@qunabdigital.com",
  // Instagram username (without @), e.g. "qunabdigital". A full profile link also works.
  // When filled in: a pink "Message us on Instagram" button appears on the contact page,
  // in the mobile menu, as a small round button above the WhatsApp button, and in the footer.
  // It opens the Instagram profile (instagram.com/username). Leave "" to hide all of them.
  instagram: "qunabdigital",
  // Facebook: paste the full page link. Leave "" to hide. It shows in the footer.
  facebook: "",                           // e.g. "https://facebook.com/qunabdigital"

  // Google Analytics 4 "Measurement ID", e.g. "G-ABC123XYZ". Leave "" = no analytics loaded.
  // WhatsApp button clicks are sent to Analytics as the event "whatsapp_click".
  analyticsId: "",

  // About page — leave names "" to show only the roles (no names on the site)
  team: {
    designerName: "",                     // keep "" (designer name is not shown)
    partnerName: "Rana Nabeel"
  },

  // Pricing (starting prices). Change numbers here.
  // 1 USD = 3.75 SAR. The home page and the pricing page both read these numbers.
  // days = how long until the website is live (shown on each pricing card).
  pricing: {
    starter:  { usd: 199, sar: 749,  days: "5–7" },
    business: { usd: 299, sar: 1119, days: "7–10" },
    pro:      { usd: 399, sar: 1499, days: "10–14" }
  },

  // Care plans (optional, after launch). Yearly = 2 months free.
  carePlans: {
    basic: { month: { usd: 19, sar: 71 },  year: { usd: 180, sar: 675 } },
    full:  { month: { usd: 39, sar: 146 }, year: { usd: 360, sar: 1350 } }
  },

  // Add-ons (extra, one-time). usd: 0 shows "Free".
  addons: [
    { name: "Extra language (for Starter)", nameAr: "لغة إضافية (لباقة البداية)", usd: 49, sar: 184 },
    { name: "Extra page", nameAr: "صفحة إضافية", usd: 39, sar: 149 },
    { name: "Logo design", nameAr: "تصميم شعار", usd: 79, sar: 299 },
    { name: "Professional email setup", nameAr: "إعداد بريد إلكتروني احترافي", usd: 0, sar: 0,
      note: "Any mailbox plan fee is paid by you", noteAr: "رسوم اشتراك البريد، إن وُجدت، يدفعها العميل" }
  ],

  // Testimonials — REAL client quotes only. While this list is empty, the
  // "What clients say" section on the home page stays hidden.
  // Example (copy, remove the // and fill in):
  // { show: true, name: "Ahmed", business: "AM Contracting", quote: "English quote here", quoteAr: "النص العربي هنا" },
  testimonials: [
  ],

  // Portfolio — only real work. Set show:false to hide an item.
  // link: "" means no button is shown.
  portfolio: [
    {
      show: true,
      title: "My Little Muslim Stars",
      titleAr: "My Little Muslim Stars",
      kind: "Online store",
      kindAr: "متجر إلكتروني",
      text: "Online shop for printable Islamic story and colouring books for children, with a cart, instant PDF downloads and an easy admin page to add new books.",
      textAr: "متجر إلكتروني لكتب القصص والتلوين الإسلامية للأطفال، مع سلة شراء وتحميل فوري لملفات PDF وصفحة إدارة سهلة لإضافة كتب جديدة.",
      tags: ["E-commerce", "PDF downloads", "Admin panel"],
      icon: "book",
      image: "assets/portfolio/my-little-muslim-stars.jpg",
      link: "https://mylittlemuslimstars.com/"
    },
    {
      show: true,
      title: "AM Contracting — Hassan Ali Al-Malki Est.",
      titleAr: "AM للمقاولات — مؤسسة حسن علي المالكي",
      kind: "Client website · Jeddah, Saudi Arabia",
      kindAr: "موقع عميل · جدة، السعودية",
      text: "Bilingual website for a steel structures and contracting company: services, projects, workshop, quote requests, click-to-call and WhatsApp, with local SEO.",
      textAr: "موقع ثنائي اللغة لشركة مقاولات وهياكل حديدية: الخدمات والمشاريع والورشة وطلب عرض سعر والاتصال المباشر وواتساب، مع تحسين محركات البحث المحلية.",
      tags: ["English + Arabic", "Quote requests", "Local SEO"],
      icon: "building",
      image: "assets/portfolio/am-contracting.jpg",
      link: "https://hassanalialmalki.com"
    },
    {
      show: true,
      title: "Maison Élan — fashion store",
      titleAr: "Maison Élan — متجر أزياء",
      kind: "Online shop design",
      kindAr: "تصميم متجر إلكتروني",
      text: "Elegant fashion and modest-wear store with categories, filters, sizes and colours, quick view, a cart and ordering on WhatsApp or checkout.",
      textAr: "متجر أزياء أنيق للملابس والأزياء المحتشمة مع فئات وفلاتر ومقاسات وألوان وعرض سريع وسلة شراء والطلب عبر واتساب أو الدفع.",
      tags: ["E-commerce", "Filters & sizes", "WhatsApp order"],
      icon: "bag",
      image: "assets/portfolio/modern-boutique.jpg",
      link: ""   // add when the Lovable project is published
    }
  ]
};
