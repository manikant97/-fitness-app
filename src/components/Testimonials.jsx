import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Award } from "lucide-react";
import FadeInSection from "./FadeInSection";
import { fadeUp, stagger } from "../utils/animations";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Marathon Runner",
    avatar: "SM",
    rating: 5,
    text: "Flexify completely changed my training approach. The AI workout plans helped me shave 12 minutes off my marathon time. I can't imagine training without it now!",
    metric: "−12 min Marathon PR",
    color: "from-green-500 to-emerald-400",
  },
  {
    name: "Marcus Thompson",
    role: "Powerlifter",
    avatar: "MT",
    rating: 5,
    text: "The nutrition tracking is hands down the best I've used. Combined with the progress analytics, I hit my first 400lb deadlift goal in just 6 months.",
    metric: "+45 lbs Total Lifts",
    color: "from-orange-500 to-amber-400",
  },
  {
    name: "Priya Sharma",
    role: "Yoga & Wellness",
    avatar: "PS",
    rating: 5,
    text: "As someone focused on holistic health, I love how Flexify balances workouts with recovery and mindfulness. The community challenges keep me motivated every day.",
    metric: "30 Day Streak 🔥",
    color: "from-purple-500 to-pink-400",
  },
];

const trustStats = [
  { val: "2M+", label: "Active Users" },
  { val: "4.9/5", label: "Average Rating" },
  { val: "50M+", label: "Workouts Logged" },
  { val: "98%", label: "Satisfaction Rate" },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="reviews"
      className="py-16 sm:py-20 lg:py-28 bg-slate-950 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-green-400 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-3">
            Testimonials
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Real People,{" "}
            <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
              Real Results
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto">
            Join millions of users who've transformed their lives with Flexify.
          </p>
        </FadeInSection>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              custom={i}
              className="group bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>

              <blockquote className="text-slate-300 text-sm sm:text-base leading-relaxed flex-1 mb-6">
                "{t.text}"
              </blockquote>

              {/* Metric pill */}
              <div
                className={`inline-flex self-start items-center gap-1.5 bg-gradient-to-r ${t.color} px-3 py-1.5 rounded-full mb-5`}
              >
                <Award className="w-3.5 h-3.5 text-white" />
                <span className="text-white text-xs font-semibold">{t.metric}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-slate-800 pt-5">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center shrink-0`}
                >
                  <span className="text-white text-xs font-bold">{t.avatar}</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust bar */}
        <FadeInSection className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 text-center">
          {trustStats.map((s) => (
            <div
              key={s.label}
              className="border border-slate-800 rounded-2xl p-5 bg-slate-900"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                {s.val}
              </p>
              <p className="text-slate-500 text-xs sm:text-sm">{s.label}</p>
            </div>
          ))}
        </FadeInSection>
      </div>
    </section>
  );
}
