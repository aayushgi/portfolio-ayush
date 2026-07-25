"use client";

import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-6">

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >

        <p className="text-blue-400 text-lg">
          Hello, I'm
        </p>

        <h1 className="text-6xl md:text-7xl font-bold mt-3">
          Ayush Saxena
        </h1>

        <TypeAnimation
          sequence={[
            "Full Stack Developer",
            2000,
            "AI Enthusiast",
            2000,
            "Python Developer",
            2000,
            "Django Developer",
            2000,
          ]}
          wrapper="h2"
          speed={40}
          repeat={Infinity}
          className="text-2xl md:text-4xl text-gray-400 mt-5"
        />

        <p className="max-w-xl mx-auto mt-6 text-gray-500">
          I build modern web applications using React,
          Next.js, Django and Artificial Intelligence.
        </p>

        <div className="flex justify-center gap-5 mt-10">

          <button className="bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-xl transition">
            Resume
          </button>

          <button className="border border-white px-7 py-3 rounded-xl hover:bg-white hover:text-black transition">
            Contact
          </button>

        </div>

        <div className="flex justify-center gap-8 mt-10 text-3xl">

          <FaGithub className="hover:text-blue-400 cursor-pointer transition" />

          <FaLinkedin className="hover:text-blue-400 cursor-pointer transition" />

        </div>

      </motion.div>

    </section>
  );
}