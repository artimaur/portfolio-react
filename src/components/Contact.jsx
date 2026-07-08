function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-black text-white px-10 py-24"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold mb-16">
          Contact Me
        </h2>

        <div className="max-w-xl mx-auto text-center">

          {/* Left Side */}

          <div>
            <h3 className="text-2xl font-semibold mb-6">
              Let's Connect
            </h3>

            <p className="text-gray-400 leading-8">
              If you have any opportunity, project or collaboration,
              feel free to contact me.
            </p>

            <div className="mt-10 space-y-6 text-lg">

              <p>
                📧
                <a
                  href="mailto:arti79714@gmail.com"
                  className="ml-2 text-cyan-400 hover:underline"
                >
                  arti79714@gmail.com
                </a>
              </p>

              <p>
                📍 Mirzapur, Uttar Pradesh, India
              </p>

              <p>
                💼
                <a
                  href="https://www.linkedin.com/in/arti-maurya-58643b22a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-cyan-400 hover:underline"
                >
                  LinkedIn Profile
                </a>
              </p>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;