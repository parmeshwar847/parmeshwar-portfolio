
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaCode,
  FaWind,
} from "react-icons/fa";

const skills = [
  { name: "HTML5", icon: FaHtml5, level: "Advanced" },
  { name: "CSS3", icon: FaCss3Alt, level: "Advanced" },
  { name: "JavaScript", icon: FaJs, level: "Intermediate" },
  { name: "React.js", icon: FaReact, level: "Intermediate" },
  { name: "Node.js", icon: FaNodeJs, level: "Intermediate" },
  { name: "Express.js", icon: FaCode, level: "Intermediate" },
  { name: "MongoDB", icon: FaDatabase, level: "Intermediate" },
  { name: "MySQL", icon: FaDatabase, level: "Intermediate" },
  { name: "Tailwind CSS", icon: FaWind, level: "Intermediate" },
  { name: "Git", icon: FaGitAlt, level: "Intermediate" },
  { name: "GitHub", icon: FaGithub, level: "Intermediate" },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-5">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 uppercase tracking-widest text-sm font-semibold">
            My Technical Skills
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            My <span className="gradient-text">Skills</span>
          </h2>

          <p className="text-slate-400 mt-5">
            Technologies and tools I use to build web applications.
          </p>
        </motion.div>

        {/* Skills Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="glass p-6 rounded-2xl border border-white/10 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/10 transition group"
              >
                <div className="text-4xl text-cyan-400 mb-5 group-hover:scale-110 transition-transform">
                  <Icon />
                </div>

                <h3 className="text-white font-bold text-lg">
                  {skill.name}
                </h3>

                <p className="text-slate-500 text-sm mt-2">
                  {skill.level}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
