"use client";

import { motion } from "framer-motion";

const skills = [
  "Python","Django","AI","ML","Data Science","Scikit-learn","Pandas","Numpy", "HTML", "CSS", "RAG", "LLM",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen bg-black text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold text-center mb-16"
        >
          What I work with
          
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-1xl  text-center mb-16"
        >A comprehensive overview of my technical skills and technologies i work with</motion.p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {skills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.08,
                rotate: 2,
              }}
              className="bg-[#161b22] rounded-2xl p-8 text-center border border-gray-800 hover:border-blue-500 transition"
            >
              <h3 className="text-xl font-semibold">{skill}</h3>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}