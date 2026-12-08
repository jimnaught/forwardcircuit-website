document.addEventListener("DOMContentLoaded", function () {
  // =====================================
  // NAVBAR SCROLL EFFECT
  // =====================================

  const navbar = document.querySelector(".fc-navbar");

  function updateNavbar() {
    if (!navbar) return;

    if (window.scrollY > 30) {
      navbar.classList.add("is-scrolled");
    } else {
      navbar.classList.remove("is-scrolled");
    }
  }

  window.addEventListener("scroll", updateNavbar, {
    passive: true,
  });

  updateNavbar();


  // =====================================
  // ACTIVE NAVIGATION INDICATOR
  // =====================================

  const pageSections = document.querySelectorAll(
      "section[id]"
  );

  const navbarLinks = document.querySelectorAll(
      ".fc-navbar .nav-link"
  );

  function updateActiveNavLink() {
      if (!pageSections.length || !navbarLinks.length) return;

      // Use a viewport-based activation line. This is more reliable than
      // offsetTop when sticky navigation and responsive layouts are involved.
      const navbarHeight = navbar
          ? navbar.getBoundingClientRect().height
          : 0;

      const activationLine = navbarHeight + 80;
      let currentSection = pageSections[0].id;

      pageSections.forEach(function (section) {
          const sectionTop = section.getBoundingClientRect().top;

          if (sectionTop <= activationLine) {
              currentSection = section.id;
          }
      });

      navbarLinks.forEach(function (link) {
          const href = link.getAttribute("href");
          const targetSection = href && href.startsWith("#")
              ? href.slice(1)
              : "";

          link.classList.toggle(
              "active",
              targetSection === currentSection
          );
      });
  }

  // Update when visitors scroll
  window.addEventListener(
      "scroll",
      updateActiveNavLink,
      { passive: true }
  );

  // Update when the page loads
  updateActiveNavLink();

  // Update after resizing the browser
  window.addEventListener(
      "resize",
      updateActiveNavLink
  );




  // =====================================
  // CLOSE MOBILE MENU AFTER CLICK
  // =====================================

  const navLinks = document.querySelectorAll(
    ".fc-navbar .nav-link, .fc-navbar .nav-cta",
  );

  const navigation = document.getElementById("mainNavigation");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (
        navigation &&
        navigation.classList.contains("show") &&
        window.bootstrap
      ) {
        bootstrap.Collapse.getOrCreateInstance(navigation).hide();
      }
    });
  });

  // =====================================
  // PORTFOLIO PROJECT FILTERING
  // =====================================

  const portfolioFilters = document.querySelectorAll(".portfolio-filter");

  const portfolioItems = document.querySelectorAll(".portfolio-item");

  portfolioFilters.forEach(function (filterButton) {
    filterButton.addEventListener("click", function () {
      // Remove active class from all buttons
      portfolioFilters.forEach(function (button) {
        button.classList.remove("active");
      });

      // Activate selected button
      filterButton.classList.add("active");

      const selectedCategory = filterButton.dataset.filter;

      portfolioItems.forEach(function (item) {
        const itemCategory = item.dataset.category;

        const shouldShow =
          selectedCategory === "all" || itemCategory === selectedCategory;

        item.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // =====================================
  // GSAP ANIMATIONS
  // =====================================

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (window.gsap && window.ScrollTrigger && !reducedMotion) {
    gsap.registerPlugin(window.ScrollTrigger);

    const timeline = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    timeline
      .from(".hero-badge", {
        opacity: 0,
        y: 25,
        duration: 0.7,
      })

      .from(
        ".hero-title",
        {
          opacity: 0,
          y: 45,
          duration: 0.9,
        },
        "-=0.4",
      )

      .from(
        ".hero-description",
        {
          opacity: 0,
          y: 25,
          duration: 0.7,
        },
        "-=0.5",
      )

      .from(
        ".hero-buttons",
        {
          opacity: 0,
          y: 20,
          duration: 0.7,
        },
        "-=0.4",
      )

      .from(
        ".hero-bottom-info",
        {
          opacity: 0,
          y: 20,
          duration: 0.7,
        },
        "-=0.4",
      );

    // Floating cards entrance

    gsap.from(".floating-card", {
      opacity: 0,

      scale: 0.8,

      duration: 0.8,

      stagger: 0.15,

      delay: 0.5,

      ease: "back.out(1.5)",
    });

    // Rotate orbit ring

    gsap.to(".orbit-one", {
      rotation: 335,

      duration: 40,

      repeat: -1,

      ease: "none",
    });

    gsap.to(".orbit-two", {
      rotation: -335,

      duration: 55,

      repeat: -1,

      ease: "none",
    });

    // =====================================
    // ABOUT SECTION ANIMATIONS
    // =====================================

    // Reveal About section content
    gsap.from(".about-reveal", {
      opacity: 0,

      y: 45,

      duration: 1,

      stagger: 0.18,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".about-section",

        start: "top 75%",

        toggleActions: "play none none none",
      },
    });

    // Slow image zoom while scrolling
    gsap.fromTo(
      ".about-visual-image",

      {
        scale: 1.15,
      },

      {
        scale: 1,

        ease: "none",

        scrollTrigger: {
          trigger: ".about-section",

          start: "top bottom",

          end: "bottom top",

          scrub: 1,
        },
      },
    );

    // =====================================
    // SERVICES SECTION ANIMATIONS
    // =====================================

    gsap.from(".service-card", {
      opacity: 0,

      y: 55,

      scale: 0.96,

      duration: 0.8,

      stagger: 0.13,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".services-section",

        start: "top 75%",

        toggleActions: "play none none none",
      },
    });

    gsap.from(".services-heading", {
      opacity: 0,

      y: 35,

      duration: 0.9,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".services-section",

        start: "top 80%",

        toggleActions: "play none none none",
      },
    });

    gsap.from(".services-bottom", {
      opacity: 0,

      y: 35,

      duration: 0.8,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".services-bottom",

        start: "top 90%",

        toggleActions: "play none none none",
      },
    });
    // =====================================
    // SOLUTIONS SECTION ANIMATIONS
    // =====================================

    gsap.from(".solutions-heading", {
      opacity: 0,

      y: 35,

      duration: 0.9,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".solutions-section",

        start: "top 80%",

        toggleActions: "play none none none",
      },
    });

    gsap.from(".solution-card", {
      opacity: 0,

      y: 55,

      scale: 0.97,

      duration: 0.85,

      stagger: 0.16,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".solutions-section",

        start: "top 65%",

        toggleActions: "play none none none",
      },
    });

    gsap.from(".solutions-bottom", {
      opacity: 0,

      y: 30,

      duration: 0.8,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".solutions-bottom",

        start: "top 90%",

        toggleActions: "play none none none",
      },
    });

    // =====================================
    // PRODUCTS SECTION ANIMATIONS
    // =====================================

    // Heading entrance
    gsap.from(".products-heading", {
      opacity: 0,

      y: 40,

      duration: 0.9,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".products-section",

        start: "top 80%",

        toggleActions: "play none none none",
      },
    });

    // Featured product information
    gsap.from(".product-information", {
      opacity: 0,

      x: -45,

      duration: 1,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".featured-product",

        start: "top 75%",

        toggleActions: "play none none none",
      },
    });

    // Dashboard entrance
    gsap.from(".product-dashboard", {
      opacity: 0,

      x: 55,

      duration: 1.1,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".product-visual-stage",

        start: "top 80%",

        toggleActions: "play none none none",
      },
    });

    // Mobile phone entrance
    gsap.from(".product-phone", {
      opacity: 0,

      y: 50,

      duration: 1,

      delay: 0.25,

      ease: "back.out(1.4)",

      scrollTrigger: {
        trigger: ".product-visual-stage",

        start: "top 80%",

        toggleActions: "play none none none",
      },
    });

    // Product feature strip
    gsap.from(".product-feature-item", {
      opacity: 0,

      y: 20,

      duration: 0.7,

      stagger: 0.12,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".product-feature-strip",

        start: "top 90%",

        toggleActions: "play none none none",
      },
    });

    // Bottom call to action
    gsap.from(".products-bottom", {
      opacity: 0,

      y: 35,

      duration: 0.8,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".products-bottom",

        start: "top 90%",

        toggleActions: "play none none none",
      },
    });

    // =====================================
    // PORTFOLIO SECTION ANIMATIONS
    // =====================================

    gsap.from(".portfolio-heading", {
      opacity: 0,

      y: 35,

      duration: 0.9,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".portfolio-section",

        start: "top 80%",

        toggleActions: "play none none none",
      },
    });

    gsap.from(".portfolio-item", {
      opacity: 0,

      y: 50,

      duration: 0.9,

      stagger: 0.18,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".portfolio-grid",

        start: "top 80%",

        toggleActions: "play none none none",
      },
    });

    gsap.from(".portfolio-bottom", {
      opacity: 0,

      y: 30,

      duration: 0.8,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".portfolio-bottom",

        start: "top 90%",

        toggleActions: "play none none none",
      },
    });

    // =========================================
    // HOW WE WORK / PROCESS ANIMATIONS
    // =========================================

    // Animate section heading
    gsap.from(".process-heading", {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".process-section",
        start: "top 78%",
        toggleActions: "play none none none",
      },
    });

    // Animate the five process cards
    gsap.from(".process-step", {
      opacity: 0,
      y: 55,
      duration: 0.9,
      stagger: 0.16,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".process-timeline",
        start: "top 82%",
        toggleActions: "play none none none",
      },
    });

    // Animate bottom call-to-action
    gsap.from(".process-bottom", {
      opacity: 0,
      y: 35,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".process-bottom",
        start: "top 90%",
        toggleActions: "play none none none",
      },
    });

    // =========================================
    // CONTACT SECTION ANIMATIONS
    // =========================================

    // Contact heading
    gsap.from(".contact-heading", {
      opacity: 0,
      y: 40,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-section",
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    // Left information panel
    gsap.from(".contact-information", {
      opacity: 0,
      x: -45,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-layout",
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    // Right enquiry form
    gsap.from(".contact-form-wrapper", {
      opacity: 0,
      x: 45,
      duration: 1,
      delay: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-layout",
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
  }
});


/* =========================================
   AUTO DISMISS TOAST NOTIFICATIONS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const toasts = document.querySelectorAll(".fc-toast");

    toasts.forEach(function (toast) {

        setTimeout(function () {

            toast.style.transition = "all 0.4s ease";
            toast.style.opacity = "0";
            toast.style.transform = "translateX(30px)";

            setTimeout(function () {
                toast.remove();
            }, 400);

        }, 5000);

    });

});

