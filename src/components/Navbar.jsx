import { useState } from "react";
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="fixed top-0 w-full bg-black/70 backdrop-blur-md text-white px-10 py-5 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-cyan-400">
        Arti.
      </h1>

      <button
        className="md:hidden text-3xl"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>
      <ul className="hidden md:flex gap-8 font-medium">
        <li>
          <a
            href="#home"
            className="hover:text-cyan-400 transition duration-300"
          >
            Home
          </a>
        </li>
        <li>
          <a
            href="#about"
            className="hover:text-cyan-400 transition duration-300"
          >
            About
          </a>
        </li>
        <li>
          <a
            href="#skills"
            className="hover:text-cyan-400 transition duration-300"
          >
            Skills
          </a>
        </li>
        <li>
          <a
            href="#experience"
            className="hover:text-cyan-400 transition duration-300"
          >
            Experience
          </a>
        </li>
        <li>
          <a
            href="#projects"
            className="hover:text-cyan-400 transition duration-300"
          >
            Projects
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-cyan-400 transition duration-300">
            Contact
          </a>
        </li>
      </ul>
      {menuOpen && (
        <div className="absolute top-20 left-0 w-full bg-slate-900 flex flex-col items-center gap-6 py-8 md:hidden">

          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>

          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>

          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>

          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>

          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

        </div>
      )}
    </nav>
  );
}

export default Navbar;