import { useEffect, useState } from "react";

export const Navbar = ({ menuOpen, setMenuOpen }) => {
  const [active, setActive] = useState("home");
  const [scrollSmall, setScrollSmall] = useState(false);

  // Scroll shrink listener
  useEffect(() => {
    const handleScroll = () => {
      setScrollSmall(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section observer
  useEffect(() => {
    const sections = ["home", "About", "projects", "Contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 
      bg-[rgba(18,18,18,0.55)] backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]
      ${scrollSmall ? "h-14" : "h-16"}`}
      >
        <div className="max-w-5xl px-4 mx-auto h-full flex items-center justify-between">

          {/* Logo */}
          <a href="#home" className="font-mono text-xl font-black text-white">
            Sardar<span className="text-blue-500">.tech</span>
          </a>

          {/* Hamburger */}
          <div
            className="md:hidden text-white text-3xl cursor-pointer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            ☰
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10">
            {["home", "About", "projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={`nav-item ${active === item ? "active-nav" : ""}`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* MOBILE SLIDE MENU */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-[rgba(18,18,18,0.75)] backdrop-blur-xl z-40 shadow-xl border-r border-white/10 transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col items-start p-6 space-y-6 mt-10">
          {["home", "About", "projects", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="mobile-item"
              onClick={() => setMenuOpen(false)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </div>
      </div>

      {/* BACKDROP */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      {/* Custom CSS */}
      <style>{`
        .nav-item {
          position: relative;
          padding-bottom: 3px;
          font-weight: 400;
          color: #d1d5db;
          transition: all .3s ease;
        }
        .nav-item:hover {
          color: #38bdf8;
          text-shadow: 0 0 10px rgba(56,189,248,0.8);
        }

        /* Active nav */
        .active-nav {
          color: #38bdf8 !important;
          text-shadow: 0 0 10px rgba(56,189,248,0.8);
        }
        .active-nav::after {
          width: 100% !important;
        }

        .nav-item::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0%;
          height: 2px;
          background: linear-gradient(90deg, #38bdf8, #3b82f6);
          border-radius: 10px;
          transition: width .3s ease;
        }
        .nav-item:hover::after {
          width: 100%;
        }

        /* Mobile */
        .mobile-item {
          font-size: 1.2rem;
          color: #e5e7eb;
          padding: 8px 0;
          transition: all .3s ease;
        }
        .mobile-item:hover {
          color: #38bdf8;
        }
      `}</style>
    </>
  );
};
