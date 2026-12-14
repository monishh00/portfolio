import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Maximize2, ShieldCheck, X } from 'lucide-react';
import { certificatesData } from '../data/portfolio';
import certPlaceholder from '../assets/certificates/certificate-placeholder.svg';

export default function Certificates({ reducedMotion }) {
  const [previewCert, setPreviewCert] = useState(null);

  return (
    <section id="certificates" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-gsap="reveal" className="mb-14 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C084FC]">
            08 // Credentials
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Certificate <span className="text-gradient-purple">Gallery.</span>
          </h2>
          <p className="mt-3 text-sm text-[#A1A1AA] sm:text-base">
            Editable credential slots with full-resolution preview modal and verification links.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificatesData.map((cert) => (
            <motion.article
              key={cert.id}
              data-gsap="reveal"
              whileHover={reducedMotion ? undefined : { y: -4 }}
              className="glass-panel group overflow-hidden rounded-3xl transition-colors hover:border-[#9B5CFF]/50"
            >
              <button
                type="button"
                onClick={() => setPreviewCert(cert)}
                aria-label={`Preview ${cert.title}`}
                className="relative block w-full overflow-hidden bg-[#11101A] text-left"
              >
                <img
                  src={cert.image || certPlaceholder}
                  alt={cert.title}
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#08070D]/80 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>

              <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C084FC]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#9B5CFF]" />
                    {cert.organization}
                  </span>
                  {cert.isPlaceholder && (
                    <span className="rounded-full bg-white/5 px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
                      Placeholder
                    </span>
                  )}
                </div>

                <h3 className="font-display mt-3 text-lg font-bold text-white">
                  {cert.title}
                </h3>

                <div className="mt-4 space-y-1 text-xs text-[#A1A1AA]">
                  <p>
                    Issued: <span className="text-[#D4D4D8]">{cert.issueDate}</span>
                  </p>
                  <p>
                    Credential ID: <span className="font-mono text-[#D4D4D8]">{cert.credentialId}</span>
                  </p>
                </div>

                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#C084FC] hover:text-white"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <p className="mt-5 font-mono text-[11px] text-[#A1A1AA]/80">
                    Verification link configurable in portfolio.js
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Certificate Image Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="purple-border-glow glass-panel relative w-full max-w-2xl rounded-3xl p-6"
            >
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#A1A1AA] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <h3 id="cert-modal-title" className="font-display pr-10 text-xl font-bold text-white">
                {previewCert.title}
              </h3>
              <p className="mt-1 text-xs text-[#C084FC]">
                {previewCert.organization} • {previewCert.issueDate}
              </p>

              <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#11101A]">
                <img
                  src={previewCert.image || certPlaceholder}
                  alt={previewCert.title}
                  className="max-h-[60vh] w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
