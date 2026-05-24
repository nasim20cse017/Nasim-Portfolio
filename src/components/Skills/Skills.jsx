import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";
import { SparklesIcon, CodeBracketIcon, ServerIcon, DevicePhoneMobileIcon } from "@heroicons/react/24/outline";

// Map category titles to appropriate icons (optional)
const categoryIcons = {
  "Frontend": <CodeBracketIcon className="w-6 h-6 text-purple-500" />,
  "Backend": <ServerIcon className="w-6 h-6 text-purple-500" />,
  "Mobile": <DevicePhoneMobileIcon className="w-6 h-6 text-purple-500" />,
  "Other": <SparklesIcon className="w-6 h-6 text-purple-500" />,
};

const Skills = () => (
  <section
    id="skills"
    className="
      py-24 pb-24 
      px-[12vw] md:px-[7vw] lg:px-[20vw] 
      font-sans
      bg-white text-gray-900
      dark:bg-transparent dark:text-white
    "
  >
    {/* Section Title - Enhanced */}
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-500 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
        TECHNICAL SKILLS
      </h2>
      <div className="flex justify-center mt-4">
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"></div>
      </div>
      <p className="text-gray-600 dark:text-gray-300 mt-6 text-lg max-w-2xl mx-auto">
        A comprehensive set of tools and technologies I've mastered to build modern, scalable applications.
      </p>
    </div>

    {/* Skill Categories Grid */}
    <div className="flex flex-wrap gap-8 justify-center">
      {SkillsInfo.map((category, idx) => (
        <div
          key={category.title}
          className="
            w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.33%-1.5rem)]
            group
          "
          style={{ animationDelay: `${idx * 0.1}s` }}
        >
          <div
            className="
              relative h-full
              rounded-2xl overflow-hidden
              transition-all duration-500 hover:-translate-y-2
            "
          >
            {/* Animated border glow on hover */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition duration-500"></div>
            
            {/* Card Content */}
            <div className="
              relative h-full
              p-6 sm:p-8
              rounded-2xl
              backdrop-blur-sm
              border
              transition-all duration-300
              /* Light mode */
              bg-white/90 border-gray-100 shadow-lg
              /* Dark mode - original style preserved */
              dark:bg-gray-900/80 dark:border-white/20 dark:shadow-[0_0_20px_1px_rgba(130,69,236,0.2)]
            ">
              {/* Category Header with Icon */}
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="p-2 rounded-full bg-purple-100 dark:bg-purple-900/30">
                  {categoryIcons[category.title] || <SparklesIcon className="w-6 h-6 text-purple-500" />}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-gray-100">
                  {category.title}
                </h3>
              </div>

              {/* Skills Grid with Tilt Effect */}
              <Tilt
                tiltMaxAngleX={15}
                tiltMaxAngleY={15}
                perspective={800}
                scale={1.02}
                transitionSpeed={400}
                gyroscope={true}
                className="w-full"
              >
                <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 w-full">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="
                        group/skill
                        flex items-center justify-center gap-2
                        py-2.5 px-3
                        rounded-xl
                        border
                        transition-all duration-300
                        hover:scale-105 hover:shadow-md
                        cursor-default
                        /* Light mode */
                        bg-white/50 border-gray-200
                        /* Dark mode - subtle dark card */
                        dark:bg-gray-800/40 dark:border-gray-700
                      "
                    >
                      <div className="w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0">
                        <img
                          src={skill.logo}
                          alt={`${skill.name} logo`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-200">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </Tilt>

              {/* Decorative corner accent */}
              <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-tl from-purple-500/10 to-transparent rounded-full blur-xl pointer-events-none"></div>
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* Subtle floating background elements (non-intrusive) */}
    <div className="fixed bottom-5 left-5 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
    <div className="fixed top-20 right-5 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
  </section>
);

export default Skills;