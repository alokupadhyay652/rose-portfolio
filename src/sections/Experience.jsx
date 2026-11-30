import { motion } from "framer-motion";
import { GiRose } from "react-icons/gi";
import { timelineData } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-center rose-gradient-text mb-16">
          Journey & Experience
        </h2>

        <div className="relative border-l-2 border-[#FF4F81]/50 ml-4 sm:ml-8 space-y-12">
          {timelineData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-10"
            >
              <div className="absolute -left-[19px] top-1 w-9 h-9 rounded-full bg-[#0A0A0A] border-2 border-[#FF4F81] flex items-center justify-center shadow-roseGlow">
                <GiRose className="text-[#FF4F81] text-lg" />
              </div>

              <div className="glass-card p-6 rounded-2xl">
                <span className="text-xs font-semibold text-[#FFD700]">{item.year}</span>
                <h3 className="text-xl font-bold text-white mt-1">{item.title}</h3>
                <p className="text-sm text-[#FFC0CB] mb-2">{item.org}</p>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}