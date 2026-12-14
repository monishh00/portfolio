import { useState } from 'react';
import { Award, Trophy } from 'lucide-react';
import { achievementCategories, achievementsData } from '../data/portfolio';

export default function Achievements() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? achievementsData
      : achievementsData.filter((item) => item.category === activeCategory);

  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-gsap="reveal" className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
            07 // Milestones
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Achievements &amp; <span className="text-gradient-purple">Recognition.</span>
          </h2>
        </div>

        {/* Category Pills */}
        <div data-gsap="reveal" className="mb-8 flex flex-wrap gap-2">
          {achievementCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-[#9B5CFF] text-white shadow-[0_0_20px_-4px_rgba(155,92,255,0.75)]'
                  : 'border border-white/10 bg-[#171421]/70 text-[#A1A1AA] hover:border-[#9B5CFF]/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div
            data-gsap="reveal"
            className="glass-panel flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 px-6 py-16 text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#9B5CFF]/35 bg-[#9B5CFF]/15 text-[#C084FC]">
              <Trophy className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-5 text-xl font-semibold text-white">
              Milestones Ready to Be Added
            </h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#A1A1AA]">
              No fabricated awards or competition results are listed here. As academic
              achievements, hackathons, workshops, or personal milestones are earned, add them to{' '}
              <code className="text-[#C084FC]">achievementsData</code> in{' '}
              <code className="text-[#C084FC]">src/data/portfolio.js</code>.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article key={item.id} className="glass-panel rounded-3xl p-6">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#9B5CFF]/15 px-3 py-1 font-mono text-[11px] text-[#C084FC]">
                    {item.category}
                  </span>
                  <Award className="h-4 w-4 text-[#9B5CFF]" />
                </div>
                <h3 className="font-display mt-4 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-[#A1A1AA]">{item.description}</p>
                {item.date && (
                  <p className="mt-4 font-mono text-xs text-[#C084FC]">{item.date}</p>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
