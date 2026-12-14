import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Sparkles, X } from 'lucide-react';
import { projectsData } from '../data/portfolio';

function ProjectCard({ project, onSelect, reducedMotion }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [linkNotice, setLinkNotice] = useState('');

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 8,
      rotateY: x * 8,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const handlePlaceholderLink = (label) => {
    setLinkNotice(`${label} URL can be configured in src/data/portfolio.js`);
    setTimeout(() => setLinkNotice(''), 3000);
  };

  return (
    <motion.article
      data-gsap="reveal"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={
        reducedMotion
          ? undefined
          : {
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
            }
      }
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      style={{ transformStyle: 'preserve-3d' }}
      className="purple-border-glow glass-panel group grid grid-cols-1 overflow-hidden rounded-3xl transition-shadow duration-500 hover:shadow-[0_0_50px_-12px_rgba(155,92,255,0.45)] lg:grid-cols-12"
    >
      {/* Image Side with Zoom */}
      <div className="relative overflow-hidden bg-[#11101A] lg:col-span-6">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="h-full min-h-[260px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08070D]/80 via-transparent to-transparent" />
        {project.featured && (
          <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-[#9B5CFF]/50 bg-[#08070D]/80 px-3 py-1 font-mono text-[11px] text-[#C084FC] backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-[#9B5CFF]" />
            Featured Project
          </span>
        )}
      </div>

      {/* Content Side */}
      <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#C084FC]">
            {project.category}
          </p>
          <h3 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#E4E4E7]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9B5CFF] to-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:shadow-[0_0_24px_-4px_rgba(155,92,255,0.8)]"
            >
              <span>View Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#9B5CFF]/60"
              >
                <Github className="h-4 w-4 text-[#C084FC]" />
                <span>GitHub</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handlePlaceholderLink('GitHub repository')}
                className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/20 bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:border-[#9B5CFF]/50 hover:text-white"
              >
                <Github className="h-4 w-4" />
                <span>GitHub (Placeholder)</span>
              </button>
            )}

            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#9B5CFF]/60"
              >
                <ExternalLink className="h-4 w-4 text-[#C084FC]" />
                <span>Live Demo</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handlePlaceholderLink('Live demo')}
                className="inline-flex items-center gap-2 rounded-xl border border-dashed border-white/20 bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-[#A1A1AA] transition-colors hover:border-[#9B5CFF]/50 hover:text-white"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Demo (Placeholder)</span>
              </button>
            )}
          </div>

          {linkNotice && (
            <p className="mt-3 text-xs text-[#C084FC]" role="status">
              {linkNotice}
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects({ reducedMotion }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-gsap="reveal" className="mb-14 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
            06 // Selected Work
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Featured <span className="text-gradient-purple">Projects.</span>
          </h2>
          <p className="mt-3 text-sm text-[#A1A1AA] sm:text-base">
            Showcasing practical explorations. Additional projects can be added directly via{' '}
            <code className="text-[#C084FC]">src/data/portfolio.js</code>.
          </p>
        </div>

        <div className="space-y-8">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="purple-border-glow glass-panel relative w-full max-w-2xl overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project modal"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#A1A1AA] transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-xs uppercase tracking-widest text-[#C084FC]">
                {selectedProject.category}
              </p>
              <h3 id="project-modal-title" className="font-display mt-2 text-3xl font-bold text-white">
                {selectedProject.title}
              </h3>

              <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#11101A]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="h-56 w-full object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                {selectedProject.details?.overview || selectedProject.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#11101A]/75 px-4 py-3 text-xs">
                <span className="text-[#A1A1AA]">Project Status</span>
                <span className="font-mono text-[#C084FC]">
                  {selectedProject.details?.status || 'In Progress'}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
