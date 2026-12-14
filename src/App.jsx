import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Roles from './components/Roles';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certificates from './components/Certificates';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { gsap, ScrollTrigger, initSectionAnimations } from './animations/gsapAnimations';
import { useReducedMotion } from './hooks/useReducedMotion';

export default function App() {
  const reducedMotion = useReducedMotion();
  const mainRef = useRef(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    const cleanup = initSectionAnimations(mainRef.current, reducedMotion);
    return () => cleanup();
  }, [reducedMotion]);

  const handleNavigate = useCallback(
    (sectionId) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset: -20 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  return (
    <div className="relative min-h-screen bg-[#08070D] text-white">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-xl focus:bg-[#9B5CFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Preloader reducedMotion={reducedMotion} />
      <CustomCursor reducedMotion={reducedMotion} />
      <Navbar onNavigate={handleNavigate} reducedMotion={reducedMotion} />

      <main ref={mainRef} className="relative">
        <Hero onNavigate={handleNavigate} reducedMotion={reducedMotion} />
        <About reducedMotion={reducedMotion} />
        <Education />
        <Experience reducedMotion={reducedMotion} />
        <Roles />
        <Skills reducedMotion={reducedMotion} />
        <Projects reducedMotion={reducedMotion} />
        <Achievements />
        <Certificates reducedMotion={reducedMotion} />
        <Resume reducedMotion={reducedMotion} />
        <Contact reducedMotion={reducedMotion} />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
