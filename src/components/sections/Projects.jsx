export const Project = () => {

  const projectData = [
    {
      id: 1,
      title: "WizardSS",
      image: "project1.jpg",
      description:
        "A scalable cloud system with real-time monitoring, automation, and powerful backend architecture.",
      github: " https://sardar81574.github.io/project2WizardZ/",
      live: " https://sardar81574.github.io/project2WizardZ/",
      tech: ["HTML", "CSS", "gsap", ""],
    },
    {
      id: 2,
      title: "Amazon cloud",
      image: "project2.jpg",
      description:
        "Amazon Clone is a responsive e-commerce web application inspired by Amazon.It allows users to browse products, view product details, add items to the cart, and experience a smooth online shopping interface.The website is designed with a clean UI and works well on both desktop and mobile devices.",
      github: "git@github.com:sardar81574/project1.git",
      live: "#",
      tech: ["Html", "Css", ""],
    },
    {
      id: 3,
      title: "Madhya pradesh turism",
      image: "project3.jpg",
      description:
        "Tourism Website is a modern and user-friendly platform designed to promote travel destinations and tourism services The website provides information about popular tourist places, attractions, travel experiences, and local culture.It helps users explore destinations easily and plan their trips effectively.",
      github: "git@github.com:sardar81574/Turism.git",
      live: "majestic-meerkat-5de243.netlify.app",
      tech: ["React", "Framer Motion", "TailwindCSS " , "Recat-dom"],
    },
    {
      id: 4,
      title: "Farmer ",
      image: "project4.jpg",
      description:
        "Farmer Website is a digital platform designed to help farmers sell their crops directly and connect with buyers easily.The website allows farmers to submit crop details such as crop name, quantity, expected price, location, and contact information through a simple form.The platform aims to reduce the gap between farmers and buyers by providing a transparent and easy-to-use system.It works smoothly on both mobile phones and desktop devices, making it accessible for farmers in rural and urban areas.",
      github: "https://github.com/sardar81574/project4",
      live: "#",
      tech: ["HTML", "CSS", "JavaScript", "API"],
    },
  ];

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

          {projectData.map((project) => (
            <div
              key={project.id}
              className="rounded-xl border border-white/10 bg-black/40 
              backdrop-blur-md p-5 
              hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] 
              hover:border-blue-500/40 transition duration-300"
            >
              {/* Image */}
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="rounded-lg w-full h-48 object-cover 
                  transition-transform duration-300 hover:scale-105"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-2">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mb-4">{project.description}</p>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, key) => (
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
                  href={project.live}
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  View Project →
                </a>

                <div className="flex gap-3">
                  <a
                    href={project.github}
                    className="text-gray-300 hover:text-white text-sm transition"
                  >
                    GitHub
                  </a>
                  <a
                    href={project.live}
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
