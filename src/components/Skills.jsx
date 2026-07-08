import { motion } from "framer-motion";

const skills = [
  "Java",
  "JavaScript",
  "React",
  "MySQL",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "REST API"
];

function Skills() {
  return (
    <section 
  id="skills" className="bg-black text-white py-24 px-8">
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-5xl font-bold mb-12"
        >
          Skills
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {skills.map((skill) => (
            <motion.div
              key={skill}
              whileHover={{ scale: 1.08 }}
              className="bg-slate-900 border border-cyan-500/20 rounded-xl py-6 text-center shadow-lg hover:-translate-y-2 hover:border-cyan-400 hover:shadow-cyan-500/30 transition-all duration-300 cursor-pointer"
            >
              {skill}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;