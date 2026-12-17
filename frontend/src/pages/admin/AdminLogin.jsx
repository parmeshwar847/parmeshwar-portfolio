
import { useState } from "react";
import { motion } from "framer-motion";
import { LockKeyhole, Mail, Eye, EyeOff, ShieldCheck, ArrowRight } from "lucide-react";
import { FaCode } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      const API_URL =
        import.meta.env.VITE_API_URL || "http://localhost:5000";

      const response = await axios.post(
        `${API_URL}/api/admin/login`,
        formData
      );

      if (response.data.success) {
        localStorage.setItem("adminToken", response.data.token);
        localStorage.setItem(
          "adminData",
          JSON.stringify(response.data.admin)
        );

        toast.success("Login successful!");

        navigate("/admin/dashboard");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login failed. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050b18] flex items-center justify-center px-4 py-12 relative overflow-hidden">

      {/* Background Effects */}
      <div className="absolute top-[-150px] left-[-100px] w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-150px] right-[-100px] w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20 mb-5">
            <FaCode className="text-white text-3xl" />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Parmeshwar<span className="text-cyan-400">.</span>
          </h1>

          <p className="text-gray-400 mt-2">
            Portfolio Admin Panel
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-[#0d1729]/90 border border-white/10 rounded-3xl p-7 sm:p-9 shadow-2xl backdrop-blur-xl">

          <div className="mb-8">
            <div className="flex items-center gap-2 text-cyan-400 mb-3">
              <ShieldCheck size={20} />
              <span className="text-sm font-semibold">
                SECURE ADMIN ACCESS
              </span>
            </div>

            <h2 className="text-2xl font-bold text-white">
              Welcome Back!
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Sign in to manage your portfolio.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="text-sm text-gray-300 mb-2 block">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your admin email"
                  autoComplete="username"
                  className="w-full bg-[#07101f] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-gray-600 outline-none focus:border-cyan-400 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm text-gray-300 mb-2 block">
                Password
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full bg-[#07101f] border border-white/10 rounded-xl py-3.5 pl-12 pr-12 text-white placeholder-gray-600 outline-none focus:border-cyan-400 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-cyan-400"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-500/20 transition duration-300"
            >
              {loading ? "Signing In..." : "Sign In to Dashboard"}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          <div className="mt-7 pt-6 border-t border-white/10 text-center">
            <p className="text-gray-500 text-xs flex items-center justify-center gap-2">
              <LockKeyhole size={13} />
              Protected Admin Authentication
            </p>
          </div>
        </div>

        <p className="text-center text-gray-600 text-sm mt-7">
          © {new Date().getFullYear()} Parmeshwar. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
