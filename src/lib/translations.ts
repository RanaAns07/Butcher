export type Language = "en" | "ar";

export interface ProductTranslation {
    name: string;
    description?: string;
}

export interface Translations {
    // Header
    home: string;
    aboutUs: string;
    questions: string;
    contactUs: string;
    offers: string;
    lamb: string;
    beef: string;
    shopValueBoxes: string;
    products: string;
    chicken: string;
    skeptic: string;
    searchPlaceholder: string;

    // Hero
    offersTitle: string;
    premiumMeatArabic: string;
    premiumMeat: string;
    shopNow: string;

    // Trust Signals
    freshHalal: string;
    freshHalalDesc: string;
    premiumPackaging: string;
    premiumPackagingDesc: string;
    hourDelivery: string;
    hourDeliveryDesc: string;

    // Origin Selector
    shopByOrigin: string;
    globalAssets: string;

    // Bundle Deals
    bundleDeals: string;
    viewAll: string;
    quickBuy: string;
    added: string;
    saveUpTo: string;

    // Category Grid
    shopByCategory: string;
    exploreSelection: string;
    beefMeat: string;
    lambMeat: string;
    freshPoultry: string;
    freshCarcasses: string;
    meatBoxCollection: string;
    marinatedMeat: string;

    // Product Lists
    topRatings: string;
    bestSellers: string;
    soldOutNow: string;
    soldOut: string;

    // Cart
    shoppingCart: string;
    yourCartEmpty: string;
    addItems: string;
    continueShopping: string;
    subtotal: string;
    proceedCheckout: string;

    // Modal
    selectWeight: string;
    addSpices: string;
    noSpices: string;
    pack: string;
    packs: string;
    addToCart: string;
    addingToCart: string;

    // Back to Top
    backToTop: string;

    // Countries
    australia: string;
    pakistan: string;
    newZealand: string;
    somalia: string;
    india: string;

    // Footer
    brandTagline: string;
    quickLinks: string;
    customerSupport: string;
    newsletter: string;
    newsletterDesc: string;
    emailPlaceholder: string;
    subscribe: string;
    allRightsReserved: string;
    weAccept: string;
    followUs: string;
    faq: string;
    shippingPolicy: string;
    halalCertification: string;

    // Additional
    browse: string;
    showingOptions: string;

    // About Us Page
    aboutUsTitle: string;
    brandHero: string;
    luxuryHeadline: string;
    luxurySubheadline: string;
    ourMessage: string;
    ourMessageText: string;
    ourValues: string;
    ourValuesText: string;
    whatWeOffer: string;
    whatWeOfferText: string;
    whoWeServe: string;
    whoWeServeText: string;
    deliveryInfo: string;
    deliveryFastTitle: string;
    deliveryFastText: string;
    deliveryMinTitle: string;
    deliveryMinText: string;
    deliveryWhenTitle: string;
    deliveryWhenText: string;
    deliveryTipTitle: string;
    deliveryTipText: string;
    deliveryWhereTitle: string;
    deliveryWhereText: string;

    // FAQ Page
    faqTitle: string;
    faqQ1: string;
    faqA1: string;
    faqQ2: string;
    faqA2: string;
    faqQ3: string;
    faqA3: string;
    faqQ4: string;
    faqA4: string;
    faqQ5: string;
    faqA5: string;
    faqQ6: string;
    faqA6: string;
    faqQ7: string;
    faqA7: string;
    contactSupportTitle: string;
    contactSupportText: string;
    phone: string;
    email: string;

    // Contact Us Page
    contactUsTitle: string;
    contactUsHeader: string;
    contactUsSubheader: string;
    callDirectly: string;
    formName: string;
    formEmail: string;
    formTopic: string;
    formMessage: string;
    formSend: string;
    formSuccess: string;
    viewLargerMap: string;
    followUsOnSocial: string;

    // Offers Page
    offersPageTitle: string;
    offersPageSubtitle: string;
    tickerText: string;
    discoverOffer: string;
    sale: string;
    valueBoxes: string;
    allOffers: string;
    featuredProducts: string;
    allProductsCollection: string;
}

// Product name translations - EXACT from client site
export const productTranslations: Record<string, ProductTranslation> = {
    "Premium Ribeye Bundle": {
        name: "باقة ريب آي فاخرة",
        description: "لحم بقري ممتاز من أستراليا",
    },
    "Wagyu Striploin Special": {
        name: "واغيو سترب لوين مميز",
        description: "لحم واغيو ياباني فاخر",
    },
    "Mixed Grill Family Pack": {
        name: "باقة المشاوي المشكلة",
        description: "مجموعة كاملة للعائلة",
    },
    "Mixed Grill Bundle": {
        name: "باقة المشاوي المشكلة",
        description: "قطع مميزة متنوعة",
    },
    "Family Pack Special": {
        name: "حزمة العائلة الخاصة",
        description: "باقة عائلية مميزة",
    },
    "Lamb Shoulder Premium Cut": {
        name: "كتف خروف فاخر",
        description: "قطعية مميزة من لحم الخروف",
    },
    "Premium Wagyu Striploin": {
        name: "واغيو سترب لوين فاخر",
    },
    "Australian Angus Ribeye": {
        name: "ريب آي أنجس أسترالي",
    },
    "New Zealand Lamb Chops": {
        name: "ريش خروف نيوزيلندي",
    },
    "Family Mixed Grill Pack": {
        name: "باقة مشويات عائلية",
    },
    "Premium Beef Bundle": {
        name: "باقة لحم بقري فاخرة",
    },
    "Lamb Shoulder Special": {
        name: "كتف خروف مميز",
    },
    "Limited Edition Tomahawk": {
        name: "توماهوك إصدار محدود",
    },
    "Dry-Aged Sirloin Premium": {
        name: "سيرلوين معتق فاخر",
    },
    "Heritage Breed Lamb Rack": {
        name: "ريش خروف من سلالة نادرة",
    },
    "2 Steaks Offer AUS Angus Beef": {
        name: "عرض 2 ستيك لحم أنجس أسترالي",
    },
};

// Main translations object - EXACT from client site
export const translations: Record<Language, Translations> = {
    en: {
        // Header
        home: "Home",
        aboutUs: "About us",
        questions: "Questions",
        contactUs: "Contact us",
        offers: "Offers",
        lamb: "Lamb",
        beef: "Beef",
        shopValueBoxes: "Shop Value Boxes",
        products: "Products",
        chicken: "Chicken",
        skeptic: "Skeptic",
        searchPlaceholder: "Search for any product (Arabic / English)...",

        // Hero
        offersTitle: "OFFERS",
        premiumMeatArabic: "عروض اللحوم الفاخرة",
        premiumMeat: "THIS MONTH PREMIUM MEAT",
        shopNow: "Shop Now",

        // Trust Signals - OFFICIAL CLIENT STRINGS
        freshHalal: "Fresh & Halal",
        freshHalalDesc: "100% certified halal meat sourced from trusted suppliers",
        premiumPackaging: "Delivered in a box",
        premiumPackagingDesc: "Carefully packaged in insulated boxes to maintain freshness",
        hourDelivery: "2-Hour Delivery",
        hourDeliveryDesc: "Lightning-fast cold-chain delivery right to your doorstep",

        // Origin Selector
        shopByOrigin: "Shop by Origin",
        globalAssets: "Over 14 global assets under one roof",

        // Bundle Deals
        bundleDeals: "Bundle Deals",
        viewAll: "View all",
        quickBuy: "QUICK BUY",
        added: "ADDED ✓",
        saveUpTo: "Save up to",

        // Category Grid
        shopByCategory: "Shop by category",
        exploreSelection: "Explore our premium selection",
        beefMeat: "Beef Meat",
        lambMeat: "Lamb Meat",
        freshPoultry: "Fresh Poultry",
        freshCarcasses: "Fresh Whole Carcasses",
        meatBoxCollection: "Meat Box Collection",
        marinatedMeat: "Marinated Meat Selection",

        // Product Lists
        topRatings: "Top Ratings",
        bestSellers: "Best Sellers",
        soldOutNow: "Sold Out Now",
        soldOut: "SOLD OUT",

        // Cart
        shoppingCart: "Shopping Cart",
        yourCartEmpty: "Your cart is empty",
        addItems: "Add some delicious items to get started!",
        continueShopping: "Continue Shopping",
        subtotal: "Subtotal",
        proceedCheckout: "Proceed to Checkout",

        // Modal
        selectWeight: "Select Weight",
        addSpices: "Add Spices (Optional)",
        noSpices: "No spices",
        pack: "pack",
        packs: "packs",
        addToCart: "Add to Cart",
        addingToCart: "Adding to Cart...",

        // Back to Top
        backToTop: "Back to Top",

        // Countries
        australia: "Australia",
        pakistan: "Pakistan",
        newZealand: "New Zealand",
        somalia: "Somalia",
        india: "India",

        // Footer
        brandTagline: "Your trusted source for premium, halal-certified meat delivered fresh to your doorstep. Quality and tradition in every cut.",
        quickLinks: "Quick Links",
        customerSupport: "Customer Support",
        newsletter: "Newsletter",
        newsletterDesc: "Join our meat-loving community",
        emailPlaceholder: "Your email address",
        subscribe: "Subscribe",
        allRightsReserved: "All rights reserved.",
        weAccept: "We accept:",
        followUs: "Follow us:",
        faq: "FAQ",
        shippingPolicy: "Shipping Policy",
        halalCertification: "Halal Certification",

        // Additional
        browse: "Browse",
        showingOptions: "Showing premium {meat} options from selected regions",

        // About Us Page
        aboutUsTitle: "About Us",
        brandHero: "THE PREMIUM BUTCHER",
        luxuryHeadline: "Premium Butcher's Luxury",
        luxurySubheadline: "Where authentic taste meets quality",
        ourMessage: "Our Message",
        ourMessageText: "We aim to be the first choice for meat lovers in the region by offering premium, healthy products that combine authentic flavor with global standards. We bridge the gap between tradition and modernity, ensuring every cut meets the highest expectations.",
        ourValues: "Our Values",
        ourValuesText: "Quality comes first through trusted sourcing from local and international farms such as New Zealand, Australia, and Somalia. We prioritize freshness, sustainability, and ethical practices to deliver meat you can trust.",
        whatWeOffer: "What We Offer",
        whatWeOfferText: "We provide fresh, grass-fed beef, premium Wagyu, tender lamb cuts, and organic poultry. Our selection includes ready-to-cook burgers, grills, cubes, and specialty cuts tailored to your culinary needs.",
        whoWeServe: "Who We Serve",
        whoWeServeText: "We serve families seeking exceptional quality for everyday cooking, restaurants and hotels requiring consistent premium supplies, and food enthusiasts who appreciate the finest cuts and authentic flavors.",
        deliveryInfo: "DELIVERY INFORMATION",
        deliveryFastTitle: "Fast Delivery",
        deliveryFastText: "We provide fast delivery within 2 hours across Muscat. All products are delivered in refrigerated vehicles to maintain freshness and quality from our facility to your doorstep.",
        deliveryMinTitle: "Is there a delivery minimum?",
        deliveryMinText: "There is no minimum order value, and the standard delivery fee is 0.980 Omani Riyals. We believe in accessibility for all customers, whether you're ordering a small selection or stocking up.",
        deliveryWhenTitle: "When do you deliver?",
        deliveryWhenText: "Express 2-hour delivery, all days of the week from 8 AM to 10 PM. Our dedicated delivery team ensures your order arrives fresh and on time, every time.",
        deliveryTipTitle: "Do I need to tip?",
        deliveryTipText: "There's no need to tip your delivery driver. The delivery fee covers the full service. However, if you wish to show appreciation for exceptional service, it's always welcome.",
        deliveryWhereTitle: "Where do you deliver?",
        deliveryWhereText: "THE PREMIUM BUTCHER products are currently available in Muscat. We're expanding our delivery zones to serve more customers across Oman in the near future.",

        // FAQ Page
        faqTitle: "Frequently Asked Questions",
        faqQ1: "What payment methods are available?",
        faqA1: "We accept electronic payments via bank cards (Visa, MasterCard) and local payment gateway.",
        faqQ2: "Can I pay on receipt?",
        faqA2: "Currently, payments are processed electronically only to ensure speedy processing and security.",
        faqQ3: "What are the delivery areas?",
        faqA3: "We deliver throughout Muscat, all days of the week from 10 am to 10 pm.",
        faqQ4: "When will my order be delivered?",
        faqA4: "Delivery is within the same day or the next day depending on the order time and area.",
        faqQ5: "Can I modify or cancel an order?",
        faqA5: "Yes, you can modify or cancel your order within 30 minutes of confirming your order.",
        faqQ6: "Are the meat products fresh?",
        faqA6: "Yes, all of our meat is fresh and prepared daily according to the highest standards of hygiene and quality.",
        faqQ7: "Do you offer halal slaughtered products?",
        faqA7: "Yes, all our products are slaughtered according to Islamic law and under the supervision of competent authorities.",
        contactSupportTitle: "How can I contact the support team?",
        contactSupportText: "Or through WhatsApp / the contact form on our website.",
        phone: "Phone",
        email: "Email",

        // Contact Us Page
        contactUsTitle: "Contact Us",
        contactUsHeader: "Contact us now in Muscat, Sultanate of Oman",
        contactUsSubheader: "We are pleased to communicate with you and answer all your inquiries",
        callDirectly: "Call directly",
        formName: "Full Name",
        formEmail: "Email Address",
        formTopic: "Subject",
        formMessage: "Your Message",
        formSend: "SEND",
        formSuccess: "Thank you! Your message has been sent successfully. We'll get back to you soon.",
        viewLargerMap: "View larger map",
        followUsOnSocial: "Follow us on social media",

        // Offers Page
        offersPageTitle: "عروض اللحوم الفاخرة",
        offersPageSubtitle: "THIS MONTH PREMIUM MEAT OFFERS",
        tickerText: "Mishkak with Skewers - Local Style Offer 1kg • Somali Local Whole Goat Carcass • Premium Wagyu Selection • Fresh Lamb Cuts Special",
        discoverOffer: "Discover the offer",
        sale: "SALE",
        valueBoxes: "Shop Value Boxes",
        allOffers: "All Offers",
        featuredProducts: "Featured Products",
        allProductsCollection: "All Products Collection",
    },
    ar: {
        // Header - EXACT CLIENT STRINGS
        home: "الرئيسية",
        aboutUs: "من نحن",
        questions: "الأسئلة",
        contactUs: "اتصل بنا",
        offers: "العروض",
        lamb: "لحم الضأن",
        beef: "لحم البقر",
        shopValueBoxes: "صناديق القيمة",
        products: "المنتجات",
        chicken: "دجاج",
        skeptic: "المتشككون",
        searchPlaceholder: "ابحث عن أي منتج...",

        // Hero
        offersTitle: "العروض",
        premiumMeatArabic: "عروض اللحوم الفاخرة",
        premiumMeat: "لحوم فاخرة هذا الشهر",
        shopNow: "تسوق الآن",

        // Trust Signals - OFFICIAL CLIENT STRINGS (Fixes 'Hour Delivery-2' bug)
        freshHalal: "طازجة وحلال",
        freshHalalDesc: "لحوم حلال معتمدة 100٪ من موردين موثوقين",
        premiumPackaging: "يتم تسليمها في صندوق",
        premiumPackagingDesc: "معبأة بعناية في صناديق معزولة للحفاظ على النضارة",
        hourDelivery: "تسليم طازج خلال ساعتين",
        hourDeliveryDesc: "توصيل سريع بسلسلة تبريد مباشرة إلى باب منزلك",

        // Origin Selector - EXACT CLIENT STRING
        shopByOrigin: "تسوق حسب المنشأ",
        globalAssets: "أكثر من 14 أصلًا عالميًا تحت سقف واحد",

        // Bundle Deals - EXACT CLIENT STRINGS
        bundleDeals: "عروض الباقات",
        viewAll: "عرض الكل",
        quickBuy: "شراء سريع",
        added: "✓ تمت الإضافة",
        saveUpTo: "وفر حتى",

        // Category Grid
        shopByCategory: "تسوق حسب الفئة",
        exploreSelection: "استكشف مجموعتنا المتميزة",
        beefMeat: "لحم البقر",
        lambMeat: "لحم الخروف",
        freshPoultry: "الدواجن الطازجة",
        freshCarcasses: "ذبائح كاملة طازجة",
        meatBoxCollection: "مجموعة صناديق اللحوم",
        marinatedMeat: "تشكيلة اللحوم المتبلة",

        // Product Lists - EXACT CLIENT STRINGS
        topRatings: "أعلى التقييمات",
        bestSellers: "الأكثر مبيعاً",
        soldOutNow: "تم البيع الآن",
        soldOut: "نفذت الكمية",

        // Cart
        shoppingCart: "عربة التسوق",
        yourCartEmpty: "عربتك فارغة",
        addItems: "أضف بعض العناصر اللذيذة للبدء!",
        continueShopping: "متابعة التسوق",
        subtotal: "المجموع الفرعي",
        proceedCheckout: "المتابعة للدفع",

        // Modal
        selectWeight: "اختر الوزن",
        addSpices: "أضف التوابل (اختياري)",
        noSpices: "بدون توابل",
        pack: "علبة",
        packs: "علب",
        addToCart: "أضف إلى السلة",
        addingToCart: "جاري الإضافة...",

        // Back to Top
        backToTop: "العودة للأعلى",

        // Countries
        australia: "أستراليا",
        pakistan: "باكستان",
        newZealand: "نيوزيلندا",
        somalia: "الصومال",
        india: "الهند",

        // Footer
        brandTagline: "مصدرك الموثوق للحوم الحلال المعتمدة والمميزة التي يتم توصيلها طازجة إلى باب منزل ك. الجودة والتقليد في كل قطعة.",
        quickLinks: "روابط سريعة",
        customerSupport: "دعم العملاء",
        newsletter: "النشرة الإخبارية",
        newsletterDesc: "انضم إلى مجتمع محبي اللحوم لدينا",
        emailPlaceholder: "عنوان بريدك الإلكتروني",
        subscribe: "اشترك",
        allRightsReserved: "جميع الحقوق محفوظة.",
        weAccept: "نقبل:",
        followUs: "تابعنا:",
        faq: "الأسئلة الشائعة",
        shippingPolicy: "سياسة الشحن",
        halalCertification: "شهادة الحلال",

        // Additional
        browse: "تصفح",
        showingOptions: "عرض خيارات {meat} الفاخرة من المناطق المختارة",

        // About Us Page
        aboutUsTitle: "من نحن",
        brandHero: "القصاب المميز",
        luxuryHeadline: "رفاهية القصاب المميز",
        luxurySubheadline: "حيث يلتقي الذوق الأصيل بالجودة",
        ourMessage: "رسالتنا",
        ourMessageText: "نهدف إلى أن نكون الخيار الأول لعشاق اللحوم في المنطقة من خلال تقديم منتجات ممتازة وصحية تجمع بين النكهة الأصيلة والمعايير العالمية. نحن نربط بين التقليد والحداثة، مما يضمن أن كل قطعة تلبي أعلى التوقعات.",
        ourValues: "قيمنا",
        ourValuesText: "الجودة تأتي أولاً من خلال المصادر الموثوقة من المزارع المحلية والدولية مثل نيوزيلندا وأستراليا والصومال. نعطي الأولوية للنضارة والاستدامة والممارسات الأخلاقية لتقديم لحوم يمكنك الوثوق بها.",
        whatWeOffer: "ما نقدمه",
        whatWeOfferText: "نحن نقدم لحم بقري طازج يتغذى على العشب، واغيو فاخر، قطع لحم ضأن طرية، ودواجن عضوية. يشمل اختيارنا برغر جاهز للطهي، مشاوي، مكعبات، وقطع خاصة مصممة لتلبية احتياجاتك الطهوية.",
        whoWeServe: "من نخدم",
        whoWeServeText: "نحن نخدم العائلات التي تسعى للحصول على جودة استثنائية للطهي اليومي، والمطاعم والفنادق التي تتطلب إمدادات ممتازة ومتسقة، وعشاق الطعام الذين يقدرون أفضل القطع والنكهات الأصيلة.",
        deliveryInfo: "معلومات التوصيل",
        deliveryFastTitle: "توصيل سريع",
        deliveryFastText: "نوفر التوصيل السريع خلال ساعتين في جميع أنحاء مسقط. يتم توصيل جميع المنتجات في مركبات مبردة للحفاظ على النضارة والجودة من منشأتنا إلى عتبة داركم.",
        deliveryMinTitle: "هل يوجد حد أدنى للتوصيل؟",
        deliveryMinText: "لا يوجد حد أدنى لقيمة الطلب، ورسوم التوصيل القياسية هي 0.980 ريال عماني. نحن نؤمن بإمكانية الوصول لجميع العملاء، سواء كنت تطلب مجموعة صغيرة أو تخزن احتياجاتك.",
        deliveryWhenTitle: "متى تقومون بالتوصيل؟",
        deliveryWhenText: "توصيل سريع لمدة ساعتين، جميع أيام الأسبوع من الساعة 8 صباحًا حتى 10 مساءً. يضمن فريق التوصيل المخصص لدينا وصول طلبك طازجًا وفي الوقت المحدد، في كل مرة.",
        deliveryTipTitle: "هل أحتاج إلى إكرامية؟",
        deliveryTipText: "لا حاجة لإعطاء إكرامية لسائق التوصيل. رسوم التوصيل تغطي الخدمة الكاملة. ومع ذلك، إذا كنت ترغب في إظهار التقدير للخدمة الاستثنائية، فهو دائمًا موضع ترحيب.",
        deliveryWhereTitle: "أين تقومون بالتوصيل؟",
        deliveryWhereText: "منتجات القصاب المميز متاحة حاليًا في مسقط. نحن نوسع مناطق التوصيل لخدمة المزيد من العملاء في جميع أنحاء عمان في المستقبل القريب.",

        // FAQ Page
        faqTitle: "الأسئلة الشائعة",
        faqQ1: "ما هي طرق الدفع المتاحة؟",
        faqA1: "نقبل الدفع الإلكتروني عبر البطاقات البنكية (فيزا، ماستركارد) وبوابة الدفع المحلية.",
        faqQ2: "هل يمكنني الدفع عند الاستلام؟",
        faqA2: "حاليًا، تتم معالجة المدفوعات إلكترونيًا فقط لضمان السرعة في المعالجة والأمان.",
        faqQ3: "ما هي مناطق التوصيل؟",
        faqA3: "نقوم بالتوصيل في جميع أنحاء مسقط، جميع أيام الأسبوع من الساعة 10 صباحًا حتى 10 مساءً.",
        faqQ4: "متى سيتم توصيل طلبي؟",
        faqA4: "يتم التوصيل في نفس اليوم أو في اليوم التالي حسب وقت الطلب والمنطقة.",
        faqQ5: "هل يمكنني تعديل أو إلغاء الطلب؟",
        faqA5: "نعم، يمكنك تعديل أو إلغاء طلبك خلال 30 دقيقة من تأكيد طلبك.",
        faqQ6: "هل منتجات اللحوم طازجة؟",
        faqA6: "نعم، جميع لحومنا طازجة ويتم تحضيرها يوميًا وفقًا لأعلى معايير النظافة والجودة.",
        faqQ7: "هل تقدمون منتجات مذبوحة حلال؟",
        faqA7: "نعم، جميع منتجاتنا مذبوحة وفقًا للشريعة الإسلامية وتحت إشراف الجهات المختصة.",
        contactSupportTitle: "كيف يمكنني التواصل مع فريق الدعم؟",
        contactSupportText: "أو من خلال واتساب / نموذج الاتصال على موقعنا.",
        phone: "الهاتف",
        email: "البريد الإلكتروني",

        // Contact Us Page
        contactUsTitle: "اتصل بنا",
        contactUsHeader: "تواصل معنا الآن في مسقط، سلطنة عمان",
        contactUsSubheader: "يسعدنا التواصل معكم والإجابة على جميع استفساراتكم",
        callDirectly: "اتصل مباشرة",
        formName: "الاسم الكامل",
        formEmail: "البريد الإلكتروني",
        formTopic: "الموضوع",
        formMessage: "رسالتك",
        formSend: "إرسال",
        formSuccess: "شكراً لك! تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.",
        viewLargerMap: "عرض خريطة أكبر",
        followUsOnSocial: "تابعنا على وسائل التواصل الاجتماعي",

        // Offers Page
        offersPageTitle: "عروض اللحوم الفاخرة",
        offersPageSubtitle: "عروض اللحوم الفاخرة لهذا الشهر",
        tickerText: "مشكاك مع أسياخ - عرض محلي 1 كجم • ذبيحة ماعز صومالي محلي كاملة • مجموعة واغيو فاخرة • قطع لحم ضأن طازجة خاصة",
        discoverOffer: "اكتشف العرض",
        sale: "تخفيضات",
        valueBoxes: "صناديق القيمة",
        allOffers: "جميع العروض",
        featuredProducts: "المنتجات المميزة",
        allProductsCollection: "مجموعة جميع المنتجات",
    },
};

// Helper function to translate product names
export const translateProduct = (productName: string, language: Language): string => {
    if (language === "ar" && productTranslations[productName]) {
        return productTranslations[productName].name;
    }
    return productName;
};

// Helper function to get product description
export const getProductDescription = (productName: string, language: Language): string | undefined => {
    if (language === "ar" && productTranslations[productName]) {
        return productTranslations[productName].description;
    }
    return undefined;
};

// Helper for bilingual search
export const searchProducts = (query: string, products: any[], language: Language): any[] => {
    if (!query || query.trim() === "") return products;

    const lowerQuery = query.toLowerCase().trim();

    return products.filter((product) => {
        const englishName = product.title?.toLowerCase() || product.name?.toLowerCase() || "";
        const arabicName = translateProduct(product.title || product.name, "ar").toLowerCase();

        return englishName.includes(lowerQuery) || arabicName.includes(lowerQuery);
    });
};
