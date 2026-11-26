/* QuNab Preview Maker — base content for each website type (English + Arabic).
   Generic sample text only: no made-up places, reviews or numbers about a real client. */
window.QTYPES = {
  food: {
    label: { en: 'Restaurant / Food truck', ar: 'مطعم / فود ترك' },
    style: 'bold', heroIcon: 'truck', cart: true, cta: 'call', badgeIcon: 'flame', currency: 'SAR',
    palette: ['#C2410C', '#FBBF24', '#1C1917'],
    sections: ['hero', 'strip', 'menu', 'why', 'gallery', 'info', 'cta'],
    en: {
      tagline: 'Fresh food, made to order. Call or WhatsApp to order.', badge: 'Fresh daily',
      nav: [['menu', 'Menu'], ['why', 'Why us'], ['visit', 'Find us']],
      facts: [['flame', 'Made fresh to order']], chips: [['flame', 'Fresh off the grill'], ['phone', 'Call to order']],
      strip: ['Made fresh to order', 'Family recipes', 'Order ahead', 'Catering available', 'Order on WhatsApp'],
      menu: { kicker: 'Fresh daily', title: 'Our Menu', tabs: [
        { name: 'Grill', icon: 'flame', items: [
          { name: 'Chicken Tikka', desc: 'Marinated overnight, grilled over charcoal', price: 25, tag: 'Best seller' },
          { name: 'Seekh Kabab Plate', desc: 'Two kababs with naan, salad and chutney', price: 30 },
          { name: 'Mixed Grill Platter', desc: 'A bit of everything, feeds two', price: 55, tag: 'Share' }]},
        { name: 'Rolls', icon: 'utensils', items: [
          { name: 'Chicken Tikka Roll', desc: 'Paratha roll with chutney and onions', price: 14 },
          { name: 'Beef Seekh Roll', desc: 'Mint chutney and pickled onions', price: 15 }]},
        { name: 'Drinks', icon: 'coffee', items: [
          { name: 'Mango Lassi', desc: '', price: 10 }, { name: 'Karak Chai', desc: '', price: 5 }, { name: 'Mint Lemonade', desc: '', price: 8 }]}
      ]},
      why: { kicker: 'Why us', title: 'Made fresh. Made with love.', items: [
        ['flame', 'Cooked to order', 'Every dish is made fresh the moment you order.'],
        ['leaf', 'Good ingredients', 'Fresh meat and vegetables from trusted suppliers.'],
        ['users', 'Catering for events', 'Weddings, office lunches and family dinners.']] },
      gallery: { kicker: 'Gallery', title: 'From our kitchen', badge: 'Your photo here', items: [['flame', 'Grill'], ['utensils', 'Our dishes'], ['home', 'Our place'], ['coffee', 'Chai time']] },
      loc: 'Find us',
      cta: { title: 'Hungry? Call to order.', text: 'Order ahead and skip the line. Pick up hot and fresh.' }
    },
    ar: {
      tagline: 'أكل طازج يُحضَّر عند الطلب. اتصل أو راسلنا على واتساب للطلب.', badge: 'طازج يومياً',
      nav: [['menu', 'القائمة'], ['why', 'لماذا نحن'], ['visit', 'موقعنا']],
      facts: [['flame', 'يُحضَّر طازجاً عند الطلب']], chips: [['flame', 'طازج من الشواية'], ['phone', 'اتصل للطلب']],
      strip: ['يُحضَّر عند الطلب', 'وصفات عائلية', 'اطلب مسبقاً', 'خدمة المناسبات', 'اطلب عبر واتساب'],
      menu: { kicker: 'طازج يومياً', title: 'قائمتنا', tabs: [
        { name: 'مشويات', icon: 'flame', items: [
          { name: 'تكا دجاج', desc: 'متبّل من الليل ومشوي على الفحم', price: 25, tag: 'الأكثر طلباً' },
          { name: 'صحن سيخ كباب', desc: 'سيخان مع خبز نان وسلطة وصلصة', price: 30 },
          { name: 'مشكل مشويات', desc: 'تشكيلة من كل شيء، يكفي شخصين', price: 55, tag: 'للمشاركة' }]},
        { name: 'لفائف', icon: 'utensils', items: [
          { name: 'رول تكا دجاج', desc: 'خبز براتا مع صلصة وبصل', price: 14 },
          { name: 'رول سيخ لحم', desc: 'صلصة النعناع وبصل مخلل', price: 15 }]},
        { name: 'مشروبات', icon: 'coffee', items: [
          { name: 'لاسي مانجو', desc: '', price: 10 }, { name: 'شاي كرك', desc: '', price: 5 }, { name: 'ليمون بالنعناع', desc: '', price: 8 }]}
      ]},
      why: { kicker: 'لماذا نحن', title: 'طازج ومصنوع بحب', items: [
        ['flame', 'يُطهى عند الطلب', 'كل طبق يُحضَّر طازجاً لحظة طلبك.'],
        ['leaf', 'مكونات جيدة', 'لحوم وخضار طازجة من موردين موثوقين.'],
        ['users', 'خدمة المناسبات', 'حفلات الزواج وغداء المكاتب والعزائم العائلية.']] },
      gallery: { kicker: 'معرض الصور', title: 'من مطبخنا', badge: 'صورتك هنا', items: [['flame', 'المشويات'], ['utensils', 'أطباقنا'], ['home', 'مكاننا'], ['coffee', 'وقت الشاي']] },
      loc: 'موقعنا',
      cta: { title: 'جائع؟ اتصل واطلب.', text: 'اطلب مسبقاً ووفّر وقت الانتظار، واستلم طلبك ساخناً وطازجاً.' }
    }
  },

  salon: {
    label: { en: 'Salon & beauty', ar: 'صالون وتجميل' },
    style: 'elegant', heroIcon: 'scissors', cart: false, cta: 'book', badgeIcon: 'sparkles', currency: 'SAR',
    palette: ['#BE185D', '#F4C9A8', '#2A1622'],
    sections: ['hero', 'strip', 'menu', 'about', 'why', 'gallery', 'info', 'cta'],
    en: {
      tagline: 'Hair, nails and beauty in a calm, private space', badge: 'Book on WhatsApp', secondaryLabel: 'See services',
      nav: [['menu', 'Services'], ['about', 'About'], ['visit', 'Visit']],
      facts: [['calendar', 'Easy booking']], chips: [['calendar', 'Book on WhatsApp'], ['heart', 'Bridal packages']],
      strip: ['Bridal & party makeup', 'Hair colour specialists', 'Clean, private rooms', 'Book on WhatsApp'],
      menu: { kicker: 'Services', title: 'Our services', sampleNote: 'Sample prices', tabs: [
        { name: 'Hair', icon: 'scissors', items: [
          { name: 'Haircut & blow-dry', desc: 'Wash, cut and styling', price: 150, unit: '45 min' },
          { name: 'Hair colour', desc: 'Full colour, gentle options', price: 350, unit: 'from', tag: 'Popular' }]},
        { name: 'Nails', icon: 'sparkles', items: [
          { name: 'Manicure', desc: 'Shape, cuticle care and polish', price: 80, unit: '40 min' },
          { name: 'Spa pedicure', desc: 'Soak, scrub, massage and polish', price: 120, unit: '1 hr' }]},
        { name: 'Makeup', icon: 'brush', items: [
          { name: 'Party makeup', desc: 'Soft glam or full glam', price: 300, unit: '1 hr' },
          { name: 'Bridal package', desc: 'Makeup, hair and trial session', price: 1500, unit: 'from', tag: 'Bridal' }]}
      ]},
      about: { kicker: 'About us', title: 'Beauty, with care', icon: 'heart',
        body: 'A warm, private salon where you can relax. Our team takes time to listen, so you leave looking and feeling your best.',
        points: ['Private rooms', 'Clean tools for every client', 'Products you can trust'] },
      why: { kicker: 'Why choose us', title: "A salon you'll come back to", items: [
        ['calendar', 'Easy booking', 'Pick a service and send us a WhatsApp message. We confirm your time.'],
        ['shield', 'Hygiene first', 'Fresh towels and cleaned tools for every appointment.'],
        ['award', 'Experienced team', 'Hair, nails and makeup under one roof.']] },
      gallery: { kicker: 'Gallery', title: 'Our work', badge: 'Your photo here', items: [['scissors', 'Hair'], ['sparkles', 'Nails'], ['brush', 'Makeup'], ['drop', 'Skin care']] },
      loc: 'Visit us',
      cta: { title: 'Ready for your glow-up?', text: "Send us the service you want and your preferred time. We'll confirm on WhatsApp." }
    },
    ar: {
      tagline: 'شعر وأظافر وتجميل في مكان هادئ وخاص', badge: 'الحجز عبر واتساب', secondaryLabel: 'الخدمات',
      nav: [['menu', 'الخدمات'], ['about', 'من نحن'], ['visit', 'زورونا']],
      facts: [['calendar', 'حجز سهل']], chips: [['calendar', 'الحجز عبر واتساب'], ['heart', 'باقات العرائس']],
      strip: ['مكياج عرائس ومناسبات', 'متخصصون في صبغ الشعر', 'غرف نظيفة وخاصة', 'الحجز عبر واتساب'],
      menu: { kicker: 'الخدمات', title: 'خدماتنا', sampleNote: 'أسعار تجريبية', tabs: [
        { name: 'الشعر', icon: 'scissors', items: [
          { name: 'قص وسشوار', desc: 'غسيل وقص وتصفيف', price: 150, unit: '45 دقيقة' },
          { name: 'صبغة شعر', desc: 'صبغة كاملة بخيارات لطيفة', price: 350, unit: 'يبدأ من', tag: 'الأكثر طلباً' }]},
        { name: 'الأظافر', icon: 'sparkles', items: [
          { name: 'مانيكير', desc: 'تشكيل وعناية وطلاء', price: 80, unit: '40 دقيقة' },
          { name: 'باديكير سبا', desc: 'نقع وتقشير ومساج وطلاء', price: 120, unit: 'ساعة' }]},
        { name: 'المكياج', icon: 'brush', items: [
          { name: 'مكياج سهرة', desc: 'ناعم أو كامل', price: 300, unit: 'ساعة' },
          { name: 'باقة العروس', desc: 'مكياج وتسريحة وجلسة تجربة', price: 1500, unit: 'يبدأ من', tag: 'عرائس' }]}
      ]},
      about: { kicker: 'من نحن', title: 'جمالك باهتمام', icon: 'heart',
        body: 'صالون دافئ وخاص تستطيعين فيه الاسترخاء. فريقنا يستمع إليك جيداً لتخرجي بأجمل إطلالة.',
        points: ['غرف خاصة', 'أدوات نظيفة لكل عميلة', 'منتجات موثوقة'] },
      why: { kicker: 'لماذا تختارينا', title: 'صالون ستعودين إليه', items: [
        ['calendar', 'حجز سهل', 'اختاري الخدمة وأرسلي لنا رسالة واتساب، ونؤكد موعدك.'],
        ['shield', 'النظافة أولاً', 'مناشف نظيفة وأدوات معقمة لكل موعد.'],
        ['award', 'فريق خبير', 'الشعر والأظافر والمكياج تحت سقف واحد.']] },
      gallery: { kicker: 'معرض الصور', title: 'أعمالنا', badge: 'صورتك هنا', items: [['scissors', 'الشعر'], ['sparkles', 'الأظافر'], ['brush', 'المكياج'], ['drop', 'العناية بالبشرة']] },
      loc: 'زورونا',
      cta: { title: 'جاهزة لإطلالة جديدة؟', text: 'أرسلي لنا الخدمة التي تريدينها والوقت المناسب لك، وسنؤكد الموعد عبر واتساب.' }
    }
  },

  contractor: {
    label: { en: 'Contractor / workshop', ar: 'مقاولات / ورشة' },
    style: 'strong', heroIcon: 'hammer', logoIcon: 'building', cart: false, cta: 'quote', badgeIcon: 'shield', currency: 'SAR',
    palette: ['#D97706', '#FCD34D', '#0F172A'],
    sections: ['hero', 'strip', 'menu', 'gallery', 'steps', 'why', 'info', 'cta'],
    en: {
      tagline: 'Quality building, repair and installation work for homes and businesses', badge: 'Free site visit', secondaryLabel: 'Our services',
      nav: [['menu', 'Services'], ['gallery', 'Projects'], ['how', 'How we work'], ['visit', 'Contact']],
      facts: [['ruler', 'Free measurement']], chips: [['ruler', 'Free measurement'], ['shield', 'Quality work']],
      strip: ['Free site visit', 'Clear quotes', 'On-time work', 'Clean finish'],
      menu: { kicker: 'Services', title: 'What we do', sampleNote: 'Prices depend on size — ask for a free quote', tabs: [
        { name: 'Installation', icon: 'building', items: [
          { name: 'Windows & doors', desc: 'Supply and installation', price: 'Free quote', icon: 'layout' },
          { name: 'Kitchens & cabinets', desc: 'Made to measure', price: 'Free quote', icon: 'package' }]},
        { name: 'Repairs', icon: 'wrench', items: [
          { name: 'Repairs & maintenance', desc: 'Fast fixes for homes and shops', price: 'Free quote', icon: 'wrench' },
          { name: 'Renovation', desc: 'Small and large jobs', price: 'Free quote', icon: 'hammer' }]}
      ]},
      gallery: { kicker: 'Projects', title: 'Recent work', badge: 'Your project photo', items: [['home', 'Homes'], ['building', 'Offices'], ['bag', 'Shops'], ['wrench', 'Repairs']] },
      steps: { kicker: 'How we work', title: 'Simple from start to finish', items: [
        ['Send a message', 'Tell us what you need on WhatsApp, with a photo if you can.'],
        ['Free site visit', 'We measure, advise on materials and send a clear quote.'],
        ['We build & install', 'Clean, on-time work.']] },
      why: { kicker: 'Why us', title: 'Built to last', items: [
        ['ruler', 'Exact measurements', 'We measure on site, so everything fits the first time.'],
        ['shield', 'Quality materials', 'We use materials that last.'],
        ['clock', 'On time', 'Clear dates, and we keep them.']] },
      loc: 'Workshop',
      cta: { title: 'Get a free quote today', text: "Send a photo and rough size on WhatsApp. We'll reply with a price and a time for a site visit." }
    },
    ar: {
      tagline: 'أعمال بناء وصيانة وتركيب بجودة عالية للمنازل والمحلات', badge: 'زيارة موقع مجانية', secondaryLabel: 'خدماتنا',
      nav: [['menu', 'الخدمات'], ['gallery', 'أعمالنا'], ['how', 'طريقة العمل'], ['visit', 'تواصل']],
      facts: [['ruler', 'قياس مجاني']], chips: [['ruler', 'قياس مجاني'], ['shield', 'عمل بجودة']],
      strip: ['زيارة موقع مجانية', 'عروض أسعار واضحة', 'التزام بالمواعيد', 'تشطيب نظيف'],
      menu: { kicker: 'الخدمات', title: 'ماذا نقدم', sampleNote: 'السعر حسب المقاس — اطلب عرض سعر مجاني', tabs: [
        { name: 'التركيب', icon: 'building', items: [
          { name: 'نوافذ وأبواب', desc: 'توريد وتركيب', price: 'عرض سعر مجاني', icon: 'layout' },
          { name: 'مطابخ وخزائن', desc: 'تفصيل حسب المقاس', price: 'عرض سعر مجاني', icon: 'package' }]},
        { name: 'الصيانة', icon: 'wrench', items: [
          { name: 'إصلاح وصيانة', desc: 'إصلاح سريع للمنازل والمحلات', price: 'عرض سعر مجاني', icon: 'wrench' },
          { name: 'ترميم', desc: 'أعمال صغيرة وكبيرة', price: 'عرض سعر مجاني', icon: 'hammer' }]}
      ]},
      gallery: { kicker: 'أعمالنا', title: 'مشاريع حديثة', badge: 'صورة مشروعك', items: [['home', 'منازل'], ['building', 'مكاتب'], ['bag', 'محلات'], ['wrench', 'صيانة']] },
      steps: { kicker: 'طريقة العمل', title: 'خطوات بسيطة من البداية للنهاية', items: [
        ['أرسل رسالة', 'أخبرنا بما تحتاجه عبر واتساب، ومعه صورة إن أمكن.'],
        ['زيارة مجانية', 'نقيس ونقترح المواد ونرسل لك عرض سعر واضح.'],
        ['ننفذ ونركّب', 'عمل نظيف وفي الموعد.']] },
      why: { kicker: 'لماذا نحن', title: 'عمل يدوم', items: [
        ['ruler', 'قياسات دقيقة', 'نقيس في الموقع ليكون كل شيء مناسباً من أول مرة.'],
        ['shield', 'مواد بجودة عالية', 'نستخدم مواد تدوم طويلاً.'],
        ['clock', 'في الموعد', 'مواعيد واضحة ونلتزم بها.']] },
      loc: 'الورشة',
      cta: { title: 'اطلب عرض سعر مجاني اليوم', text: 'أرسل صورة ومقاساً تقريبياً عبر واتساب، وسنرد بالسعر وموعد الزيارة.' }
    }
  },

  bakery: {
    label: { en: 'Home bakery / sweets', ar: 'مخبز منزلي / حلويات' },
    style: 'warm', heroIcon: 'cake', cart: true, cta: 'order', badgeIcon: 'heart', currency: 'SAR',
    palette: ['#B45309', '#F9C784', '#3B2418'],
    sections: ['hero', 'strip', 'menu', 'steps', 'why', 'gallery', 'info', 'cta'],
    en: {
      tagline: 'Home-baked cakes, cookies and dessert boxes made to order', badge: 'Order 2 days ahead', secondaryLabel: 'How to order', secondaryTarget: 'how',
      nav: [['menu', 'Order'], ['how', 'How to order'], ['visit', 'Pickup']],
      facts: [['calendar', 'Order 48 hours ahead']], chips: [['cake', 'Custom cakes'], ['gift', 'Gift boxes']],
      strip: ['Baked fresh to order', 'Custom birthday cakes', 'Party boxes', 'Pickup or delivery'],
      menu: { kicker: 'Order online', title: 'Fresh from our oven', tabs: [
        { name: 'Cakes', icon: 'cake', items: [
          { name: 'Chocolate Fudge Cake', desc: '6 inch, serves 8–10', price: 120, tag: 'Best seller' },
          { name: 'Custom Birthday Cake', desc: 'Your design — message us', price: 200, tag: 'From' }]},
        { name: 'Cookies', icon: 'cookie', items: [
          { name: 'Brown Butter Cookies', desc: 'Box of 6', price: 35 },
          { name: 'Date Bites', desc: 'Box of 12', price: 40 }]},
        { name: 'Boxes', icon: 'gift', items: [
          { name: 'Party Dessert Box', desc: 'Cookies, bites and mini cakes', price: 90, tag: 'Seasonal' }]}
      ]},
      steps: { kicker: 'How to order', title: 'Three easy steps', items: [
        ['Choose your treats', "Tap + on anything you'd like."],
        ['Send on WhatsApp', 'Your order is written for you — just press send.'],
        ['Pick up or delivery', 'We confirm the time and payment on WhatsApp.']] },
      why: { kicker: 'Why us', title: "Baked like it's for family", items: [
        ['heart', 'Small batches', 'Every order is baked fresh.'],
        ['leaf', 'Good ingredients', 'Real butter and real ingredients.'],
        ['gift', 'Pretty packaging', 'Ready to gift for birthdays and parties.']] },
      gallery: { kicker: 'Gallery', title: 'Made in our kitchen', badge: 'Your photo here', items: [['cake', 'Birthday cakes'], ['cookie', 'Cookies'], ['gift', 'Gift boxes'], ['coffee', 'Tea-time treats']] },
      loc: 'Pickup',
      cta: { title: 'Something sweet for your next party?', text: "Tell us the date and how many people. We'll suggest the perfect cake or box." }
    },
    ar: {
      tagline: 'كيك وكوكيز وبوكسات حلى منزلية تُخبز حسب الطلب', badge: 'اطلب قبل يومين', secondaryLabel: 'طريقة الطلب', secondaryTarget: 'how',
      nav: [['menu', 'اطلب'], ['how', 'طريقة الطلب'], ['visit', 'الاستلام']],
      facts: [['calendar', 'اطلب قبل 48 ساعة']], chips: [['cake', 'كيك حسب الطلب'], ['gift', 'بوكسات هدايا']],
      strip: ['يُخبز طازجاً عند الطلب', 'كيك أعياد ميلاد حسب الطلب', 'بوكسات للمناسبات', 'استلام أو توصيل'],
      menu: { kicker: 'اطلب أونلاين', title: 'طازج من الفرن', tabs: [
        { name: 'كيك', icon: 'cake', items: [
          { name: 'كيك الشوكولاتة', desc: '6 إنش، يكفي 8–10 أشخاص', price: 120, tag: 'الأكثر طلباً' },
          { name: 'كيك عيد ميلاد حسب الطلب', desc: 'بتصميمك — راسلنا', price: 200, tag: 'يبدأ من' }]},
        { name: 'كوكيز', icon: 'cookie', items: [
          { name: 'كوكيز بالزبدة', desc: 'علبة 6 حبات', price: 35 },
          { name: 'لقيمات التمر', desc: 'علبة 12 حبة', price: 40 }]},
        { name: 'بوكسات', icon: 'gift', items: [
          { name: 'بوكس حلى للمناسبات', desc: 'كوكيز ولقيمات وميني كيك', price: 90, tag: 'موسمي' }]}
      ]},
      steps: { kicker: 'طريقة الطلب', title: 'ثلاث خطوات سهلة', items: [
        ['اختر ما تحب', 'اضغط + على أي منتج.'],
        ['أرسل عبر واتساب', 'طلبك مكتوب جاهز، فقط اضغط إرسال.'],
        ['استلام أو توصيل', 'نؤكد الوقت والدفع عبر واتساب.']] },
      why: { kicker: 'لماذا نحن', title: 'نخبز كأنه لعائلتنا', items: [
        ['heart', 'كميات صغيرة', 'كل طلب يُخبز طازجاً.'],
        ['leaf', 'مكونات جيدة', 'زبدة حقيقية ومكونات طبيعية.'],
        ['gift', 'تغليف أنيق', 'جاهز للإهداء في أعياد الميلاد والمناسبات.']] },
      gallery: { kicker: 'معرض الصور', title: 'من مطبخنا', badge: 'صورتك هنا', items: [['cake', 'كيك أعياد الميلاد'], ['cookie', 'كوكيز'], ['gift', 'بوكسات هدايا'], ['coffee', 'حلى وقت الشاي']] },
      loc: 'الاستلام',
      cta: { title: 'تبحث عن شيء حلو لمناسبتك القادمة؟', text: 'أخبرنا بالتاريخ وعدد الأشخاص، وسنقترح عليك الكيكة أو البوكس المناسب.' }
    }
  },

  coach: {
    label: { en: 'Coach / tutor / courses', ar: 'مدرب / معلم / دورات' },
    style: 'calm', heroIcon: 'cap', cart: false, cta: 'book', badgeIcon: 'globe', currency: 'SAR',
    palette: ['#0F766E', '#F2C14E', '#13293D'],
    sections: ['hero', 'strip', 'menu', 'about', 'steps', 'why', 'info', 'cta'],
    en: {
      tagline: 'One-to-one coaching and small classes that fit your week', badge: 'Online & in person', secondaryLabel: 'See programs',
      nav: [['menu', 'Programs'], ['about', 'About'], ['how', 'How it works']],
      facts: [['users', 'Kids, teens & adults']], chips: [['calendar', 'Free 15-min call'], ['heart', 'Friendly teaching']],
      strip: ['Free first call', 'Small groups', 'Flexible times', 'Kids & adults'],
      menu: { kicker: 'Programs', title: 'Choose your program', sampleNote: 'Sample programs and prices', tabs: [
        { name: 'Coaching', icon: 'sparkles', items: [
          { name: '1-to-1 Session', desc: 'Goals, habits and a clear plan', price: 200, unit: '50 min' },
          { name: '4-Week Program', desc: 'Weekly sessions + WhatsApp support', price: 650, unit: '4 sessions', tag: 'Popular' }]},
        { name: 'Classes', icon: 'book', items: [
          { name: 'Small Group Class', desc: 'Up to 6 students', price: 100, unit: 'per hour' },
          { name: 'Online Course', desc: 'Live classes + recordings', price: 400, unit: '4 weeks' }]}
      ]},
      about: { kicker: 'About', title: 'Learning that feels good', icon: 'book',
        body: 'Patient, friendly teaching with a clear plan for every learner. Classes are small, so every student gets attention.',
        points: ['Clear goals from the first session', 'Progress notes after every class', 'Flexible times'] },
      steps: { kicker: 'How it works', title: 'Start in three steps', items: [
        ['Book a free call', 'A short chat to understand your goals.'],
        ['Get your plan', 'We suggest the right program and schedule.'],
        ['Start learning', 'Join live online, or in person where available.']] },
      why: { kicker: 'Why learn with us', title: 'Small classes. Big progress.', items: [
        ['users', 'Small groups', 'Only a few students in each class.'],
        ['calendar', 'Flexible schedule', 'Morning, evening and weekend slots.'],
        ['message', 'Support between classes', 'Questions answered on WhatsApp.']] },
      gallery: { kicker: 'Gallery', title: 'Our classes', badge: 'Your photo here', items: [['book', 'Lessons'], ['users', 'Groups'], ['video', 'Online'], ['award', 'Progress']] },
      loc: 'Where',
      cta: { title: 'Book your free 15-minute call', text: 'No pressure. Just a friendly chat to see how we can help.' }
    },
    ar: {
      tagline: 'تدريب فردي وحصص صغيرة تناسب جدولك', badge: 'أونلاين وحضورياً', secondaryLabel: 'البرامج',
      nav: [['menu', 'البرامج'], ['about', 'من نحن'], ['how', 'كيف نعمل']],
      facts: [['users', 'للأطفال والشباب والكبار']], chips: [['calendar', 'مكالمة مجانية 15 دقيقة'], ['heart', 'تعليم بأسلوب لطيف']],
      strip: ['أول مكالمة مجانية', 'مجموعات صغيرة', 'أوقات مرنة', 'للأطفال والكبار'],
      menu: { kicker: 'البرامج', title: 'اختر برنامجك', sampleNote: 'برامج وأسعار تجريبية', tabs: [
        { name: 'التدريب', icon: 'sparkles', items: [
          { name: 'جلسة فردية', desc: 'أهداف وعادات وخطة واضحة', price: 200, unit: '50 دقيقة' },
          { name: 'برنامج 4 أسابيع', desc: 'جلسة أسبوعية مع دعم عبر واتساب', price: 650, unit: '4 جلسات', tag: 'الأكثر طلباً' }]},
        { name: 'الحصص', icon: 'book', items: [
          { name: 'حصة مجموعة صغيرة', desc: 'حتى 6 طلاب', price: 100, unit: 'للساعة' },
          { name: 'دورة أونلاين', desc: 'حصص مباشرة مع تسجيلات', price: 400, unit: '4 أسابيع' }]}
      ]},
      about: { kicker: 'من نحن', title: 'تعلّم بشعور مريح', icon: 'book',
        body: 'تعليم صبور وودود مع خطة واضحة لكل متعلم. الحصص صغيرة، فيحصل كل طالب على الاهتمام الكافي.',
        points: ['أهداف واضحة من أول جلسة', 'ملاحظات التقدم بعد كل حصة', 'أوقات مرنة'] },
      steps: { kicker: 'كيف نعمل', title: 'ابدأ في ثلاث خطوات', items: [
        ['احجز مكالمة مجانية', 'محادثة قصيرة لفهم أهدافك.'],
        ['احصل على خطتك', 'نقترح البرنامج والجدول المناسب.'],
        ['ابدأ التعلم', 'حصص مباشرة أونلاين، أو حضورياً حسب المتاح.']] },
      why: { kicker: 'لماذا تتعلم معنا', title: 'حصص صغيرة وتقدم كبير', items: [
        ['users', 'مجموعات صغيرة', 'عدد قليل من الطلاب في كل حصة.'],
        ['calendar', 'جدول مرن', 'أوقات صباحية ومسائية وفي عطلة الأسبوع.'],
        ['message', 'دعم بين الحصص', 'نجيب على أسئلتك عبر واتساب.']] },
      gallery: { kicker: 'معرض الصور', title: 'حصصنا', badge: 'صورتك هنا', items: [['book', 'الدروس'], ['users', 'المجموعات'], ['video', 'أونلاين'], ['award', 'التقدم']] },
      loc: 'أين',
      cta: { title: 'احجز مكالمتك المجانية (15 دقيقة)', text: 'بدون أي التزام، مجرد محادثة ودية لنعرف كيف نساعدك.' }
    }
  },

  shop: {
    label: { en: 'Online shop', ar: 'متجر أونلاين' },
    style: 'clean', heroIcon: 'bag', cart: true, layout: 'grid', cta: 'order', badgeIcon: 'truck', currency: 'SAR',
    palette: ['#4F46E5', '#D6B77A', '#1E1B2E'],
    sections: ['hero', 'strip', 'menu', 'why', 'gallery', 'info', 'cta'],
    en: {
      tagline: 'Quality products, delivered to your door', badge: 'Order on WhatsApp', secondaryLabel: 'Browse products',
      nav: [['menu', 'Shop'], ['why', 'Why us'], ['visit', 'Delivery']],
      facts: [['truck', 'Delivery available']], chips: [['sparkles', 'New arrivals'], ['wa', 'Order on WhatsApp']],
      strip: ['New arrivals', 'Order on WhatsApp', 'Delivery available', 'Easy exchanges'],
      menu: { kicker: 'Shop', title: 'Our collection', tabs: [
        { name: 'Best sellers', icon: 'bag', items: [
          { name: 'Signature Product', desc: 'Our most loved item', price: 149, tag: 'Best seller' },
          { name: 'New Arrival', desc: 'Fresh this week', price: 119, tag: 'New' },
          { name: 'Classic Pick', desc: 'Simple and timeless', price: 99 }]},
        { name: 'Gifts', icon: 'gift', items: [
          { name: 'Gift Set', desc: 'Ready to gift', price: 199, icon: 'gift' },
          { name: 'Gift Card', desc: 'Let them choose', price: 100, icon: 'card' }]}
      ]},
      why: { kicker: 'Why shop with us', title: 'Simple, honest shopping', items: [
        ['truck', 'Fast delivery', 'Quick delivery to your city.'],
        ['shield', 'Easy payment', 'Pay the way that suits you.'],
        ['refresh', 'Easy exchange', "Wrong size? We'll help you exchange it."]] },
      gallery: { kicker: 'Gallery', title: 'Our products', badge: 'Your photo here', items: [['bag', 'New in'], ['gift', 'Gifts'], ['sparkles', 'Best sellers'], ['heart', 'Favourites']] },
      loc: 'Delivery',
      cta: { title: 'Need help choosing?', text: "Send us a message — we'll help with sizes, colours and gift ideas." }
    },
    ar: {
      tagline: 'منتجات مميزة تصل إلى باب بيتك', badge: 'اطلب عبر واتساب', secondaryLabel: 'تصفح المنتجات',
      nav: [['menu', 'المتجر'], ['why', 'لماذا نحن'], ['visit', 'التوصيل']],
      facts: [['truck', 'التوصيل متاح']], chips: [['sparkles', 'وصل حديثاً'], ['wa', 'اطلب عبر واتساب']],
      strip: ['وصل حديثاً', 'اطلب عبر واتساب', 'التوصيل متاح', 'استبدال سهل'],
      menu: { kicker: 'المتجر', title: 'تشكيلتنا', tabs: [
        { name: 'الأكثر مبيعاً', icon: 'bag', items: [
          { name: 'منتجنا المميز', desc: 'الأكثر حباً لدى عملائنا', price: 149, tag: 'الأكثر مبيعاً' },
          { name: 'وصل حديثاً', desc: 'جديد هذا الأسبوع', price: 119, tag: 'جديد' },
          { name: 'اختيار كلاسيكي', desc: 'بسيط وأنيق دائماً', price: 99 }]},
        { name: 'هدايا', icon: 'gift', items: [
          { name: 'طقم هدية', desc: 'جاهز للإهداء', price: 199, icon: 'gift' },
          { name: 'بطاقة هدية', desc: 'دعهم يختارون', price: 100, icon: 'card' }]}
      ]},
      why: { kicker: 'لماذا تتسوق معنا', title: 'تسوق بسيط وصادق', items: [
        ['truck', 'توصيل سريع', 'توصيل سريع إلى مدينتك.'],
        ['shield', 'دفع سهل', 'ادفع بالطريقة التي تناسبك.'],
        ['refresh', 'استبدال سهل', 'المقاس غير مناسب؟ نساعدك في الاستبدال.']] },
      gallery: { kicker: 'معرض الصور', title: 'منتجاتنا', badge: 'صورتك هنا', items: [['bag', 'جديدنا'], ['gift', 'هدايا'], ['sparkles', 'الأكثر مبيعاً'], ['heart', 'المفضلة']] },
      loc: 'التوصيل',
      cta: { title: 'تحتاج مساعدة في الاختيار؟', text: 'راسلنا وسنساعدك في المقاسات والألوان وأفكار الهدايا.' }
    }
  }
};
