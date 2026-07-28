"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from "react-icons/fa";
import Image from "next/image";

const STACK = ["Django", "Python", "AI/ML", "Data Science", "Data Analytics"];
const ROLES = ["Full Stack Developer", "AI/ML Enthusiast", "Data Science", "Problem Solver"];

const PARTICLES = Array.from({ length: 36 }, (_, i) => {
  const seed = i * 137.5;
  const left = seed % 100;
  const top = (seed * 1.7) % 100;
  const size = 2 + (i % 4);
  const duration = 6 + (i % 5) * 1.4;
  const delay = (i % 6) * 0.5;
  const hue = i % 3;
  return { id: i, left, top, size, duration, delay, hue };
});
const PARTICLE_COLORS = ["bg-cyan-400/50", "bg-blue-400/50", "bg-fuchsia-400/40"];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function useTypewriter(words, { typingSpeed = 70, deletingSpeed = 40, pause = 1500 } = {}) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];
    let timeout;

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pause);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(() => {
        const nextText = isDeleting
          ? currentWord.substring(0, text.length - 1)
          : currentWord.substring(0, text.length + 1);
        setText(nextText);
      }, isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pause]);

  return text;
}

export default function Hero() {
  const typedRole = useTypewriter(ROLES);

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#0a0e14] text-white"
      style={{ paddingTop: "var(--nav-height)", scrollMarginTop: "var(--nav-height)" }}
    >
      {/* Background effects (z-0) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div
          className="absolute top-20 left-6 sm:left-10 h-[220px] sm:h-[320px] lg:h-[420px] w-[220px] sm:w-[320px] lg:w-[420px] rounded-full bg-cyan-500/20 blur-[80px] sm:blur-[120px] lg:blur-[140px]"
          animate={{ opacity: [0.45, 0.9, 0.45] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-8 right-6 sm:right-10 h-[220px] sm:h-[320px] lg:h-[420px] w-[220px] sm:w-[320px] lg:w-[420px] rounded-full bg-fuchsia-500/15 blur-[80px] sm:blur-[120px] lg:blur-[140px]"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] sm:h-[420px] w-[360px] sm:w-[420px] rounded-full bg-blue-600/10 blur-[120px] lg:blur-[160px]" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 90%)",
          }}
        />
        {/* Particles */}
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className={`absolute rounded-full ${PARTICLE_COLORS[p.hue]}`}
            style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }}
            animate={{ y: [0, -22, 0], x: [0, p.hue === 0 ? 8 : -8, 0], opacity: [0.18, 0.9, 0.18] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* Main content (z-10) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-32 min-h-[calc(100vh-80px)] grid grid-cols-1 lg:grid-cols-2 place-items-center gap-10 sm:gap-16">
        {/* Left Column */}
        <motion.div variants={containerVariants} initial="hidden" animate="show" className="flex flex-col items-center text-center w-full">
          <motion.div variants={itemVariants} whileHover={{ scale: 1.04 }} className="mt-12 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 sm:px-4 py-1.5 shadow-[0_0_20px_-5px_rgba(34,211,238,0.5)]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-400" />
            </span>
            <p className="uppercase tracking-[4px] text-cyan-300 text-xs sm:text-sm font-semibold px-4 py-2">Welcome to my portfolio</p>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-4xl sm:text-6xl lg:text-8xl font-black leading-none mt-6 tracking-tight">
            <span className="block text-white drop-shadow-[0_0_20px_rgba(56,189,248,0.12)]">AYUSH</span>
            <motion.span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent bg-[length:200%_auto]" animate={{ backgroundPosition: ["0% center", "200% center"] }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }}>
              SAXENA
            </motion.span>
          </motion.h1>

          <motion.div variants={itemVariants} className="mt-6 h-14 flex items-center justify-center">
            <p className="text-lg sm:text-2xl lg:text-3xl text-gray-200 font-semibold flex items-center">
              <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">{typedRole}</span>
              <span className="ml-2 inline-block w-[3px] h-7 bg-cyan-300 animate-pulse" />
            </p>
          </motion.div>

          <motion.div variants={containerVariants} initial="hidden" animate="show" className="flex flex-wrap justify-center gap-2.5 mt-4">
            {STACK.map((tech) => (
              <motion.span key={tech} variants={itemVariants} whileHover={{ scale: 1.08, y: -3 }} className="group flex items-center gap-1.5 text-sm sm:text-sm font-medium text-gray-200 bg-white/[0.04] border border-white/10 rounded-full px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:scale-125 transition-transform" />
                {tech}
              </motion.span>
            ))}
          </motion.div>

          <motion.p variants={itemVariants} className="mt-6 max-w-xl text-sm sm:text-lg leading-7 text-gray-400 px-4">
            Passionate about Data Science, Machine Learning, and Full-Stack Web Development.
            I build intelligent, data-driven applications using Python, Django, SQL, React,
            and modern AI technologies to solve real-world problems with clean, scalable solutions.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-8 flex flex-wrap justify-center gap-4">
            <motion.a href="/resume.pdf" download whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }} className="group relative inline-flex items-center gap-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-semibold text-white shadow-xl">
              <span>Download Resume</span>
            </motion.a>

            <motion.a href="#contact" whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: 0.98 }} className="inline-flex items-center gap-3 rounded-2xl border border-cyan-400/40 bg-white/5 backdrop-blur-md px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-semibold text-white">
              <span>Contact Me</span>
            </motion.a>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-8 flex justify-center gap-6">
            <motion.a href="https://github.com/YOUR_GITHUB" target="_blank" rel="noopener noreferrer" whileHover={{ y: -5, scale: 1.12, rotate: -6 }} whileTap={{ scale: 0.95 }} className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-lg text-gray-300">
              <FaGithub />
            </motion.a>

            <motion.a href="https://linkedin.com/in/YOUR_LINKEDIN" target="_blank" rel="noopener noreferrer" whileHover={{ y: -5, scale: 1.12, rotate: 6 }} whileTap={{ scale: 0.95 }} className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-lg text-gray-300">
              <FaLinkedin />
            </motion.a>

            <motion.a href="mailto:YOUR_EMAIL@gmail.com" whileHover={{ y: -5, scale: 1.12, rotate: -6 }} whileTap={{ scale: 0.95 }} className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-lg text-gray-300">
              <FaEnvelope />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Column */}
        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0, y: [0, -12, 0] }} transition={{ opacity: { duration: 0.8 }, x: { duration: 0.8 }, y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }} className="flex justify-center w-full mt-8 lg:mt-0">
          <div className="relative">
            <motion.div className="absolute -inset-4 rounded-[1.5rem] bg-gradient-to-tr from-cyan-500 via-blue-500 to-fuchsia-500 blur-2xl" animate={{ opacity: [0.18, 0.42, 0.18] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
            <motion.div className="absolute -inset-3 rounded-[1.5rem] border-2 border-dashed border-cyan-400/30" animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }} />

            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-96 lg:h-96 rounded-2xl p-[2px] shadow-2xl">
              <div className="w-full h-full rounded-[calc(1.25rem-2px)] bg-[#0d1117] overflow-hidden">
                <Image src="/Profile.jpeg" alt="Ayush Saxena" width={720} height={720} priority className="w-full h-full object-cover" />
              </div>
            </div>


          </div>
        </motion.div>
      </div>

      <motion.a href="#about" initial={{ opacity: 0 }} animate={{ opacity: 1, y: [0, 8, 0] }} transition={{ opacity: { delay: 1 }, y: { duration: 1.8, repeat: Infinity } }} className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-cyan-300 transition-colors z-20">
        <span className="text-xs uppercase tracking-[3px]">Scroll</span>
        <FaArrowDown className="text-sm" />
      </motion.a>
    </section>
  );
}
