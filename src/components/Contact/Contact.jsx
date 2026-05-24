import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { EnvelopeIcon, UserIcon, ChatBubbleLeftRightIcon, PaperAirplaneIcon, DocumentTextIcon } from "@heroicons/react/24/outline";

const Contact = () => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs
      .sendForm(
        "service_axbtt7a",
        "template_1ziboq3",
        form.current,
        "Rz7W9pVF0HdDryNNL"
      )
      .then(
        () => {
          form.current.reset();
          toast.success("Message sent successfully! ✅", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark",
          });
          setIsSubmitting(false);
        },
        () => {
          toast.error("Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark",
          });
          setIsSubmitting(false);
        }
      );
  };

  return (
    <section
      id="contact"
      className="
        flex flex-col items-center justify-center 
        py-24 px-[12vw] md:px-[7vw] lg:px-[20vw]
        bg-white text-gray-900
        dark:bg-transparent dark:text-white
      "
    >
      <ToastContainer />

      {/* Section Title - Enhanced */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-500 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
          LET'S CONNECT
        </h2>
        <div className="flex justify-center mt-4">
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"></div>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mt-6 text-lg max-w-2xl mx-auto">
          Have a project in mind or just want to say hello? I'm just a message away.
        </p>
      </div>

      {/* Contact Card - Modern Glassmorphic Design */}
      <div className="w-full max-w-xl mt-4">
        <div className="relative group">
          {/* Animated border glow on hover */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition duration-500"></div>
          
          <div className="relative rounded-2xl backdrop-blur-sm border transition-all duration-300
            bg-white/90 border-gray-100 shadow-xl
            dark:bg-gray-900/80 dark:border-white/20 dark:shadow-[0_0_20px_1px_rgba(130,69,236,0.1)]
          ">
            <div className="p-8 md:p-10">
              {/* Header with icon */}
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="p-2 rounded-full bg-purple-100 dark:bg-purple-900/30">
                  <PaperAirplaneIcon className="w-6 h-6 text-purple-500" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                  Send a Message
                </h3>
              </div>

              <form ref={form} onSubmit={sendEmail} className="space-y-6">
                {/* Name Field */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <UserIcon className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                  </div>
                  <input
                    type="text"
                    name="user_name"
                    placeholder="Your Name"
                    required
                    className="
                      w-full pl-10 pr-4 py-3 rounded-xl border
                      bg-gray-50 text-gray-900 border-gray-200
                      dark:bg-gray-800/50 dark:text-white dark:border-gray-700
                      focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent
                      transition-all duration-200
                    "
                  />
                </div>

                {/* Email Field */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <EnvelopeIcon className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                  </div>
                  <input
                    type="email"
                    name="user_email"
                    placeholder="Email Address"
                    required
                    className="
                      w-full pl-10 pr-4 py-3 rounded-xl border
                      bg-gray-50 text-gray-900 border-gray-200
                      dark:bg-gray-800/50 dark:text-white dark:border-gray-700
                      focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent
                      transition-all duration-200
                    "
                  />
                </div>

                {/* Subject Field */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <DocumentTextIcon className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                  </div>
                  <input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    required
                    className="
                      w-full pl-10 pr-4 py-3 rounded-xl border
                      bg-gray-50 text-gray-900 border-gray-200
                      dark:bg-gray-800/50 dark:text-white dark:border-gray-700
                      focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent
                      transition-all duration-200
                    "
                  />
                </div>

                {/* Message Field */}
                <div className="relative">
                  <div className="absolute top-3 left-0 pl-3 pointer-events-none">
                    <ChatBubbleLeftRightIcon className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                  </div>
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="5"
                    required
                    className="
                      w-full pl-10 pr-4 py-3 rounded-xl border
                      bg-gray-50 text-gray-900 border-gray-200
                      dark:bg-gray-800/50 dark:text-white dark:border-gray-700
                      focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent
                      transition-all duration-200 resize-none
                    "
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="
                    relative w-full py-3.5 rounded-xl font-semibold text-white
                    bg-gradient-to-r from-purple-600 to-indigo-600
                    hover:from-purple-700 hover:to-indigo-700
                    focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2
                    transform transition-all duration-200 hover:scale-[1.02] active:scale-100
                    disabled:opacity-70 disabled:cursor-not-allowed
                    flex items-center justify-center gap-2
                  "
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <PaperAirplaneIcon className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200 dark:border-gray-800"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-3 bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400">or connect directly</span>
                </div>
              </div>

              {/* Alternative Contact Links */}
              <div className="flex justify-center gap-4">
                <a
                  href="mailto:mnasim20.cse@bu.ac.bd"
                  className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-900/30 hover:text-purple-600 transition-all duration-200"
                  aria-label="Email"
                >
                  <EnvelopeIcon className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com/nasim20cse017"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-900/30 hover:text-purple-600 transition-all duration-200"
                  aria-label="GitHub"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/md-nasim-sarkar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-900/30 hover:text-purple-600 transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.771-.773 1.771-1.729V1.729C24 .774 23.204 0 22.225 0z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative background elements */}
      <div className="fixed bottom-10 left-10 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="fixed top-20 right-10 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none -z-10"></div>
    </section>
  );
};

export default Contact;