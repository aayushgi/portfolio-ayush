"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Online Admission System",
    description:
      "A Django-based admission portal with student registration, admin dashboard, email integration, and online application management.",
    tech: "Django • Python • SQLite • Bootstrap",
    github: "#",
    demo: "#",
  },
  {
    title: "Movie Recommendation System",
    description:
      "Content-based movie recommendation system built using Machine Learning and deployed with Streamlit.",
    tech: "Python • Pandas • Scikit-learn • Streamlit",
    github: "#",
    demo: "#",
  },
  {
    title: "Credit Wise Loan Approval",
    description:
      "Machine Learning model to predict loan approval using applicant details and financial features.",
    tech: "Python • ML • Logistic Regression",
    github: "#",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-[#0d1117] text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold text-center mb-16"
        >
          My Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-[#161b22] rounded-2xl overflow-hidden border border-gray-800"
            >
              <div className="h-48 bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-5xl">
                💻
              </div>

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="text-gray-400 mt-4">
                  {project.description}
                </p>

                <p className="text-blue-400 mt-4">
                  {project.tech}
                </p>

                <div className="flex gap-6 mt-6">

                  <a
                    href={project.github}
                    className="flex items-center gap-2 hover:text-blue-400"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    className="flex items-center gap-2 hover:text-blue-400"
                  >
                    <FaExternalLinkAlt />
                    Live
                  </a>

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}