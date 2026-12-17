
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Code2, BriefcaseBusiness } from "lucide-react";

const About = () => {
  const details = [
    {
      icon: <GraduationCap size={22} />,
      title: "Education",
      value: "BCA - SPPU",
    },
    {
      icon: <MapPin size={22} />,
      title: "Location",
      value: "Beed, Maharashtra",
    },
    {
      icon: <Code2 size={22} />,
      title: "Specialization",
      value: "MERN Stack",
    },
    {
      icon: <BriefcaseBusiness size={22} />,
      title: "Experience",
      value: "Fresher",
    },
  ];

  return (
    <section id="about" className="py-24 px-5">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm">
            Get To Know Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            About <span className="gradient-text">Me</span>
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            A passionate developer focused on building modern
            and meaningful digital experiences.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass p-8 md:p-10 rounded-3xl border border-white/10"
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              Turning Ideas Into Reality
            </h3>

            <p className="text-slate-400 leading-8 mb-5">
              Hello! I'm Parmeshwar Agarkar, a passionate
              Full Stack MERN Developer from Beed, Maharashtra.
              I have completed my Bachelor of Computer Applications
              from Savitribai Phule Pune University.
            </p>

            <p className="text-slate-400 leading-8 mb-5">
              I have completed UI Full Stack Web Development
              training from Naresh IT, where I learned HTML,
              CSS, JavaScript, React.js, Node.js, Express.js
              and MongoDB.
            </p>

            <p className="text-slate-400 leading-8">
              I enjoy developing responsive web applications,
              learning new technologies and solving real-world
              problems through clean and efficient code.
            </p>

            <div className="flex flex-wrap gap-3 mt-8">
              {["Quick Learner", "Problem Solver", "Team Player"].map(
                (item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 text-cyan-300 text-sm"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5">
            {details.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass rounded-2xl p-7 border border-white/10 hover:border-cyan-400/40 transition"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/15 text-cyan-400 flex items-center justify-center mb-5">
                  {item.icon}
                </div>

                <p className="text-slate-400 text-sm">{item.title}</p>
                <h4 className="text-white font-bold text-lg mt-2">
                  {item.value}
                </h4>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
