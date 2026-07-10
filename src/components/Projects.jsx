import { motion } from "framer-motion";

const projects = [
  {
    title: "Online Examination Platform",
    description:
      "Developed a responsive online examination platform during my internship at ELGOSS using HTML, CSS and Bootstrap. Implemented structured exam workflow with JSON-based data processing and improved user experience through a clean interface.",
    tech: "HTML • CSS • Bootstrap • JSON",
  },

  {
    title: "Music Platform REST API",
    description:
      "Built and maintained backend REST APIs for a music platform during my Software Trainee role. Designed MongoDB database operations, optimized data handling and tested APIs using Postman.",
    tech: "JavaScript • MongoDB • REST API • Postman",
  },

  {
    title: "Personal Portfolio Website",
    description:
      "Designed and developed a modern responsive portfolio using React, Tailwind CSS and Framer Motion with smooth animations and responsive layouts.",
    tech: "React • Tailwind CSS • Framer Motion",
    github: "https://github.com/artimaur/portfolio-react",

    demo: "https://portfolio-react-six-black-39.vercel.app/",
  },
];

function Projects() {
  return (
    <section id="projects" className="bg-slate-950 text-white py-24 px-8">
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="text-5xl font-bold mb-12"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project) => (

            <motion.div
              key={project.title}
              whileHover={{ y: -10 }}
              className="bg-slate-900 rounded-2xl p-8 border border-cyan-500/20 overflow-hidden hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300"
            >
              <div className="h-40 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-6xl mb-6">
                💻
              </div>
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-8">
                {project.description}
              </p>

              <p className="text-cyan-400 mt-5">
                {project.tech}
              </p>

              <div className="flex gap-4 mt-6">

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-cyan-500 px-5 py-2 rounded-lg hover:bg-cyan-500 transition"
                  >
                    GitHub
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-cyan-500 px-5 py-2 rounded-lg hover:bg-cyan-600 transition"
                  >
                    Live Demo
                  </a>
                )}

              </div>
            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;