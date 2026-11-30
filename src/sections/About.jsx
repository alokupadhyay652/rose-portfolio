import { motion } from "framer-motion";
import { personalInfo } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative z-10">
      <div className="max-w-6xl mx-auto glass-card rounded-3xl p-8 sm:p-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-10 items-center"
        >
          <div className="h-72 rounded-2xl bg-gradient-to-br from-[#8B0033]/50 to-[#111111] border border-[#FF4F81]/30 flex flex-col items-center justify-center p-6 text-center">
            <span className="font-serif italic text-2xl text-[#FFC0CB]">“Code & Athletics”</span>
            <p className="text-xs text-gray-400 mt-2">
              Cricket, running, sports spirit & clean code.
            </p>
          </div>

          <div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold rose-gradient-text mb-4">
              About Me
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">{personalInfo.about}</p>

            <div className="mb-6">
              <span className="text-xs uppercase tracking-wider text-[#FFC0CB] block mb-2.5">
                Interests & Sports
              </span>
              <div className="flex flex-wrap gap-2">
                {personalInfo.interests.map((item) => (
                  <span
                    key={item}
                    className="px-3.5 py-1.5 rounded-full text-xs bg-[#FF4F81]/15 border border-[#FF4F81]/30 text-[#FFC0CB]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-3 rounded-xl bg-black/40 border border-[#FF4F81]/20">
                <span className="text-gray-400 block">Location</span>
                <span className="text-white font-medium">{personalInfo.location}</span>
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-[#FF4F81]/20">
                <span className="text-gray-400 block">Sports & Fitness</span>
                <span className="text-white font-medium">Cricket & Running</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}