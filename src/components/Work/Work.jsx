import React, { useState } from "react";
import { projects } from "../../constants";
import { XMarkIcon, CodeBracketIcon, GlobeAltIcon, ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="work"
      className="
        py-24 pb-24 
        px-[12vw] md:px-[7vw] lg:px-[20vw] 
        font-sans
        relative
        bg-white text-gray-900
        dark:bg-transparent dark:text-white
      "
    >
      {/* Section Title - Enhanced */}
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-500 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          FEATURED PROJECTS
        </h2>
        <div className="flex justify-center mt-4">
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"></div>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mt-6 text-lg max-w-2xl mx-auto">
          A curated collection of my best work, showcasing creativity, technical depth, and problem-solving skills.
        </p>
      </div>

      {/* Projects Grid - Modern 3-column layout */}
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="group relative cursor-pointer transition-all duration-500 hover:-translate-y-3"
          >
            {/* Animated border glow on hover */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl opacity-0 group-hover:opacity-40 blur-lg transition duration-500"></div>

            {/* Card Content */}
            <div className="relative h-full rounded-2xl overflow-hidden backdrop-blur-sm border transition-all duration-300 group-hover:shadow-2xl
              /* Light mode */
              bg-white/90 border-gray-100 shadow-md
              /* Dark mode - original style preserved */
              dark:bg-gray-900/80 dark:border-white/20 dark:shadow-[0_0_20px_1px_rgba(130,69,236,0.1)]
            ">
              {/* Image Container with Overlay */}
              <div className="relative overflow-hidden h-56">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Text Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-3 mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 3).map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs font-medium px-2.5 py-1 rounded-full
                        bg-purple-50 text-purple-700
                        dark:bg-purple-900/30 dark:text-purple-300
                        border border-purple-100 dark:border-purple-800
                      "
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* View Details Indicator */}
                <div className="flex items-center text-purple-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>View Details</span>
                  <ArrowTopRightOnSquareIcon className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal - Modern Redesign */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto scrollbar-thin">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 hover:bg-black/40 dark:bg-white/10 dark:hover:bg-white/20 transition-colors"
            >
              <XMarkIcon className="w-6 h-6 text-white" />
            </button>

            {/* Modal Content */}
            <div className="flex flex-col md:flex-row">
              {/* Left: Image */}
              <div className="md:w-1/2 bg-gray-100 dark:bg-gray-800 flex items-center justify-center p-6">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-auto max-h-80 object-contain rounded-lg shadow-lg"
                />
              </div>

              {/* Right: Details */}
              <div className="md:w-1/2 p-6 md:p-8">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-3">
                  {selectedProject.title}
                </h3>

                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedProject.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs font-semibold px-3 py-1 rounded-full
                        bg-purple-100 text-purple-800
                        dark:bg-purple-900/40 dark:text-purple-300
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300
                      bg-gray-800 text-white hover:bg-gray-900
                      dark:bg-gray-700 dark:hover:bg-gray-600
                    "
                  >
                    <CodeBracketIcon className="w-5 h-5" />
                    Source Code
                  </a>
                  <a
                    href={selectedProject.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300
                      bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 shadow-md
                    "
                  >
                    <GlobeAltIcon className="w-5 h-5" />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add keyframe animation for modal fade-in */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </section>
  );
};

export default Work;