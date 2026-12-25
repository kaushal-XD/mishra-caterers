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
      prio_script: "Our Core Values",
      prio_title: "Our Priorities",
      prio_1_t: "Taste",
      prio_1_d: "Authentic pure vegetarian flavours crafted with hand-picked spices and time-honoured recipes.",
      prio_2_t: "Hygiene",
      prio_2_d: "Spotless kitchens, dedicated vegetarian utensils, and fresh ingredients prepared with strict cleanliness.",
      prio_3_t: "Budget",
      prio_3_d: "Thoughtfully tailored menu plans designed to deliver generous hospitality within your budget.",
      prio_4_t: "Professionalism",
      prio_4_d: "Punctual setup, attentive uniformed service staff, and seamless coordination for every celebration.",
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
      footer_copy: "Mishra Caterers • 100% Pure Vegetarian Catering • Nagpur"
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
      prio_script: "हमारे मूल सिद्धांत",
      prio_title: "हमारी प्राथमिकताएँ",
      prio_1_t: "स्वाद",
      prio_1_d: "चुनिंदा मसालों और पारंपरिक व्यंजन विधियों से तैयार प्रामाणिक शुद्ध शाकाहारी स्वाद।",
      prio_2_t: "स्वच्छता",
      prio_2_d: "अलग शुद्ध शाकाहारी बर्तनों, स्वच्छ रसोई और ताज़ा सामग्री के साथ पूर्ण स्वच्छता।",
      prio_3_t: "बजट",
      prio_3_d: "आपके बजट के अनुरूप बेहतरीन आतिथ्य और मनपसंद मेनू योजनाएँ।",
      prio_4_t: "व्यावसायिकता",
      prio_4_d: "समयबद्ध तैयारी, विनम्र सेवा टीम और हर समारोह का सुव्यवस्थित संचालन।",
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
      footer_copy: "मिश्रा केटरर्स • 100% शुद्ध शाकाहारी केटरिंग • नागपुर"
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

  /* Touch & Pointer Swipe on Hero Frame */
  if (swipeArea) {
    var touchStartX = 0;
    var touchStartY = 0;
    var trackingTouch = false;

    swipeArea.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1 || e.target.closest("button")) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      trackingTouch = true;
    }, { passive: true });

    swipeArea.addEventListener("touchend", function (e) {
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

    swipeArea.addEventListener("dragstart", function (e) {
      e.preventDefault();
    });

    swipeArea.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "touch" || e.button !== 0 || e.target.closest("button")) return;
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

  /* Language Toggle */
  var langBtns = Array.prototype.slice.call(document.querySelectorAll(".lang-btn"));

  function setLanguage(lang) {
    currentLang = lang === "hi" ? "hi" : "en";
    document.documentElement.lang = currentLang;
    var dict = translations[currentLang];

    Array.prototype.slice.call(document.querySelectorAll("[data-i18n]")).forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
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
})();
