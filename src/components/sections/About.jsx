export const About = () => {
  const frontendSkills = ["React", "JavaScript", "Tailwind CSS", "HTML", "CSS"];
  const backendSkills = ["Node.js", "JavaScript", "MongoDB", "SQL"];

  return (
    <section
      id="About"
      className="min-h-screen flex items-center justify-center py-20 bg-black"
    >
      <div className="max-w-4xl mx-auto px-4">

        {/* HEADING */}
        <h2 className="text-4xl font-bold mb-10 
            bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 
            bg-clip-text text-transparent 
            text-center animate-gradientMove">
          About Me
        </h2>

        {/* ABOUT CARD */}
        <div className="rounded-xl p-8 
            bg-white/5 backdrop-blur-md 
            border border-white/10 
            shadow-[0_0_20px_rgba(0,0,0,0.4)]
            hover:shadow-[0_0_25px_rgba(100,100,255,0.2)]
            transition-all hover:-translate-y-1">

          <p className="text-gray-300 mb-6 text-lg">
            Passionate developer with experience in building clean, scalable web
            applications and crafting user-friendly solutions.
          </p>

          {/* SKILLS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* FRONTEND */}
            <div className="rounded-xl p-6 
                bg-gradient-to-br from-blue-900/20 to-indigo-900/20
                border border-blue-400/20 
                hover:border-blue-400/40
                hover:shadow-[0_0_20px_rgba(80,150,255,0.2)]
                transition-all hover:-translate-y-1">

              <h3 className="text-xl font-semibold mb-4 text-blue-300">Frontend</h3>

              <div className="flex flex-wrap gap-2">
                {frontendSkills.map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-400/10 text-blue-300 py-1 px-3 rounded-full text-sm 
                        border border-blue-400/20
                        hover:bg-blue-400/20
                        hover:shadow-[0_0_15px_rgba(80,150,255,0.3)]
                        transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* BACKEND */}
            <div className="rounded-xl p-6 
                bg-gradient-to-br from-purple-900/20 to-purple-700/20
                border border-purple-400/20 
                hover:border-purple-400/40
                hover:shadow-[0_0_20px_rgba(180,80,255,0.25)]
                transition-all hover:-translate-y-1">

              <h3 className="text-xl font-semibold mb-4 text-purple-300">Backend</h3>

              <div className="flex flex-wrap gap-2">
                {backendSkills.map((tech, key) => (
                  <span
                    key={key}
                    className="bg-purple-400/10 text-purple-300 py-1 px-3 rounded-full text-sm 
                        border border-purple-400/20
                        hover:bg-purple-400/20
                        hover:shadow-[0_0_15px_rgba(180,80,255,0.35)]
                        transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* EDUCATION & WORK CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

          {/* EDUCATION */}
          <div className="p-6 rounded-xl 
              bg-white/5 backdrop-blur-md 
              border border-white/10
              hover:shadow-[0_0_20px_rgba(0,150,255,0.2)]
              hover:-translate-y-1 transition-all">
            <h3 className="text-xl font-semibold mb-4 text-cyan-300">🏫 Education</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>
                <strong>B.Tech in CSE (2024–2028)</strong> – Jabalpur Engineering College
              </li>
              <li>Relevant Subjects: DSA, Web Development, Cloud Computing...</li>
            </ul>
          </div>

          {/* WORK */}
          <div className="p-6 rounded-xl 
              bg-white/5 backdrop-blur-md 
              border border-white/10
              hover:shadow-[0_0_20px_rgba(255,0,150,0.25)]
              hover:-translate-y-1 transition-all">
            <h3 className="text-xl font-semibold mb-4 text-pink-300">💼 Work</h3>
            <div className="space-y-4 text-gray-200">
              <div>
                <h4 className="font-semibold">Fresher — 1 year mini-projects</h4>
                <p>Designed & maintained frontend of multiple websites.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
