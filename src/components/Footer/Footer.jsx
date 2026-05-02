import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      className="
        py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]

        /* LIGHT MODE */
        bg-white text-gray-900

        /* DARK MODE = KEEP ORIGINAL FEEL */
        dark:bg-transparent dark:text-white
      "
    >
      <div className="container mx-auto text-center">

        {/* Name */}
        <h2 className="text-xl font-semibold text-purple-500">
          Nasim Sarkar
        </h2>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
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
                text-sm sm:text-base my-1 transition

                text-gray-700 hover:text-purple-500
                dark:text-gray-300 dark:hover:text-purple-400
              "
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Icons */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {[
            {
              icon: <FaFacebook />,
              link: "https://web.facebook.com/nasim.20CSE017/",
            },
            {
              icon: <FaLinkedin />,
              link: "https://www.linkedin.com/in/md-nasim-sarkar/",
            },
            { icon: <FaTwitter />, link: "" },
            { icon: <FaInstagram />, link: "" },
            { icon: <FaYoutube />, link: "" },
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-xl transition-transform transform hover:scale-110

                text-gray-700 hover:text-purple-500
                dark:text-gray-300 dark:hover:text-purple-400
              "
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-sm mt-6 text-gray-500 dark:text-gray-400">
          © 2026 Nasim Sarkar. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;