import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="
        py-12 px-[12vw] md:px-[7vw] lg:px-[20vw]
        bg-white text-gray-900
        dark:bg-transparent dark:text-white
        relative
      "
    >
      <div className="container mx-auto text-center">
        {/* Name with gradient and subtle animation */}
        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent inline-block hover:scale-105 transition-transform duration-300">
          Nasim Sarkar
        </h2>

        {/* Decorative line */}
        <div className="w-16 h-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-3 rounded-full"></div>

        {/* Navigation Links - enhanced with animated underline */}
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3 mt-6">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="
                relative text-sm sm:text-base font-medium my-1
                transition-colors duration-200
                text-gray-700 hover:text-purple-600
                dark:text-gray-300 dark:hover:text-purple-400
                group
              "
            >
              {item.name}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
        </nav>

        {/* Social Icons - modern rounded background on hover */}
        <div className="flex flex-wrap justify-center gap-5 mt-8">
          {[
            {
              icon: <FaFacebook />,
              link: "https://web.facebook.com/nasim.20CSE017/",
              label: "Facebook",
            },
            {
              icon: <FaLinkedin />,
              link: "https://www.linkedin.com/in/md-nasim-sarkar/",
              label: "LinkedIn",
            },
            { icon: <FaTwitter />, link: "#", label: "Twitter" },
            { icon: <FaInstagram />, link: "#", label: "Instagram" },
            { icon: <FaYoutube />, link: "#", label: "YouTube" },
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex items-center justify-center
                w-10 h-10 rounded-full
                text-xl transition-all duration-300
                hover:scale-110 hover:-translate-y-1
                text-gray-600 hover:text-purple-600
                dark:text-gray-400 dark:hover:text-purple-400
                bg-gray-100 hover:bg-purple-50
                dark:bg-gray-800/50 dark:hover:bg-purple-900/20
                shadow-sm hover:shadow-md
              "
              aria-label={item.label}
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright with separator */}
        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800/50">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} Nasim Sarkar. All rights reserved.
          </p>
         
        </div>

        {/* Back to Top Button - appears on scroll only */}
        <button
          onClick={scrollToTop}
          className="
            fixed bottom-6 right-6 z-40
            p-3 rounded-full
            bg-purple-600 text-white
            hover:bg-purple-700
            shadow-lg hover:shadow-purple-500/30
            transition-all duration-300 hover:scale-110
            focus:outline-none
            md:opacity-0 md:invisible hover:opacity-100 hover:visible
            group
          "
          aria-label="Back to top"
        >
          <FaArrowUp className="w-4 h-4" />
        </button>
      </div>

      {/* Add a style to show back-to-top on scroll via JS (optional but nice) */}
      <style jsx>{`
        @media (min-width: 768px) {
          button.fixed {
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.3s, visibility 0.3s;
          }
          .scrolled button.fixed {
            opacity: 1;
            visibility: visible;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;