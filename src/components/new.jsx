export const Project = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20 bg-black"
    >
      <div className="max-w-6xl mx-auto px-4">

        {/* Gradient Heading */}
        <h2
          className="text-4xl font-bold mb-12 text-center 
        bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 
        bg-clip-text text-transparent"
        >
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {[1, 2, 3, 4].map((id) => (
            <div
              key={1}
              className="rounded-xl border border-white/10 bg-black/40 
              backdrop-blur-md p-5 
              hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] 
              hover:border-blue-500/40 transition duration-300"
            >
              {/* Image */}
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src="project1.jpg"
                  alt=""
                  className="rounded-lg w-full h-48 object-cover 
                  transition-transform duration-300 hover:scale-105"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-2">
                Cloud Infrastructure Project {1}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mb-4">
                A scalable cloud system with real-time monitoring, automation, and
                powerful backend architecture.
              </p>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {["HTML", "CSS", "React", "TailwindCSS"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-400 py-1 px-3 
                    rounded-full text-sm hover:bg-blue-500/20 
                    hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex justify-between items-center mt-3">
                <a
                  href="https://github.com/sardar81574/project2WizardZ"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View Project →
                </a>

                <div className="flex gap-3">
                  <a
                    href="https://github.com/sardar81574/project2WizardZ"
                    className="text-gray-300 hover:text-white text-sm transition"
                  >
                    GitHub
                  </a>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white text-sm transition"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};
