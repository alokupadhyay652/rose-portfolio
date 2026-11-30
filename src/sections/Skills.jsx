import { motion } from "framer-motion";
import { skillsData } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-center rose-gradient-text mb-14">
          Skills & Tech
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skillsData.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="glass-card p-8 rounded-tl-[3.5rem] rounded-br-[3.5rem] rounded-tr-2xl rounded-bl-2xl hover:shadow-roseGlow transition-all"
            >
              <h3 className="text-xl font-serif font-bold text-[#FFC0CB] mb-6">
                {group.category}
              </h3>
              <div className="space-y-5">
                {group.items.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span>{skill.name}</span>
                      <span className="text-[#FF4F81]">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-black/60 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.2 }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-[#8B0033] via-[#FF4F81] to-[#FFD700]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}