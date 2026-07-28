"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-[#0d1117] text-white flex items-center justify-center px-6 py-24 relative z-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-4xl w-full mx-auto"
      >
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-widest">
            Get To Know Me
          </p>

          <h2 className="text-5xl font-bold mt-3">
            About Me
          </h2>
        </div>

        <div className="flex flex-col items-center text-center">


          {/* RIGHT */}
          <div>

            <h3 className="text-4xl md:text-5xl font-bold mb-6">
              Hi, I'm
              <span className="text-blue-400">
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
              <div className="group bg-[#161b22] border border-gray-700 rounded-2xl min-h-[170px] p-6 flex flex-col items-center justify-center hover:border-blue-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300">

                <div className="text-5xl mb-3">
                  🚀
                </div>

                <h2 className="text-4xl font-bold text-blue-400">
                  3+
                </h2>

                <p className="mt-2 text-lg font-semibold">
                  Projects
                </p>

                <span className="text-sm text-gray-400 mt-1">
                  Completed Successfully
                </span>

              </div>
              <div className="group bg-[#161b22] border border-gray-700 rounded-2xl min-h-[170px] p-6 flex flex-col items-center justify-center hover:border-purple-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300">

                <div className="text-5xl mb-3">
                  🏆
                </div>

                <h2 className="text-4xl font-bold text-purple-400">
                  5+
                </h2>

                <p className="mt-2 text-lg font-semibold">
                  Certificates
                </p>

                <span className="text-sm text-gray-400 mt-1">
                  Industry & Academic
                </span>

              </div>
<div className="group bg-[#161b22] border border-gray-700 rounded-2xl min-h-[170px] p-6 flex flex-col items-center justify-center hover:border-green-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300">

  <div className="text-5xl mb-3">
    🎓
  </div>

  <h2 className="text-4xl font-bold text-green-400">
    2027
  </h2>

  <p className="mt-2 text-lg font-semibold">
    Graduation
  </p>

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