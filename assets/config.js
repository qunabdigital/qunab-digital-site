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
  // Social links: paste the full link. Leave "" to hide. They show in the footer automatically.
  instagram: "",                          // e.g. "https://instagram.com/qunabdigital"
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
  pricing: {
    // 1 USD = 3.75 SAR. The home page and the pricing page both read these numbers.
    starter:  { usd: 199, sar: 749 },
    business: { usd: 299, sar: 1119 },
    pro:      { usd: 399, sar: 1499 },
    care:     { usd: "50–100", sar: "190–375" }
  },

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
      title: "AM Contracting",
      titleAr: "AM للمقاولات",
      kind: "Client website · Saudi Arabia",
      kindAr: "موقع عميل · السعودية",
      text: "Bilingual website for a steel structures and contracting company: services, projects, workshop, quote requests, click-to-call and WhatsApp, with local SEO.",
      textAr: "موقع ثنائي اللغة لشركة مقاولات وهياكل حديدية: الخدمات والمشاريع والورشة وطلب عرض سعر والاتصال المباشر وواتساب، مع تحسين محركات البحث المحلية.",
      tags: ["English + Arabic", "Quote requests", "Local SEO"],
      icon: "building",
      image: "assets/portfolio/am-contracting.jpg",
      link: "https://almalkicontracting.com"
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
