import { motion } from "framer-motion";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Services", link: "#services" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050b18]">

      {/* Background Glow */}
      <div className="absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-8">

        <div className="grid gap-12 md:grid-cols-3">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <a href="#home" className="text-3xl font-bold">
              <span className="text-white">Parmeshwar</span>
              <span className="text-cyan-400">.</span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
              I'm a passionate Full Stack MERN Developer who loves building
              modern, responsive and user-friendly web applications.
            </p>

            <div className="mt-6 flex gap-4">
              <a
                href="https://github.com/parmeshwar847"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-xl border border-white/10 bg-white/5 p-3 text-gray-300 transition hover:border-cyan-400 hover:text-cyan-400"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-xl border border-white/10 bg-white/5 p-3 text-gray-300 transition hover:border-cyan-400 hover:text-cyan-400"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="grid grid-cols-2 gap-4">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.link}
                    className="text-sm text-gray-400 transition hover:translate-x-1 hover:text-cyan-400 inline-block"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Get In Touch
            </h3>

            <div className="space-y-5">
              <a
                href="mailto:parmeshwaragarkar847@gmail.com"
                className="flex items-start gap-3 text-sm text-gray-400 transition hover:text-cyan-400"
              >
                <Mail size={19} className="mt-0.5 text-cyan-400" />
                <span>parmeshwaragarkar847@gmail.com</span>
              </a>

              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={19} className="text-cyan-400" />
                <span>Beed, Maharashtra, India</span>
              </div>

              <div className="flex items-start gap-3 text-sm text-gray-400">
                <Phone size={19} className="text-cyan-400" />
                <span>Available for opportunities</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-7 text-center sm:flex-row">

          <p className="text-sm text-gray-500">
            © {currentYear} Parmeshwar Agarkar. All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Designed & Built with{" "}
            <span className="text-cyan-400">♥</span> using React.js
          </p>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 p-3 text-cyan-400 transition hover:bg-cyan-400 hover:text-black"
          >
            <ArrowUp size={20} />
          </button>

        </div>
      </div>
    </footer>
  );
};

export default Footer;