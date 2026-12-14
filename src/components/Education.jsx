import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';
import { educationData } from '../data/portfolio';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-gsap="reveal" className="mb-14 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
            02 // Academic Foundation
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Education <span className="text-gradient-purple">Timeline.</span>
          </h2>
        </div>

        <div className="relative mx-auto max-w-4xl pl-8 sm:pl-12">
          {/* Animated Vertical Line */}
          <div
            data-gsap="timeline-line"
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] bg-gradient-to-b from-[#9B5CFF] via-[#C084FC]/60 to-transparent sm:left-5"
          />

          <div className="space-y-8">
            {educationData.map((edu) => (
              <article
                key={edu.id}
                data-gsap="reveal"
                className="purple-border-glow glass-panel relative rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8"
              >
                {/* Glowing Timeline Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-8 flex h-5 w-5 items-center justify-center rounded-full border border-[#C084FC] bg-[#08070D] shadow-[0_0_16px_rgba(155,92,255,0.85)] sm:-left-[37px]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#9B5CFF]" />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#9B5CFF]/35 bg-[#9B5CFF]/15 px-3 py-1 text-xs font-medium text-[#C084FC]">
                      <GraduationCap className="h-3.5 w-3.5" />
                      <span>{edu.year}</span>
                    </div>
                    <h3 className="font-display mt-3 text-2xl font-bold text-white">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-base font-medium text-[#D4D4D8]">
                      {edu.degree}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 text-xs text-[#A1A1AA] sm:items-end">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#9B5CFF]" />
                      {edu.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar className="h-3.5 w-3.5 text-[#9B5CFF]" />
                      {edu.period}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-white/15 bg-[#11101A]/70 px-4 py-2.5 text-xs text-[#A1A1AA]">
                  <Award className="h-3.5 w-3.5 text-[#C084FC]" />
                  <span>{edu.grade}</span>
                </div>

                <ul className="mt-5 space-y-2">
                  {edu.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#D4D4D8]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9B5CFF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
