"use client";

import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-black text-white py-20 px-6"
    >
      <div className="max-w-5xl mx-auto text-center">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold mb-8"
        >
          Contact Me
        </motion.h2>

        <p className="text-gray-400 mb-12">
          Interested in working together? Feel free to contact me.
        </p>

        <form className="space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-[#161b22] border border-gray-700 outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-[#161b22] border border-gray-700 outline-none"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full p-4 rounded-xl bg-[#161b22] border border-gray-700 outline-none"
          ></textarea>

          <button className="bg-blue-600 px-8 py-3 rounded-xl hover:bg-blue-700 transition">
            Send Message
          </button>

        </form>

        <div className="flex justify-center gap-8 mt-12 text-3xl">

          <a href="https://github.com/YOUR_USERNAME" target="_blank">
            <FaGithub />
          </a>

          <a href="https://linkedin.com/in/YOUR_USERNAME" target="_blank">
            <FaLinkedin />
          </a>

          <a href="mailto:youremail@example.com">
            <FaEnvelope />
          </a>

        </div>

      </div>
    </section>
  );
}