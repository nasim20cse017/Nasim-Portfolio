import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Sun, Moon } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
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
    if (newIsDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update active section based on scroll position
  useEffect(() => {
    const sections = ["about", "skills", "experience", "work", "education"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4, rootMargin: "-80px 0px -40% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);
    const section = document.getElementById(sectionId);
    if (section) {
      const offsets = {
        about: -80,
        skills: -80,
        experience: -70,
        work: -70,
        education: -60,
      };
      const yOffset = offsets[sectionId] ?? -70;
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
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
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ease-out px-[4vw] lg:px-[20vw]
        ${
          isScrolled
            ? "bg-white/80 dark:bg-[#050414]/80 backdrop-blur-xl shadow-lg border-b border-gray-200/20 dark:border-gray-800/30"
            : "bg-white dark:bg-transparent"
        }`}
    >
      <div className="py-4 flex justify-between items-center">
        {/* Logo with enhanced styling */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group text-xl font-bold tracking-tight cursor-pointer transition-transform hover:scale-105"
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

        {/* Desktop Menu with modern active indicator */}
        <ul className="hidden md:flex md:space-x-8 lg:space-x-12 text-gray-700 dark:text-gray-300 font-medium">
          {menuItems.map((item) => (
            <li key={item.id} className="relative">
              <button
                onClick={() => handleMenuItemClick(item.id)}
                className={`cursor-pointer transition-all duration-300 py-2 ${
                  activeSection === item.id
                    ? "text-purple-600 dark:text-purple-400"
                    : "hover:text-purple-500 dark:hover:text-purple-400"
                }`}
              >
                {item.label}
              </button>
              {activeSection === item.id && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full animate-pulse" />
              )}
            </li>
          ))}
        </ul>

        {/* Desktop Right Side */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="https://github.com/nasim20cse017"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 hover:scale-110"
          >
            <FaGithub size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/md-nasim-sarkar/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 hover:scale-110"
          >
            <FaLinkedin size={22} />
          </a>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-300"
          >
            {isDark ? (
              <Sun size={22} className="text-amber-500" />
            ) : (
              <Moon size={22} className="text-gray-700 dark:text-gray-200" />
            )}
          </button>
        </div>

        {/* Mobile Right Side */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-300"
          >
            {isDark ? (
              <Sun size={24} className="text-amber-500" />
            ) : (
              <Moon size={24} className="text-gray-700 dark:text-gray-200" />
            )}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
            {isOpen ? (
              <FiX size={28} className="text-purple-600 dark:text-purple-400 transition-transform duration-300 rotate-90" />
            ) : (
              <FiMenu size={28} className="text-purple-600 dark:text-purple-400 transition-transform duration-300" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Modern glass card */}
      <div
        className={`absolute top-full left-1/2 -translate-x-1/2 w-[90%] md:hidden overflow-hidden transition-all duration-400 ease-out ${
          isOpen
            ? "max-h-96 opacity-100 visible mt-2"
            : "max-h-0 opacity-0 invisible"
        }`}
      >
        <div className="bg-white/95 dark:bg-[#050414]/95 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-200/30 dark:border-gray-800/30">
          <ul className="flex flex-col items-center space-y-1 py-6 text-gray-700 dark:text-gray-300">
            {menuItems.map((item) => (
              <li key={item.id} className="w-full text-center">
                <button
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`w-full py-3 text-lg transition-all duration-200 ${
                    activeSection === item.id
                      ? "text-purple-600 dark:text-purple-400 font-bold bg-purple-50/30 dark:bg-purple-900/20"
                      : "hover:text-purple-500 dark:hover:text-purple-400 hover:bg-purple-50/10"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
            {/* Mobile social links */}
            <div className="flex gap-6 pt-4 mt-2 border-t border-gray-200/30 dark:border-gray-800/30">
              <a
                href="https://github.com/nasim20cse017"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-purple-600 transition-all duration-300"
              >
                <FaGithub size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/md-nasim-sarkar/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-purple-600 transition-all duration-300"
              >
                <FaLinkedin size={22} />
              </a>
            </div>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;