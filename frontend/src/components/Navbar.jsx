
import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import Logo from "./Logo";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    "Home",
    "About",
    "Skills",
    "Services",
    "Projects",
    "Education",
    "Contact",
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#07111F]/90 backdrop-blur-xl border-b border-white/10 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">

        <Logo />

        <div className="hidden lg:flex items-center gap-7">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm text-slate-300 hover:text-cyan-400 transition duration-300 relative group"
            >
              {link}

              <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-1 transition duration-300"
          >
            <Download size={17} />
            Download Resume
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-white p-2"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-[#0B1728] border-t border-white/10 px-6 py-5 space-y-5">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="block text-slate-300 hover:text-cyan-400 transition"
            >
              {link}
            </a>
          ))}

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 text-cyan-400"
          >
            <Download size={17} />
            Download Resume
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
