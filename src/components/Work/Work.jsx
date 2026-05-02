import React, { useState } from "react";
import { projects } from "../../constants";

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

        /* LIGHT MODE */
        bg-white text-gray-900

        /* DARK MODE = KEEP ORIGINAL BACKGROUND FROM APP */
        dark:bg-transparent dark:text-white
      "
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          PROJECTS
        </h2>

        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>

        <p className="text-gray-600 dark:text-gray-400 mt-4 text-lg font-semibold">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="
              rounded-2xl 
              overflow-hidden 
              cursor-pointer 
              transition-transform duration-300 hover:-translate-y-2

              /* LIGHT MODE */
              bg-white border border-gray-200 shadow-md hover:shadow-lg

              /* DARK MODE = ORIGINAL DESIGN */
              dark:bg-gray-900
              dark:border-white
              dark:shadow-2xl
              dark:hover:shadow-purple-500/50
            "
          >
            <div className="p-4">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover rounded-xl"
              />
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                {project.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-400 mb-4 pt-4 line-clamp-3">
                {project.description}
              </p>

              <div className="mb-4">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="
                      inline-block text-xs font-semibold rounded-full px-2 py-1 mr-2 mb-2

                      /* LIGHT MODE */
                      bg-gray-200 text-purple-700

                      /* DARK MODE */
                      dark:bg-[#251f38] dark:text-purple-500
                    "
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl lg:w-full w-[90%] max-w-3xl overflow-hidden relative">

            {/* Close button */}
            <div className="flex justify-end p-4">
              <button
                onClick={() => setSelectedProject(null)}
                className="text-gray-900 dark:text-white text-3xl font-bold hover:text-purple-500"
              >
                &times;
              </button>
            </div>

            <div className="flex flex-col">

              <div className="w-full flex justify-center px-4">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="lg:w-full w-[95%] object-contain rounded-xl shadow-2xl"
                />
              </div>

              <div className="lg:p-8 p-6">
                <h3 className="lg:text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                  {selectedProject.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-6 lg:text-base text-xs">
                  {selectedProject.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="
                        text-xs font-semibold rounded-full px-2 py-1

                        bg-gray-200 text-purple-700
                        dark:bg-[#251f38] dark:text-purple-500
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      w-1/2 text-center rounded-xl font-semibold

                      bg-gray-200 text-gray-900
                      hover:bg-purple-500 hover:text-white

                      dark:bg-gray-800 dark:text-gray-300
                      dark:hover:bg-purple-800
                    "
                  >
                    View Code
                  </a>

                  <a
                    href={selectedProject.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      w-1/2 text-center rounded-xl font-semibold

                      bg-purple-500 text-white
                      hover:bg-purple-700
                    "
                  >
                    View Live
                  </a>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;