"use client";

import { motion } from "framer-motion";
import Image from "next/image";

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

export default function About() {
  return (
    <section
      id="about"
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
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-4xl w-full mx-auto"
      >
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-widest">
            Get To Know Me
          </p>

          <h2 className="text-5xl font-bold mt-3">
            About Me
          </h2>
        </div>

        <div className="flex flex-col items-center text-center">

          <div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">
              Hi, I'm
              <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                {" "}Ayush Saxena
              </span>
            </h3>

            <p className="text-gray-400 leading-8 max-w-3xl mx-auto">
              I'm a Computer Science student passionate about Full Stack
              Development, Artificial Intelligence, Data Science and
              Machine Learning. I enjoy building scalable web applications
              and solving real-world problems through technology.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full">
              <div className="group bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-2xl min-h-[170px] p-6 flex flex-col items-center justify-center hover:border-cyan-400/50 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300">
                <div className="text-5xl mb-3">🚀</div>
                <h2 className="text-4xl font-bold text-cyan-400">3+</h2>
                <p className="mt-2 text-lg font-semibold">Projects</p>
                <span className="text-sm text-gray-400 mt-1">
                  Completed Successfully
                </span>
              </div>

              <div className="group bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-2xl min-h-[170px] p-6 flex flex-col items-center justify-center hover:border-fuchsia-400/50 hover:-translate-y-2 hover:shadow-xl hover:shadow-fuchsia-500/20 transition-all duration-300">
                <div className="text-5xl mb-3">🏆</div>
                <h2 className="text-4xl font-bold text-fuchsia-400">5+</h2>
                <p className="mt-2 text-lg font-semibold">Certificates</p>
                <span className="text-sm text-gray-400 mt-1">
                  Industry & Academic
                </span>
              </div>

              <div className="group bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-2xl min-h-[170px] p-6 flex flex-col items-center justify-center hover:border-blue-400/50 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300">
                <div className="text-5xl mb-3">🎓</div>
                <h2 className="text-4xl font-bold text-blue-400">2027</h2>
                <p className="mt-2 text-lg font-semibold">Graduation</p>
                <span className="text-sm text-gray-400 mt-1">
                  B.Tech CSE
                </span>
              </div>
            </div>

            {/* Resume Button */}

          </div>
        </div>
      </motion.div>
    </section>
  );
}