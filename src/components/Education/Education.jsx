import React from "react";
import { education } from "../../constants";
import { CalendarIcon, AcademicCapIcon, MapPinIcon } from '@heroicons/react/24/outline';

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3 bg-white text-gray-900 dark:bg-transparent dark:text-white"
    >
      {/* Section Title with improved styling */}
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          EDUCATION
        </h2>
        <div className="flex justify-center mt-4">
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mt-6 text-lg max-w-2xl mx-auto">
          My academic journey has been a foundation of growth and excellence.
        </p>
      </div>

      {/* Modern Timeline Layout */}
      <div className="relative max-w-5xl mx-auto">
        {/* Vertical Line - Left side timeline */}
        <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-purple-300 to-transparent dark:from-purple-400 dark:via-purple-600 dark:to-transparent rounded-full"></div>

        {/* Education Entries */}
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className="relative pl-12 sm:pl-16 pb-16 last:pb-0 group"
          >
            {/* Timeline Dot with glow effect */}
            <div className="absolute left-4 sm:left-6 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-purple-500 border-2 border-white dark:border-gray-900 shadow-lg group-hover:shadow-purple-500/50 transition-all duration-300 group-hover:scale-125"></div>
            
            {/* Connection line from dot to card - subtle */}
            <div className="absolute left-6 sm:left-8 top-10 w-6 h-0.5 bg-gradient-to-r from-purple-400 to-transparent dark:from-purple-500"></div>

            {/* Card Content */}
            <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-gray-100 dark:border-gray-700 overflow-hidden group-hover:border-purple-200 dark:group-hover:border-purple-500/30">
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-purple-500/5 to-pink-500/5 pointer-events-none"></div>
              
              <div className="p-5 sm:p-7">
                {/* Header with logo and main info */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  {/* School Logo with modern frame */}
                  <div className="flex-shrink-0 w-24 h-24 bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md border border-gray-100 dark:border-gray-700 p-2 transition-transform duration-300 group-hover:scale-105">
                    <img
                      src={edu.img}
                      alt={edu.school}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  
                  {/* Degree and School Details */}
                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white leading-tight">
                      {edu.degree}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 mt-2">
                      <div className="flex items-center text-gray-600 dark:text-gray-300 text-sm">
                        <AcademicCapIcon className="w-4 h-4 mr-1 text-purple-500" />
                        <span>{edu.school}</span>
                      </div>
                      <div className="flex items-center text-gray-500 dark:text-gray-400 text-xs">
                        <CalendarIcon className="w-3.5 h-3.5 mr-1" />
                        <span>{edu.date}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* GPA/CGPA Badge */}
                <div className="mt-5 flex items-center">
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                    <span className="mr-1">🏆</span> GPA / CGPA: {edu.grade}
                  </div>
                </div>

                {/* Description */}
                <div className="mt-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-4">
                  <p>{edu.desc}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Decorative floating elements - subtle */}
      <div className="absolute bottom-10 left-5 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-20 right-5 w-40 h-40 bg-pink-500/5 rounded-full blur-3xl pointer-events-none"></div>
    </section>
  );
};

export default Education;