import { motion } from "framer-motion";

function Experience() {
  return (
    <section  id="experience" className="bg-black text-white py-24 px-8">
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-5xl font-bold mb-14"
        >
          Experience
        </motion.h2>

        <div className="space-y-10">

          <div className="border-l-4 border-cyan-500 pl-8">
            <h3 className="text-2xl font-semibold">
              Software Trainee
            </h3>

            <p className="text-cyan-400 mt-1">
              Silicon Stream Technology | Aug 2025 – Jan 2026
            </p>

            <p className="text-gray-400 mt-4 leading-8">
              Developed REST APIs using JavaScript and MongoDB,
              optimized database operations, tested APIs using
              Postman and collaborated with frontend developers
              using Git & GitHub.
            </p>
          </div>

          <div className="border-l-4 border-purple-500 pl-8">
            <h3 className="text-2xl font-semibold">
              Software Development Intern
            </h3>

            <p className="text-purple-400 mt-1">
              ELGOSS | June 2025 – July 2025
            </p>

            <p className="text-gray-400 mt-4 leading-8">
              Built a responsive online examination platform using
              HTML, CSS, Bootstrap and JSON while improving UI,
              usability and testing application features.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;