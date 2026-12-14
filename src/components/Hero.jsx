import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import gsap from 'gsap';
import Background3D from './Background3D';
import MagneticButton from './MagneticButton';
import { personalInfo } from '../data/portfolio';
import profilePlaceholder from '../assets/images/profile-placeholder.svg';

export default function Hero({ onNavigate, reducedMotion }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [linkedinNotice, setLinkedinNotice] = useState(false);
  const heroRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.animatedRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.15,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handlePointerMove = (e) => {
    if (reducedMotion) return;
    const { innerWidth, innerHeight } = window;
    pointerRef.current = {
      x: (e.clientX / innerWidth - 0.5) * 2,
      y: (e.clientY / innerHeight - 0.5) * 2,
    };
  };

  const handleLinkedInClick = (e) => {
    if (!personalInfo.linkedinUrl) {
      e.preventDefault();
      setLinkedinNotice(true);
      setTimeout(() => setLinkedinNotice(false), 3200);
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handlePointerMove}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32"
    >
      {/* Ambient background orbs & subtle grid */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="glow-orb -left-24 top-24 h-80 w-80 bg-[#9B5CFF]/25"
      />
      <div
        aria-hidden="true"
        className="glow-orb -right-24 bottom-16 h-96 w-96 bg-[#C084FC]/15"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Typography & Actions */}
        <div className="lg:col-span-7">
          <div className="hero-reveal inline-flex items-center gap-2 rounded-full border border-[#9B5CFF]/35 bg-[#171421]/80 px-4 py-1.5 text-[11px] font-mono tracking-[0.18em] text-[#C084FC] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#9B5CFF]" />
            <span>{personalInfo.heroBadge}</span>
          </div>

          <h1 className="hero-reveal font-display mt-6 text-5xl font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Hi, I&apos;m{' '}
            <span className="text-gradient-purple">{personalInfo.name}.</span>
          </h1>

          {/* Animated Role Switcher */}
          <div className="hero-reveal mt-4 flex h-10 items-center gap-2.5 overflow-hidden sm:h-12">
            <span className="font-mono text-sm text-[#9B5CFF] sm:text-base">&gt;_</span>
            <AnimatePresence mode="wait">
              <motion.p
                key={personalInfo.animatedRoles[roleIndex]}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="font-display text-xl font-medium text-[#E4E4E7] sm:text-2xl"
              >
                {personalInfo.animatedRoles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="hero-reveal mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {personalInfo.heroSubtitle}
          </p>

          {/* Education pill */}
          <div className="hero-reveal mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl border border-white/10 bg-[#11101A]/80 px-4 py-2.5 text-xs text-[#D4D4D8] sm:text-sm">
            <span className="font-medium text-white">
              {personalInfo.academicYear} | {personalInfo.branch}
            </span>
            <span className="text-white/25">•</span>
            <span>{personalInfo.college}</span>
            <span className="text-white/25">•</span>
            <span className="inline-flex items-center gap-1 text-[#C084FC]">
              <MapPin className="h-3.5 w-3.5" />
              {personalInfo.location}
            </span>
          </div>

          {/* Primary Action Buttons */}
          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              reducedMotion={reducedMotion}
              onClick={() => onNavigate('projects')}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9B5CFF] to-[#7C3AED] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_-6px_rgba(155,92,255,0.7)] transition-all hover:shadow-[0_0_38px_-4px_rgba(192,132,252,0.85)]"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>

            <MagneticButton
              reducedMotion={reducedMotion}
              onClick={() => onNavigate('resume')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#171421]/80 px-5 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-[#9B5CFF]/60 hover:bg-[#171421]"
            >
              <Download className="h-4 w-4 text-[#C084FC]" />
              <span>Download Resume</span>
            </MagneticButton>

            <MagneticButton
              reducedMotion={reducedMotion}
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-white"
            >
              <span>Let&apos;s Connect</span>
            </MagneticButton>
          </div>

          {/* Social Links */}
          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A1A1AA]">
              Connect
            </span>
            <div className="h-px w-8 bg-white/15" />

            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#D4D4D8] transition-all hover:border-[#9B5CFF]/60 hover:text-white"
            >
              <Github className="h-3.5 w-3.5 text-[#C084FC]" />
              <span>GitHub</span>
            </a>

            <a
              href={personalInfo.linkedinUrl || '#contact'}
              target={personalInfo.linkedinUrl ? '_blank' : undefined}
              rel={personalInfo.linkedinUrl ? 'noreferrer' : undefined}
              onClick={handleLinkedInClick}
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#D4D4D8] transition-all hover:border-[#9B5CFF]/60 hover:text-white"
            >
              <Linkedin className="h-3.5 w-3.5 text-[#C084FC]" />
              <span>{personalInfo.linkedinDisplayName}</span>
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Send email to Monish"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#D4D4D8] transition-all hover:border-[#9B5CFF]/60 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#C084FC]" />
              <span>Email</span>
            </a>
          </div>

          {linkedinNotice && (
            <p className="mt-3 text-xs text-[#C084FC]" role="status">
              LinkedIn URL is currently an editable placeholder in <code>src/data/portfolio.js</code>.
            </p>
          )}
        </div>

        {/* Right Column: 3D Scene + Profile Frame + Floating Tech Symbols */}
        <div className="relative flex min-h-[420px] items-center justify-center sm:min-h-[490px] lg:col-span-5">
          {/* Interactive 3D Purple Core */}
          <div className="absolute inset-0">
            <Background3D reducedMotion={reducedMotion} pointerRef={pointerRef} />
          </div>

          {/* Profile Photograph Placeholder Card */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="purple-border-glow glass-panel relative z-10 w-64 overflow-hidden rounded-3xl p-3 shadow-2xl sm:w-72"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#11101A]">
              <img
                src={personalInfo.profileImage || profilePlaceholder}
                alt={`${personalInfo.name} profile portrait`}
                className="h-full w-full object-cover"
              />
              {!personalInfo.profileImage && (
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/10 bg-[#08070D]/80 px-3 py-2 text-center backdrop-blur-md">
                  <p className="font-display text-xs font-semibold text-white">
                    Monish&apos;s Portrait
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#A1A1AA]">
                    Editable via <code className="text-[#C084FC]">profileImage</code>
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Floating Technology Symbols */}
          <motion.div
            aria-hidden="true"
            animate={reducedMotion ? undefined : { y: [-6, 6, -6] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute left-2 top-8 z-20 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-mono text-white shadow-lg sm:left-4"
          >
            <Terminal className="h-3.5 w-3.5 text-[#9B5CFF]" />
            <span>C / Python</span>
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={reducedMotion ? undefined : { y: [6, -6, 6] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute bottom-10 right-2 z-20 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-mono text-[#C084FC] shadow-lg sm:right-4"
          >
            <Code2 className="h-3.5 w-3.5 text-[#9B5CFF]" />
            <span>&lt;FullStack /&gt;</span>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <button
        type="button"
        onClick={() => onNavigate('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-mono tracking-widest text-[#A1A1AA] transition-colors hover:text-white"
      >
        <span>SCROLL</span>
        <motion.span
          animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-[#9B5CFF]" />
        </motion.span>
      </button>
    </section>
  );
}
