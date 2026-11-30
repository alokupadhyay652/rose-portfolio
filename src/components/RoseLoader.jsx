import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function RoseLoader({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 800);
    }, 3200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const petals = Array.from({ length: 12 });

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.15 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0A] overflow-hidden"
        >
          <motion.div
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: [0.5, 1.3, 1.1], opacity: [0, 0.6, 0.35] }}
            transition={{ duration: 3, ease: "easeOut" }}
            className="absolute w-96 h-96 rounded-full bg-gradient-to-tr from-[#8B0033] via-[#FF4F81] to-[#FFD700] blur-3xl"
          />

          <div className="relative w-48 h-48 flex items-center justify-center">
            {petals.map((_, i) => {
              const angle = (360 / petals.length) * i;
              const layerScale = i % 2 === 0 ? 1 : 0.75;
              return (
                <motion.div
                  key={i}
                  initial={{ scale: 0.1, rotate: angle, opacity: 0 }}
                  animate={{ scale: layerScale, rotate: angle + 35, opacity: 0.9 }}
                  transition={{ duration: 2.2, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: "bottom center" }}
                  className="absolute bottom-1/2 w-14 h-24 rounded-t-full rounded-b-3xl bg-gradient-to-t from-[#8B0033] via-[#D6336C] to-[#FF4F81] border border-[#FFC0CB]/30 shadow-roseGlow"
                />
              );
            })}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.1, duration: 1 }}
              className="relative z-10 w-8 h-8 rounded-full bg-gradient-to-br from-[#FFD700] to-[#FF4F81] shadow-goldGlow"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="mt-8 font-serif italic tracking-widest text-sm text-[#FFC0CB]"
          >
            BLOOMING CREATIVITY...
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}