import { motion } from "framer-motion";

export default function FloatingPetals() {
  const petals = Array.from({ length: 14 });

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {petals.map((_, i) => {
        const left = `${(i * 7.3) % 100}%`;
        const duration = 12 + (i % 8);
        const delay = i * 0.9;
        return (
          <motion.div
            key={i}
            initial={{ y: -40, x: 0, rotate: 0, opacity: 0 }}
            animate={{
              y: "105vh",
              x: [0, 40, -30, 20],
              rotate: 360,
              opacity: [0, 0.55, 0.55, 0],
            }}
            transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
            style={{ left }}
            className="absolute w-3.5 h-5 rounded-tl-full rounded-br-full bg-gradient-to-br from-[#FF4F81]/60 to-[#8B0033]/60 blur-[0.5px]"
          />
        );
      })}
    </div>
  );
}