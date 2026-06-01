document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. HERO IMAGE SLIDER
     ========================================================================== */
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-section .indicator-dot');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
  }

  function nextSlide() {
    let next = (currentSlide + 1) % slides.length;
    showSlide(next);
  }

  function startSlideShow() {
    slideInterval = setInterval(nextSlide, 5200);
  }

  function stopSlideShow() {
    clearInterval(slideInterval);
  }

  // Slide dot clicks
  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      stopSlideShow();
      const index = parseInt(e.target.getAttribute('data-slide'));
      showSlide(index);
      startSlideShow();
    });
  });

  // Pause on hover
  const heroSection = document.querySelector('.hero-section');
  if (heroSection) {
    heroSection.addEventListener('mouseenter', stopSlideShow);
    heroSection.addEventListener('mouseleave', startSlideShow);
  }

  // Start slider
  startSlideShow();


  /* ==========================================================================
     2. MOBILE MENU HAMBURGER
     ========================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.setAttribute('data-lucide', 'x');
      } else {
        icon.setAttribute('data-lucide', 'menu');
      }
      lucide.createIcons();
    });

    // Close menu when clicking links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
      });
    });
  }


  /* ==========================================================================
     3. LANGUAGE TRANSLATION MOCK
     ========================================================================== */
  const langToggle = document.getElementById('language-toggle');
  let currentLang = 'EN';

  const translations = {
    EN: {
      about: "About",
      apartments: "Apartments",
      services: "Services",
      locations: "Locations",
      gallery: "Gallery",
      contact: "Contact",
      book: "Book a Viewing",
      heroKicker: "Serviced Apartments In Central Hanoi",
      heroTitle: "Find a calm home for your stay in Hanoi",
      heroDesc: "Fully furnished apartments with thoughtful service, flexible stays, and quiet central locations tailored for expats.",
      explore: "Explore Apartments",
      contactUs: "Contact Us",
      findHomes: "Find Homes",
      location: "Location",
      beds: "Bedrooms",
      baths: "Baths",
      budget: "Max Budget",
      allLocations: "All locations",
      any: "Any",
      anyBudget: "Any budget",
      whyKicker: "Why Choose webdemo",
      whyTitle: "Boutique apartment living made simple",
      whyDesc: "We combine the design integrity and warmth of a home with the reliable services of a high-end boutique hotel, perfectly situated in Hanoi's premium expat enclaves.",
      cardManaged: "Managed & serviced homes",
      descManaged: "Professional regular cleaning, linen changes, and 24/7 technical repair coordination at your request.",
      cardCentral: "Central Hanoi locations",
      descCentral: "Live in safe, peaceful streets around West Lake, Ba Dinh, and Hoan Kiem, minutes from top dining options.",
      cardFlex: "Flexible long-term comfort",
      descFlex: "Hassle-free contracting starting from 1 month, tailored perfectly for long-term travelers and expats.",
      listKicker: "Featured Listings",
      listTitle: "Available serviced apartments",
      listDesc: "Hand-picked apartments furnished with warm aesthetics, natural wood textures, and premium equipment.",
      details: "View Details",
      promiseKicker: "The webdemo Promise",
      promiseTitle: "Premium hospitality meets local charm",
      promiseDesc: "We ensure that your life in Hanoi is comfortable, quiet, and fully supported. Our services are tailored specifically to allow business travelers and expats to focus entirely on their work and leisure."
    },
    VI: {
      about: "Giới thiệu",
      apartments: "Căn hộ",
      services: "Dịch vụ",
      locations: "Khu vực",
      gallery: "Hình ảnh",
      contact: "Liên hệ",
      book: "Đặt Lịch Hẹn",
      heroKicker: "Căn Hộ Dịch Vụ Tại Trung Tâm Hà Nội",
      heroTitle: "Tìm kiếm ngôi nhà bình yên giữa lòng Hà Nội",
      heroDesc: "Căn hộ đầy đủ tiện nghi với dịch vụ chu đáo, thời hạn linh hoạt và vị trí trung tâm yên bình dành riêng cho bạn.",
      explore: "Xem Căn Hộ",
      contactUs: "Liên Hệ Ngay",
      findHomes: "Tìm Căn Hộ",
      location: "Khu vực",
      beds: "Phòng ngủ",
      baths: "Phòng tắm",
      budget: "Ngân sách tối đa",
      allLocations: "Tất cả khu vực",
      any: "Tùy chọn",
      anyBudget: "Mọi mức giá",
      whyKicker: "Tại sao chọn webdemo",
      whyTitle: "Trải nghiệm sống tiện nghi và thư thái",
      whyDesc: "Chúng tôi kết hợp sự ấm cúng, thiết kế tinh tế của một ngôi nhà với dịch vụ chuyên nghiệp của khách sạn boutique cao cấp tại các khu vực đẹp nhất Hà Nội.",
      cardManaged: "Căn hộ quản lý chuyên nghiệp",
      descManaged: "Dịch vụ dọn phòng định kỳ, thay chăn ga gối đệm chuyên nghiệp và hỗ trợ kỹ thuật 24/7 tức thì.",
      cardCentral: "Vị trí trung tâm Hà Nội",
      descCentral: "Tọa lạc tại các con ngõ an ninh, yên tĩnh ở Tây Hồ, Ba Dinh, Hoàn Kiếm, cách các nhà hàng chỉ vài bước chân.",
      cardFlex: "Hợp đồng linh hoạt lâu dài",
      descFlex: "Thủ tục ký hợp đồng nhanh chóng, thời gian linh hoạt từ 1 tháng, cực kỳ phù hợp cho khách nước ngoài và chuyên gia.",
      listKicker: "Danh sách nổi bật",
      listTitle: "Căn hộ dịch vụ đang trống",
      listDesc: "Các căn hộ được tuyển chọn kỹ lưỡng, nội thất gỗ ấm áp, trang thiết bị cao cấp và phong cách tinh tế.",
      details: "Xem Chi Tiết",
      promiseKicker: "Cam kết từ webdemo",
      promiseTitle: "Dịch vụ đẳng cấp nâng niu trải nghiệm",
      promiseDesc: "Chúng tôi đảm bảo cuộc sống của bạn tại Hà Nội luôn thoải mái, yên bình và được hỗ trợ trọn vẹn nhất. Dịch vụ chăm sóc chu đáo giúp bạn hoàn toàn an tâm làm việc và tận hưởng cuộc sống."
    }
  };

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      currentLang = currentLang === 'EN' ? 'VI' : 'EN';
      langToggle.querySelector('span').textContent = currentLang;
      
      // Select elements to translate
      const data = translations[currentLang];
      
      // Header translations
      const navLinks = document.querySelectorAll('.nav-link');
      if (navLinks.length >= 6) {
        navLinks[0].textContent = data.about;
        navLinks[1].textContent = data.apartments;
        navLinks[2].textContent = data.services;
        navLinks[3].textContent = data.locations;
        navLinks[4].textContent = data.gallery;
        navLinks[5].textContent = data.contact;
      }
      document.querySelector('.top-nav .btn-primary').textContent = data.book;
      
      // Hero translations
      document.querySelector('.hero-copy .kicker').textContent = data.heroKicker;
      document.querySelector('.hero-copy h1').textContent = data.heroTitle;
      document.querySelector('.hero-copy p').textContent = data.heroDesc;
      document.querySelector('.hero-ctas .btn-primary').textContent = data.explore;
      document.querySelector('.hero-ctas .btn-secondary').textContent = data.contactUs;

      // Filter Card translations
      document.querySelector('.search-card .btn-search span').textContent = data.findHomes;
      const labels = document.querySelectorAll('.filter-field label');
      if (labels.length >= 4) {
        labels[0].textContent = data.location;
        labels[1].textContent = data.beds;
        labels[2].textContent = data.baths;
        labels[3].textContent = data.budget;
      }
      
      // Translate first option of dropdowns
      document.querySelector('#filter-location option[value="all"]').textContent = data.allLocations;
      document.querySelector('#filter-beds option[value="any"]').textContent = data.any;
      document.querySelector('#filter-baths option[value="any"]').textContent = data.any;
      document.querySelector('#filter-budget option[value="any"]').textContent = data.anyBudget;

      // Why choose translations
      document.querySelector('.why-choose-text .kicker').textContent = data.whyKicker;
      document.querySelector('.why-choose-text h2').textContent = data.whyTitle;
      document.querySelector('.why-choose-text > p').textContent = data.whyDesc;
      
      const featureTitles = document.querySelectorAll('.feature-content h3');
      const featureDescs = document.querySelectorAll('.feature-content p');
      if (featureTitles.length >= 3) {
        featureTitles[0].textContent = data.cardManaged;
        featureTitles[1].textContent = data.cardCentral;
        featureTitles[2].textContent = data.cardFlex;
        
        featureDescs[0].textContent = data.descManaged;
        featureDescs[1].textContent = data.descCentral;
        featureDescs[2].textContent = data.descFlex;
      }

      // Listings headers
      document.querySelector('.apartments-section .kicker').textContent = data.listKicker;
      document.querySelector('.apartments-section h2').textContent = data.listTitle;
      document.querySelector('.apartments-section p').textContent = data.listDesc;
      
      // Featured cards View Details CTA
      document.querySelectorAll('.card-cta span').forEach(el => {
        el.innerHTML = `${data.details} <i data-lucide="arrow-right" style="width: 16px; height: 16px;"></i>`;
      });

      // Service promise translations
      document.querySelector('.editorial-copy .kicker').textContent = data.promiseKicker;
      document.querySelector('.editorial-copy h2').textContent = data.promiseTitle;
      document.querySelector('.editorial-copy p').textContent = data.promiseDesc;

      lucide.createIcons();
    });
  }


  /* ==========================================================================
     4. REAL-TIME SEARCH FILTER SYSTEM
     ========================================================================== */
  const btnSearch = document.getElementById('btn-search');
  const filterLocation = document.getElementById('filter-location');
  const filterBeds = document.getElementById('filter-beds');
  const filterBaths = document.getElementById('filter-baths');
  const filterBudget = document.getElementById('filter-budget');
  const apartmentCards = document.querySelectorAll('.apartment-card');

  function filterApartments() {
    const locValue = filterLocation.value;
    const bedsValue = filterBeds.value;
    const bathsValue = filterBaths.value;
    const budgetValue = filterBudget.value;

    apartmentCards.forEach(card => {
      const cardLoc = card.getAttribute('data-location');
      const cardBeds = card.getAttribute('data-beds');
      const cardBaths = card.getAttribute('data-baths');
      const cardPrice = parseInt(card.getAttribute('data-price'));

      // Filter matches checks
      const matchLoc = (locValue === 'all' || cardLoc === locValue);
      const matchBeds = (bedsValue === 'any' || cardBeds === bedsValue);
      const matchBaths = (bathsValue === 'any' || cardBaths === bathsValue);
      
      let matchBudget = true;
      if (budgetValue !== 'any') {
        matchBudget = (cardPrice <= parseInt(budgetValue));
      }

      // Display card or hide
      if (matchLoc && matchBeds && matchBaths && matchBudget) {
        card.style.display = 'flex';
        card.style.opacity = '0';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transition = 'opacity 0.4s ease-in-out';
        }, 50);
      } else {
        card.style.display = 'none';
      }
    });
  }

  if (btnSearch) {
    btnSearch.addEventListener('click', filterApartments);
  }


  /* ==========================================================================
     5. INTERACTIVE MAP SECTION SYSTEM
     ========================================================================== */
  const pins = document.querySelectorAll('.map-pin');
  const districtItems = document.querySelectorAll('.district-item');
  const districtTitle = document.getElementById('map-district-title');
  const districtDesc = document.getElementById('map-district-desc');

  const districtData = {
    "West Lake": {
      title: "West Lake (Tay Ho)",
      desc: "The ultimate expat haven. Peaceful lakeside pathways, diverse international dining options, and stunning sunset cafes. Rent ranges from $800 to $2,500/month."
    },
    "Old Quarter": {
      title: "Old Quarter (Hoan Kiem)",
      desc: "The ancient heart of Hanoi. Charming colonial streets, bustling markets, traditional egg coffee cafes, and rich local cultural heritage. Best for short-term stays and city exploring."
    },
    "Ba Dinh": {
      title: "Ba Dinh",
      desc: "The political and diplomatic hub. Lined with beautiful green tree tunnels, historical embassies, tranquil parks, and luxurious quiet garden suites."
    },
    "Hai Ba Trung": {
      title: "Hai Ba Trung",
      desc: "A bustling, vibrant local district. High-energy streets, local shopping centers, modern studio spaces, and immediate access to Hanoi's tech/business zones."
    }
  };

  function selectDistrict(district) {
    // 1. Update map pins active state
    pins.forEach(pin => {
      if (pin.getAttribute('data-district') === district) {
        pin.classList.add('active');
      } else {
        pin.classList.remove('active');
      }
    });

    // 2. Update list items active state
    districtItems.forEach(item => {
      if (item.getAttribute('data-district') === district) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // 3. Update descriptive card overlay
    if (districtData[district]) {
      districtTitle.textContent = districtData[district].title;
      districtDesc.textContent = districtData[district].desc;
    }

    // 4. Synergize: also update filter search input and scroll to listings!
    if (filterLocation) {
      filterLocation.value = district;
      // trigger search filter instantly
      filterApartments();
    }
  }

  // Click map pins
  pins.forEach(pin => {
    pin.addEventListener('click', () => {
      const dist = pin.getAttribute('data-district');
      selectDistrict(dist);
    });
  });

  // Click district list items
  districtItems.forEach(item => {
    item.addEventListener('click', () => {
      const dist = item.getAttribute('data-district');
      selectDistrict(dist);
    });
  });


  /* ==========================================================================
     6. TESTIMONIALS SLIDER
     ========================================================================== */
  const tSlides = document.querySelectorAll('.testimonial-slide');
  const tDots = document.querySelectorAll('.testimonial-dot');
  let tCurrent = 0;
  let tInterval;

  function showTestimonial(index) {
    tSlides.forEach(slide => slide.classList.remove('active'));
    tDots.forEach(dot => dot.classList.remove('active'));

    tSlides[index].classList.add('active');
    tDots[index].classList.add('active');
    tCurrent = index;
  }

  function nextTestimonial() {
    let next = (tCurrent + 1) % tSlides.length;
    showTestimonial(next);
  }

  function startTestimonials() {
    tInterval = setInterval(nextTestimonial, 6000);
  }

  tDots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      clearInterval(tInterval);
      const index = parseInt(e.target.getAttribute('data-index'));
      showTestimonial(index);
      startTestimonials();
    });
  });

  startTestimonials();


  /* ==========================================================================
     7. PHOTO GALLERY LIGHTBOX SYSTEM
     ========================================================================== */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  if (galleryItems.length > 0 && lightbox && lightboxImg) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').getAttribute('src');
        const imgAlt = item.querySelector('img').getAttribute('alt');
        lightboxImg.setAttribute('src', imgSrc);
        lightboxImg.setAttribute('alt', imgAlt);
        lightbox.classList.add('active');
      });
    });

    // Close on click close button
    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
      });
    }

    // Close on click backdrop
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
      }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active');
      }
    });
  }

});
