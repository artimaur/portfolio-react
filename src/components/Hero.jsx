import { motion } from "framer-motion";
function Hero() {
  return (
    <motion.section
      id="home"
      initial={{ opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="min-h-screen bg-gradient-to-b from-black via-slate-900 to-black text-white flex items-center justify-center px-8"
    >
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>
          <p className="text-cyan-400 text-xl mb-4">
            Hello, I'm
          </p>

          <h1 className="text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Arti Maurya
          </h1>

          <h2 className="text-3xl text-gray-300 mt-6">
            Backend Developer
          </h2>

          <p className="text-gray-400 mt-6 leading-8 max-w-xl">
            I build modern, responsive and scalable web applications using
            Java, JavaScript, React and MySQL. I enjoy solving real-world
            problems and creating clean user experiences.
          </p>

          <div className="flex gap-5 mt-10">
            <a
              href="/Arti.pdf"
              download
              className="bg-cyan-500 px-7 py-3 rounded-lg font-semibold hover:bg-cyan-600 duration-300 inline-block"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center">
          <div className="w-80 h-80 rounded-3xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 backdrop-blur-xl flex items-center justify-center hover:scale-105 transition duration-500 cursor-pointer">
            <span className="text-8xl">💻</span>
          </div>
        </div>

      </div>
    </motion.section>
  );
}

export default Hero;