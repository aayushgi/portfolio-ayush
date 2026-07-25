"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#0d1117] text-white flex items-center justify-center px-6 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center"
      >
        {/* Left Side */}
        <div className="flex justify-center">
          <div className="w-72 h-72 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1">
            <div className="w-full h-full rounded-full bg-[#161b22] flex items-center justify-center text-7xl">
              👨‍💻
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div>
          <h2 className="text-5xl font-bold mb-6">
            About Me
          </h2>

          <p className="text-gray-400 leading-8 mb-6">
            I'm Ayush Saxena, a passionate Full Stack Developer and AI
            enthusiast. I love building responsive web applications using
            React, Next.js, Django, Python, and Machine Learning.
          </p>

          <div className="grid grid-cols-2 gap-4">

            <div className="bg-[#161b22] p-4 rounded-xl">
              <h3 className="font-bold text-blue-400">Education</h3>
              <p>B.Tech CSE</p>
            </div>

            <div className="bg-[#161b22] p-4 rounded-xl">
              <h3 className="font-bold text-blue-400">Experience</h3>
              <p>Student Developer</p>
            </div>

            <div className="bg-[#161b22] p-4 rounded-xl">
              <h3 className="font-bold text-blue-400">Location</h3>
              <p>India</p>
            </div>

            <div className="bg-[#161b22] p-4 rounded-xl">
              <h3 className="font-bold text-blue-400">Interests</h3>
              <p>AI • ML • Web Dev</p>
            </div>

          </div>

          <button className="mt-8 bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-700 transition">
            Download Resume
          </button>

        </div>

      </motion.div>
    </section>
  );
}