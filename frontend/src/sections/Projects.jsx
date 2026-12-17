
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Projects from Backend
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/projects`);

        if (response.data.success) {
          setProjects(response.data.projects || []);
        }
      } catch (err) {
        console.error("Projects Fetch Error:", err);
        setError("Unable to load projects. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="projects" className="py-20 px-5">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <p className="text-cyan-400 uppercase tracking-widest text-sm font-semibold">
            My Recent Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>

          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Some of the projects I've built while learning and
            developing my full-stack development skills.
          </p>
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-16">
            <div className="w-10 h-10 border-4 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin mx-auto" />
            <p className="text-slate-400 mt-4">Loading projects...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="text-center text-red-400 py-10">{error}</p>
        )}

        {/* Empty Projects */}
        {!loading && !error && projects.length === 0 && (
          <p className="text-center text-slate-400 py-10">
            No projects available yet.
          </p>
        )}

        {/* Project Cards */}
        {!loading && !error && projects.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group glass rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-400/40 transition duration-300"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden bg-[#101F35]">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-cyan-400 text-5xl font-bold">
                      {project.title?.charAt(0) || "P"}
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#07111F] via-transparent to-transparent pointer-events-none" />

                  <span className="absolute top-4 left-4 text-4xl font-extrabold text-white/20">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-blue-500/20 border border-cyan-400/30 text-cyan-300 text-xs backdrop-blur-md">
                    {project.category || "Full Stack Development"}
                  </span>
                </div>

                {/* Project Details */}
                <div className="p-5 md:p-6">
                  <div className="flex justify-between items-start gap-3">
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition">
                      {project.title}
                    </h3>

                    <ArrowUpRight
                      className="text-slate-500 group-hover:text-cyan-400 transition shrink-0"
                      size={22}
                    />
                  </div>

                  <p className="text-slate-400 leading-6 mt-3 text-sm">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mt-5">
                    {(project.technologies || []).map((tech, techIndex) => (
                      <span
                        key={`${tech}-${techIndex}`}
                        className="px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-400/20 text-cyan-300 text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-wrap gap-3 mt-6">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/15 text-white text-sm hover:bg-white/10 hover:border-cyan-400/50 transition"
                      >
                        <FaGithub size={16} />
                        GitHub
                      </a>
                    )}

                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-cyan-500/20 transition"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
