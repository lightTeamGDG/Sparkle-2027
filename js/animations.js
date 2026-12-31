gsap.registerPlugin(ScrollTrigger);

if (window.lucide) {
  window.lucide.createIcons();
}

// 1. Navbar : entrée initiale
gsap.from(".gsap-nav", {
  y: -40,
  opacity: 0,
  duration: 0.8,
  ease: "power3.out",
  clearProps: "transform"
});

// 2. Hero Section
gsap.from(".gsap-hero", {
  y: 45,
  opacity: 0,
  duration: 0.9,
  stagger: 0.14,
  ease: "power3.out",
  clearProps: "transform"
});

// 3. Titre & cartes Highlights (rejouables au scroll)
gsap.from(".gsap-reveal", {
  y: 35,
  opacity: 0,
  duration: 0.75,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".gsap-reveal",
    start: "top 86%",
    toggleActions: "play reverse play reverse"
  }
});

gsap.from(".gsap-card", {
  y: 45,
  opacity: 0,
  duration: 0.75,
  stagger: 0.14,
  ease: "power3.out",
  scrollTrigger: {
    trigger: "#highlights",
    start: "top 78%",
    toggleActions: "play reverse play reverse"
  }
});

// 3.5 Nouvelle section Holiday Mood (slide + léger zoom rejouable)
gsap.fromTo(
  ".gsap-holiday",
  { y: 55, opacity: 0 },
  {
    y: 0,
    opacity: 1,
    duration: 0.85,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#holiday-mood",
      start: "top 80%",
      toggleActions: "play reverse play reverse"
    }
  }
);

gsap.fromTo(
  ".gsap-holiday-img",
  { scale: 1.12 },
  {
    scale: 1,
    duration: 1.1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: "#holiday-mood",
      start: "top 80%",
      toggleActions: "play reverse play reverse"
    }
  }
);

// 4. Transition fluide de la Navbar vers le BLANC sur #wishes
const header = document.getElementById("site-header");
const navBrand = header.querySelector(".nav-brand");
const navLinks = header.querySelectorAll(".nav-links a");
const navCta = header.querySelector(".nav-cta");

const navToWhite = gsap.timeline({ paused: true })
  .to(header, {
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderBottomColor: "rgba(24, 24, 27, 0.12)",
    duration: 0.45,
    ease: "power2.inOut"
  }, 0)
  .to(navBrand, {
    color: "#09090b",
    duration: 0.35,
    ease: "power2.out"
  }, 0.05)
  .to(navLinks, {
    color: "#3f3f46",
    duration: 0.35,
    ease: "power2.out"
  }, 0.05)
  .to(navCta, {
    backgroundColor: "#09090b",
    color: "#ffffff",
    duration: 0.35,
    ease: "power2.out"
  }, 0.05);

ScrollTrigger.create({
  trigger: "#wishes",
  start: "top 80px",
  end: "bottom 80px",
  onEnter: () => navToWhite.play(),
  onEnterBack: () => navToWhite.play(),
  onLeave: () => navToWhite.reverse(),
  onLeaveBack: () => navToWhite.reverse()
});

// 5. Section Vœux : slides gauche/droite rejouables
gsap.fromTo(
  ".gsap-slide-left",
  { x: -70, opacity: 0 },
  {
    x: 0,
    opacity: 1,
    duration: 0.85,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#wishes",
      start: "top 78%",
      toggleActions: "play reverse play reverse"
    }
  }
);

gsap.fromTo(
  ".gsap-slide-right",
  { x: 70, opacity: 0 },
  {
    x: 0,
    opacity: 1,
    duration: 0.85,
    delay: 0.08,
    ease: "power3.out",
    scrollTrigger: {
      trigger: "#wishes",
      start: "top 78%",
      toggleActions: "play reverse play reverse"
    }
  }
);