import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiCheckCircle,
} from "react-icons/fi";
import { GiRose } from "react-icons/gi";
import { personalInfo } from "../data/portfolioData";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    const subject = encodeURIComponent(`Portfolio Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
  };

  const socials = Array.isArray(personalInfo.socials) ? personalInfo.socials : [];

  return (
    <section
      id="contact"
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
          <span>Get In Touch</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold">
          Contact <span className="rose-gradient-text">Me</span>
        </h2>
        <p className="text-gray-400 max-w-xl mx-auto mt-3 text-sm sm:text-base">
          Have a project idea, internship opportunity, or just want to say hello? Drop a message below.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Left: Contact Info + Social Links */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-3xl p-7 sm:p-8 space-y-6"
        >
          <h3 className="text-xl font-bold text-white">Direct Contact Info</h3>

          <div className="space-y-4 text-sm">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-4 p-3.5 rounded-2xl bg-black/40 border border-white/10 hover:border-[#FF4F81]/50 transition group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FF4F81]/15 flex items-center justify-center text-[#FF4F81] group-hover:scale-105 transition">
                <FiMail className="text-lg" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Email</p>
                <p className="text-gray-100 font-medium break-all">{personalInfo.email}</p>
              </div>
            </a>

            {personalInfo.phone && (
              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-4 p-3.5 rounded-2xl bg-black/40 border border-white/10 hover:border-[#FF4F81]/50 transition group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FF4F81]/15 flex items-center justify-center text-[#FF4F81] group-hover:scale-105 transition">
                  <FiPhone className="text-lg" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Phone</p>
                  <p className="text-gray-100 font-medium">{personalInfo.phone}</p>
                </div>
              </a>
            )}

            <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-black/40 border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-[#FF4F81]/15 flex items-center justify-center text-[#FF4F81]">
                <FiMapPin className="text-lg" />
              </div>
              <div>
                <p className="text-xs text-gray-400">Location</p>
                <p className="text-gray-100 font-medium">{personalInfo.location}</p>
              </div>
            </div>
          </div>

          {/* Social Links on Left Card */}
          <div className="pt-2">
            <p className="text-xs uppercase tracking-wider text-gray-400 mb-3">
              Social Profiles
            </p>
            <div className="flex flex-wrap gap-3">
              {socials.map((item) => {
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
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-gray-200 hover:text-[#FF4F81] hover:border-[#FF4F81] transition"
                  >
                    <Icon className="text-sm text-[#FF4F81]" />
                    <span>{item.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right: Message Form + Social Links Below Message */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7 }}
          className="glass-card rounded-3xl p-7 sm:p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-gray-300 mb-1.5">Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF4F81] transition"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-300 mb-1.5">Your Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF4F81] transition"
              />
            </div>

            <div>
              <label className="block text-xs text-gray-300 mb-1.5">Message</label>
              <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                required
                className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF4F81] transition resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#8B0033] via-[#D6336C] to-[#FF4F81] text-white font-semibold text-sm shadow-roseGlow hover:opacity-95 transition"
            >
              <FiSend />
              <span>Send Message</span>
            </button>

            {submitted && (
              <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-2.5">
                <FiCheckCircle className="text-sm shrink-0" />
                <span>Your mail app has opened with your message ready to send.</span>
              </div>
            )}
          </form>

          {/* Social Links Directly Below Message Box */}
          <div className="mt-7 pt-6 border-t border-white/10">
            <p className="text-xs uppercase tracking-wider text-gray-400 mb-3">
              Connect With Me On
            </p>
            <div className="flex flex-wrap gap-2.5">
              {socials.map((item) => {
                const Icon =
                  item.icon === "github"
                    ? FiGithub
                    : item.icon === "linkedin"
                    ? FiLinkedin
                    : FiInstagram;

                return (
                  <a
                    key={`msg-${item.name}`}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-xs text-gray-200 hover:text-[#FF4F81] hover:border-[#FF4F81] transition"
                  >
                    <Icon className="text-sm text-[#FF4F81]" />
                    <span>{item.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}