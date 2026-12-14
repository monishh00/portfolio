import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initSectionAnimations(container, reducedMotion) {
  if (!container || reducedMotion) return () => {};

  const ctx = gsap.context(() => {
    // Reveal elements with data-gsap="reveal"
    const revealEls = gsap.utils.toArray('[data-gsap="reveal"]');
    revealEls.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });

    // Subtle parallax elements
    const parallaxEls = gsap.utils.toArray('[data-gsap="parallax"]');
    parallaxEls.forEach((el) => {
      const speed = Number(el.getAttribute('data-speed') || 30);
      gsap.to(el, {
        y: -speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    // Timeline line progression
    const timelineLines = gsap.utils.toArray('[data-gsap="timeline-line"]');
    timelineLines.forEach((line) => {
      gsap.fromTo(
        line,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 82%',
            once: true,
          },
        }
      );
    });
  }, container);

  return () => {
    ctx.revert();
  };
}

export { gsap, ScrollTrigger };
