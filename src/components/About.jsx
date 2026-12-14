import { motion } from 'framer-motion';
import { Compass, Cpu, Layers, Sparkles } from 'lucide-react';
import { aboutHighlights, personalInfo } from '../data/portfolio';
import profilePlaceholder from '../assets/images/profile-placeholder.svg';

const highlightIcons = [Compass, Cpu, Layers, Sparkles];

export default function About({ reducedMotion }) {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-gsap="reveal" className="mb-14 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
            01 // About Me
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Beyond The <span className="text-gradient-purple">Code.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Portrait + Parallax + Animated Purple Border */}
          <div className="relative lg:col-span-5" data-gsap="parallax" data-speed="28">
            <div className="relative mx-auto max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#9B5CFF]/35 via-transparent to-[#C084FC]/30 blur-xl"
              />
              <div className="purple-border-glow glass-panel relative overflow-hidden rounded-[1.75rem] p-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#11101A]">
                  <img
                    src={personalInfo.profileImage || profilePlaceholder}
                    alt={`${personalInfo.name} - Computer Science Engineering student`}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  {!personalInfo.profileImage && (
                    <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/10 bg-[#08070D]/85 p-3 backdrop-blur-md">
                      <p className="text-xs font-medium text-white">
                        Profile Photograph Placeholder
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#A1A1AA]">
                        Swap anytime in <code className="text-[#C084FC]">portfolio.js</code>
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Floating Info Badge */}
              <motion.div
                animate={reducedMotion ? undefined : { y: [-4, 4, -4] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-panel absolute -bottom-5 -right-3 rounded-2xl px-4 py-3 shadow-xl sm:-right-6"
              >
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#C084FC]">
                  Status
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {personalInfo.experienceLevel}
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Story + Highlights */}
          <div className="lg:col-span-7">
            <div data-gsap="reveal" className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {personalInfo.name}
                  </h3>
                  <p className="text-sm text-[#C084FC]">{personalInfo.title}</p>
                </div>
                <span className="rounded-full border border-[#9B5CFF]/35 bg-[#9B5CFF]/15 px-3 py-1 font-mono text-xs text-white">
                  {personalInfo.academicYear} • CSE
                </span>
              </div>

              <p className="mt-5 text-base leading-relaxed text-[#D4D4D8]">
                {personalInfo.aboutDescription}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {aboutHighlights.map((item, idx) => {
                  const Icon = highlightIcons[idx % highlightIcons.length];
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/10 bg-[#11101A]/75 p-4 transition-colors hover:border-[#9B5CFF]/45"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#9B5CFF]/15 text-[#C084FC]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <h4 className="font-display text-sm font-semibold text-white">
                          {item.title}
                        </h4>
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1AA]">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
