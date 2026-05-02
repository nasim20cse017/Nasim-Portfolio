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

  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);

    const section = document.getElementById(sectionId);
    if (section) {
      const offsets = {
        about: -100,
        skills: -100,
        experience: -10,
        work: -10,
        education: 40,
      };
      const yOffset = offsets[sectionId] ?? -50;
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
      className={`fixed top-0 w-full z-50 transition duration-300 px-[4vw] lg:px-[20vw]
        ${isScrolled
          ? "bg-white dark:bg-[#050414] dark:bg-opacity-50 dark:backdrop-blur-md shadow-md"
          : "bg-white dark:bg-transparent"
        }`}
    >
      <div className="py-5 flex justify-between items-center">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-lg font-semibold cursor-pointer"
        >
          <span className="text-[#8245ec]">&lt;</span>
          <span className="text-black dark:text-white">Nasim</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-black dark:text-white">Sarkar</span>
          <span className="text-[#8245ec]">&gt;</span>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex md:space-x-4 lg:space-x-10 text-gray-700 dark:text-gray-300">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleMenuItemClick(item.id)}
                className={`cursor-pointer transition-colors ${
                  activeSection === item.id ? "text-[#8245ec] font-bold" : "hover:text-[#8245ec]"
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop Right Side */}
        <div className="hidden md:flex items-center gap-5">
          <a href="https://github.com/nasim20cse017" target="_blank" rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-300 hover:text-[#8245ec]">
            <FaGithub size={24} />
          </a>
          <a href="https://www.linkedin.com/in/md-nasim-sarkar/" target="_blank" rel="noopener noreferrer"
            className="text-gray-600 dark:text-gray-300 hover:text-[#8245ec]">
            <FaLinkedin size={24} />
          </a>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
          >
            {isDark ? <Sun size={24} className="text-amber-500" /> : <Moon size={24} className="text-gray-700" />}
          </button>
        </div>

        {/* Mobile Right Side */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
          >
            {isDark ? <Sun size={26} className="text-amber-500" /> : <Moon size={26} className="text-gray-700 dark:text-gray-200" />}
          </button>

          {isOpen ? (
            <FiX onClick={() => setIsOpen(false)} size={28} className="text-[#8245ec] cursor-pointer" />
          ) : (
            <FiMenu onClick={() => setIsOpen(true)} size={28} className="text-[#8245ec] cursor-pointer" />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-4/5 bg-white dark:bg-[#050414] dark:bg-opacity-95 backdrop-blur-lg rounded-lg shadow-lg md:hidden border border-gray-200 dark:border-gray-700">
          <ul className="flex flex-col items-center space-y-6 py-8 text-gray-700 dark:text-gray-300">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`text-lg transition-colors ${activeSection === item.id ? "text-[#8245ec] font-bold" : "hover:text-[#8245ec]"}`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;