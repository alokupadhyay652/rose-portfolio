import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { GiRose } from "react-icons/gi";

const navLinks = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 glass-card border-b border-[#FF4F81]/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 text-xl font-serif font-bold">
          <GiRose className="text-[#FF4F81] text-2xl animate-pulse" />
          <span className="rose-gradient-text">Alok.Dev</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          {navLinks.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-[#FF4F81] transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF4F81] transition-all group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <button onClick={() => setOpen(!open)} className="md:hidden text-2xl text-[#FF4F81]">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0A0A0A]/95 border-b border-[#FF4F81]/20 px-6 py-4 space-y-3">
          {navLinks.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block text-gray-300 hover:text-[#FF4F81]"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}