(function () {
  "use strict";

  var SLIDE_DURATION_MS = 5000;
  var SWIPE_THRESHOLD_PX = 40;

  var translations = {
    en: {
      skip_to_content: "Skip to main content",
      brand_name: "MISHRA CATERERS",
      brand_sub: "PURE VEG",
      nav_home: "Home",
      nav_services: "Services",
      nav_menu: "Menu",
      nav_gallery: "Gallery",
      btn_book_now: "Book Now",
      btn_view_menu: "View Menu",
      pure_veg_badge: "100% PURE VEG",
      hero_script: "Delicious Moments,",
      hero_h1_gold: "Perfectly Catered",
      hero_h1_cream: "for Every Occasion",
      hero_call_prefix: "Call for Appointment:",
      tab_01: "Weddings",
      tab_02: "Corporate",
      tab_03: "Family Functions",
      tab_04: "Live Counters",
      trust_1: "100% Pure Veg",
      trust_2: "Quality Ingredients",
      trust_3: "Hygienic & Fresh",
      trust_4: "Experienced Team",
      services_script: "Crafted with Care",
      services_title: "Our Services",
      srv_1_t: "Wedding Catering",
      srv_1_d: "Grand multi-day wedding feasts crafted with royal hospitality.",
      srv_2_t: "Corporate Event Catering",
      srv_2_d: "Punctual, immaculate service for conferences and office gatherings.",
      srv_3_t: "Birthday & Family Functions",
      srv_3_d: "Warm, customized spreads for milestones and intimate pujas.",
      srv_4_t: "Pure Vegetarian Catering",
      srv_4_d: "Strictly 100% vegetarian kitchens with dedicated utensils.",
      srv_5_t: "Buffet & Live Food Counters",
      srv_5_d: "Interactive chaat, dosa, and tawa stations prepared fresh.",
      srv_6_t: "Customized Menu Planning",
      srv_6_d: "Tailored regional and Pan-Indian menus to suit your guests.",
      menu_script: "Signature Flavours",
      menu_title: "Menu Highlights",
      menu_tab_starters: "Starters",
      menu_tab_mains: "Main Course",
      menu_tab_live: "Live Counters",
      menu_tab_desserts: "Desserts",
      dish_1_t: "Achari Paneer Tikka",
      dish_1_d: "Char-grilled cottage cheese marinated in pickled spices and mint.",
      dish_2_t: "Royal Hara Bhara Kabab",
      dish_2_d: "Crisp spinach and green pea medallions stuffed with roasted cashews.",
      dish_3_t: "Signature Dal Makhani & Paneer",
      dish_3_d: "Slow-simmered black lentils finished with white butter and cream.",
      dish_4_t: "Royal Wedding Thali Spread",
      dish_4_d: "Saffron dum biryani, seasonal sabzis, and artisanal Indian breads.",
      dish_5_t: "Banarasi Chaat & Pani Puri",
      dish_5_d: "Crisp puris, spiced tamarind water, and chilled dahi bhalla.",
      dish_6_t: "Sizzling Tawa Pulao & Pav Bhaji",
      dish_6_d: "Prepared hot to order with aromatic Nagpur-style spice blends.",
      dish_7_t: "Kesar Gulab Jamun & Rabri",
      dish_7_d: "Warm khoya dumplings served over saffron-infused thickened milk.",
      dish_8_t: "Chilled Kesar Rasmalai",
      dish_8_d: "Delicate paneer discs poached in cardamom milk with pistachios.",
      gallery_script: "Moments of Hospitality",
      gallery_title: "Gallery",
      how_script: "Simple & Personal",
      how_title: "How Booking Works",
      step_1_t: "01. Call us",
      step_1_d: "Share your event date, venue in Nagpur, and guest count.",
      step_2_t: "02. Plan your menu",
      step_2_d: "Customize starters, main courses, live counters, and mithai.",
      step_3_t: "03. Confirm date",
      step_3_d: "Lock in your celebration schedule and service requirements.",
      step_4_t: "04. We serve",
      step_4_d: "Our team handles setup, fresh cooking, and warm hospitality.",
      footer_script: "We Cater, You Celebrate!",
      footer_wa: "WhatsApp: +91 99601 71500",
      footer_location: "Nagpur, Maharashtra",
      footer_copy: "Mishra Caterers • 100% Pure Vegetarian Catering • Nagpur",
      wa_notify: "Contact us",
      full_menu_script: "Complete Selection",
      full_menu_title: "Full Menu Listing",
      mc_1: "Starters",
      mc_2: "Chaat and Live Counter",
      mc_3: "Main Course (Vegetables)",
      mc_4: "Dal",
      mc_5: "Rice",
      mc_6: "Breads",
      mc_7: "Savouries",
      mc_8: "Salads and Pickle",
      mc_9: "Sweets",
      mi_1: "Milkshake",
      mi_2: "Pineapple Shake",
      mi_3: "Tomato Soup",
      mi_4: "Hot and Sour Soup",
      mi_5: "Manchow Soup",
      mi_6: "Hara Bhara Kabab",
      mi_7: "Dry Manchurian",
      mi_8: "Paneer Tikka",
      mi_9: "Soya Chaap",
      mi_10: "Veg Cutlet",
      mi_11: "Crispy Veg",
      mi_12: "Spring Roll",
      mi_13: "Aloo Tikki",
      mi_14: "Papdi Chaat",
      mi_15: "Sev Puri",
      mi_16: "Dahi Bhalla",
      mi_17: "Gujiya Vada",
      mi_18: "Dahi Kachori",
      mi_19: "Crispy Veg",
      mi_20: "Veg Manchurian",
      mi_21: "Veg Noodles",
      mi_22: "Pasta",
      mi_23: "Milk Pasta (White Sauce)",
      mi_24: "Salted Pasta",
      mi_25: "Masala Dosa",
      mi_26: "Paneer Chilla",
      mi_27: "Aloo Gobi Matar (potato, cauliflower, peas)",
      mi_28: "Chole Paneer",
      mi_29: "Matar Paneer",
      mi_30: "Paneer Masala",
      mi_31: "Lachha Paneer",
      mi_32: "Masala Baingan (spiced brinjal)",
      mi_33: "Masala Bhindi (spiced okra)",
      mi_34: "Aloo Dum Cashew Curry",
      mi_35: "Rajma (kidney bean curry)",
      mi_36: "Veg Kolhapuri",
      mi_37: "Methi Malai Matar",
      mi_38: "Mix Veg",
      mi_39: "Tawa Veg",
      mi_40: "Dal Fry",
      mi_41: "Dal Bhaji",
      mi_42: "Mix Dal Fry",
      mi_43: "Dal Makhani",
      mi_44: "Dal Tadka",
      mi_45: "Plain Rice",
      mi_46: "Jeera (Cumin) Rice",
      mi_47: "Veg Pulao",
      mi_48: "Veg Biryani",
      mi_49: "Masala Rice",
      mi_50: "Phulka Roti",
      mi_51: "Rumali Roti",
      mi_52: "Tandoori Roti",
      mi_53: "Butter Naan",
      mi_54: "Plain Puri",
      mi_55: "Masala Puri",
      mi_56: "Methi (Fenugreek) Puri",
      mi_57: "Palak (Spinach) Puri",
      mi_58: "Moong Pakoda",
      mi_59: "Palak (Spinach) Pakoda",
      mi_60: "Chilli Pakoda",
      mi_61: "Aloo Bonda",
      mi_62: "Mini Aloo Bonda",
      mi_63: "Papad",
      mi_64: "Onion Pakoda",
      mi_65: "Disco Papad",
      mi_66: "Moong Papad",
      mi_67: "Green Salad",
      mi_68: "Moth Bean Salad",
      mi_69: "Macaroni Salad",
      mi_70: "Pickle",
      mi_71: "Chhena Tarbooj",
      mi_72: "Raj Bhog",
      mi_73: "Rabri Jalebi",
      mi_74: "Dahi Jalebi",
      mi_75: "Gajar (Carrot) Halwa",
      mi_76: "Moong Dal Halwa",
      mi_77: "Shahi Tukda",
      mi_78: "Gulab Jamun",
      mi_79: "Pakiza",
      mi_80: "Kala Jamun",
      mi_81: "Coconut Barfi",
      why_script: "Our Promise",
      why_title: "Why Choose Us?",
      why_1_t: "Taste",
      why_1_d: "Pure vegetarian dishes, made with hand-picked spices and time-honoured recipes, that your guests will remember.",
      why_2_t: "Hygiene",
      why_2_d: "Clean kitchens, pure-veg utensils and fresh ingredients, because your guests' health matters to us.",
      why_3_t: "Budget",
      why_3_d: "Generous hospitality and menus planned around your budget, with no compromise on taste.",
      why_4_t: "Professionalism",
      why_4_d: "On-time setup and courteous, uniformed staff, so you can relax and enjoy your celebration."
    },
    hi: {
      skip_to_content: "मुख्य सामग्री पर जाएँ",
      brand_name: "मिश्रा केटरर्स",
      brand_sub: "शुद्ध शाकाहारी",
      nav_home: "होम",
      nav_services: "सेवाएँ",
      nav_menu: "मेनू",
      nav_gallery: "गैलरी",
      btn_book_now: "अभी बुक करें",
      btn_view_menu: "मेनू देखें",
      pure_veg_badge: "100% शुद्ध शाकाहारी",
      hero_script: "स्वादिष्ट पल,",
      hero_h1_gold: "हर अवसर के लिए",
      hero_h1_cream: "बेहतरीन केटरिंग",
      hero_call_prefix: "अपॉइंटमेंट के लिए कॉल करें:",
      tab_01: "विवाह",
      tab_02: "कॉर्पोरेट",
      tab_03: "पारिवारिक समारोह",
      tab_04: "लाइव काउंटर",
      trust_1: "100% शुद्ध शाकाहारी",
      trust_2: "उत्तम सामग्री",
      trust_3: "स्वच्छ और ताज़ा",
      trust_4: "अनुभवी टीम",
      services_script: "सस्नेह प्रस्तुत",
      services_title: "हमारी सेवाएँ",
      srv_1_t: "विवाह केटरिंग",
      srv_1_d: "शाही आतिथ्य के साथ भव्य बहु-दिवसीय विवाह दावतें।",
      srv_2_t: "कॉर्पोरेट इवेंट केटरिंग",
      srv_2_d: "कॉन्फ़्रेंस और ऑफ़िस आयोजनों के लिए समयबद्ध, सुव्यवस्थित सेवा।",
      srv_3_t: "जन्मदिन और पारिवारिक समारोह",
      srv_3_d: "खास अवसरों और पूजा समारोहों के लिए आत्मीय, मनपसंद व्यंजन।",
      srv_4_t: "शुद्ध शाकाहारी केटरिंग",
      srv_4_d: "अलग बर्तनों के साथ पूर्णतः 100% शुद्ध शाकाहारी रसोई।",
      srv_5_t: "बुफ़े और लाइव फ़ूड काउंटर",
      srv_5_d: "ताज़ा तैयार होने वाले चाट, डोसा और तवा लाइव काउंटर।",
      srv_6_t: "कस्टमाइज़्ड मेनू प्लानिंग",
      srv_6_d: "आपके मेहमानों की पसंद के अनुसार क्षेत्रीय और पैन-इंडियन मेनू।",
      menu_script: "खास स्वाद",
      menu_title: "मेनू की झलकियाँ",
      menu_tab_starters: "स्टार्टर्स",
      menu_tab_mains: "मुख्य व्यंजन",
      menu_tab_live: "लाइव काउंटर",
      menu_tab_desserts: "मिठाइयाँ",
      dish_1_t: "अचारी पनीर टिक्का",
      dish_1_d: "अचारी मसालों और पुदीने में मैरिनेट किया तंदूरी पनीर।",
      dish_2_t: "शाही हरा भरा कबाब",
      dish_2_d: "भुने काजू की स्टफ़िंग के साथ कुरकुरे पालक और मटर के कबाब।",
      dish_3_t: "सिग्नेचर दाल मखनी और पनीर",
      dish_3_d: "सफ़ेद मक्खन और क्रीम के साथ धीमी आँच पर पकी काली दाल।",
      dish_4_t: "शाही वेडिंग थाली",
      dish_4_d: "केसर दम बिरयानी, मौसमी सब्ज़ियाँ और पारंपरिक भारतीय रोटियाँ।",
      dish_5_t: "बनारसी चाट और पानी पूरी",
      dish_5_d: "कुरकुरी पूरी, मसालेदार इमली का पानी और ठंडा दही भल्ला।",
      dish_6_t: "तवा पुलाव और पाव भाजी",
      dish_6_d: "नागपुरिया मसालों के साथ ऑर्डर पर गरमागरम तैयार।",
      dish_7_t: "केसर गुलाब जामुन और रबड़ी",
      dish_7_d: "केसर युक्त गाढ़ी रबड़ी के साथ गरमागरम खोया गुलाब जामुन।",
      dish_8_t: "ठंडी केसर रसमलाई",
      dish_8_d: "इलायची वाले दूध में भीगी, पिस्ता से सजी मुलायम रसमलाई।",
      gallery_script: "आतिथ्य के पल",
      gallery_title: "गैलरी",
      how_script: "सरल और आत्मीय",
      how_title: "बुकिंग कैसे होती है",
      step_1_t: "01. कॉल करें",
      step_1_d: "अपने कार्यक्रम की तारीख, नागपुर में स्थान और मेहमानों की संख्या बताएँ।",
      step_2_t: "02. मेनू चुनें",
      step_2_d: "स्टार्टर्स, मुख्य व्यंजन, लाइव काउंटर और मिठाइयाँ अपनी पसंद से तय करें।",
      step_3_t: "03. तारीख पक्की करें",
      step_3_d: "अपने समारोह का शेड्यूल और सेवा की आवश्यकताएँ सुनिश्चित करें।",
      step_4_t: "04. हम सेवा करते हैं",
      step_4_d: "हमारी टीम सजावट, ताज़ा भोजन और आत्मीय स्वागत का ध्यान रखती है।",
      footer_script: "हम परोसें, आप जश्न मनाएँ!",
      footer_wa: "व्हाट्सऐप: +91 99601 71500",
      footer_location: "नागपुर, महाराष्ट्र",
      footer_copy: "मिश्रा केटरर्स • 100% शुद्ध शाकाहारी केटरिंग • नागपुर",
      wa_notify: "संपर्क करें",
      full_menu_script: "संपूर्ण चयन",
      full_menu_title: "संपूर्ण मेनू सूची",
      mc_1: "स्टार्टर्स",
      mc_2: "चाट और लाइव काउंटर",
      mc_3: "मुख्य व्यंजन (सब्ज़ियाँ)",
      mc_4: "दाल",
      mc_5: "चावल",
      mc_6: "रोटियाँ और पूरियाँ",
      mc_7: "नमकीन और पकोड़े",
      mc_8: "सलाद और अचार",
      mc_9: "मिठाइयाँ",
      mi_1: "मिल्कशेक",
      mi_2: "पाइनएप्पल शेक",
      mi_3: "टमाटर सूप",
      mi_4: "हॉट एंड सॉर सूप",
      mi_5: "मनचाऊ सूप",
      mi_6: "हरा भरा कबाब",
      mi_7: "ड्राई मंचूरियन",
      mi_8: "पनीर टिक्का",
      mi_9: "सोया चाप",
      mi_10: "वेज कटलेट",
      mi_11: "क्रिस्पी वेज",
      mi_12: "स्प्रिंग रोल",
      mi_13: "आलू टिक्की",
      mi_14: "पापड़ी चाट",
      mi_15: "सेव पूरी",
      mi_16: "दही भल्ला",
      mi_17: "गुजिया वड़ा",
      mi_18: "दही कचौड़ी",
      mi_19: "क्रिस्पी वेज",
      mi_20: "वेज मंचूरियन",
      mi_21: "वेज नूडल्स",
      mi_22: "पास्ता",
      mi_23: "मिल्क पास्ता (व्हाइट सॉस)",
      mi_24: "सॉल्टेड पास्ता",
      mi_25: "मसाला डोसा",
      mi_26: "पनीर चीला",
      mi_27: "आलू गोभी मटर",
      mi_28: "छोले पनीर",
      mi_29: "मटर पनीर",
      mi_30: "पनीर मसाला",
      mi_31: "लच्छा पनीर",
      mi_32: "मसाला बैंगन",
      mi_33: "मसाला भिंडी",
      mi_34: "आलू दम काजू करी",
      mi_35: "राजमा",
      mi_36: "वेज कोल्हापुरी",
      mi_37: "मेथी मलाई मटर",
      mi_38: "मिक्स वेज",
      mi_39: "तवा वेज",
      mi_40: "दाल फ्राई",
      mi_41: "दाल भाजी",
      mi_42: "मिक्स दाल फ्राई",
      mi_43: "दाल मखनी",
      mi_44: "दाल तड़का",
      mi_45: "सादा चावल",
      mi_46: "जीरा राइस",
      mi_47: "वेज पुलाव",
      mi_48: "वेज बिरयानी",
      mi_49: "मसाला राइस",
      mi_50: "फुल्का रोटी",
      mi_51: "रुमाली रोटी",
      mi_52: "तंदूरी रोटी",
      mi_53: "बटर नान",
      mi_54: "सादी पूरी",
      mi_55: "मसाला पूरी",
      mi_56: "मेथी पूरी",
      mi_57: "पालक पूरी",
      mi_58: "मूंग पकोड़ा",
      mi_59: "पालक पकोड़ा",
      mi_60: "मिर्ची पकोड़ा",
      mi_61: "आलू बोंडा",
      mi_62: "मिनी आलू बोंडा",
      mi_63: "पापड़",
      mi_64: "प्याज पकोड़ा",
      mi_65: "डिस्को पापड़",
      mi_66: "मूंग पापड़",
      mi_67: "हरा सलाद",
      mi_68: "मोठ बीन सलाद",
      mi_69: "मैकरोनी सलाद",
      mi_70: "अचार",
      mi_71: "छेना तरबूज",
      mi_72: "राजभोग",
      mi_73: "रबड़ी जलेबी",
      mi_74: "दही जलेबी",
      mi_75: "गाजर का हलवा",
      mi_76: "मूंग दाल हलवा",
      mi_77: "शाही टुकड़ा",
      mi_78: "गुलाब जामुन",
      mi_79: "पाकीज़ा",
      mi_80: "काला जामुन",
      mi_81: "नारियल बर्फी",
      why_script: "हमारा वादा",
      why_title: "हमें क्यों चुनें?",
      why_1_t: "स्वाद",
      why_1_d: "चुनकर लिए गए मसालों और पारंपरिक व्यंजनों से बने शुद्ध शाकाहारी पकवान, जिन्हें आपके मेहमान हमेशा याद रखेंगे।",
      why_2_t: "स्वच्छता",
      why_2_d: "साफ़ रसोई, शुद्ध शाकाहारी बर्तन और ताज़ा सामग्री, क्योंकि आपके मेहमानों का स्वास्थ्य हमारे लिए सर्वोपरि है।",
      why_3_t: "बजट",
      why_3_d: "स्वाद से बिना किसी समझौते के, आपके बजट के अनुसार उदार आतिथ्य और मेनू की योजना।",
      why_4_t: "पेशेवर सेवा",
      why_4_d: "समय पर सेटअप और विनम्र, वर्दीधारी स्टाफ़, ताकि आप निश्चिंत होकर अपने जश्न का आनंद ले सकें।"
    }
  };

  var slides = [
    {
      num: "01",
      title: { en: "01 Weddings", hi: "01 विवाह समारोह" },
      desc: {
        en: "Grand wedding feasts, from welcome drinks to desserts.",
        hi: "स्वागत पेय से लेकर मिठाइयों तक, भव्य शाही विवाह दावतें।"
      },
      img: "images/image_1.webp",
      alt: {
        en: "Decorated Indian vegetarian wedding buffet with copper chafing dishes",
        hi: "तांबे के बर्तनों और फूलों से सजा शुद्ध शाकाहारी विवाह बुफ़े"
      }
    },
    {
      num: "02",
      title: { en: "02 Corporate", hi: "02 कॉर्पोरेट" },
      desc: {
        en: "Punctual, neat catering for office events and conferences.",
        hi: "ऑफ़िस आयोजनों और कॉन्फ़्रेंस के लिए समयबद्ध, स्वच्छ केटरिंग।"
      },
      img: "images/image_4.webp",
      alt: {
        en: "Elegant vegetarian corporate banquet spread with copper handis",
        hi: "कॉर्पोरेट भोज के लिए तांबे की हांडी में सजा शाकाहारी भोजन"
      }
    },
    {
      num: "03",
      title: { en: "03 Family Functions", hi: "03 पारिवारिक समारोह" },
      desc: {
        en: "Birthdays and family gatherings with menus made for you.",
        hi: "जन्मदिन और पारिवारिक मिलन के लिए आपके अनुसार बना मेनू।"
      },
      img: "images/image_13.webp",
      alt: {
        en: "Festive Indian family dining tables adorned with fresh flowers",
        hi: "ताज़े फूलों और पारंपरिक थालियों से सजा पारिवारिक भोजन"
      }
    },
    {
      num: "04",
      title: { en: "04 Live Counters", hi: "04 लाइव काउंटर" },
      desc: {
        en: "Fresh, hot food prepared in front of your guests.",
        hi: "आपके मेहमानों के सामने ताज़ा और गरमागरम तैयार व्यंजन।"
      },
      img: "images/image_6.webp",
      alt: {
        en: "Indian chef preparing fresh chaat and pani puri at a live vegetarian counter",
        hi: "लाइव काउंटर पर मेहमानों के लिए ताज़ा चाट और पानी पूरी तैयार करते शेफ़"
      }
    }
  ];

  var currentLang = "en";
  var currentSlide = 0;

  var reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var prefersReducedMotion = reducedMotionQuery.matches;

  /* Mobile Navigation Drawer */
  var menuBtn = document.getElementById("btn-mobile-menu");
  var drawer = document.getElementById("mobile-nav-drawer");

  function closeDrawer() {
    if (!drawer || !menuBtn) return;
    drawer.setAttribute("hidden", "");
    menuBtn.setAttribute("aria-expanded", "false");
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      var isHidden = drawer.hasAttribute("hidden");
      if (isHidden) {
        drawer.removeAttribute("hidden");
        menuBtn.setAttribute("aria-expanded", "true");
      } else {
        closeDrawer();
      }
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !drawer.hasAttribute("hidden")) {
        closeDrawer();
        menuBtn.focus();
      }
    });
  }

  /* Hero Carousel */
  var carouselEl = document.getElementById("hero-carousel");
  var swipeArea = document.getElementById("hero-swipe-area");
  var titleEl = document.getElementById("hero-slide-title");
  var descEl = document.getElementById("hero-slide-desc");
  var imgEl = document.getElementById("hero-slide-img");
  var counterEl = document.getElementById("slide-counter");
  var slideTabs = Array.prototype.slice.call(document.querySelectorAll(".slide-tab"));
  var prevBtn = document.getElementById("btn-prev-slide");
  var nextBtn = document.getElementById("btn-next-slide");

  var elapsedMs = 0;
  var lastTickTs = null;
  var rafId = null;
  var isHoverPaused = false;
  var isTouchPaused = false;
  var isFocusPaused = false;
  var isPageHidden = document.hidden;
  var touchResumeTimer = null;

  function isAutoplayPaused() {
    return prefersReducedMotion || isHoverPaused || isTouchPaused || isFocusPaused || isPageHidden;
  }

  function updateProgressVisual(ratio) {
    var clamped = Math.max(0, Math.min(1, ratio));
    slideTabs.forEach(function (tab, idx) {
      var fill = tab.querySelector(".tab-progress-fill");
      if (!fill) return;
      if (idx === currentSlide) {
        fill.style.transform = "scaleX(" + (prefersReducedMotion ? 1 : clamped).toFixed(4) + ")";
      } else {
        fill.style.transform = "scaleX(0)";
      }
    });
  }

  function renderSlide(idx, resetProgress) {
    var nextIndex = (idx + slides.length) % slides.length;
    var slideChanged = nextIndex !== currentSlide;
    currentSlide = nextIndex;
    var s = slides[currentSlide];

    if (titleEl) titleEl.textContent = s.title[currentLang];
    if (descEl) descEl.textContent = s.desc[currentLang];
    if (counterEl) counterEl.textContent = s.num;

    if (imgEl) {
      var targetSrc = s.img;
      var needsImgChange = imgEl.getAttribute("src") !== targetSrc;
      imgEl.alt = s.alt[currentLang];
      if (needsImgChange) {
        if (prefersReducedMotion || !slideChanged) {
          imgEl.src = targetSrc;
        } else {
          imgEl.classList.add("is-fading");
          window.setTimeout(function () {
            imgEl.src = targetSrc;
            imgEl.classList.remove("is-fading");
          }, 140);
        }
      }
    }

    slideTabs.forEach(function (tab, i) {
      var isActive = i === currentSlide;
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
      tab.setAttribute("tabindex", isActive ? "0" : "-1");
      tab.classList.toggle("is-active", isActive);
    });

    if (resetProgress) {
      elapsedMs = 0;
      lastTickTs = null;
    }
    updateProgressVisual(elapsedMs / SLIDE_DURATION_MS);
  }

  function tickAutoplay(ts) {
    if (isAutoplayPaused()) {
      lastTickTs = null;
      rafId = null;
      return;
    }

    if (lastTickTs === null) {
      lastTickTs = ts;
    } else {
      elapsedMs += ts - lastTickTs;
      lastTickTs = ts;
    }

    if (elapsedMs >= SLIDE_DURATION_MS) {
      elapsedMs = 0;
      renderSlide(currentSlide + 1, true);
    } else {
      updateProgressVisual(elapsedMs / SLIDE_DURATION_MS);
    }

    rafId = window.requestAnimationFrame(tickAutoplay);
  }

  function startAutoplayLoop() {
    if (isAutoplayPaused()) {
      updateProgressVisual(prefersReducedMotion ? 1 : elapsedMs / SLIDE_DURATION_MS);
      return;
    }
    if (rafId === null) {
      lastTickTs = null;
      rafId = window.requestAnimationFrame(tickAutoplay);
    }
  }

  function stopAutoplayLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTickTs = null;
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      renderSlide(currentSlide - 1, true);
      startAutoplayLoop();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      renderSlide(currentSlide + 1, true);
      startAutoplayLoop();
    });
  }

  slideTabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () {
      renderSlide(i, true);
      startAutoplayLoop();
    });

    tab.addEventListener("keydown", function (e) {
      var targetIdx = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        targetIdx = (i + 1) % slideTabs.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        targetIdx = (i - 1 + slideTabs.length) % slideTabs.length;
      } else if (e.key === "Home") {
        targetIdx = 0;
      } else if (e.key === "End") {
        targetIdx = slideTabs.length - 1;
      }
      if (targetIdx !== null) {
        e.preventDefault();
        renderSlide(targetIdx, true);
        slideTabs[targetIdx].focus();
      }
    });
  });

  if (carouselEl) {
    carouselEl.addEventListener("mouseenter", function () {
      isHoverPaused = true;
      stopAutoplayLoop();
    });

    carouselEl.addEventListener("mouseleave", function () {
      isHoverPaused = false;
      startAutoplayLoop();
    });

    carouselEl.addEventListener("focusin", function () {
      isFocusPaused = true;
      stopAutoplayLoop();
    });

    carouselEl.addEventListener("focusout", function (e) {
      if (!carouselEl.contains(e.relatedTarget)) {
        isFocusPaused = false;
        startAutoplayLoop();
      }
    });

    carouselEl.addEventListener("touchstart", function () {
      isTouchPaused = true;
      if (touchResumeTimer) {
        window.clearTimeout(touchResumeTimer);
        touchResumeTimer = null;
      }
      stopAutoplayLoop();
    }, { passive: true });

    carouselEl.addEventListener("touchend", function () {
      if (touchResumeTimer) window.clearTimeout(touchResumeTimer);
      touchResumeTimer = window.setTimeout(function () {
        isTouchPaused = false;
        startAutoplayLoop();
      }, 600);
    }, { passive: true });

    carouselEl.addEventListener("touchcancel", function () {
      isTouchPaused = false;
      startAutoplayLoop();
    }, { passive: true });
  }

  /* Touch & Pointer Swipe on Hero */
  var swipeTarget = document.getElementById("home") || swipeArea;
  if (swipeTarget) {
    var touchStartX = 0;
    var touchStartY = 0;
    var trackingTouch = false;

    swipeTarget.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1 || e.target.closest("a, button")) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      trackingTouch = true;
    }, { passive: true });

    swipeTarget.addEventListener("touchend", function (e) {
      if (!trackingTouch || !e.changedTouches.length) return;
      trackingTouch = false;
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) {
          renderSlide(currentSlide + 1, true);
        } else {
          renderSlide(currentSlide - 1, true);
        }
        startAutoplayLoop();
      }
    }, { passive: true });

    var pointerStartX = 0;
    var pointerStartY = 0;
    var trackingPointer = false;

    swipeTarget.addEventListener("dragstart", function (e) {
      e.preventDefault();
    });

    swipeTarget.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "touch" || e.button !== 0 || e.target.closest("a, button")) return;
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
      trackingPointer = true;
    });

    window.addEventListener("pointerup", function (e) {
      if (!trackingPointer || e.pointerType === "touch") return;
      trackingPointer = false;
      var dx = e.clientX - pointerStartX;
      var dy = e.clientY - pointerStartY;
      if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) {
          renderSlide(currentSlide + 1, true);
        } else {
          renderSlide(currentSlide - 1, true);
        }
        startAutoplayLoop();
      }
    });
  }

  document.addEventListener("visibilitychange", function () {
    isPageHidden = document.hidden;
    if (isPageHidden) {
      stopAutoplayLoop();
    } else {
      startAutoplayLoop();
    }
  });

  function handleReducedMotionChange(e) {
    prefersReducedMotion = e.matches;
    if (prefersReducedMotion) {
      stopAutoplayLoop();
      updateProgressVisual(1);
      runWaTypewriter();
    } else {
      elapsedMs = 0;
      startAutoplayLoop();
    }
  }

  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);
  } else if (typeof reducedMotionQuery.addListener === "function") {
    reducedMotionQuery.addListener(handleReducedMotionChange);
  }

  /* Menu Category Tabs */
  var menuTabs = Array.prototype.slice.call(document.querySelectorAll(".menu-tab"));
  var menuPanels = Array.prototype.slice.call(document.querySelectorAll(".menu-panel"));

  function activateMenuTab(tab) {
    var targetKey = tab.getAttribute("data-menu-tab");
    menuTabs.forEach(function (t) {
      var active = t === tab;
      t.setAttribute("aria-selected", active ? "true" : "false");
      t.setAttribute("tabindex", active ? "0" : "-1");
      t.classList.toggle("is-active", active);
    });
    menuPanels.forEach(function (panel) {
      if (panel.id === "menu-panel-" + targetKey) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "");
      }
    });
  }

  menuTabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () {
      activateMenuTab(tab);
    });

    tab.addEventListener("keydown", function (e) {
      var targetIdx = null;
      if (e.key === "ArrowRight") {
        targetIdx = (i + 1) % menuTabs.length;
      } else if (e.key === "ArrowLeft") {
        targetIdx = (i - 1 + menuTabs.length) % menuTabs.length;
      }
      if (targetIdx !== null) {
        e.preventDefault();
        activateMenuTab(menuTabs[targetIdx]);
        menuTabs[targetIdx].focus();
      }
    });
  });

  /* WhatsApp Booking Links & Notification Typewriter */
  var waMessages = {
    en: "Hello Mishra Caterers, I am interested in booking you for catering services.",
    hi: "नमस्ते मिश्रा केटरर्स, मैं आपकी केटरिंग सेवाएँ बुक करने में रुचि रखता/रखती हूँ।"
  };
  var waBookingLinks = Array.prototype.slice.call(document.querySelectorAll("[data-wa-booking]"));
  var waNotifyEl = document.getElementById("wa-notify-text");
  var waTypeTimer = null;

  function runWaTypewriter() {
    if (!waNotifyEl) return;
    var fullText = translations[currentLang].wa_notify || "Contact us";
    if (waTypeTimer) {
      window.clearInterval(waTypeTimer);
      waTypeTimer = null;
    }
    if (prefersReducedMotion || isPageHidden) {
      waNotifyEl.textContent = fullText;
      return;
    }
    var chars = Array.from(fullText);
    var idx = 0;
    waNotifyEl.textContent = "";
    waTypeTimer = window.setInterval(function () {
      idx += 1;
      waNotifyEl.textContent = chars.slice(0, idx).join("");
      if (idx >= chars.length) {
        window.clearInterval(waTypeTimer);
        waTypeTimer = null;
      }
    }, 90);
  }

  /* Language Toggle */
  var langBtns = Array.prototype.slice.call(document.querySelectorAll(".lang-btn"));

  function setLanguage(lang) {
    currentLang = lang === "hi" ? "hi" : "en";
    document.documentElement.lang = currentLang;
    var dict = translations[currentLang];

    if (waTypeTimer) {
      window.clearInterval(waTypeTimer);
      waTypeTimer = null;
    }

    Array.prototype.slice.call(document.querySelectorAll("[data-i18n]")).forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    var waHref = "https://wa.me/919960171500?text=" + encodeURIComponent(waMessages[currentLang]);
    waBookingLinks.forEach(function (link) {
      link.setAttribute("href", waHref);
    });

    langBtns.forEach(function (btn) {
      var isSel = btn.getAttribute("data-lang-btn") === currentLang;
      btn.setAttribute("aria-pressed", isSel ? "true" : "false");
      btn.classList.toggle("is-active", isSel);
    });

    renderSlide(currentSlide, false);
  }

  langBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  /* Initialize */
  setLanguage("en");
  renderSlide(0, true);
  startAutoplayLoop();
  window.setTimeout(function () {
    runWaTypewriter();
    window.setInterval(runWaTypewriter, 4500);
  }, 1400);
})();
