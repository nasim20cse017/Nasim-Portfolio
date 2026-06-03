import React, { useState, useEffect, useRef } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Sun, Moon } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  
  const isManualScrolling = useRef(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", newIsDark ? "dark" : "light" );
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = ["about", "skills", "experience", "work", "education"];
    const observerOptions = {
      root: null,
      rootMargin: "-120px 0px -50% 0px", 
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      if (isManualScrolling.current) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleMenuItemClick = (sectionId) => {
    setIsOpen(false);
    setActiveSection(sectionId);
    const section = document.getElementById(sectionId);
    if (section) {
      isManualScrolling.current = true;
      const yOffset = -100; 
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setTimeout(() => { isManualScrolling.current = false; }, 800);
    }
  };

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Projects" },
    { id: "education", label: "Education" },
  ];

  return (
    <div className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? "pt-5" : "pt-0"}`}>
      {/* --- ENHANCED GLASS BOX --- */}
      <nav
        className={`mx-auto transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] px-6 relative
          ${isScrolled 
            ? "max-w-[92%] lg:max-w-5xl rounded-3xl bg-white/80 dark:bg-slate-950/80 backdrop-blur-2xl border border-white/40 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.2)] ring-1 ring-black/5 dark:ring-white/5 py-2.5" 
            : "max-w-full bg-white dark:bg-[#020617] border-b border-gray-100 dark:border-slate-900 py-5"
          }`}
      >
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group text-xl font-bold tracking-tight cursor-pointer transition-transform active:scale-95"
          >
            <span className="text-purple-600 dark:text-purple-400">&lt;</span>
            <span className="bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Nasim
            </span>
            <span className="text-purple-600 dark:text-purple-400">/</span>
            <span className="bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
              Sarkar
            </span>
            <span className="text-purple-600 dark:text-purple-400">&gt;</span>
          </button>

          {/* Desktop Links with Darker Purple BG */}
          <ul className="hidden md:flex items-center gap-1">
            {menuItems.map((item) => (
              <li key={item.id} className="relative">
                <button
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`px-5 py-2 rounded-2xl text-sm font-semibold transition-all duration-300 z-10 relative
                    ${activeSection === item.id 
                      ? "text-white scale-105" 
                      : "text-gray-600 dark:text-gray-400 hover:text-purple-500 dark:hover:text-gray-200"
                    }`}
                >
                  {item.label}
                  {/* Saturated Dark Purple Active Background */}
                  {activeSection === item.id && (
                    <span className="absolute inset-0 bg-purple-700 dark:bg-purple-600 shadow-lg shadow-purple-500/30 rounded-2xl -z-10 animate-in fade-in zoom-in duration-300" />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* Icons & Theme Toggle */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden sm:flex items-center gap-1">
              <a href="https://github.com/nasim20cse017" target="_blank" rel="noreferrer" 
                 className="p-2 text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/md-nasim-sarkar/" target="_blank" rel="noreferrer"
                 className="p-2 text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                <FaLinkedin size={20} />
              </a>
            </div>
            
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-2xl bg-gray-100 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-600 dark:text-gray-300 hover:scale-110 transition-all"
            >
              {isDark ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-indigo-600" />}
            </button>

            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-purple-600">
              {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
            </button>
          </div>
        </div>

        {/* --- PROGRESS BAR (Inside Nav Container) --- */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden rounded-b-3xl">
          <div
            className="h-[3.5px] bg-gradient-to-r from-purple-700 via-indigo-500 to-blue-500 transition-all duration-200 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </nav>

      {/* --- Mobile Menu (Deep Glass Card) --- */}
      <div className={`absolute top-full left-1/2 -translate-x-1/2 w-[92%] mt-5 md:hidden transition-all duration-500 
        ${isOpen ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-10 scale-95 pointer-events-none"}`}>
        <div className="bg-white/95 dark:bg-slate-950/95 backdrop-blur-3xl border border-white/20 dark:border-slate-800 rounded-[2.5rem] p-4 shadow-[0_30px_60px_rgba(0,0,0,0.4)] ring-1 ring-black/5">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuItemClick(item.id)}
              className={`w-full text-left px-8 py-5 rounded-3xl mb-1.5 transition-all font-bold ${
                activeSection === item.id
                  ? "bg-purple-700 text-white shadow-xl shadow-purple-600/40 translate-x-2"
                  : "text-gray-700 dark:text-gray-300 hover:bg-purple-500/10"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar; 