import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Лёгкое появление — один раз при скролле, без scrub/pin */
function reveal(
  targets: gsap.TweenTarget,
  trigger: gsap.DOMTarget,
  vars: gsap.TweenVars = {}
) {
  gsap.from(targets, {
    y: 32,
    opacity: 0,
    duration: 0.65,
    ease: "power2.out",
    stagger: 0.07,
    clearProps: "all",
    scrollTrigger: {
      trigger,
      start: "top 88%",
      once: true,
    },
    ...vars,
  });
}

export function initScrollAnimations() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Hero — только при загрузке, без pin
  gsap.from(".hero-letter", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.06,
    ease: "power2.out",
    clearProps: "all",
  });

  gsap.from(".hero-fade", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.08,
    delay: 0.25,
    ease: "power2.out",
    clearProps: "all",
  });

  reveal(".services-label, .services-title", "#services");
  reveal(".service-card", "#services", { stagger: 0.1 });

  reveal(".projects-heading", '[data-section="3"]');
  reveal(".project-card", '[data-section="3"]', { stagger: 0.15 });

  reveal(".stack-heading, .stack-tab", "#stack");
  reveal(".stack-card", ".stack-grid", { stagger: 0.06 });

  reveal(".articles-heading", '[data-section="5"]');

  reveal(".team-heading", '[data-section="6"]');
  reveal(".team-card", '[data-section="6"]', { stagger: 0.08 });

  reveal(".calc-heading", '[data-section="7"]');
  reveal(".calc-block", '[data-section="7"]');

  reveal(".contact-heading", "#contact");
  reveal(".contact-field", "#contact", { stagger: 0.1 });
  reveal(".contact-submit", "#contact", { delay: 0.2 });
}
