
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";

import {
  LayoutDashboard,
  FolderKanban,
  MessageSquare,
  UserRound,
  LogOut,
  Menu,
  X,
  Bell,
  ArrowUpRight,
  Code2,
  Eye,
  Plus,
  ExternalLink,
  Trash2,
  RefreshCw,
  Mail,
  Calendar,
  Search,
  Pencil,
  Globe,
  Save,
  XCircle,
  LockKeyhole,
  Eye as EyeIcon,
  EyeOff,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const emptyProject = {
  title: "",
  description: "",
  image: "",
  technologies: "",
  liveLink: "",
  githubLink: "",
  category: "Full Stack",
  featured: false,
};

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [messages, setMessages] = useState([]);
  const [projects, setProjects] = useState([]);

  const [loading, setLoading] = useState(false);
  const [projectsLoading, setProjectsLoading] = useState(false);

  const [deletingId, setDeletingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [savingProject, setSavingProject] = useState(false);
  const [projectForm, setProjectForm] = useState(emptyProject);

  // Admin Profile State
  const [adminData, setAdminData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("adminData") || "{}");
    } catch {
      return {};
    }
  });

  const [profileForm, setProfileForm] = useState({
    username: "",
    email: "",
    currentPassword: "",
    newPassword: "",
  });

  const [profileLoading, setProfileLoading] = useState(false);
  const [profileSaving, setProfileSaving] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const adminToken = localStorage.getItem("adminToken");

  const authHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
  });

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    navigate("/admin/login");
  };

  // Fetch Profile
  const fetchProfile = useCallback(async () => {
    try {
      setProfileLoading(true);

      const response = await axios.get(
        `${API_URL}/api/admin/profile`,
        { headers: authHeaders() }
      );

      if (response.data.success) {
        const admin = response.data.admin;

        setAdminData(admin);
        localStorage.setItem("adminData", JSON.stringify(admin));

        setProfileForm((prev) => ({
          ...prev,
          username: admin.username || "",
          email: admin.email || "",
        }));
      }
    } catch (error) {
      console.error("Fetch Profile Error:", error);

      if (error.response?.status === 401) {
        toast.error("Session expired. Please login again.");
        handleLogout();
        return;
      }

      toast.error(
        error.response?.data?.message || "Unable to load profile."
      );
    } finally {
      setProfileLoading(false);
    }
  }, [navigate]);

  // Handle Profile Input
  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfileForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update Profile
  const handleProfileSubmit = async (e) => {
    e.preventDefault();

    const username = profileForm.username.trim();
    const email = profileForm.email.trim();

    if (username.length < 3 || username.length > 40) {
      toast.error("Username must be between 3 and 40 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!profileForm.currentPassword) {
      toast.error("Please enter your current password.");
      return;
    }

    if (
      profileForm.newPassword &&
      profileForm.newPassword.length < 8
    ) {
      toast.error("New password must contain at least 8 characters.");
      return;
    }

    const profileData = {
      username,
      email,
      currentPassword: profileForm.currentPassword,
      newPassword: profileForm.newPassword,
    };

    try {
      setProfileSaving(true);

      const response = await axios.put(
        `${API_URL}/api/admin/profile`,
        profileData,
        { headers: authHeaders() }
      );

      if (response.data.success) {
        const updatedAdmin = response.data.admin;

        setAdminData(updatedAdmin);
        localStorage.setItem(
          "adminData",
          JSON.stringify(updatedAdmin)
        );

        setProfileForm({
          username: updatedAdmin.username || "",
          email: updatedAdmin.email || "",
          currentPassword: "",
          newPassword: "",
        });

        toast.success("Profile updated successfully!");

        if (profileData.newPassword) {
          toast.info("Please login again using your new password.");
        }
      }
    } catch (error) {
      console.error("Update Profile Error:", error);

      if (error.response?.status === 401) {
        toast.error(
          error.response?.data?.message ||
          "Session expired. Please login again."
        );

        if (error.response?.data?.message?.includes("token")) {
          handleLogout();
        }

        return;
      }

      toast.error(
        error.response?.data?.message || "Unable to update profile."
      );
    } finally {
      setProfileSaving(false);
    }
  };

  // Fetch Messages
  const fetchMessages = useCallback(async () => {
    const token = localStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin/login");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.get(
        `${API_URL}/api/admin/messages`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setMessages(response.data.messages || []);
      }
    } catch (error) {
      console.error("Fetch Messages Error:", error);

      if (error.response?.status === 401) {
        toast.error("Session expired. Please login again.");
        handleLogout();
        return;
      }

      toast.error(
        error.response?.data?.message || "Unable to load messages."
      );
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // Fetch Projects
  const fetchProjects = useCallback(async () => {
    try {
      setProjectsLoading(true);

      const response = await axios.get(
        `${API_URL}/api/projects`
      );

      if (response.data.success) {
        setProjects(response.data.projects || []);
      }
    } catch (error) {
      console.error("Fetch Projects Error:", error);
      toast.error("Unable to load projects.");
    } finally {
      setProjectsLoading(false);
    }
  }, []);

  // Initial Load
  useEffect(() => {
    if (!adminToken) {
      navigate("/admin/login");
      return;
    }

    fetchMessages();
    fetchProjects();
    fetchProfile();
  }, [
    adminToken,
    navigate,
    fetchMessages,
    fetchProjects,
    fetchProfile,
  ]);

  // Delete Message
  const handleDeleteMessage = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const response = await axios.delete(
        `${API_URL}/api/admin/messages/${id}`,
        { headers: authHeaders() }
      );

      if (response.data.success) {
        setMessages((prev) =>
          prev.filter((message) => message._id !== id)
        );

        toast.success("Message deleted successfully!");
      }
    } catch (error) {
      console.error("Delete Message Error:", error);

      toast.error(
        error.response?.data?.message || "Failed to delete message."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Open Add Project Form
  const openAddProject = () => {
    setEditingId(null);
    setProjectForm(emptyProject);
    setShowProjectForm(true);
  };

  // Open Edit Project Form
  const openEditProject = (project) => {
    setEditingId(project._id);

    setProjectForm({
      title: project.title || "",
      description: project.description || "",
      image: project.image || "",
      technologies: (project.technologies || []).join(", "),
      liveLink: project.liveLink || "",
      githubLink: project.githubLink || "",
      category: project.category || "Full Stack",
      featured: project.featured || false,
    });

    setShowProjectForm(true);
  };

  // Handle Project Form
  const handleProjectChange = (e) => {
    const { name, value, type, checked } = e.target;

    setProjectForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Add / Update Project
  const handleProjectSubmit = async (e) => {
    e.preventDefault();

    if (!projectForm.title.trim()) {
      toast.error("Please enter project title.");
      return;
    }

    if (!projectForm.description.trim()) {
      toast.error("Please enter project description.");
      return;
    }

    const projectData = {
      ...projectForm,
      technologies: projectForm.technologies
        .split(",")
        .map((tech) => tech.trim())
        .filter(Boolean),
    };

    try {
      setSavingProject(true);

      let response;

      if (editingId) {
        response = await axios.put(
          `${API_URL}/api/projects/${editingId}`,
          projectData,
          { headers: authHeaders() }
        );
      } else {
        response = await axios.post(
          `${API_URL}/api/projects`,
          projectData,
          { headers: authHeaders() }
        );
      }

      if (response.data.success) {
        toast.success(
          editingId
            ? "Project updated successfully!"
            : "Project added successfully!"
        );

        setShowProjectForm(false);
        setEditingId(null);
        setProjectForm(emptyProject);

        await fetchProjects();
      }
    } catch (error) {
      console.error("Save Project Error:", error);

      if (error.response?.status === 401) {
        toast.error("Session expired. Please login again.");
        handleLogout();
        return;
      }

      toast.error(
        error.response?.data?.message || "Unable to save project."
      );
    } finally {
      setSavingProject(false);
    }
  };

  // Delete Project
  const handleDeleteProject = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const response = await axios.delete(
        `${API_URL}/api/projects/${id}`,
        { headers: authHeaders() }
      );

      if (response.data.success) {
        setProjects((prev) =>
          prev.filter((project) => project._id !== id)
        );

        toast.success("Project deleted successfully!");
      }
    } catch (error) {
      console.error("Delete Project Error:", error);

      if (error.response?.status === 401) {
        toast.error("Session expired. Please login again.");
        handleLogout();
        return;
      }

      toast.error(
        error.response?.data?.message || "Failed to delete project."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Menu Items
  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Projects", icon: FolderKanban },
    { name: "Messages", icon: MessageSquare },
    { name: "Profile", icon: UserRound },
  ];

  // Date Formatter
  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Filter Messages
  const filteredMessages = messages.filter((message) => {
    const search = searchTerm.toLowerCase();

    return (
      message.name?.toLowerCase().includes(search) ||
      message.email?.toLowerCase().includes(search) ||
      message.subject?.toLowerCase().includes(search)
    );
  });

  // Filter Projects
  const filteredProjects = projects.filter((project) => {
    const search = searchTerm.toLowerCase();

    return (
      project.title?.toLowerCase().includes(search) ||
      project.category?.toLowerCase().includes(search) ||
      project.technologies?.some((tech) =>
        tech.toLowerCase().includes(search)
      )
    );
  });

  // Stats
  const stats = [
    {
      title: "Total Projects",
      value: projects.length,
      description: "Projects stored in MongoDB",
      icon: FolderKanban,
      color: "blue",
    },
    {
      title: "Total Messages",
      value: messages.length,
      description: "Messages stored in MongoDB",
      icon: MessageSquare,
      color: "purple",
    },
    {
      title: "Portfolio Views",
      value: "—",
      description: "Analytics coming soon",
      icon: Eye,
      color: "cyan",
    },
  ];

  const colorStyles = {
    blue: "bg-blue-500/10 text-blue-400",
    purple: "bg-purple-500/10 text-purple-400",
    cyan: "bg-cyan-500/10 text-cyan-400",
  };

  // Messages Section
  const renderMessages = () => (
    <div className="bg-[#101d32] border border-white/10 rounded-2xl p-5 md:p-7">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
        <div>
          <h2 className="text-xl font-bold text-white">Contact Messages</h2>
          <p className="text-sm text-gray-400 mt-1">
            Messages received through your portfolio.
          </p>
        </div>

        <button
          onClick={fetchMessages}
          disabled={loading}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm transition"
        >
          <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      <div className="relative mb-6">
        <Search
          size={19}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
        />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name, email or subject..."
          className="w-full bg-[#07101f] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 outline-none focus:border-cyan-400 transition"
        />
      </div>

      {loading ? (
        <div className="py-16 text-center">
          <RefreshCw className="animate-spin mx-auto text-cyan-400" size={32} />
          <p className="text-gray-400 mt-4">Loading messages...</p>
        </div>
      ) : filteredMessages.length === 0 ? (
        <div className="py-16 text-center border border-dashed border-white/10 rounded-xl">
          <MessageSquare size={38} className="mx-auto text-gray-600 mb-4" />
          <h3 className="text-white font-semibold">
            {messages.length === 0 ? "No Messages Yet" : "No Matching Messages"}
          </h3>
          <p className="text-gray-500 text-sm mt-2">
            {messages.length === 0
              ? "Contact form messages will appear here."
              : "Try searching with another keyword."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMessages.map((message, index) => (
            <motion.div
              key={message._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-[#0b1729] border border-white/10 rounded-xl p-5 hover:border-cyan-400/30 transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-white font-semibold text-lg">
                    {message.name}
                  </h3>

                  <div className="flex flex-wrap items-center gap-2 mt-2 text-sm text-gray-400">
                    <Mail size={15} className="text-cyan-400" />
                    <a
                      href={`mailto:${message.email}`}
                      className="hover:text-cyan-400 break-all"
                    >
                      {message.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-500 mt-3">
                    <Calendar size={14} />
                    {formatDate(message.createdAt)}
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteMessage(message._id)}
                  disabled={deletingId === message._id}
                  className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 disabled:opacity-50 transition text-sm"
                >
                  <Trash2 size={16} />
                  {deletingId === message._id ? "Deleting..." : "Delete"}
                </button>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10">
                <p className="text-sm text-cyan-400 font-medium mb-2">
                  {message.subject}
                </p>
                <p className="text-gray-300 text-sm leading-7 whitespace-pre-wrap break-words">
                  {message.message}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-500 mt-6">
        Showing {filteredMessages.length} of {messages.length} messages
      </p>
    </div>
  );

  // Project Form
  const renderProjectForm = () => (
    <div className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 25, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="w-full max-w-2xl bg-[#101d32] border border-white/10 rounded-2xl p-5 md:p-7 my-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white">
              {editingId ? "Edit Project" : "Add New Project"}
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Enter your project details below.
            </p>
          </div>

          <button
            onClick={() => setShowProjectForm(false)}
            className="text-gray-400 hover:text-white"
            aria-label="Close project form"
          >
            <XCircle size={25} />
          </button>
        </div>

        <form onSubmit={handleProjectSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Project Title *
            </label>
            <input
              name="title"
              value={projectForm.title}
              onChange={handleProjectChange}
              placeholder="E-Commerce Website"
              required
              maxLength={100}
              className="w-full bg-[#07101f] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={projectForm.description}
              onChange={handleProjectChange}
              placeholder="Describe your project..."
              required
              maxLength={2000}
              rows={4}
              className="w-full bg-[#07101f] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-cyan-400 resize-y"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Project Image URL
            </label>
            <input
              name="image"
              value={projectForm.image}
              onChange={handleProjectChange}
              placeholder="/projects/ecommerce.png"
              className="w-full bg-[#07101f] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-cyan-400"
            />
            <p className="text-xs text-gray-500 mt-1">
              Example: /projects/ecommerce.png
            </p>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Technologies
            </label>
            <input
              name="technologies"
              value={projectForm.technologies}
              onChange={handleProjectChange}
              placeholder="React, Node.js, MongoDB"
              className="w-full bg-[#07101f] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-cyan-400"
            />
            <p className="text-xs text-gray-500 mt-1">
              Separate technologies using commas.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Live Demo Link
              </label>
              <input
                name="liveLink"
                type="url"
                value={projectForm.liveLink}
                onChange={handleProjectChange}
                placeholder="https://example.com"
                className="w-full bg-[#07101f] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                GitHub Link
              </label>
              <input
                name="githubLink"
                type="url"
                value={projectForm.githubLink}
                onChange={handleProjectChange}
                placeholder="https://github.com/..."
                className="w-full bg-[#07101f] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Project Category
            </label>
            <select
              name="category"
              value={projectForm.category}
              onChange={handleProjectChange}
              className="w-full bg-[#07101f] border border-white/10 rounded-xl p-3 text-white outline-none focus:border-cyan-400"
            >
              <option value="Full Stack">Full Stack</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <label className="flex items-center gap-3 text-sm text-gray-300 cursor-pointer">
            <input
              type="checkbox"
              name="featured"
              checked={projectForm.featured}
              onChange={handleProjectChange}
              className="w-4 h-4 accent-cyan-400"
            />
            Mark as Featured Project
          </label>

          <div className="flex flex-col sm:flex-row gap-3 pt-3">
            <button
              type="submit"
              disabled={savingProject}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition"
            >
              {savingProject ? (
                <RefreshCw size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}
              {savingProject
                ? "Saving..."
                : editingId
                ? "Update Project"
                : "Save Project"}
            </button>

            <button
              type="button"
              onClick={() => setShowProjectForm(false)}
              className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );

  // Projects Section
  const renderProjects = () => (
    <div className="bg-[#101d32] border border-white/10 rounded-2xl p-5 md:p-7">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
        <div>
          <h2 className="text-xl font-bold text-white">Manage Projects</h2>
          <p className="text-sm text-gray-400 mt-1">
            Add, edit and manage your portfolio projects.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={fetchProjects}
            disabled={projectsLoading}
            className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-sm transition"
          >
            <RefreshCw
              size={17}
              className={projectsLoading ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            onClick={openAddProject}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition"
          >
            <Plus size={18} />
            Add Project
          </button>
        </div>
      </div>

      <div className="relative mb-6">
        <Search
          size={19}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
        />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search projects or technologies..."
          className="w-full bg-[#07101f] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-500 outline-none focus:border-cyan-400 transition"
        />
      </div>

      {projectsLoading ? (
        <div className="py-16 text-center">
          <RefreshCw className="animate-spin mx-auto text-cyan-400" size={32} />
          <p className="text-gray-400 mt-4">Loading projects...</p>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="py-16 text-center border border-dashed border-white/10 rounded-xl">
          <FolderKanban size={42} className="mx-auto text-gray-600 mb-4" />
          <h3 className="text-white font-semibold">
            {projects.length === 0 ? "No Projects Yet" : "No Matching Projects"}
          </h3>
          <p className="text-gray-500 text-sm mt-2">
            {projects.length === 0
              ? "Add your first project to get started."
              : "Try another search keyword."}
          </p>

          {projects.length === 0 && (
            <button
              onClick={openAddProject}
              className="mt-5 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition"
            >
              <Plus size={17} className="inline mr-2" />
              Add Your First Project
            </button>
          )}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-[#0b1729] border border-white/10 rounded-xl overflow-hidden hover:border-cyan-400/30 transition"
            >
              <div className="h-44 bg-[#07101f] overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <FolderKanban size={45} className="text-gray-600" />
                  </div>
                )}
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-white font-bold text-lg">
                      {project.title}
                    </h3>
                    <p className="text-xs text-cyan-400 mt-1">
                      {project.category}
                    </p>
                  </div>

                  {project.featured && (
                    <span className="text-xs bg-cyan-500/10 text-cyan-400 px-2 py-1 rounded-lg">
                      Featured
                    </span>
                  )}
                </div>

                <p className="text-sm text-gray-400 mt-3 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {(project.technologies || []).map((tech, i) => (
                    <span
                      key={`${tech}-${i}`}
                      className="text-xs px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 mt-5 pt-4 border-t border-white/10">
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-lg bg-white/5 text-gray-300 hover:text-cyan-400 transition"
                      title="Live Demo"
                    >
                      <Globe size={17} />
                    </a>
                  )}

                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-lg bg-white/5 text-gray-300 hover:text-cyan-400 transition"
                      title="GitHub"
                    >
                      <FaGithub size={17} />
                    </a>
                  )}

                  <button
                    onClick={() => openEditProject(project)}
                    className="ml-auto flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 text-sm transition"
                  >
                    <Pencil size={15} />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDeleteProject(project._id)}
                    disabled={deletingId === project._id}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 disabled:opacity-50 text-sm transition"
                  >
                    <Trash2 size={15} />
                    {deletingId === project._id ? "..." : "Delete"}
                  </button>
                </div>

                <p className="text-xs text-gray-600 mt-4">
                  Added: {formatDate(project.createdAt)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-500 mt-6">
        Showing {filteredProjects.length} of {projects.length} projects
      </p>
    </div>
  );

  // Profile Section
  const renderProfile = () => (
    <div className="space-y-6">
      <div className="bg-[#101d32] border border-white/10 rounded-2xl p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-2xl font-bold text-white">
            {(adminData.username || "A").charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              {adminData.username || "Admin"}
            </h2>
            <p className="text-gray-400 text-sm">{adminData.email}</p>
            <span className="inline-block mt-2 text-xs text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full">
              Administrator Account
            </span>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6">
          <h3 className="text-lg font-bold text-white">
            Profile Settings
          </h3>
          <p className="text-sm text-gray-400 mt-1 mb-6">
            Update your admin account information and password.
          </p>

          {profileLoading ? (
            <div className="py-10 text-center">
              <RefreshCw
                size={28}
                className="animate-spin mx-auto text-cyan-400"
              />
              <p className="text-gray-400 mt-3">Loading profile...</p>
            </div>
          ) : (
            <form onSubmit={handleProfileSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={profileForm.username}
                    onChange={handleProfileChange}
                    placeholder="Enter username"
                    minLength={3}
                    maxLength={40}
                    required
                    className="w-full bg-[#07101f] border border-white/10 rounded-xl p-3.5 text-white outline-none focus:border-cyan-400 transition"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={profileForm.email}
                    onChange={handleProfileChange}
                    placeholder="Enter email address"
                    required
                    className="w-full bg-[#07101f] border border-white/10 rounded-xl p-3.5 text-white outline-none focus:border-cyan-400 transition"
                  />
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <div className="flex items-center gap-2 mb-2">
                  <LockKeyhole size={18} className="text-cyan-400" />
                  <h4 className="text-white font-semibold">
                    Change Password
                  </h4>
                </div>

                <p className="text-xs text-gray-500 mb-5">
                  Current password is required to save profile changes.
                  Leave new password empty if you don't want to change it.
                </p>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm text-gray-300 mb-2">
                      Current Password *
                    </label>

                    <div className="relative">
                      <input
                        type={showCurrentPassword ? "text" : "password"}
                        name="currentPassword"
                        value={profileForm.currentPassword}
                        onChange={handleProfileChange}
                        placeholder="Enter current password"
                        required
                        className="w-full bg-[#07101f] border border-white/10 rounded-xl p-3.5 pr-12 text-white outline-none focus:border-cyan-400 transition"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowCurrentPassword((prev) => !prev)
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-400"
                        aria-label="Toggle current password visibility"
                      >
                        {showCurrentPassword ? (
                          <EyeOff size={19} />
                        ) : (
                          <EyeIcon size={19} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-300 mb-2">
                      New Password
                    </label>

                    <div className="relative">
                      <input
                        type={showNewPassword ? "text" : "password"}
                        name="newPassword"
                        value={profileForm.newPassword}
                        onChange={handleProfileChange}
                        placeholder="Enter new password"
                        minLength={8}
                        className="w-full bg-[#07101f] border border-white/10 rounded-xl p-3.5 pr-12 text-white outline-none focus:border-cyan-400 transition"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowNewPassword((prev) => !prev)
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-cyan-400"
                        aria-label="Toggle new password visibility"
                      >
                        {showNewPassword ? (
                          <EyeOff size={19} />
                        ) : (
                          <EyeIcon size={19} />
                        )}
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Minimum 8 characters.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <button
                  type="submit"
                  disabled={profileSaving}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 disabled:opacity-50 text-white font-semibold transition"
                >
                  {profileSaving ? (
                    <RefreshCw size={18} className="animate-spin" />
                  ) : (
                    <Save size={18} />
                  )}
                  {profileSaving ? "Saving Profile..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setProfileForm((prev) => ({
                      ...prev,
                      username: adminData.username || "",
                      email: adminData.email || "",
                      currentPassword: "",
                      newPassword: "",
                    }));
                  }}
                  className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 transition"
                >
                  Reset
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <div className="bg-blue-500/5 border border-blue-400/10 rounded-2xl p-5">
        <div className="flex gap-3">
          <LockKeyhole size={20} className="text-cyan-400 shrink-0" />
          <div>
            <h4 className="text-white font-semibold text-sm">
              Account Security
            </h4>
            <p className="text-gray-400 text-xs leading-6 mt-1">
              Never share your admin password with anyone. After changing
              your password, log out and log in again with your new password.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  // Main Content
  const renderContent = () => {
    if (activeMenu === "Messages") return renderMessages();
    if (activeMenu === "Projects") return renderProjects();
    if (activeMenu === "Profile") return renderProfile();

    return (
      <>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#101d32] border border-white/10 rounded-2xl p-6 hover:border-cyan-400/40 transition"
              >
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorStyles[stat.color]}`}>
                    <Icon size={23} />
                  </div>
                  <ArrowUpRight className="text-gray-500" size={20} />
                </div>

                <h3 className="text-gray-400 text-sm mt-5">
                  {stat.title}
                </h3>
                <p className="text-3xl font-bold text-white mt-2">
                  {stat.value}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-7 bg-gradient-to-r from-blue-600/20 to-cyan-500/10 border border-blue-400/20 rounded-2xl p-7">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div>
              <p className="text-cyan-400 text-sm font-medium">
                ADMIN CONTROL CENTER
              </p>
              <h2 className="text-2xl font-bold text-white mt-2">
                Welcome back, {adminData.username || "Admin"}!
              </h2>
              <p className="text-gray-400 mt-2">
                Manage your portfolio from one place.
              </p>
            </div>

            <button
              onClick={() => navigate("/")}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-cyan-500 text-[#07101f] font-semibold hover:bg-cyan-400 transition"
            >
              View Portfolio <ExternalLink size={17} />
            </button>
          </div>
        </div>

        <div className="mt-7 bg-[#101d32] border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-white">
                Recent Messages
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Latest messages from your visitors
              </p>
            </div>
            <Bell className="text-gray-400" size={20} />
          </div>

          {loading ? (
            <p className="text-gray-400 text-center py-8">
              Loading messages...
            </p>
          ) : messages.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-white/10 rounded-xl">
              <MessageSquare
                size={32}
                className="mx-auto text-gray-600 mb-3"
              />
              <p className="text-gray-300 font-medium">No messages yet</p>
              <p className="text-sm text-gray-500 mt-2">
                New contact messages will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.slice(0, 3).map((message) => (
                <div
                  key={message._id}
                  className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#0b1729] border border-white/5"
                >
                  <div className="min-w-0">
                    <p className="text-white font-medium truncate">
                      {message.name}
                    </p>
                    <p className="text-sm text-gray-500 truncate">
                      {message.subject}
                    </p>
                  </div>
                  <span className="text-xs text-gray-500 whitespace-nowrap">
                    {formatDate(message.createdAt)}
                  </span>
                </div>
              ))}

              <button
                onClick={() => setActiveMenu("Messages")}
                className="text-cyan-400 text-sm hover:text-cyan-300 mt-3"
              >
                View all messages →
              </button>
            </div>
          )}
        </div>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-[#07101f] text-white flex">
      {showProjectForm && renderProjectForm()}

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-[#0c192b] border-r border-white/10 flex flex-col transition-transform duration-300 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-20 px-6 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <Code2 size={22} />
            </div>
            <div>
              <h2 className="font-bold text-lg">
                Parmeshwar<span className="text-cyan-400">.</span>
              </h2>
              <p className="text-xs text-gray-500">Admin Panel</p>
            </div>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400"
            aria-label="Close sidebar"
          >
            <X />
          </button>
        </div>

        <div className="px-5 py-7">
          <p className="text-xs text-gray-500 font-semibold tracking-widest mb-4">
            MENU
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = activeMenu === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveMenu(item.name);
                    setSearchTerm("");
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                    active
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  <span className="font-medium text-sm">{item.name}</span>

                  {item.name === "Messages" && messages.length > 0 && (
                    <span className="ml-auto text-xs bg-cyan-500 text-[#07101f] px-2 py-0.5 rounded-full font-bold">
                      {messages.length}
                    </span>
                  )}

                  {item.name === "Projects" && projects.length > 0 && (
                    <span className="ml-auto text-xs bg-cyan-500 text-[#07101f] px-2 py-0.5 rounded-full font-bold">
                      {projects.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Admin Info */}
        <div className="mt-auto p-5 border-t border-white/10">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center font-bold">
              {(adminData.username || "A").charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">
                {adminData.username || "Admin"}
              </p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition"
          >
            <LogOut size={19} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <header className="h-20 px-5 md:px-8 flex items-center justify-between border-b border-white/10 bg-[#0c192b]/70">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-300"
              aria-label="Open sidebar"
            >
              <Menu size={24} />
            </button>

            <div>
              <h1 className="text-lg md:text-xl font-bold">
                {activeMenu}
              </h1>
              <p className="text-xs text-gray-500 hidden sm:block">
                Portfolio / {activeMenu}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="hidden sm:flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition"
            >
              <Eye size={18} /> View Site
            </button>

            <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-400/20 flex items-center justify-center text-cyan-400">
              <UserRound size={19} />
            </div>
          </div>
        </header>

        <section className="p-5 md:p-8 max-w-[1500px] mx-auto">
          <div className="mb-7">
            <p className="text-sm text-cyan-400 font-medium">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              }).toUpperCase()}
            </p>

            <h2 className="text-2xl md:text-3xl font-bold mt-2">
              {activeMenu === "Dashboard"
                ? "Dashboard Overview"
                : activeMenu}
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Manage and monitor your portfolio website.
            </p>
          </div>

          {renderContent()}
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
