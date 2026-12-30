/* ==========================================================================
   MORLRIC SPA — INTERACTIVE APPLICATION LOGIC (HTML/CSS/JS)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Preloader
  const pageLoader = document.getElementById("pageLoader");
  window.addEventListener("load", () => {
    setTimeout(() => pageLoader && pageLoader.classList.add("hidden"), 450);
  });
  setTimeout(() => pageLoader && pageLoader.classList.add("hidden"), 1500);

  // 2. Scroll Progress, Sticky Header & Active Nav Link
  const scrollProgress = document.getElementById("scrollProgress");
  const siteHeader = document.getElementById("siteHeader");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${(scrollTop / docHeight) * 100}%`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollTop > 20);
    }

    let currentId = "home";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollTop >= top) currentId = sec.getAttribute("id");
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 3. Mobile / Tablet Drawer
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const drawerCloseBtn = document.getElementById("drawerCloseBtn");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  const toggleDrawer = (open) => {
    mobileDrawer.classList.toggle("open", open);
    mobileBackdrop.classList.toggle("open", open);
    hamburgerBtn.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  hamburgerBtn?.addEventListener("click", () => toggleDrawer(true));
  drawerCloseBtn?.addEventListener("click", () => toggleDrawer(false));
  mobileBackdrop?.addEventListener("click", () => toggleDrawer(false));
  mobileLinks.forEach((link) => link.addEventListener("click", () => toggleDrawer(false)));

  // 4. Hero Carousel
  const heroSlides = [
    {
      title: "SPA & WELLNESS CENTER",
      subtitle:
        "Using authentic botanical mastery of massage and classic wellness therapies to better the health of your body and mind. Your experience will transcend rejuvenation.",
    },
    {
      title: "CANADIAN THERMAL SANCTUARY",
      subtitle:
        "Immerse in cedar steam suites, heated basalt stone therapies, and RMT-certified deep tissue rituals crafted for coast-to-coast serenity.",
    },
    {
      title: "BOTANICAL APOTHECARY & CARE",
      subtitle:
        "Hand-blended boreal pine oils, wild rosehip elixirs, and bespoke wellness memberships designed for everyday calm.",
    },
  ];
  const heroBgImgs = document.querySelectorAll(".hero-bg-img");
  const heroDots = document.querySelectorAll(".hero-dot");
  const heroTitle = document.getElementById("heroTitle");
  const heroSubtitle = document.getElementById("heroSubtitle");
  let heroIndex = 0;

  const setHeroSlide = (idx) => {
    heroIndex = idx;
    heroBgImgs.forEach((img, i) => img.classList.toggle("active", i === idx));
    heroDots.forEach((dot, i) => dot.classList.toggle("active", i === idx));
    if (heroTitle && heroSubtitle) {
      heroTitle.textContent = heroSlides[idx].title;
      heroSubtitle.textContent = heroSlides[idx].subtitle;
    }
  };

  heroDots.forEach((dot) => {
    dot.addEventListener("click", () => setHeroSlide(Number(dot.dataset.slide)));
  });

  setInterval(() => {
    setHeroSlide((heroIndex + 1) % heroSlides.length);
  }, 6500);

  // 5. Canadian Cities Selector
  const canadianCities = {
    toronto: {
      badge: "FLAGSHIP SANCTUARY",
      title: "Morlric Spa — Toronto Yorkville",
      address: "148 Cumberland Street, Suite 300, Toronto, ON M5R 1A8 • Daily 9:00 AM – 9:30 PM • +1 (416) 555-0184",
      city: "Toronto",
    },
    vancouver: {
      badge: "PACIFIC COAST SANCTUARY",
      title: "Morlric Spa — Vancouver Coal Harbour",
      address: "1055 West Georgia Street, Vancouver, BC V6E 3P3 • Daily 9:00 AM – 9:00 PM • +1 (604) 555-0192",
      city: "Vancouver",
    },
    montreal: {
      badge: "HERITAGE SUITE SANCTUARY",
      title: "Morlric Spa — Montreal Old Port",
      address: "412 Rue Saint-Pierre, Montréal, QC H2Y 2M5 • Daily 9:30 AM – 9:00 PM • +1 (514) 555-0147",
      city: "Montreal",
    },
    calgary: {
      badge: "ROCKIES THERMAL RETREAT",
      title: "Morlric Spa — Calgary Kensington",
      address: "1120 Kensington Road NW, Calgary, AB T2N 3P3 • Daily 9:00 AM – 8:30 PM • +1 (403) 555-0163",
      city: "Calgary",
    },
    ottawa: {
      badge: "CAPITAL WELLNESS HOUSE",
      title: "Morlric Spa — Ottawa ByWard",
      address: "88 Dalhousie Street, Ottawa, ON K1N 7B7 • Daily 9:00 AM – 8:30 PM • +1 (613) 555-0129",
      city: "Ottawa",
    },
    quebec: {
      badge: "CHÂTEAU BOTANICAL SPA",
      title: "Morlric Spa — Old Quebec City",
      address: "24 Rue Saint-Louis, Québec, QC G1R 3Y9 • Daily 9:30 AM – 8:30 PM • +1 (418) 555-0175",
      city: "Quebec City",
    },
  };

  const cityCards = document.querySelectorAll(".city-card");
  const cityBadge = document.getElementById("cityBadge");
  const cityDetailTitle = document.getElementById("cityDetailTitle");
  const cityDetailAddress = document.getElementById("cityDetailAddress");
  const cityBookBtn = document.getElementById("cityBookBtn");

  cityCards.forEach((card) => {
    card.addEventListener("click", () => {
      const key = card.dataset.city;
      const data = canadianCities[key];
      if (!data) return;
      cityCards.forEach((c) => c.classList.remove("active"));
      card.classList.add("active");
      cityBadge.textContent = data.badge;
      cityDetailTitle.textContent = data.title;
      cityDetailAddress.textContent = data.address;
      cityBookBtn.textContent = `BOOK IN ${data.city.toUpperCase()}`;
      cityBookBtn.dataset.cityName = data.city;
    });
  });

  // 6. Services Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const treatmentCards = document.querySelectorAll(".treatment-card");
  const servicePillars = document.querySelectorAll(".service-pillar");

  const filterTreatments = (cat) => {
    filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.category === cat));
    treatmentCards.forEach((card) => {
      const match = cat === "all" || card.dataset.category === cat;
      card.style.display = match ? "flex" : "none";
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => filterTreatments(btn.dataset.category));
  });

  servicePillars.forEach((pillar) => {
    pillar.addEventListener("click", () => {
      const cat = pillar.dataset.filter;
      filterTreatments(cat);
      document.getElementById("treatmentGrid")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  // 7. Gallery Filters & Lightbox
  const galleryBtns = document.querySelectorAll(".gallery-filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  let visibleGallery = [...galleryItems];
  let lightboxIdx = 0;

  galleryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.gallery;
      galleryBtns.forEach((b) => b.classList.toggle("active", b === btn));
      galleryItems.forEach((item) => {
        const show = cat === "all" || item.dataset.gallery === cat;
        item.style.display = show ? "block" : "none";
      });
      visibleGallery = [...galleryItems].filter((item) => item.style.display !== "none");
    });
  });

  const openLightbox = (idx) => {
    lightboxIdx = idx;
    const item = visibleGallery[lightboxIdx];
    if (!item) return;
    lightboxImg.src = item.querySelector("img").src;
    lightboxImg.alt = item.querySelector("img").alt;
    lightboxCaption.textContent = item.dataset.caption || "";
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const idx = visibleGallery.indexOf(item);
      openLightbox(idx >= 0 ? idx : 0);
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => openLightbox((lightboxIdx - 1 + visibleGallery.length) % visibleGallery.length));
  lightboxNext?.addEventListener("click", () => openLightbox((lightboxIdx + 1) % visibleGallery.length));
  lightboxModal?.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // 8. Apothecary Shop Filter & Cart Drawer
  const shopBtns = document.querySelectorAll(".shop-filter-btn");
  const productCards = document.querySelectorAll(".product-card");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const openCartBtn = document.getElementById("openCartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartItemsEl = document.getElementById("cartItems");
  const cartCountEl = document.getElementById("cartCount");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const toastEl = document.getElementById("toast");

  let cart = [];

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  };

  shopBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.shop;
      shopBtns.forEach((b) => b.classList.toggle("active", b === btn));
      productCards.forEach((card) => {
        card.style.display = cat === "all" || card.dataset.shop === cat ? "flex" : "none";
      });
    });
  });

  const toggleCart = (open) => {
    cartDrawer.classList.toggle("open", open);
    cartBackdrop.classList.toggle("open", open);
    cartDrawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  const renderCart = () => {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartCountEl.textContent = totalCount;
    cartSubtotalEl.textContent = `$${subtotal.toFixed(2)} CAD`;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `<p class="cart-empty">Your apothecary bag is currently empty.</p>`;
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">$${item.price} CAD</div>
        </div>
        <div class="cart-qty-ctrl">
          <button type="button" class="qty-btn" data-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
      </div>`
      )
      .join("");

    cartItemsEl.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const delta = Number(btn.dataset.delta);
        const found = cart.find((c) => c.id === id);
        if (!found) return;
        found.qty += delta;
        if (found.qty <= 0) cart = cart.filter((c) => c.id !== id);
        renderCart();
      });
    });
  };

  const addToCart = (id, name, price) => {
    const existing = cart.find((item) => item.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id, name, price: Number(price), qty: 1 });
    }
    renderCart();
    showToast(`${name} added to your apothecary bag.`);
  };

  document.querySelectorAll(".btn-add-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      addToCart(card.dataset.id, card.dataset.name, card.dataset.price);
    });
  });

  openCartBtn?.addEventListener("click", () => toggleCart(true));
  closeCartBtn?.addEventListener("click", () => toggleCart(false));
  cartBackdrop?.addEventListener("click", () => toggleCart(false));

  checkoutBtn?.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Please add an item or voucher to your bag first.");
      return;
    }
    cart = [];
    renderCart();
    toggleCart(false);
    showToast("Thank you! Your Morlric Spa order has been received.");
  });

  // 9. Booking Modal & Gift Voucher Modal
  const bookingModal = document.getElementById("bookingModal");
  const closeBookingModal = document.getElementById("closeBookingModal");
  const bookingForm = document.getElementById("bookingForm");
  const bookServiceInput = document.getElementById("bookService");
  const bookCitySelect = document.getElementById("bookCity");
  const bookDateInput = document.getElementById("bookDate");

  if (bookDateInput) {
    bookDateInput.value = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  }

  document.querySelectorAll(".open-booking").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.service && bookServiceInput) {
        bookServiceInput.value = btn.dataset.service;
      }
      if (btn.dataset.cityName && bookCitySelect) {
        bookCitySelect.value = btn.dataset.cityName;
      }
      toggleDrawer(false);
      bookingModal.classList.add("open");
      bookingModal.setAttribute("aria-hidden", "false");
    });
  });

  const closeBooking = () => {
    bookingModal.classList.remove("open");
    bookingModal.setAttribute("aria-hidden", "true");
  };

  closeBookingModal?.addEventListener("click", closeBooking);
  bookingModal?.addEventListener("click", (e) => {
    if (e.target === bookingModal) closeBooking();
  });

  bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const city = bookCitySelect.value;
    const service = bookServiceInput.value;
    closeBooking();
    showToast(`Confirmed: ${service} in ${city}, Canada!`);
  });

  // Gift Modal
  const giftModal = document.getElementById("giftModal");
  const closeGiftModal = document.getElementById("closeGiftModal");
  const giftForm = document.getElementById("giftForm");
  const giftTypeInput = document.getElementById("giftType");
  const giftAmountSelect = document.getElementById("giftAmount");
  const giftRecipientInput = document.getElementById("giftRecipient");

  document.querySelectorAll(".open-gift-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (giftTypeInput) giftTypeInput.value = btn.dataset.giftType || "Gift a Voucher";
      giftModal.classList.add("open");
      giftModal.setAttribute("aria-hidden", "false");
    });
  });

  const closeGift = () => {
    giftModal.classList.remove("open");
    giftModal.setAttribute("aria-hidden", "true");
  };

  closeGiftModal?.addEventListener("click", closeGift);
  giftModal?.addEventListener("click", (e) => {
    if (e.target === giftModal) closeGift();
  });

  giftForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const rawAmount = giftAmountSelect.value;
    const numericPrice = Number(rawAmount.replace(/[^0-9]/g, "")) || 150;
    const recipient = giftRecipientInput.value.trim() || "Loved One";
    addToCart(`gift-${Date.now()}`, `${giftTypeInput.value} for ${recipient}`, numericPrice);
    closeGift();
    toggleCart(true);
  });

  // 10. Testimonials Carousel
  const testimonials = [
    {
      quote:
        '"I love Morlric Spa. I have tried a few local wellness studios in Toronto, but nothing beats the serene experience at Morlric. The sanctuary is done up aesthetically and they hire experienced, professional RMT therapists."',
      author: "CLAIRE TREMBLAY — TORONTO",
    },
    {
      quote:
        '"The Boreal Hot Stone Massage in Vancouver Coal Harbour melted away months of tension. Every detail—from the eucalyptus steam to the organic tea lounge—feels effortlessly restorative."',
      author: "MARCUS CHEN — VANCOUVER",
    },
    {
      quote:
        '"My partner and I booked the Thermal & Couples Suite in Montreal for our anniversary. Unmatched hospitality, soothing botanical aromas, and genuine care from start to finish."',
      author: "SOPHIE GAGNON — MONTREAL",
    },
    {
      quote:
        '"I gifted a Morlric Spa voucher to my mother in Calgary and she hasn’t stopped raving about her facial and reflexology session. We also love their cedarwood candles at home."',
      author: "PRIYA PATEL — CALGARY",
    },
  ];
  const quoteEl = document.getElementById("testimonialQuote");
  const authorEl = document.getElementById("testimonialAuthor");
  const tDots = document.querySelectorAll(".t-dot");
  let tIdx = 0;

  const setTestimonial = (idx) => {
    tIdx = idx;
    tDots.forEach((d, i) => d.classList.toggle("active", i === idx));
    if (quoteEl && authorEl) {
      quoteEl.style.opacity = "0";
      setTimeout(() => {
        quoteEl.textContent = testimonials[idx].quote;
        authorEl.textContent = testimonials[idx].author;
        quoteEl.style.opacity = "1";
      }, 220);
    }
  };

  tDots.forEach((dot) => {
    dot.addEventListener("click", () => setTestimonial(Number(dot.dataset.index)));
  });

  setInterval(() => {
    setTestimonial((tIdx + 1) % testimonials.length);
  }, 6000);

  // 11. Scroll Reveal IntersectionObserver
  const revealEls = document.querySelectorAll(".reveal-up, .reveal-scale, .reveal-fade");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el, idx) => {
      el.style.transitionDelay = `${(idx % 4) * 70}ms`;
      observer.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 12. Back to Top & Escape Key
  document.getElementById("backToTopBtn")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggleDrawer(false);
      toggleCart(false);
      closeBooking();
      closeGift();
      closeLightbox();
    } else if (lightboxModal.classList.contains("open")) {
      if (e.key === "ArrowLeft") openLightbox((lightboxIdx - 1 + visibleGallery.length) % visibleGallery.length);
      if (e.key === "ArrowRight") openLightbox((lightboxIdx + 1) % visibleGallery.length);
    }
  });
});
