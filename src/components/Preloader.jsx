import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ reducedMotion, onComplete }) {
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      onComplete?.();
      return;
    }

    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1350);

    return () => clearTimeout(timer);
  }, [reducedMotion, onComplete]);

  const letters = ['M', 'O', 'N', 'I', 'S', 'H'];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08070D]"
          aria-hidden="true"
        >
          <div className="relative flex items-center gap-1.5 sm:gap-2.5">
            {letters.map((char, index) => (
              <motion.span
                key={char + index}
                initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-4xl font-bold tracking-widest text-white sm:text-6xl"
              >
                {char}
              </motion.span>
            ))}
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.48, duration: 0.35 }}
              className="font-display text-4xl font-bold text-[#9B5CFF] sm:text-6xl"
            >
              .
            </motion.span>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.05, ease: 'easeInOut' }}
            className="mt-6 h-[2px] w-44 origin-left rounded-full bg-gradient-to-r from-[#9B5CFF] via-[#C084FC] to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
