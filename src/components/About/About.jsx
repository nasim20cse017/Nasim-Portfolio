import React from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/Nasim with mac.jpeg';

const About = () => {
  return (
    <section
      id="about"
      className="
        py-6 px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32
        bg-white dark:bg-transparent transition-colors duration-300
      "
    >
      <div className="flex flex-col-reverse gap-6 md:flex-row justify-between items-center">

        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">

          {/* Greeting */}
          <h1 className="
            text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-2
            text-gray-900 dark:text-white
          ">
            Hi, I am
          </h1>

          {/* Name */}
          <h2 className="
            text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-4
            text-gray-900 dark:text-white
          ">
            Nasim Sarkar
          </h2>

          {/* Typing Effect */}
          <h3 className="
            text-xl sm:text-2xl md:text-3xl font-semibold mb-4 leading-tight
            text-purple-700 dark:text-[#8245ec]
          ">
            <span className="text-gray-800 dark:text-white">I am a </span>

            <ReactTypingEffect
              text={['Fullstack Web Developer']}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-purple-700 dark:text-[#8245ec]">
                  {cursor}
                </span>
              )}
            />
          </h3>

          {/* Paragraph */}
          <p className="
            text-base sm:text-lg md:text-lg leading-relaxed mt-6 mb-10 text-justify
            text-gray-700 dark:text-gray-400
          ">
            I am a passionate beginner full-stack web developer with a strong
            foundation in building modern web applications. Skilled in both
            front-end and back-end basics, I am currently learning and working
            with technologies like the MERN stack. I enjoy creating
            user-friendly interfaces and developing efficient solutions while
            continuously improving my skills through practice and projects.
          </p>

          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/1y8Tqv3PVKIjAlyLdVJTIkHZWd5DTaGf3/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-block py-3 px-8 rounded-full mt-5 text-lg font-bold
              transition duration-300 transform hover:scale-105
              text-white
            "
            style={{
              background: 'linear-gradient(90deg, #8245ec, #a855f7)',
              boxShadow:
                '0 0 10px rgba(130,69,236,0.5), 0 0 30px rgba(130,69,236,0.3)',
            }}
          >
            DOWNLOAD CV
          </a>
        </div>

        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center md:justify-end">

          <Tilt
            className="
              w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem]
              rounded-full border-4
              border-purple-700 dark:border-purple-700
            "
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Nasim Sarkar"
              className="
                w-full h-full rounded-full object-cover
                drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]
              "
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;