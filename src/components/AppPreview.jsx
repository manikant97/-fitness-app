import { motion } from "framer-motion";
import FadeInSection from "./FadeInSection";

const screens = [
  {
    label: "Dashboard",
    accent: "from-green-500 to-emerald-400",
    items: [
      { emoji: "🔥", val: "2,340", sub: "Calories Burned" },
      { emoji: "💪", val: "Week 4", sub: "Streak Active" },
    ],
    chart: [40, 65, 45, 80, 55, 90, 70],
  },
  {
    label: "Workout",
    accent: "from-orange-500 to-amber-400",
    items: [
      { emoji: "⏱", val: "45:00", sub: "Duration" },
      { emoji: "🏋️", val: "12 Exer.", sub: "Exercises" },
    ],
    chart: [30, 50, 75, 60, 85, 70, 95],
  },
  {
    label: "Nutrition",
    accent: "from-purple-500 to-pink-400",
    items: [
      { emoji: "🥗", val: "1,820", sub: "Kcal Today" },
      { emoji: "💧", val: "2.4 L", sub: "Hydration" },
    ],
    chart: [55, 40, 70, 50, 65, 80, 60],
  },
];

export default function AppPreview() {
  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-slate-900 relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-green-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-green-400 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-3">
            App Preview
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Beautifully Designed,{" "}
            <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
              Effortlessly Powerful
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
            A clean, intuitive interface that makes tracking your fitness
            journey a pleasure, not a chore.
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start justify-items-center">
          {screens.map((screen, i) => (
            <FadeInSection
              key={screen.label}
              delay={i * 0.15}
              className="w-full max-w-xs sm:max-w-sm lg:max-w-none"
            >
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-[2rem] p-2 border border-slate-700 shadow-2xl mx-auto"
                style={{ maxWidth: 240 }}
              >
                {/* Coloured header */}
                <div
                  className={`bg-gradient-to-r ${screen.accent} rounded-[1.6rem] rounded-b-none px-5 py-5`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-white/70 text-xs">Flexify</p>
                      <p className="text-white font-bold text-base">{screen.label}</p>
                    </div>
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">AJ</span>
                    </div>
                  </div>
                  {/* Mini bar chart */}
                  <div className="mt-4 flex items-end gap-1 h-10">
                    {screen.chart.map((h, idx) => (
                      <div
                        key={idx}
                        className="flex-1 bg-white/30 rounded-t-sm"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Body */}
                <div className="bg-slate-950 rounded-b-[1.6rem] px-5 py-4 space-y-3">
                  {screen.items.map((item) => (
                    <div
                      key={item.sub}
                      className="flex items-center gap-3 bg-slate-900 rounded-xl px-4 py-3"
                    >
                      <span className="text-xl">{item.emoji}</span>
                      <div>
                        <p className="text-white text-sm font-bold">{item.val}</p>
                        <p className="text-slate-500 text-xs">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                  <div
                    className={`bg-gradient-to-r ${screen.accent} rounded-xl px-4 py-2.5 text-center`}
                  >
                    <p className="text-white text-xs font-semibold">View Details →</p>
                  </div>
                </div>
              </motion.div>
              <p className="text-center text-slate-500 text-sm mt-4">
                {screen.label} Screen
              </p>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
