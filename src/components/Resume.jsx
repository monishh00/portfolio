import { useEffect, useState } from 'react';
import { Download, FileCheck2, FileWarning } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import MagneticButton from './MagneticButton';

export default function Resume({ reducedMotion }) {
  const [resumeExists, setResumeExists] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let active = true;

    async function checkResume() {
      try {
        const res = await fetch(personalInfo.resumePath, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        if (active) {
          setResumeExists(res.ok && contentType.includes('application/pdf'));
          setChecked(true);
        }
      } catch {
        if (active) {
          setResumeExists(false);
          setChecked(true);
        }
      }
    }

    checkResume();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="resume" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div
          data-gsap="reveal"
          className="purple-border-glow glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-12"
        >
          <div
            aria-hidden="true"
            className="glow-orb -right-16 -top-16 h-64 w-64 bg-[#9B5CFF]/20"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
                09 // Curriculum Vitae
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Want To Know More <span className="text-gradient-purple">About Me?</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                View or download my resume for a structured overview of my academic background in
                Computer Science Engineering, programming languages, and ongoing projects.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                {resumeExists ? (
                  <MagneticButton
                    reducedMotion={reducedMotion}
                    href={personalInfo.resumePath}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9B5CFF] to-[#7C3AED] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(155,92,255,0.8)]"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Resume (PDF)</span>
                  </MagneticButton>
                ) : (
                  <div className="inline-flex items-center gap-2.5 rounded-xl border border-dashed border-[#9B5CFF]/45 bg-[#11101A]/85 px-5 py-3.5 text-xs text-[#D4D4D8]">
                    <FileWarning className="h-4 w-4 shrink-0 text-[#C084FC]" />
                    <span>
                      Resume PDF not uploaded yet. Add{' '}
                      <code className="text-[#C084FC]">public{personalInfo.resumePath}</code> to
                      enable download.
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Resume Preview Area */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#11101A]/90 p-5">
                {resumeExists ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#C084FC]">
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <FileCheck2 className="h-4 w-4" />
                        Resume Ready
                      </span>
                      <span className="font-mono text-[#A1A1AA]">PDF</span>
                    </div>
                    <iframe
                      src={personalInfo.resumePath}
                      title="Monish Resume Preview"
                      className="h-64 w-full rounded-xl border border-white/10 bg-[#08070D]"
                    />
                  </div>
                ) : (
                  <div className="flex h-60 flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-[#08070D]/60 p-6 text-center">
                    <FileCheck2 className="h-8 w-8 text-[#9B5CFF]/70" />
                    <p className="font-display mt-3 text-base font-semibold text-white">
                      Resume Preview Placeholder
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                      {checked
                        ? `Configured path: ${personalInfo.resumePath}`
                        : 'Checking resume file availability...'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
