import { motion } from "framer-motion";
import { Zap, ArrowRight, Play, CheckCircle2 } from "lucide-react";
import FadeInSection from "./FadeInSection";

const perks = ["No credit card", "Cancel anytime", "All features included", "24/7 support"];

export default function CTA() {
  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-28 bg-slate-900 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-500/8 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(34,197,94,0.6) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <FadeInSection>
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 text-xs sm:text-sm font-medium px-4 py-2 rounded-full mb-6">
            <Zap className="w-3.5 h-3.5" /> Free 30-Day Trial — No Credit Card
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 leading-tight">
            Start Your Fitness{" "}
            <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
              Journey Today
            </span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg mb-8 sm:mb-10 max-w-2xl mx-auto">
            Join over 2 million people who've already taken the first step. Your
            best body is one download away — completely free to start.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-full text-sm sm:text-base transition-all duration-300 shadow-2xl shadow-green-500/30 hover:shadow-green-500/50"
            >
              Get Started Free <ArrowRight className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold px-8 py-4 rounded-full text-sm sm:text-base border border-slate-700 hover:border-slate-600 transition-all duration-300"
            >
              <Play className="w-4 h-4 fill-current" /> Download App
            </motion.a>
          </div>

          {/* Feature checklist */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
            {perks.map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                {item}
              </span>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
