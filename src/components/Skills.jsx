"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TbBrandPython } from "react-icons/tb";
import { VscCode } from "react-icons/vsc";
import {
  SiPython,
  SiDjango,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiMysql,
  SiSqlite,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiPostman,
  SiTensorflow,
  SiPytorch,
  SiHuggingface,
  SiPandas,
  SiNumpy,
} from "react-icons/si";
import { FaBrain } from "react-icons/fa";

const categories = {
  "AI & ML": [
    { name: "Python", icon: <SiPython size={30} /> },
    { name: "Scikit-Learn", icon: <TbBrandPython size={30} /> },
    { name: "Pandas", icon: <SiPandas size={30} /> },
    { name: "NumPy", icon: <SiNumpy size={30} /> },
    { name: "TensorFlow", icon: <SiTensorflow size={30} /> },
    { name: "PyTorch", icon: <SiPytorch size={30} /> },
    { name: "Hugging Face", icon: <SiHuggingface size={30} /> },
    { name: "LLM", icon: <FaBrain size={30} /> },
    { name: "RAG", icon: <FaBrain size={30} /> },
    { name: "Prompt Engineering", icon: <FaBrain size={30} /> },
  ],
  Backend: [
    { name: "Python", icon: <SiPython size={30} /> },
    { name: "Django", icon: <SiDjango size={30} /> },
    { name: "REST API", icon: <FaBrain size={30} /> },
  ],
  Frontend: [
    { name: "HTML", icon: <SiHtml5 size={30} /> },
    { name: "CSS", icon: <SiCss size={30} /> },
    { name: "JavaScript", icon: <SiJavascript size={30} /> },
    { name: "React", icon: <SiReact size={30} /> },
    { name: "Next.js", icon: <SiNextdotjs size={30} /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss size={30} /> },
  ],
  Database: [
    { name: "MySQL", icon: <SiMysql size={30} /> },
    { name: "SQLite", icon: <SiSqlite size={30} /> },
    { name: "PostgreSQL", icon: <SiPostgresql size={30} /> },
  ],
  Tools: [
    { name: "Git", icon: <SiGit size={30} /> },
    { name: "GitHub", icon: <SiGithub size={30} /> },
    { name: "VS Code", icon: <VscCode size={30} /> },
    { name: "Postman", icon: <SiPostman size={30} /> },
  ],
};

const PARTICLES = Array.from({ length: 24 }, (_, i) => {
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
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function Skills() {
  const [active, setActive] = useState("AI & ML");

  return (
    <section
      id="skills"
      className="relative min-h-screen overflow-hidden bg-[#0a0e14] text-white flex items-center justify-center px-6 py-24 z-10"
    >
      {/* Background effects (z-0) — same theme as Hero */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div
          className="absolute top-10 left-6 sm:left-16 h-[220px] sm:h-[320px] lg:h-[380px] w-[220px] sm:w-[320px] lg:w-[380px] rounded-full bg-cyan-500/15 blur-[80px] sm:blur-[120px] lg:blur-[140px]"
          animate={{ opacity: [0.35, 0.8, 0.35] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-10 right-6 sm:right-16 h-[220px] sm:h-[320px] lg:h-[380px] w-[220px] sm:w-[320px] lg:w-[380px] rounded-full bg-fuchsia-500/10 blur-[80px] sm:blur-[120px] lg:blur-[140px]"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[320px] sm:h-[400px] w-[320px] sm:w-[400px] rounded-full bg-blue-600/10 blur-[120px] lg:blur-[160px]" />

        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 90%)",
          }}
        />

        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className={`absolute rounded-full ${PARTICLE_COLORS[p.hue]}`}
            style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }}
            animate={{ y: [0, -22, 0], x: [0, p.hue === 0 ? 8 : -8, 0], opacity: [0.15, 0.85, 0.15] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      {/* Main content (z-10) */}
      <div className="relative z-10 max-w-7xl w-full mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-5xl font-bold text-center mb-5"
        >
          My Tech Stack
        </motion.h2>

        <p className="text-gray-400 text-center mb-10">
          Technologies I use to build modern web and AI applications.
        </p>

        {/* Capsule Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {Object.keys(categories).map((tab) => (
            <motion.button
              key={tab}
              onClick={() => setActive(tab)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-3.5 rounded-full font-medium border transition-all duration-300
              ${
                active === tab
                  ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                  : "bg-white/[0.04] border-white/10 text-gray-300 hover:border-cyan-400/50 hover:text-white"
              }`}
            >
              {tab}
            </motion.button>
          ))}
        </div>

        {/* Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-7 gap-y-12 justify-items-center place-items-center"
          >
            {categories[active].map((item) => (
              <motion.div
                key={item.name}
                variants={cardVariants}
                whileHover={{
                  scale: 1.05,
                  y: -4,
                  transition: { duration: 0.25 },
                }}
                className="w-full h-44 flex flex-col items-center justify-center text-center
                rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-6
                hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(56,189,248,.2)]
                transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, -5, 0], scale: 1.15 }}
                  transition={{ duration: 0.5 }}
                  className="text-cyan-400 mb-4 flex items-center justify-center"
                >
                  {item.icon}
                </motion.div>

                <h3 className="text-xl font-semibold">{item.name}</h3>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}