import { motion } from 'framer-motion';
import { BookOpen, Compass, Rocket, TrendingUp } from 'lucide-react';
import { experienceJourney } from '../data/portfolio';

const pillarIcons = [BookOpen, Compass, TrendingUp, Rocket];

export default function Experience({ reducedMotion }) {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-gsap="reveal" className="mb-14 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
            03 // Learning &amp; Growth
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {experienceJourney.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {experienceJourney.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {experienceJourney.pillars.map((pillar, index) => {
            const Icon = pillarIcons[index % pillarIcons.length];
            return (
              <motion.div
                key={pillar.title}
                data-gsap="reveal"
                whileHover={reducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.25 }}
                className="glass-panel group relative overflow-hidden rounded-3xl p-6 transition-colors hover:border-[#9B5CFF]/45 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#9B5CFF]/35 bg-[#9B5CFF]/15 text-[#C084FC]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#C084FC]">
                    {pillar.status}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-xl font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {pillar.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
