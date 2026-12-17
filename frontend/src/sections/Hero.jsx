
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Sparkles,
  Mail,
  Code2,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
  const roles = [
    "Full Stack Developer",
    "MERN Stack Developer",
    "Frontend Developer",
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let charIndex = 0;

    const typing = setInterval(() => {
      charIndex++;
      setDisplayText(currentRole.slice(0, charIndex));

      if (charIndex >= currentRole.length) {
        clearInterval(typing);

        setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 1800);
      }
    }, 100);

    return () => clearInterval(typing);
  }, [roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16"
    >
      {/* Background Glow */}
      <div className="absolute top-20 -left-40 w-96 h-96 bg-blue-600/20 blur-[130px] rounded-full pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 lg:px-8 w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-400/30 bg-blue-500/10 text-cyan-300 text-sm mb-7">
            <Sparkles size={16} />
            Available for Opportunities
          </div>

          <p className="text-slate-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight">
            Parmeshwar
            <span className="block gradient-text">
              Agarkar.
            </span>
          </h1>

          <div className="mt-7 text-xl md:text-2xl font-semibold text-slate-300 min-h-9">
            I'm a{" "}
            <span className="text-cyan-400">
              {displayText}
            </span>
            <span className="animate-pulse text-blue-400">|</span>
          </div>

          <p className="mt-6 max-w-xl text-slate-400 leading-8 text-base md:text-lg">
            I build modern, responsive and user-friendly web
            applications using React.js, Node.js, Express.js
            and MongoDB. Passionate about creating beautiful
            digital experiences and solving real-world problems.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="#projects"
              className="group flex items-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 font-semibold text-white shadow-xl shadow-blue-500/20 hover:shadow-cyan-500/30 hover:-translate-y-1 transition duration-300"
            >
              View My Projects
              <ArrowRight
                size={19}
                className="group-hover:translate-x-1 transition"
              />
            </a>

            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-3 px-7 py-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-cyan-400/50 transition duration-300"
            >
              <Download size={18} />
              Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 mt-10">
            <span className="text-sm text-slate-500">
              Follow me:
            </span>

            <a
              href="https://github.com/parmeshwar847"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-400 hover:-translate-y-1 transition"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-400 hover:-translate-y-1 transition"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href="mailto:your-email@example.com"
              aria-label="Email"
              className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-400 hover:-translate-y-1 transition"
            >
              <Mail size={20} />
            </a>
          </div>
        </motion.div>

        {/* Right Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center items-center"
        >
          {/* Background Glow */}
          <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-blue-500/30 blur-[100px] rounded-full" />

          {/* Floating Photo Card */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative w-full max-w-md"
          >
            <div className="relative p-2 rounded-[2rem] bg-gradient-to-br from-blue-500 via-cyan-400 to-blue-700 shadow-2xl shadow-blue-500/30">

              {/* Photo Container */}
              <div className="relative overflow-hidden rounded-[1.7rem] bg-[#0B1728] aspect-[4/5]">

                <img
                  src="/profile.png"
                  alt="Parmeshwar Agarkar - Full Stack Developer"
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#07111F] via-transparent to-transparent" />

                {/* Name on Photo */}
                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <div className="flex items-center gap-2 text-cyan-300 text-sm mb-2">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Available for Opportunities
                  </div>

                  <h2 className="text-3xl font-bold text-white">
                    Parmeshwar Agarkar
                  </h2>

                  <p className="text-slate-300 mt-2">
                    Full Stack MERN Developer
                  </p>
                </div>
              </div>
            </div>

            {/* Floating React Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-8 top-16 glass px-5 py-3 rounded-xl border border-cyan-400/30 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <Code2 className="text-cyan-400" size={20} />
                <span className="text-white font-semibold text-sm">
                  React.js
                </span>
              </div>
            </motion.div>

            {/* Floating Node Badge */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-7 bottom-28 glass px-5 py-3 rounded-xl border border-blue-400/30 shadow-xl"
            >
              <div className="flex items-center gap-2">
                <Code2 className="text-blue-400" size={20} />
                <span className="text-white font-semibold text-sm">
                  Node.js
                </span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
