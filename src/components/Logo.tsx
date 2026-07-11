import { motion } from "motion/react";

// Precise rounded triangle path centered around 50,50 in a 100x100 viewBox
const baseTrianglePath = "M 46,21 C 48,17 52,17 54,21 L 81,68 C 83,72 80,78 75,78 L 25,78 C 20,78 17,72 19,68 Z";

function TriangleGroup({ scale, rotationRange, duration, opacity }: { scale: number; rotationRange: [number, number]; duration: number; opacity: number }) {
  return (
    <motion.g
      transform={`translate(50,50) scale(${scale}) translate(-50,-50)`}
      style={{ transformOrigin: "50px 50px" }}
      animate={{
        rotate: rotationRange,
      }}
      transition={{
        duration,
        repeat: Infinity,
        repeatType: "reverse",
        ease: "easeInOut",
      }}
    >
      {/* Core line */}
      <path
        d={baseTrianglePath}
        stroke="white"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
        opacity={opacity}
      />
      {/* Outer parallel wireframe lines */}
      <path
        d={baseTrianglePath}
        stroke="white"
        strokeWidth="0.6"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
        opacity={opacity * 0.55}
        transform="translate(50,50) scale(1.03) translate(-50,-50)"
      />
      <path
        d={baseTrianglePath}
        stroke="white"
        strokeWidth="0.3"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
        opacity={opacity * 0.25}
        transform="translate(50,50) scale(1.06) translate(-50,-50)"
      />
      {/* Inner parallel wireframe lines */}
      <path
        d={baseTrianglePath}
        stroke="white"
        strokeWidth="0.6"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
        opacity={opacity * 0.55}
        transform="translate(50,50) scale(0.97) translate(-50,-50)"
      />
      <path
        d={baseTrianglePath}
        stroke="white"
        strokeWidth="0.3"
        strokeLinejoin="round"
        strokeLinecap="round"
        fill="none"
        opacity={opacity * 0.25}
        transform="translate(50,50) scale(0.94) translate(-50,-50)"
      />
    </motion.g>
  );
}

export default function Logo({ size = "md", language = "zh" }: { size?: "sm" | "md" | "lg"; language?: "en" | "zh" }) {
  const iconSizes = {
    sm: "w-14 h-14",
    md: "w-24 h-24 md:w-28 md:h-28",
    lg: "w-32 h-32 md:w-36 md:h-36",
  };

  const textSizes = {
    sm: {
      ai: "text-3xl tracking-widest",
      super: "text-[0.65rem] tracking-[0.25em]",
      position: "text-[0.55rem] tracking-[0.25em] mt-0.5",
      gap: "gap-4",
    },
    md: {
      ai: "text-4xl md:text-[3.5rem] tracking-[0.1em] font-black",
      super: "text-[10px] md:text-sm tracking-[0.25em] mt-1 md:mt-2",
      position: "text-[9px] md:text-[12px] tracking-[0.18em] mt-1 md:mt-2",
      gap: "gap-5 md:gap-7",
    },
    lg: {
      ai: "text-5xl md:text-6xl tracking-[0.15em]",
      super: "text-sm md:text-base tracking-[0.25em] mt-2",
      position: "text-xs md:text-sm tracking-[0.2em] mt-1.5",
      gap: "gap-8",
    },
  };

  return (
    <div className={`flex items-center ${textSizes[size].gap} select-none`}>
      {/* SVG Icon with 3D overlapping wireframe effect */}
      <div className={`relative ${iconSizes[size]} filter drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]`}>
        <svg viewBox="0 0 100 100" className="w-full h-full fill-none overflow-visible">
          {/* Outer Triangle (tilted and slowly rotating) */}
          <TriangleGroup
            scale={1.05}
            rotationRange={[-18, -13]}
            duration={10}
            opacity={0.8}
          />
          {/* Middle Triangle (tilted opposite and rotating) */}
          <TriangleGroup
            scale={0.84}
            rotationRange={[2, 8]}
            duration={8}
            opacity={0.9}
          />
          {/* Inner Triangle (tilted further and rotating faster) */}
          <TriangleGroup
            scale={0.65}
            rotationRange={[22, 29]}
            duration={6}
            opacity={1.0}
          />
        </svg>
      </div>

      {/* Futuristic typography representing premium AI SUPER POSITION branding */}
      <div className="flex flex-col text-white justify-center">
        <h1 className={`font-orbitron font-black ${textSizes[size].ai} leading-[0.8] text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-neutral-400 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]`}>
          ΛI
        </h1>
        
        <h2 className={`font-syncopate font-bold ${textSizes[size].super} leading-none text-white/95 uppercase`}>
          SUPER
        </h2>
        <h3 className={`font-syncopate font-bold ${textSizes[size].position} leading-none text-white/90 uppercase`}>
          POSITION
        </h3>

        <p className="font-sans text-[10px] md:text-[11px] tracking-[0.35em] text-white/70 mt-3 md:mt-4 whitespace-nowrap font-medium uppercase">
          {language === "zh" ? "保持饥饿  终身学习" : "STAY HUNGRY  STAY FOOLISH"}
        </p>
      </div>
    </div>
  );
}
