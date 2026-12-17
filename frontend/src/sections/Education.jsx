
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  MapPin,
  Award,
} from "lucide-react";

const education = [
  {
    title: "Higher Secondary Certificate (12th)",
    institute: "Maharashtra State Board",
    location: "Maharashtra, India",
    type: "Higher Secondary",
    icon: GraduationCap,
    description:
      "Completed my higher secondary education and developed an interest in computer science and technology.",
    color: "from-purple-500 to-pink-400",
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    institute: "Savitribai Phule Pune University (SPPU)",
    location: "Maharashtra, India",
    type: "Graduation",
    icon: GraduationCap,
    description:
      "Completed my BCA with a focus on computer applications, programming fundamentals, databases, and software development.",
    color: "from-purple-500 to-pink-400",
  },
  {
    title: "UI Full Stack Web Development",
    institute: "Naresh IT",
    location: "Hyderabad, India",
    type: "Professional Training",
    icon: Code2,
    description:
      "Completed practical training in HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, and MySQL.",
    color: "from-purple-500 to-pink-400",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-5 relative overflow-hidden"
    >
      <div className="absolute top-20 left-0 w-72 h-72 bg-blue-600/10 blur-[120px] rounded-full" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 text-sm font-semibold tracking-[4px] uppercase">
            My Journey
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">
            Education & <span className="gradient-text">Training</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            My educational background and technical learning journey.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500" />

          <div className="space-y-12">
            {education.map((item, index) => {
              const Icon = item.icon;
              const isRight = index % 2 === 0;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.2,
                  }}
                  className={`relative flex ${
                    isRight ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#0b1224] border border-cyan-400 flex items-center justify-center z-10 shadow-lg shadow-cyan-500/20">
                    <Icon className="text-cyan-400" size={20} />
                  </div>

                  <motion.div
                    whileHover={{ y: -6, scale: 1.01 }}
                    className={`ml-16 md:ml-0 w-full md:w-[45%] glass border border-white/10 rounded-2xl p-6 hover:border-cyan-400/50 transition-all duration-300 ${
                      isRight ? "md:mr-auto" : "md:ml-auto"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${item.color} text-white`}
                      >
                        {item.type}
                      </span>

                      <Award size={19} className="text-cyan-400" />
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3">
                      {item.title}
                    </h3>

                    <h4 className="text-cyan-400 font-medium mb-4">
                      {item.institute}
                    </h4>

                    <p className="text-gray-400 text-sm leading-7 mb-5">
                      {item.description}
                    </p>

                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <MapPin size={16} className="text-cyan-400" />
                      {item.location}
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
