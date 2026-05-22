import React, { useState, useContext } from "react";
import { HRContext } from "../context/HRContext";
import { Lock, Mail, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const { loginUser } = useContext(HRContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setLoading(true);
    // Simulate brief animation for premium SaaS feel
    setTimeout(() => {
      loginUser(email, password);
      setLoading(false);
    }, 800);
  };

  const handleAutofill = () => {
    setEmail("admin@smarthr.demo");
    setPassword("admin123");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 font-sans">
      {/* Decorative Animated Glowing Spheres */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[120px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      
      {/* Moving background items */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-2xl animate-float-slow" />
      <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl animate-float-medium" />

      {/* Floating particles */}
      <div className="absolute top-10 right-1/3 w-3 h-3 bg-cyan-400/30 rounded-full animate-ping" style={{ animationDuration: "3s" }} />
      <div className="absolute bottom-20 left-1/3 w-2 h-2 bg-blue-400/40 rounded-full animate-ping" style={{ animationDuration: "4s" }} />

      <div className="w-full max-w-md px-6 z-10">
        {/* Brand Logo */}
        <div className="flex flex-col items-center mb-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 shadow-lg shadow-blue-500/20 mb-3"
          >
            <ShieldCheck className="w-9 h-9 text-white" />
          </motion.div>
          
          <motion.h1
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-extrabold tracking-tight text-white"
          >
            Smart<span className="text-blue-400 font-semibold">HR</span>
          </motion.h1>
          
          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm text-slate-400 mt-1"
          >
            Enterprise Demo Management Console
          </motion.p>
        </div>

        {/* Login Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glassmorphism p-8 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400" />
          
          <h2 className="text-xl font-bold text-white mb-6">Sign In</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Corporate Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-11 pr-4 py-3 bg-slate-900/60 border border-slate-800 hover:border-slate-700/80 focus:border-blue-500/80 focus:ring-1 focus:ring-blue-500/30 rounded-xl text-white placeholder-slate-500 text-sm outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Security Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-400 transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 bg-slate-900/60 border border-slate-800 hover:border-slate-700/80 focus:border-blue-500/80 focus:ring-1 focus:ring-blue-500/30 rounded-xl text-white placeholder-slate-500 text-sm outline-none transition-all"
                />
              </div>
            </div>

            {/* Autofill helper for presentations */}
            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-slate-500">Demo Account Available</span>
              <button
                type="button"
                onClick={handleAutofill}
                className="text-blue-400 font-medium hover:text-blue-300 hover:underline transition-colors focus:outline-none"
              >
                Autofill Credentials
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Enter Dashboard
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Credentials hints bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-6 text-slate-500 text-xs flex flex-col gap-1"
        >
          <p>Mock Credentials: <span className="text-slate-400 font-mono">admin@smarthr.demo</span> / <span className="text-slate-400 font-mono">admin123</span></p>
          <p className="text-[10px] text-slate-600">Built using React & Tailwind. Works fully offline via local state.</p>
        </motion.div>
      </div>
    </div>
  );
}
