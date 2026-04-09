import { motion } from "framer-motion";
import {
  Zap,
  ArrowRight,
  Play,
  ChevronDown,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import { fadeUp, stagger } from "../utils/animations";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-slate-950 overflow-hidden pt-16"
    >
      {/* Background glow blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-72 h-72 sm:w-96 sm:h-96 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-72 h-72 sm:w-96 sm:h-96 bg-emerald-400/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-900/10 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="text-center lg:text-left"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 text-xs sm:text-sm font-medium px-4 py-2 rounded-full mb-6"
            >
              <Zap className="w-3.5 h-3.5" />
              #1 Fitness App of 2025
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold text-white leading-tight tracking-tight mb-5"
            >
              Transform Your Body,{" "}
              <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                Transform Your Life
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Track workouts, monitor nutrition, and crush your fitness goals
              with AI-powered plans tailored just for you. Join 2M+ users
              already transforming their lives.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-300 shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:-translate-y-0.5 text-sm sm:text-base"
              >
                Get Started Free <ArrowRight className="w-4 h-4" />
              </a>
              <button className="inline-flex items-center justify-center gap-2 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-300 hover:bg-slate-800 text-sm sm:text-base">
                <Play className="w-4 h-4 fill-current" /> Download App
              </button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={fadeUp}
              className="mt-10 grid grid-cols-3 gap-4 sm:gap-6 border-t border-slate-800 pt-8 max-w-sm sm:max-w-none mx-auto lg:mx-0"
            >
              {[
                { val: "2M+", label: "Active Users" },
                { val: "500+", label: "Workouts" },
                { val: "4.9★", label: "App Rating" },
              ].map((s) => (
                <div key={s.label} className="text-center lg:text-left">
                  <p className="text-xl sm:text-2xl font-bold text-white">{s.val}</p>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — App mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-64 sm:w-72 md:w-80 lg:w-72 xl:w-80">
              {/* Glow behind phone */}
              <div className="absolute inset-0 bg-green-500/20 blur-2xl rounded-full scale-110" />

              {/* Main phone shell */}
              <div className="relative bg-gradient-to-b from-slate-800 to-slate-900 rounded-[2.5rem] p-2 shadow-2xl border border-slate-700">
                <div className="bg-slate-950 rounded-[2rem] overflow-hidden aspect-[9/19]">
                  {/* Status bar */}
                  <div className="flex justify-between items-center px-5 pt-3 pb-1">
                    <span className="text-white text-xs font-medium">9:41</span>
                    <div className="w-16 h-4 bg-slate-900 rounded-full" />
                    <div className="flex gap-1">
                      {[1, 2, 3].map((b) => (
                        <div
                          key={b}
                          className="w-1 rounded-sm bg-white/60"
                          style={{ height: 4 + b * 3 }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* App UI */}
                  <div className="px-4 py-3">
                    <p className="text-slate-400 text-xs">Good Morning 👋</p>
                    <p className="text-white font-bold text-base mt-0.5">Alex Johnson</p>

                    {/* Ring progress */}
                    <div className="mt-4 bg-slate-900 rounded-2xl p-4 flex items-center gap-4">
                      <div className="relative w-14 h-14">
                        <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                          <circle cx="28" cy="28" r="22" fill="none" stroke="#1e293b" strokeWidth="5" />
                          <circle
                            cx="28" cy="28" r="22" fill="none"
                            stroke="#22c55e" strokeWidth="5"
                            strokeLinecap="round"
                            strokeDasharray="138" strokeDashoffset="38"
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">
                          72%
                        </span>
                      </div>
                      <div>
                        <p className="text-white text-sm font-semibold">Daily Goal</p>
                        <p className="text-slate-400 text-xs">1,440 / 2,000 kcal</p>
                        <div className="mt-1.5 w-24 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                          <div className="h-full bg-green-500 rounded-full" style={{ width: "72%" }} />
                        </div>
                      </div>
                    </div>

                    {/* Mini stats */}
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {[
                        { emoji: "🔥", val: "420", label: "Burned" },
                        { emoji: "👣", val: "8.2k", label: "Steps" },
                        { emoji: "💧", val: "1.8L", label: "Water" },
                      ].map((s) => (
                        <div key={s.label} className="bg-slate-900 rounded-xl p-2.5 text-center">
                          <p className="text-base">{s.emoji}</p>
                          <p className="text-white text-xs font-bold mt-0.5">{s.val}</p>
                          <p className="text-slate-500 text-[10px]">{s.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Today's workout */}
                    <div className="mt-3 bg-green-500/10 border border-green-500/20 rounded-2xl p-3">
                      <p className="text-green-400 text-xs font-semibold uppercase tracking-wider">
                        Today's Workout
                      </p>
                      <p className="text-white text-sm font-bold mt-1">Upper Body Blast</p>
                      <div className="flex items-center gap-3 mt-1.5">
                        <span className="text-slate-400 text-xs">45 min</span>
                        <span className="w-1 h-1 bg-slate-600 rounded-full" />
                        <span className="text-slate-400 text-xs">8 exercises</span>
                      </div>
                      <button className="mt-3 w-full bg-green-500 text-white text-xs font-semibold py-2 rounded-xl">
                        Start Workout →
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge — top left */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -left-10 top-1/4 bg-slate-800 border border-slate-700 rounded-2xl px-3 py-2.5 shadow-xl flex items-center gap-2"
              >
                <div className="w-7 h-7 bg-orange-500/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-orange-400" />
                </div>
                <div>
                  <p className="text-white text-xs font-bold">+12%</p>
                  <p className="text-slate-400 text-[10px]">This Week</p>
                </div>
              </motion.div>

              {/* Floating badge — bottom right */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
                className="absolute -right-10 bottom-1/4 bg-slate-800 border border-slate-700 rounded-2xl px-3 py-2.5 shadow-xl flex items-center gap-2"
              >
                <div className="w-7 h-7 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <p className="text-white text-xs font-bold">Streak</p>
                  <p className="text-slate-400 text-[10px]">🔥 14 days</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <span className="text-xs">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}
