
import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Smartphone,
} from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Frontend Development",
    description:
      "Building modern, responsive and attractive user interfaces using React.js, JavaScript and Tailwind CSS.",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Creating REST APIs, server-side logic and secure authentication using Node.js and Express.js.",
  },
  {
    icon: Database,
    title: "Database Management",
    description:
      "Working with MongoDB and MySQL to store, manage and retrieve application data.",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    description:
      "Developing mobile-friendly websites that provide a smooth experience across different devices.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 px-5">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-widest text-sm font-semibold">
            What I Can Do
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            My <span className="gradient-text">Services</span>
          </h2>

          <p className="text-slate-400 mt-5">
            Development solutions focused on quality and user experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass p-8 rounded-3xl border border-white/10 hover:border-cyan-400/40 transition group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center text-white mb-7 group-hover:scale-110 transition">
                  <Icon size={27} />
                </div>

                <h3 className="text-xl font-bold text-white mb-4">
                  {service.title}
                </h3>

                <p className="text-slate-400 leading-7 text-sm">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;
