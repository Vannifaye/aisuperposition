import { useState } from "react";
import { motion } from "motion/react";
import Background from "./components/Background";
import Logo from "./components/Logo";
import DossierCard from "./components/DossierCard";
import { Globe } from "lucide-react";

export default function App() {
  const [language, setLanguage] = useState<"en" | "zh">("zh");

  return (
    <main className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-x-hidden p-6 md:p-10">
      
      {/* High-End Floating Language Selector */}
      <div className="absolute top-6 right-6 md:top-10 md:right-10 z-50 flex items-center gap-3" id="language-selector-wrap">
        <div className="hidden md:flex items-center gap-1.5 text-[10px] uppercase font-mono font-bold tracking-widest text-white/35">
          <Globe className="w-3.5 h-3.5 text-indigo-400" />
          <span>{language === "zh" ? "系统语言" : "Interface Space"}</span>
        </div>
        <div className="relative p-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center shadow-[0_0_20px_rgba(0,0,0,0.6)]">
          {/* Animated background pill */}
          <motion.div
            className="absolute top-1 bottom-1 rounded-full bg-gradient-to-r from-indigo-500/20 to-pink-500/20 border border-indigo-400/30"
            layoutId="langPill"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            style={{
              left: language === "zh" ? "4px" : "calc(50% + 2px)",
              width: "calc(50% - 6px)",
            }}
          />
          <button
            id="lang-zh-btn"
            onClick={() => setLanguage("zh")}
            className={`relative px-3.5 py-1.5 text-xs font-semibold tracking-wider rounded-full transition-colors cursor-pointer ${
              language === "zh" ? "text-white" : "text-white/45 hover:text-white"
            }`}
          >
            中文
          </button>
          <button
            id="lang-en-btn"
            onClick={() => setLanguage("en")}
            className={`relative px-3.5 py-1.5 text-xs font-semibold tracking-wider rounded-full transition-colors cursor-pointer ${
              language === "en" ? "text-white" : "text-white/45 hover:text-white"
            }`}
          >
            EN
          </button>
        </div>
      </div>

      {/* 1. Dynamic Gravity-Warping Space Black Hole Canvas Background */}
      <Background />

      {/* 2. Responsive Content Layout Wrapper */}
      <div className="w-full max-w-6xl flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 xl:gap-20 mt-14 lg:mt-0">
        
        {/* Left Column: Brand Identity Section */}
        <div className="w-full lg:w-[45%] flex justify-center lg:justify-start">
          <Logo size="md" language={language} />
        </div>

        {/* Right Column: Quantum Skill Identity Dossier & Graph Dashboard */}
        <div className="w-full lg:w-[55%] flex justify-center lg:justify-end">
          <DossierCard language={language} />
        </div>

      </div>
    </main>
  );
}
