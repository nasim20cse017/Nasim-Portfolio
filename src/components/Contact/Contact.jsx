import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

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
        },
        () => {
          toast.error("Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark",
          });
        }
      );
  };

  return (
    <section
      id="contact"
      className="
        flex flex-col items-center justify-center 
        py-24 px-[12vw] md:px-[7vw] lg:px-[20vw]

        /* LIGHT MODE */
        bg-white text-gray-900

        /* DARK MODE = KEEP ORIGINAL BACKGROUND CONTROLLED BY APP */
        dark:bg-transparent dark:text-white
      "
    >
      <ToastContainer />

      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          CONTACT
        </h2>

        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>

        <p className="text-gray-600 dark:text-gray-400 mt-4 text-lg font-semibold">
          I’d love to hear from you—reach out for any opportunities or questions!
        </p>
      </div>

      {/* Contact Card */}
      <div
        className="
          mt-8 w-full max-w-md 
          p-6 rounded-lg border shadow-lg

          /* LIGHT MODE */
          bg-white border-gray-200

          /* DARK MODE = ORIGINAL DESIGN */
          dark:bg-[#0d081f]
          dark:border-gray-700
        "
      >
        <h3 className="text-xl font-semibold text-center text-gray-900 dark:text-white">
          Connect With Me <span className="ml-1">🚀</span>
        </h3>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="mt-4 flex flex-col space-y-4"
        >
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="
              w-full p-3 rounded-md border

              /* LIGHT MODE */
              bg-gray-100 text-gray-900 border-gray-300

              /* DARK MODE */
              dark:bg-[#131025]
              dark:text-white
              dark:border-gray-600
              focus:outline-none focus:border-purple-500
            "
          />

          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="
              w-full p-3 rounded-md border

              bg-gray-100 text-gray-900 border-gray-300

              dark:bg-[#131025]
              dark:text-white
              dark:border-gray-600
              focus:outline-none focus:border-purple-500
            "
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className="
              w-full p-3 rounded-md border

              bg-gray-100 text-gray-900 border-gray-300

              dark:bg-[#131025]
              dark:text-white
              dark:border-gray-600
              focus:outline-none focus:border-purple-500
            "
          />

          <textarea
            name="message"
            placeholder="Message"
            rows="4"
            required
            className="
              w-full p-3 rounded-md border

              bg-gray-100 text-gray-900 border-gray-300

              dark:bg-[#131025]
              dark:text-white
              dark:border-gray-600
              focus:outline-none focus:border-purple-500
            "
          />

          <button
            type="submit"
            className="
              w-full py-3 font-semibold rounded-md transition

              bg-purple-600 text-white hover:bg-pink-500

              dark:bg-gradient-to-r dark:from-purple-600 dark:to-pink-500
              dark:hover:opacity-90
            "
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;