export const Home = () => {
  return (
    <section
      id="home"
      className="
        min-h-screen
        flex flex-col-reverse md:flex-row
        items-center justify-center
        bg-black text-white
        px-6
      "
    >

      {/* TEXT SECTION */}
      <div className="text-center md:text-left z-10 max-w-xl animate-fadeUp">

        {/* GRADIENT HEADING */}
        <h1
          className="
            text-4xl sm:text-5xl md:text-7xl
            font-bold mb-6
            bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
            bg-clip-text text-transparent
            animate-gradientMove
          "
        >
          Hi, I'M Sardar Dhakad
        </h1>

        <p className="text-gray-300 text-base sm:text-lg mb-8">
          I'm a full-stack developer who loves crafting clean, scalable web
          applications. My goal is to build solutions that offer both exceptional
          performance and a delightful user experience.
        </p>

        <div className="flex justify-center md:justify-start space-x-4 mt-4">
          <a
            href="#projects"
            className="
              bg-blue-800 text-white py-3 px-6 rounded font-medium
              transition transform hover:-translate-y-1
              hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]
            "
          >
            View Projects
          </a>

          <a
            href="#Contact"
            className="
              border border-blue-500/50 text-blue-400 py-3 px-6 rounded font-medium
              transition-all transform duration-200 hover:-translate-y-1
              hover:bg-blue-500/10
              hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]
            "
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* IMAGE SECTION (TOP ON MOBILE) */}
      <div className="mb-10 md:mb-0 md:ml-10 animate-fadeUp">
        <img
          src="sardar.jpg.jpg"
          alt="Profile Image"
          className="
            w-44 h-44
            sm:w-52 sm:h-52
            md:w-72 md:h-72
            lg:w-80 lg:h-80
            object-cover
            rounded-full
            shadow-[0_0_40px_rgba(255,255,255,0.15)]
            transition-transform duration-300
            hover:scale-105
          "
        />
      </div>

    </section>
  );
};
