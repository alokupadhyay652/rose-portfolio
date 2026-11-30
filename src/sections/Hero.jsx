import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiDownload, FiSend, FiGithub, FiLinkedin, FiInstagram } from "react-icons/fi";
import { GiRose } from "react-icons/gi";
import { personalInfo } from "../data/portfolioData";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = personalInfo.roles[roleIndex] || "";
    const speed = isDeleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (!isDeleting && text.length < currentRole.length) {
        setText(currentRole.slice(0, text.length + 1));
      } else if (!isDeleting && text.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && text.length > 0) {
        setText(currentRole.slice(0, text.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 px-6 max-w-6xl mx-auto z-10"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111111] border border-[#FF4F81]/30 text-xs text-[#FFC0CB] mb-6">
            <GiRose className="text-[#FF4F81]" />
            <span>{personalInfo.location}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight mb-4">
            Hi, I&apos;m{" "}
            <span className="rose-gradient-text block sm:inline">
              {personalInfo.name}
            </span>
          </h1>

          <div className="text-xl sm:text-2xl font-semibold text-[#FFC0CB] h-9 mb-6 flex items-center">
            <span>{text}</span>
            <span className="inline-block w-0.5 h-6 bg-[#FF4F81] ml-1 animate-pulse" />
          </div>

          <p className="text-gray-300 leading-relaxed max-w-xl mb-8 text-sm sm:text-base">
            {personalInfo.about}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-8">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#8B0033] via-[#D6336C] to-[#FF4F81] text-white font-semibold text-sm shadow-roseGlow hover:scale-105 transition"
            >
              <FiSend /> Hire Me
            </a>
            <a
              href={personalInfo.resumeUrl}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-card text-[#FFC0CB] font-semibold text-sm hover:border-[#FF4F81] transition"
            >
              <FiDownload /> Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-3">
            {(Array.isArray(personalInfo.socials) ? personalInfo.socials : []).map((item) => {
              const Icon =
                item.icon === "github"
                  ? FiGithub
                  : item.icon === "linkedin"
                  ? FiLinkedin
                  : FiInstagram;

              return (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-card text-xs text-gray-200 hover:text-[#FF4F81] hover:border-[#FF4F81] transition"
                >
                  <Icon className="text-sm text-[#FF4F81]" />
                  <span>{item.name}</span>
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Right Rose Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center items-center"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full p-2 bg-gradient-to-tr from-[#8B0033] via-[#FF4F81] to-[#FFD700] shadow-roseGlow shrink-0">
            <div className="w-full h-full rounded-full bg-[#111111] flex flex-col items-center justify-center overflow-hidden relative">
              {personalInfo.photo ? (
                <img
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-[80%_18%] scale-105"
                />
              ) : (
                <>
                  <GiRose className="text-8xl text-[#FF4F81]/80 animate-pulse" />
                  <p className="text-xs text-gray-400 mt-2">
                    Add /profile.jpg in public/
                  </p>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}