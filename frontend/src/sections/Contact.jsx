
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  User,
  MessageSquare,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import axios from "axios";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      setStatus({
        type: "error",
        message: "Please fill in all fields.",
      });
      return;
    }

    try {
      setLoading(true);

      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:5000";

      const response = await axios.post(
        `${API_URL}/api/contact`,
        formData
      );

      setStatus({
        type: "success",
        message: response.data.message || "Message sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.response?.data?.message ||
          "Unable to send message. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-5 overflow-hidden"
    >
      <div className="absolute top-10 right-0 w-80 h-80 bg-cyan-500/10 blur-[130px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cyan-400 text-sm font-semibold tracking-[4px] uppercase">
            Get In Touch
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">
            Let's Work <span className="gradient-text">Together</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Have a project idea or an opportunity? Feel free to contact me.
            I'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="glass border border-white/10 rounded-3xl p-7 h-full">
              <h3 className="text-2xl font-bold text-white mb-3">
                Let's Connect
              </h3>

              <p className="text-gray-400 text-sm leading-7 mb-9">
                I'm currently looking for opportunities as a Full Stack
                MERN Developer. Let's connect and create something amazing.
              </p>

              <div className="space-y-7">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                    <Mail className="text-cyan-400" size={21} />
                  </div>

                  <div>
                    <p className="text-gray-500 text-xs mb-1">Email</p>
                    <a
                      href="mailto:parmeshwaragarkar847@gmail.com"
                      className="text-white text-sm hover:text-cyan-400 transition"
                    >
                      parmeshwaragarkar847@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                    <MapPin className="text-purple-400" size={21} />
                  </div>

                  <div>
                    <p className="text-gray-500 text-xs mb-1">Location</p>
                    <p className="text-white text-sm">
                      Beed, Maharashtra, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <p className="text-white font-semibold mb-4">
                  Follow Me
                </p>

                <div className="flex gap-3">
                  <a
                    href="https://github.com/parmeshwar847"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400 transition"
                  >
                    <FaGithub size={20} />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/parmeshwar-agarkar4232/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-cyan-400 hover:border-cyan-400 transition"
                  >
                    <FaLinkedin size={20} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="glass border border-white/10 rounded-3xl p-6 md:p-9"
            >
              <h3 className="text-2xl font-bold text-white mb-7">
                Send Me a Message
              </h3>

              {status.message && (
                <div
                  className={`flex items-center gap-3 p-4 rounded-xl mb-6 text-sm ${
                    status.type === "success"
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "bg-red-500/10 text-red-400 border border-red-500/20"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle size={19} />
                  ) : (
                    <AlertCircle size={19} />
                  )}
                  {status.message}
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-gray-300 text-sm mb-2">
                    Your Name
                  </label>

                  <div className="relative">
                    <User
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    />

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      maxLength={60}
                      required
                      className="w-full bg-[#080f1e] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-gray-600 outline-none focus:border-cyan-400 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 text-sm mb-2">
                    Your Email
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                    />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      maxLength={254}
                      required
                      className="w-full bg-[#080f1e] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-gray-600 outline-none focus:border-cyan-400 transition"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <label className="block text-gray-300 text-sm mb-2">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter message subject"
                  maxLength={120}
                  required
                  className="w-full bg-[#080f1e] border border-white/10 rounded-xl py-3.5 px-4 text-white placeholder-gray-600 outline-none focus:border-cyan-400 transition"
                />
              </div>

              <div className="mt-5">
                <label className="block text-gray-300 text-sm mb-2">
                  Your Message
                </label>

                <div className="relative">
                  <MessageSquare
                    size={18}
                    className="absolute left-4 top-4 text-gray-500"
                  />

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    rows="5"
                    maxLength={2000}
                    required
                    className="w-full bg-[#080f1e] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-gray-600 outline-none focus:border-cyan-400 transition resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-7 w-full md:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-1 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
