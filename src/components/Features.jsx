import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Target, BarChart3, Dumbbell, Apple, Heart, Users } from "lucide-react";
import FadeInSection from "./FadeInSection";
import { fadeUp, stagger } from "../utils/animations";

const features = [
  {
    icon: <Dumbbell className="w-6 h-6" />,
    title: "Smart Workouts",
    desc: "AI-generated training plans that adapt to your progress, fitness level, and available equipment.",
    color: "text-green-400",
    bg: "bg-green-500/10 border-green-500/20",
  },
  {
    icon: <Apple className="w-6 h-6" />,
    title: "Nutrition Tracking",
    desc: "Log meals with our 10M+ food database. Get macro breakdowns and personalized diet recommendations.",
    color: "text-orange-400",
    bg: "bg-orange-500/10 border-orange-500/20",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Progress Analytics",
    desc: "Visual dashboards track your strength gains, body metrics, and endurance over time.",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Goal Setting",
    desc: "Set SMART goals and receive weekly milestones with motivational coaching to keep you on track.",
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/20",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Health Monitoring",
    desc: "Sync with your wearable to track heart rate, sleep quality, recovery scores, and stress levels.",
    color: "text-rose-400",
    bg: "bg-rose-500/10 border-rose-500/20",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Community Challenges",
    desc: "Join global fitness challenges, compete with friends, and earn achievement badges.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10 border-cyan-500/20",
  },
];

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="features"
      className="py-16 sm:py-20 lg:py-28 bg-slate-950 relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-green-500/30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-green-400 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-3">
            Everything You Need
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Powerful Features for{" "}
            <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
              Peak Performance
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            Everything you need to plan, track, and optimize your fitness
            journey — all in one beautifully designed app.
          </p>
        </FadeInSection>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              custom={i}
              className="group relative bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 cursor-default"
            >
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl border ${f.bg} ${f.color} mb-5 transition-transform duration-300 group-hover:scale-110`}
              >
                {f.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              <div
                className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-30 transition-opacity duration-300 ${f.color}`}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
