import { motion } from "framer-motion";
import { FiExternalLink, FiGithub, FiFolder } from "react-icons/fi";
import { GiRose } from "react-icons/gi";
import * as portfolioData from "../data/portfolioData";

const formatExternalUrl = (url) => {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed || trimmed === "#") return null;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed.replace(/^\/+/, "")}`;
};

export default function Projects() {
  const rawData = portfolioData.default || portfolioData;
  const projectList = Array.isArray(portfolioData.projects)
    ? portfolioData.projects
    : Array.isArray(portfolioData.projectsData)
    ? portfolioData.projectsData
    : Array.isArray(rawData?.projects)
    ? rawData.projects
    : [];

  return (
    <section
      id="projects"
      className="relative py-24 px-6 max-w-6xl mx-auto z-10"
    >
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111111] border border-[#FF4F81]/30 text-xs text-[#FFC0CB] mb-4">
          <GiRose className="text-[#FF4F81]" />
          <span>Featured Work</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold">
          My <span className="rose-gradient-text">Projects</span>
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto mt-3 text-sm sm:text-base">
          A selection of projects, experiments, and builds crafted with care.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
        {projectList.map((project, index) => {
          const liveUrl = formatExternalUrl(
            project.live || project.demo || project.liveUrl || project.url
          );
          const githubUrl = formatExternalUrl(
            project.github || project.githubUrl || project.repo
          );
          const techList = Array.isArray(project.tech)
            ? project.tech
            : Array.isArray(project.tags)
            ? project.tags
            : [];

          return (
            <motion.article
              key={project.id || project.title || index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="glass-card rounded-3xl p-6 flex flex-col justify-between border border-white/10 hover:border-[#FF4F81]/50 transition"
            >
              <div>
                {/* Top Icon & Links */}
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-[#FF4F81]/15 border border-[#FF4F81]/30 flex items-center justify-center text-[#FF4F81]">
                    <FiFolder className="text-xl" />
                  </div>

                  <div className="flex items-center gap-2.5">
                    {githubUrl && (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title || "Project"} GitHub`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/50 border border-white/10 text-xs text-gray-200 hover:text-[#FF4F81] hover:border-[#FF4F81] transition"
                      >
                        <FiGithub className="text-sm" />
                        <span>Code</span>
                      </a>
                    )}

                    {liveUrl && (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title || "Project"} Live Demo`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#8B0033] via-[#D6336C] to-[#FF4F81] text-white text-xs font-semibold hover:opacity-95 transition"
                      >
                        <span>Live Demo</span>
                        <FiExternalLink className="text-xs" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-white mb-2">
                  {project.title || "Untitled Project"}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">
                  {project.description || ""}
                </p>
              </div>

              {/* Tech Stack Tags */}
              {techList.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                  {techList.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/10 text-[11px] text-[#FFC0CB]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}