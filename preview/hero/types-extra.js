/* Extra sample business types used only by the home-page phone (sample content, not real clients). */
(function () {
  var Q = window.QTYPES; if (!Q) return;
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function make(from, over, en, ar) {
    var T = clone(Q[from]);
    Object.keys(over).forEach(function (k) { T[k] = over[k]; });
    T.sections = ['hero', 'strip', 'menu', 'why', 'cta'];
    ['en', 'ar'].forEach(function (l) { var X = l === 'en' ? en : ar; Object.keys(X).forEach(function (k) { T[l][k] = X[k]; }); });
    return T;
  }
  Q.restaurant = make('food', { label: { en: 'Restaurant / café', ar: 'مطعم / مقهى' }, style: 'elegant', heroIcon: 'utensils', badgeIcon: 'star', cta: 'call', palette: ['#3F6212', '#E9C46A', '#1A2E05'] }, {
    tagline: 'Family dining with fresh Mediterranean dishes', badge: 'Dine in · Takeaway',
    nav: [['menu', 'Menu'], ['why', 'Why us'], ['visit', 'Find us']],
    chips: [['utensils', 'Family seating'], ['phone', 'Book a table']],
    strip: ['Family seating', 'Fresh daily', 'Book a table', 'Order on WhatsApp'],
    menu: { kicker: 'Sample menu', title: 'Our Menu', sampleNote: 'Sample menu and prices', tabs: [
      { name: 'Mains', icon: 'utensils', items: [{ name: 'Grilled chicken plate', desc: 'Rice, salad and garlic sauce', price: 38 }, { name: 'Mixed mezze', desc: 'Hummus, moutabal and warm bread', price: 32 }]},
      { name: 'Drinks', icon: 'coffee', items: [{ name: 'Fresh juice', desc: '', price: 14 }, { name: 'Arabic coffee', desc: '', price: 9 }]}]},
    cta: { title: 'Book your table', text: 'Call or WhatsApp us to book or order ahead.' }
  }, {
    tagline: 'مطعم عائلي بأطباق متوسطية طازجة', badge: 'محلي · سفري',
    nav: [['menu', 'القائمة'], ['why', 'لماذا نحن'], ['visit', 'موقعنا']],
    chips: [['utensils', 'جلسات عائلية'], ['phone', 'احجز طاولة']],
    strip: ['جلسات عائلية', 'طازج يومياً', 'احجز طاولة', 'اطلب عبر واتساب'],
    menu: { kicker: 'قائمة تجريبية', title: 'قائمتنا', sampleNote: 'قائمة وأسعار تجريبية', tabs: [
      { name: 'الأطباق', icon: 'utensils', items: [{ name: 'صحن دجاج مشوي', desc: 'رز وسلطة وثومية', price: 38 }, { name: 'مقبلات مشكلة', desc: 'حمص ومتبل وخبز ساخن', price: 32 }]},
      { name: 'مشروبات', icon: 'coffee', items: [{ name: 'عصير طازج', desc: '', price: 14 }, { name: 'قهوة عربية', desc: '', price: 9 }]}]},
    cta: { title: 'احجز طاولتك', text: 'اتصل أو راسلنا على واتساب للحجز أو الطلب مسبقاً.' }
  });
  Q.clinic = make('salon', { label: { en: 'Clinic', ar: 'عيادة' }, style: 'clean', heroIcon: 'heart', badgeIcon: 'shield', cta: 'book', palette: ['#0E7490', '#7DD3FC', '#0B2530'] }, {
    tagline: 'Friendly family care with easy appointments', badge: 'Book on WhatsApp', secondaryLabel: 'Our services',
    nav: [['menu', 'Services'], ['why', 'Why us'], ['visit', 'Visit']],
    chips: [['calendar', 'Easy appointments'], ['shield', 'Trusted care']],
    strip: ['Family care', 'Easy appointments', 'Clean & private', 'Book on WhatsApp'],
    menu: { kicker: 'Services', title: 'Our services', sampleNote: 'Sample services and prices', tabs: [
      { name: 'General', icon: 'heart', items: [{ name: 'Check-up', desc: 'General consultation', price: 150, unit: '20 min' }, { name: 'Follow-up visit', desc: 'Review and advice', price: 80, unit: '15 min' }]},
      { name: 'Dental', icon: 'sparkles', items: [{ name: 'Cleaning', desc: 'Scale and polish', price: 250, unit: '40 min' }]}]},
    cta: { title: 'Book an appointment', text: 'Send us a WhatsApp message and choose a time that suits you.' }
  }, {
    tagline: 'رعاية عائلية ودودة ومواعيد سهلة', badge: 'احجز عبر واتساب', secondaryLabel: 'خدماتنا',
    nav: [['menu', 'الخدمات'], ['why', 'لماذا نحن'], ['visit', 'زيارتنا']],
    chips: [['calendar', 'مواعيد سهلة'], ['shield', 'رعاية موثوقة']],
    strip: ['رعاية عائلية', 'مواعيد سهلة', 'نظافة وخصوصية', 'احجز عبر واتساب'],
    menu: { kicker: 'الخدمات', title: 'خدماتنا', sampleNote: 'خدمات وأسعار تجريبية', tabs: [
      { name: 'عام', icon: 'heart', items: [{ name: 'كشف عام', desc: 'استشارة عامة', price: 150, unit: '20 دقيقة' }, { name: 'زيارة متابعة', desc: 'مراجعة ونصيحة', price: 80, unit: '15 دقيقة' }]},
      { name: 'الأسنان', icon: 'sparkles', items: [{ name: 'تنظيف', desc: 'تنظيف وتلميع', price: 250, unit: '40 دقيقة' }]}]},
    cta: { title: 'احجز موعدك', text: 'أرسل لنا رسالة على واتساب واختر الوقت المناسب لك.' }
  });
  Q.artist = make('shop', { label: { en: 'Artist / calligraphy', ar: 'فنان / خط عربي' }, style: 'elegant', heroIcon: 'brush', badgeIcon: 'palette', cta: 'order', palette: ['#A16207', '#FDE68A', '#1C1917'] }, {
    tagline: 'Handmade Arabic calligraphy for homes and gifts', badge: 'Custom orders', secondaryLabel: 'See artworks',
    facts: [['gift', 'Gift wrapping']],
    nav: [['menu', 'Artworks'], ['why', 'About'], ['visit', 'Contact']],
    chips: [['brush', 'Made by hand'], ['gift', 'Gift ready']],
    strip: ['Made by hand', 'Custom names', 'Gift wrapping', 'Order on WhatsApp'],
    menu: { kicker: 'Artworks', title: 'Pieces & commissions', sampleNote: 'Sample pieces and prices', tabs: [
      { name: 'Artworks', icon: 'brush', items: [{ name: 'Name in calligraphy', desc: 'Framed, A4', price: 180 }, { name: 'Ayah canvas', desc: 'Gold on black, 50×70', price: 450 }, { name: 'Wedding gift piece', desc: 'Custom names and date', price: 350 }]}]},
    cta: { title: 'Order a custom piece', text: 'Tell us the name or words you want and the size. We reply with a price.' }
  }, {
    tagline: 'خط عربي مصنوع باليد للمنازل والهدايا', badge: 'طلبات خاصة', secondaryLabel: 'شاهد الأعمال',
    facts: [['gift', 'تغليف هدايا']],
    nav: [['menu', 'الأعمال'], ['why', 'عني'], ['visit', 'تواصل']],
    chips: [['brush', 'مصنوع باليد'], ['gift', 'جاهز للإهداء']],
    strip: ['مصنوع باليد', 'أسماء حسب الطلب', 'تغليف هدايا', 'اطلب عبر واتساب'],
    menu: { kicker: 'الأعمال', title: 'لوحات وطلبات خاصة', sampleNote: 'أعمال وأسعار تجريبية', tabs: [
      { name: 'اللوحات', icon: 'brush', items: [{ name: 'اسم بالخط العربي', desc: 'مع إطار، مقاس A4', price: 180 }, { name: 'لوحة آية', desc: 'ذهبي على أسود، 50×70', price: 450 }, { name: 'هدية زواج', desc: 'أسماء وتاريخ حسب الطلب', price: 350 }]}]},
    cta: { title: 'اطلب لوحة خاصة', text: 'أخبرنا بالاسم أو الكلمات والمقاس، وسنرد بالسعر.' }
  });
})();
