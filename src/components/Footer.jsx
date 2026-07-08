function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-gray-400 py-8">
      <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">

        <p>
          © {new Date().getFullYear()} Arti Maurya. All Rights Reserved.
        </p>

        <p>
          Built with ❤️ using React & Tailwind CSS
        </p>

      </div>
    </footer>
  );
}

export default Footer;