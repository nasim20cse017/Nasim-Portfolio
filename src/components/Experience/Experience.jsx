import React from "react";
import { experiences } from "../../constants";
import { CalendarIcon, BriefcaseIcon, TagIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

const Experience = () => {
  return (
    <section
      id="experience"
      className="
        py-24 pb-24 
        px-[12vw] md:px-[7vw] lg:px-[16vw] 
        font-sans
        dark:bg-skills-gradient dark:clip-path-custom-2
        dark:text-white
      "
    >
      {/* Section Title - Enhanced with gradient and subtle animation */}
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-500 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          PROFESSIONAL EXPERIENCE
        </h2>
        <div className="flex justify-center mt-4">
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full animate-pulse"></div>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mt-6 text-lg max-w-2xl mx-auto">
          A journey through my professional roles and impactful contributions.
        </p>
      </div>

      {/* Cards Container - One card per row, centered */}
      <div className="max-w-4xl mx-auto space-y-12">
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className="group relative transition-all duration-500 hover:-translate-y-2"
          >
            {/* Animated border glow on hover */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition duration-500"></div>
            
            {/* Main Card */}
            <div className="relative bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden transition-all duration-300 group-hover:shadow-2xl">
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-purple-500/5 to-indigo-500/5 pointer-events-none"></div>

              <div className="p-6 sm:p-8">
                {/* Header: Logo + Role + Company + Date */}
                <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                  {/* Company Logo with interactive zoom */}
                  <div className="flex-shrink-0 w-20 h-20 bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md border border-gray-100 dark:border-gray-700 p-2 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                    <img
                      src={experience.img}
                      alt={experience.company}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                          {experience.role}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-1">
                          <div className="flex items-center text-gray-600 dark:text-gray-300 text-sm">
                            <BriefcaseIcon className="w-4 h-4 mr-1 text-purple-500" />
                            <span>{experience.company}</span>
                          </div>
                          <div className="flex items-center text-gray-500 dark:text-gray-400 text-xs">
                            <CalendarIcon className="w-3.5 h-3.5 mr-1" />
                            <span>{experience.date}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Optional decorative badge */}
                      <div className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                        #{index + 1}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description with modern styling */}
                <div className="mt-6 text-gray-600 dark:text-gray-300 text-base leading-relaxed border-l-4 border-purple-400 dark:border-purple-500 pl-5">
                  {experience.desc}
                </div>

                {/* Skills Section - Modern chips with icons */}
                <div className="mt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <TagIcon className="w-5 h-5 text-purple-500" />
                    <h5 className="text-sm font-semibold text-gray-700 dark:text-gray-200 uppercase tracking-wide">
                      Core Competencies
                    </h5>
                  </div>
                  <ul className="flex flex-wrap gap-2.5">
                    {experience.skills.map((skill, idx) => (
                      <li
                        key={idx}
                        className="group/skill px-4 py-2 text-sm font-medium rounded-full
                          bg-gradient-to-r from-purple-50 to-indigo-50 
                          dark:from-purple-900/30 dark:to-indigo-900/30
                          text-purple-800 dark:text-purple-200
                          border border-purple-200 dark:border-purple-800/50
                          shadow-sm backdrop-blur-sm
                          transition-all duration-200 hover:scale-105 hover:shadow-md
                          flex items-center gap-1"
                      >
                        <ArrowRightIcon className="w-3 h-3 opacity-70 group-hover/skill:translate-x-0.5 transition-transform" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Decorative corner accent */}
                <div className="absolute bottom-3 right-3 w-16 h-16 bg-gradient-to-tl from-purple-500/10 to-transparent rounded-full blur-xl pointer-events-none"></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating background elements - subtle, non-intrusive */}
      <div className="fixed bottom-10 left-10 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="fixed top-20 right-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
    </section>
  );
};

export default Experience;