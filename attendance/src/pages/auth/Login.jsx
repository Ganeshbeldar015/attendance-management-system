import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, LogIn, Leaf } from "lucide-react"; // Changed ShieldCheck to Leaf for that 'Fresh' vibe

import { loginUser } from "../../services/authService";
import { AuthContext } from "../../context/AuthContext";
import Loader from "../../components/Loader";

export default function Login() {
  const navigate = useNavigate();
  const { setUserData } = useContext(AuthContext);

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { user, role } = await loginUser(form.email, form.password);
      setUserData(user, role);

      if (role === "admin") navigate("/admin/dashboard");
      else if (role === "teacher") navigate("/teacher/dashboard");
      else navigate("/student/dashboard");
    } catch (err) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader text="Signing you in..." />;

  return (
    // Background updated to a softer grey to let the card stand out
    <div className="min-h-screen flex items-center justify-center bg-[#E5E7EB] px-4 font-sans">
      
      {/* Card Container with a Teal left border/sidebar accent like the mockup */}
      <div className="w-full max-w-4xl flex bg-white rounded-3xl shadow-2xl overflow-hidden min-h-[500px]">
        
        {/* Left Visual Sidebar (The "Energetic" Part) */}
        <div className="hidden md:flex w-1/3 bg-[#0D9488] items-center justify-center p-12 relative overflow-hidden">
            {/* Geometric pattern overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <div className="z-10 text-white text-center">
                <Leaf size={60} className="mx-auto mb-4" />
                <h2 className="text-2xl font-bold tracking-tight">ATTENDANCE FLOW</h2>
            </div>
        </div>

        {/* Right Form Side */}
        <div className="w-full md:w-2/3 p-8 md:p-16 space-y-8 flex flex-col justify-center">

          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold text-[#111827]">
              Welcome Back!
            </h1>
            <p className="text-lg text-gray-500">
              Please sign in to your account
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 text-red-700 text-sm p-4 rounded">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div className="space-y-1">
              <label className="text-sm font-semibold text-gray-700">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-12 py-3.5 text-sm outline-none transition-all focus:bg-white focus:ring-2 focus:ring-[#0D9488] focus:border-[#0D9488]"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-sm font-semibold text-gray-700">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-12 py-3.5 text-sm outline-none transition-all focus:bg-white focus:ring-2 focus:ring-[#0D9488] focus:border-[#0D9488]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300 text-[#0D9488] focus:ring-[#0D9488]" />
                Remember me
              </label>
              <Link to="/forgot-password" size={18} className="text-sm font-medium text-gray-500 hover:text-[#0D9488]">
                Forgot Password?
              </Link>
            </div>

            {/* Button - Using the Teal Primary Color */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] py-4 text-white font-bold uppercase tracking-wider shadow-lg shadow-teal-200 hover:bg-[#0f766e] active:scale-95 transition-all"
            >
              <LogIn size={20} />
              Login
            </button>
          </form>

          {/* Highlight Badge for "Freshness" */}
          <div className="flex justify-center">
             <span className="bg-[#EC4899] text-white text-[10px] font-bold px-3 py-1 rounded-full animate-pulse">
                NEW UPDATES AVAILABLE
             </span>
          </div>

          {/* Footer Link */}
          <p className="text-center text-sm text-gray-600">
            Don’t have an account?{" "}
            <Link to="/register" className="font-bold text-[#0D9488] hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}