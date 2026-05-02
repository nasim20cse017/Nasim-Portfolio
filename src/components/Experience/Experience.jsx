import React from "react";
import { experiences } from "../../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="
        py-24 pb-24 
        px-[12vw] md:px-[7vw] lg:px-[16vw] 
        font-sans

        /* LIGHT MODE */
       

        /* DARK MODE */
        dark:bg-skills-gradient dark:clip-path-custom-2
        dark:text-white
      "
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          EXPERIENCE
        </h2>

        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>

        <p className="text-gray-600 dark:text-gray-400 mt-4 text-lg font-semibold">
          A collection of my work experience and the roles I have taken in various organizations
        </p>
      </div>

      {/* Timeline line  bg-gray-300 */}
      <div className="relative">
        <div className="absolute sm:left-1/2 left-0 w-1  dark:bg-white h-full"></div> 

        

        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className="flex flex-col sm:flex-row items-center mb-16 sm:justify-center"
          >
            <div
              className={`
                w-full sm:max-w-md 
                p-4 sm:p-8 
                rounded-2xl 
                border 
                transition-transform duration-300 hover:scale-105

                /* LIGHT MODE */
                bg-white border-gray-200 shadow-md

                /* DARK MODE = EXACT ORIGINAL STYLE */
                dark:bg-gray-900
                dark:border-white
                dark:shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]
                dark:backdrop-blur-md

                sm:ml-44 sm:mr-44 ml-8
                ${index % 2 === 0 ? "sm:ml-0" : "sm:mr-0"}
              `}
            >
              {/* Header */}
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 bg-white rounded-md overflow-hidden">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white">
                    {experience.role}
                  </h3>

                  <h4 className="text-md sm:text-sm text-gray-600 dark:text-gray-300">
                    {experience.company}
                  </h4>

                  <p className="text-sm text-gray-500 mt-2">
                    {experience.date}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-gray-600 dark:text-gray-400">
                {experience.desc}
              </p>

              <div className="mt-4">
                <h5 className="font-medium text-gray-900 dark:text-white">
                  Skills:
                </h5>

                <ul className="flex flex-wrap mt-2">
                  {experience.skills.map((skill, index) => (
                    <li
                      key={index}
                      className="
                        px-4 py-1 text-xs sm:text-sm 
                        rounded-lg mr-2 mb-2 
                        border

                        /* LIGHT MODE */
                        bg-purple-500 text-white border-gray-300

                        /* DARK MODE */
                        dark:bg-[#8245ec]
                        dark:text-gray-300
                        dark:border-gray-400
                      "
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;