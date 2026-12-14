import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/portfolio';

const categoryIcons = {
  languages: Terminal,
  frontend: Globe,
  backend: Server,
  databases: Database,
  frameworks: Layers,
  tools: Wrench,
  exploring: Sparkles,
};

export default function Skills({ reducedMotion }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-gsap="reveal" className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
            05 // Technical Stack
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Interactive <span className="text-gradient-purple">Skills Dashboard.</span>
          </h2>
          <p className="mt-3 text-sm text-[#A1A1AA] sm:text-base">
            Currently focused on <span className="font-semibold text-white">C</span> and{' '}
            <span className="font-semibold text-white">Python</span>, with modular slots ready
            for upcoming full-stack technologies.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          data-gsap="reveal"
          role="tablist"
          aria-label="Skill categories"
          className="mb-10 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-xl px-4 py-2 text-xs font-medium transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#9B5CFF] text-white shadow-[0_0_20px_-4px_rgba(155,92,255,0.8)]'
                : 'border border-white/10 bg-[#171421]/70 text-[#A1A1AA] hover:border-[#9B5CFF]/50 hover:text-white'
            }`}
          >
            All Categories
          </button>

          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-xl px-4 py-2 text-xs font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#9B5CFF] text-white shadow-[0_0_20px_-4px_rgba(155,92,255,0.8)]'
                  : 'border border-white/10 bg-[#171421]/70 text-[#A1A1AA] hover:border-[#9B5CFF]/50 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => {
            const Icon = categoryIcons[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                layout={!reducedMotion}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="glass-panel rounded-3xl p-6 transition-colors hover:border-[#9B5CFF]/45"
              >
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#9B5CFF]/30 bg-[#9B5CFF]/15 text-[#C084FC]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {category.label}
                  </h3>
                </div>

                <div className="mt-4 space-y-3">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all ${
                        skill.isPlaceholder
                          ? 'border border-dashed border-white/15 bg-[#11101A]/50 text-[#A1A1AA]'
                          : 'border border-[#9B5CFF]/35 bg-[#9B5CFF]/10 text-white shadow-[0_0_20px_-10px_rgba(155,92,255,0.6)]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Cpu
                          className={`h-4 w-4 ${
                            skill.isPlaceholder ? 'text-[#A1A1AA]/60' : 'text-[#C084FC]'
                          }`}
                        />
                        <span className="text-sm font-medium">{skill.name}</span>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
                          skill.isPlaceholder
                            ? 'bg-white/5 text-[#A1A1AA]'
                            : 'bg-[#9B5CFF]/25 text-[#E9D5FF]'
                        }`}
                      >
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
