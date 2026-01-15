export const Contact = () => {
  return (
    <section
      id="Contact"
      className="min-h-screen flex items-center justify-center py-20 bg-black"
    >
      <div className="px-4 w-full max-w-lg">

        {/* Gradient Heading */}
        <h2
          className="text-4xl font-bold mb-10 text-center 
        bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 
        bg-clip-text text-transparent"
        >
          Get In Touch
        </h2>

        {/* Form */}
        <form className="space-y-7">

          {/* NAME */}
          <div className="relative">
            <input
              type="text"
              id="name"
              required
              className="peer w-full bg-black/40 backdrop-blur-md 
              border border-white/10 rounded-lg px-4 py-3 text-white 
              focus:outline-none focus:border-blue-400 
              transition placeholder-transparent"
              placeholder="Name"
            />
            <label
              htmlFor="name"
              className="absolute left-4 top-3 text-gray-400 text-sm 
              transition-all peer-placeholder-shown:top-3 
              peer-placeholder-shown:text-base 
              peer-focus:top-[-10px] peer-focus:text-blue-400 
              peer-focus:text-sm bg-black px-1"
            >
              Name
            </label>
          </div>

          {/* EMAIL */}
          <div className="relative">
            <input
              type="email"
              id="email"
              required
              className="peer w-full bg-black/40 backdrop-blur-md 
              border border-white/10 rounded-lg px-4 py-3 text-white 
              focus:outline-none focus:border-blue-400 
              transition placeholder-transparent"
              placeholder="Email"
            />
            <label
              htmlFor="email"
              className="absolute left-4 top-3 text-gray-400 text-sm 
              transition-all peer-placeholder-shown:top-3 
              peer-placeholder-shown:text-base 
              peer-focus:top-[-10px] peer-focus:text-blue-400 
              peer-focus:text-sm bg-black px-1"
            >
              Email
            </label>
          </div>

          {/* MESSAGE */}
          <div className="relative">
            <textarea
              id="message"
              rows={5}
              required
              className="peer w-full bg-black/40 backdrop-blur-md 
              border border-white/10 rounded-lg px-4 py-3 text-white 
              focus:outline-none focus:border-blue-400 
              transition placeholder-transparent resize-none"
              placeholder="Your message..."
            ></textarea>

            <label
              htmlFor="message"
              className="absolute left-4 top-3 text-gray-400 text-sm 
              transition-all peer-placeholder-shown:top-3 
              peer-placeholder-shown:text-base 
              peer-focus:top-[-10px] peer-focus:text-blue-400 
              peer-focus:text-sm bg-black px-1"
            >
              Message
            </label>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 
            text-white py-3 px-6 rounded-lg font-medium
            hover:-translate-y-1 transition 
            hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
          >
            Send Message
          </button>

        </form>
      </div>
    </section>
  );
};
