import { Users, Shield, Sparkles } from 'lucide-react';
import { rolesData } from '../data/portfolio';

const roleIcons = [Users, Shield, Sparkles];

export default function Roles() {
  return (
    <section id="roles" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-gsap="reveal" className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
              04 // Community &amp; Campus
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Roles &amp; <span className="text-gradient-purple">Responsibilities.</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
            Editable slots for technical clubs, leadership roles, volunteering, campus activities,
            event participation, and team responsibilities.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {rolesData.map((role, index) => {
            const Icon = roleIcons[index % roleIcons.length];
            return (
              <article
                key={role.id}
                data-gsap="reveal"
                className="glass-panel flex flex-col justify-between rounded-3xl border border-dashed border-white/15 p-6 transition-all hover:border-[#9B5CFF]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9B5CFF]/30 bg-[#9B5CFF]/10 px-3 py-1 font-mono text-[11px] text-[#C084FC]">
                      <Icon className="h-3 w-3" />
                      {role.category}
                    </span>
                    {role.isPlaceholder && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                        Placeholder
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-5 text-xl font-semibold text-white">
                    {role.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#C084FC]">
                    {role.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {role.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-[#A1A1AA]">
                  {role.period}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
