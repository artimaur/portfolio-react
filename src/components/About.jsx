import { motion } from "framer-motion";

function About() {
  return (
    <section
  id="about"
  className="bg-slate-950 text-white py-24 px-8"
>
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-5xl font-bold mb-8">
          About Me
        </h2>

        <p className="text-gray-400 leading-9 text-lg">
          I am a Software Developer with knowledge of Java, JavaScript,
          React, MySQL and REST APIs. I enjoy building responsive web
          applications and continuously learning modern technologies.
          My goal is to create software that is clean, scalable and
          user-friendly.
        </p>
      </motion.div>
    </section>
  );
}

export default About;