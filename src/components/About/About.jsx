import React from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/Nasim with mac.jpeg';

const About = () => {
  return (
    <section
      id="about"
      className="
        py-16 md:py-24 px-[7vw] lg:px-[20vw] font-sans
        bg-white dark:bg-transparent transition-colors duration-300
      "
    >
      <div className="flex flex-col-reverse gap-12 md:gap-16 lg:gap-20 md:flex-row justify-between items-center">
        
        {/* Left Side - Content */}
        <div className="md:w-1/2 text-center md:text-left">
          {/* Greeting with wave emoji */}
          <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
            <span className="text-3xl sm:text-4xl" style={{ display: 'inline-block', animation: 'wave 1.5s infinite', transformOrigin: '70% 70%' }}>👋</span>
            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-700 dark:text-gray-200">
              Hello, I'm
            </h1>
          </div>

          {/* Name with gradient */}
          <h2 className="
            text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4
            bg-gradient-to-r from-gray-800 to-gray-500 dark:from-white dark:to-gray-300
            bg-clip-text text-transparent
          ">
            Nasim Sarkar
          </h2>

          {/* Typing Effect Role */}
          <div className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6">
            <span className="text-gray-700 dark:text-gray-300">I'm a </span>
            <span className="text-purple-600 dark:text-purple-400">
              <ReactTypingEffect
                text={['Fullstack Web Developer', 'MERN Enthusiast', 'Problem Solver']}
                speed={100}
                eraseSpeed={50}
                typingDelay={500}
                eraseDelay={2000}
                cursorRenderer={(cursor) => <span className="text-purple-500">{cursor}</span>}
              />
            </span>
          </div>

          {/* Bio Description */}
          <p className="
            text-base sm:text-lg leading-relaxed mb-8 text-justify
            text-gray-600 dark:text-gray-400
          ">
            Passionate full-stack web developer with a strong foundation in modern web technologies.
            I specialize in building responsive, user-centric applications using the MERN stack.
            Currently diving deeper into advanced backend architectures and cloud deployment.
            I love turning ideas into reality through clean code and intuitive design.
          </p>

          {/* Buttons Container */}
          <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-10">
            {/* Resume Download Button */}
            <a
              href="https://drive.google.com/file/d/1ZXnQJnGEprZhoOir3hDsvBTfI_I_wfJA/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group inline-flex items-center gap-2 py-3 px-6 rounded-full text-base font-semibold
                transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg
                bg-gradient-to-r from-purple-600 to-indigo-600 text-white
                hover:from-purple-700 hover:to-indigo-700
                shadow-md hover:shadow-purple-500/30
              "
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Resume
            </a>

            {/* Contact Button */}
            <a
              href="#contact"
              className="
                inline-flex items-center gap-2 py-3 px-6 rounded-full text-base font-semibold
                transition-all duration-300 transform hover:-translate-y-1
                border-2 border-purple-500 text-purple-600 dark:text-purple-400
                hover:bg-purple-50 dark:hover:bg-purple-900/20
              "
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Contact Me
            </a>
          </div>

          {/* Social Links Section Removed as requested */}
        </div>

        {/* Right Side - Profile Image */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="
              w-56 h-56 sm:w-72 sm:h-72 md:w-[28rem] md:h-[28rem] lg:w-[32rem] lg:h-[32rem]
              rounded-full border-4 border-purple-500 dark:border-purple-400
              shadow-2xl shadow-purple-500/20
            "
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            perspective={1200}
            scale={1.03}
            transitionSpeed={500}
            gyroscope={true}
            glareEnable={true}
            glareMaxOpacity={0.2}
            glareColor="#a855f7"
          >
            <img
              src={profileImage}
              alt="Nasim Sarkar"
              className="w-full h-full rounded-full object-cover"
              onError={(e) => { e.target.src = 'https://via.placeholder.com/400?text=Nasim'; }}
            />
          </Tilt>
        </div>
      </div>

      {/* Wave animation keyframes */}
      <style>{`
        @keyframes wave {
          0% { transform: rotate(0deg); }
          20% { transform: rotate(14deg); }
          40% { transform: rotate(-8deg); }
          60% { transform: rotate(14deg); }
          80% { transform: rotate(-4deg); }
          100% { transform: rotate(0deg); }
        }
      `}</style>
    </section>
  );
};

export default About;