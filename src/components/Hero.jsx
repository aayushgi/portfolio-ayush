"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from "react-icons/fa";
import Image from "next/image";

const STACK = ["React", "Next.js", "Django", "Python", "AI/ML"];

// Deterministic pseudo-random particle layout (safe for SSR — same on server & client)
const PARTICLES = Array.from({ length: 36 }, (_, i) => {
    const seed = i * 137.5; // golden-angle spread for even distribution
    const left = (seed % 100);
    const top = ((seed * 1.7) % 100);
    const size = 2 + (i % 4);
    const duration = 6 + (i % 5) * 1.4;
    const delay = (i % 6) * 0.5;
    const hue = i % 3; // cycle through 3 accent colors
    return { id: i, left, top, size, duration, delay, hue };
});

const PARTICLE_COLORS = ["bg-cyan-400/50", "bg-blue-400/50", "bg-fuchsia-400/40"];

const containerVariants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen overflow-hidden bg-[#0a0e14] text-white pt-24"
        >
            {/* Ambient gradient orbs */}
            <motion.div
                className="absolute top-24 left-10 h-[420px] w-[420px] rounded-full bg-cyan-500/20 blur-[140px]"
                animate={{ opacity: [0.5, 0.9, 0.5] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            ></motion.div>
            <motion.div
                className="absolute bottom-10 right-10 h-[420px] w-[420px] rounded-full bg-fuchsia-500/15 blur-[140px]"
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            ></motion.div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[160px]"></div>

            {/* Subtle grid overlay */}
            <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
                    backgroundSize: "56px 56px",
                    maskImage:
                        "radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 90%)",
                }}
            ></div>

            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {PARTICLES.map((p) => (
                    <motion.span
                        key={p.id}
                        className={`absolute rounded-full ${PARTICLE_COLORS[p.hue]}`}
                        style={{
                            left: `${p.left}%`,
                            top: `${p.top}%`,
                            width: p.size,
                            height: p.size,
                        }}
                        animate={{
                            y: [0, -26, 0],
                            x: [0, p.hue === 0 ? 10 : -10, 0],
                            opacity: [0.2, 0.9, 0.2],
                        }}
                        transition={{
                            duration: p.duration,
                            delay: p.delay,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12 min-h-[calc(100vh-96px)] grid lg:grid-cols-2 items-center justify-items-center lg:justify-items-stretch gap-16">
                {/* Left Side */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="flex flex-col items-center text-center lg:items-start lg:text-left w-full"
                >
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5"
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                        <p className="uppercase tracking-[3px] text-cyan-300 text-xs font-semibold">
                            Welcome to my portfolio
                        </p>
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        className="text-6xl lg:text-8xl font-black leading-none mt-7 tracking-tight"
                    >
                        <span className="block text-white drop-shadow-[0_0_30px_rgba(56,189,248,0.15)]">
                            AYUSH
                        </span>
                        <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent">
                            SAXENA
                        </span>
                    </motion.h1>

                    <motion.div variants={itemVariants} className="mt-8">
                        <p className="text-2xl text-gray-200 font-semibold">
                            Full Stack Developer
                        </p>
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="show"
                            className="flex flex-wrap justify-center lg:justify-start gap-2 mt-3.5"
                        >
                            {STACK.map((tech) => (
                                <motion.span
                                    key={tech}
                                    variants={itemVariants}
                                    whileHover={{ scale: 1.08, y: -2 }}
                                    className="text-sm font-medium text-cyan-300 bg-cyan-400/10 border border-cyan-400/20 rounded-full px-3.5 py-1"
                                >
                                    {tech}
                                </motion.span>
                            ))}
                        </motion.div>
                    </motion.div>

                    <motion.p
                        variants={itemVariants}
                        className="mt-7 max-w-xl text-lg leading-8 text-gray-400"
                    >
                        Passionate about building modern web applications with
                        React, Next.js, Django, Python, and Artificial Intelligence.
                        I enjoy solving real-world problems with clean and scalable code.
                    </motion.p>

                    <motion.div variants={itemVariants} className="mt-10 flex flex-wrap justify-center lg:justify-start gap-5">
                        <motion.a
                            href="/resume.pdf"
                            whileHover={{ y: -4, scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition-shadow duration-300 hover:shadow-xl hover:shadow-cyan-500/30"
                        >
                            Download Resume
                        </motion.a>

                        <motion.a
                            href="#contact"
                            whileHover={{ y: -4, scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 font-semibold text-white backdrop-blur-sm transition-colors duration-300 hover:border-cyan-400/50 hover:bg-cyan-400/10"
                        >
                            Contact Me
                        </motion.a>
                    </motion.div>

                    <motion.div variants={itemVariants} className="mt-10 flex justify-center lg:justify-start gap-5">
                        <motion.a
                            href="https://github.com/YOUR_GITHUB"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -4, scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-lg text-gray-300 transition-colors duration-300 hover:border-cyan-400/50 hover:text-cyan-300 hover:bg-cyan-400/10"
                        >
                            <FaGithub />
                        </motion.a>

                        <motion.a
                            href="https://linkedin.com/in/YOUR_LINKEDIN"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ y: -4, scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-lg text-gray-300 transition-colors duration-300 hover:border-blue-400/50 hover:text-blue-300 hover:bg-blue-400/10"
                        >
                            <FaLinkedin />
                        </motion.a>

                        <motion.a
                            href="mailto:YOUR_EMAIL@gmail.com"
                            whileHover={{ y: -4, scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-lg text-gray-300 transition-colors duration-300 hover:border-fuchsia-400/50 hover:text-fuchsia-300 hover:bg-fuchsia-400/10"
                        >
                            <FaEnvelope />
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* Right Side */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{
                        opacity: 1,
                        x: 0,
                        y: [0, -15, 0],
                    }}
                    transition={{
                        opacity: { duration: 0.8 },
                        x: { duration: 0.8 },
                        y: {
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        },
                    }}
                    className="flex justify-center"
                >
                    <div className="relative">
                        {/* Glow */}
                        <motion.div
                            className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-cyan-500 via-blue-500 to-fuchsia-500 blur-2xl"
                            animate={{ opacity: [0.25, 0.4, 0.25] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        ></motion.div>

                        {/* Gradient border frame */}
                        <div className="relative w-96 h-96 rounded-3xl bg-gradient-to-tr from-cyan-400/60 via-blue-500/60 to-fuchsia-500/60 p-[2px] shadow-2xl">
                            <div className="w-full h-full rounded-[calc(1.5rem-2px)] bg-[#0d1117] overflow-hidden">
                                <Image
                                    src="/Profile.jpeg"
                                    alt="Ayush Saxena"
                                    width={450}
                                    height={450}
                                    priority
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Floating badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ delay: 0.9, duration: 0.5 }}
                            className="absolute -bottom-5 -left-5 rounded-2xl border border-white/10 bg-[#111722]/90 backdrop-blur-md px-5 py-3 shadow-xl"
                        >
                            <p className="text-xs text-gray-400">Currently building</p>
                            <p className="text-sm font-semibold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                                AI-powered apps
                            </p>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll cue */}
            <motion.a
                href="#about"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 8, 0] }}
                transition={{ opacity: { delay: 1 }, y: { duration: 1.8, repeat: Infinity } }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-cyan-300 transition-colors"
            >
                <span className="text-xs uppercase tracking-[3px]">Scroll</span>
                <FaArrowDown className="text-sm" />
            </motion.a>
        </section>
    );
}