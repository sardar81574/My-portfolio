export const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative 
      bg-black text-white px-6"
    >

      {/* LEFT TEXT */}
      <div className="text-left z-10 max-w-xl animate-fadeUp">

        {/* Gradient Text SAME */}
        <h1
          className="text-5xl md:text-7xl font-bold mb-6 
          bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 
          bg-clip-text text-transparent animate-gradientMove"
        >
          Hi, I'M Pedro Tech
        </h1>

        <p className="text-gray-300 text-lg mb-8">
          I'm a full-stack developer who loves crafting clean, scalable web
          applications. My goal is to build solutions that offer both exceptional
          performance and a delightful user experience.
        </p>

        <div className="flex space-x-4 mt-4">
          {/* Button 1 SAME COLOR */}
          <a
            href="#projects"
            className="bg-blue-800 text-white py-3 px-6 rounded font-medium 
            transition transform hover:-translate-y-1 
            hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
          >
            View Projects
          </a>

          {/* Button 2 SAME COLOR */}
          <a
            href="#Contact"
            className="border border-blue-500/50 text-blue-400 py-3 px-6 rounded font-medium 
            transition-all transform duration-200 hover:-translate-y-1 
            hover:bg-blue-500/10 
            hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]"
          >
            Contact Me
          </a>
        </div>

      </div>

      {""}
      <div className="hidden md:block ml-10 animate-fadeUp">
        <img
          src="sardar.jpg.jpg"  
          alt="Profile Image"
          className="w-80 h-80 object-cover rounded-full 
          shadow-[0_0_40px_rgba(255,255,255,0.15)]"
        />
      </div>

    </section>
  );
};
