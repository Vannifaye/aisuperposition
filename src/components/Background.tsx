import { useEffect, useRef } from "react";
import { motion } from "motion/react";

interface StarParticle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  speed: number;
  angle: number;
  distanceToCenter: number;
  color: string;
  alpha: number;
  orbitalSpeed: number;
}

export default function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particles array
    const stars: StarParticle[] = [];
    const starCount = 160;

    const colors = [
      "rgba(255, 120, 80, ", // Accretion disk orange
      "rgba(160, 100, 255, ", // Purple cosmic dust
      "rgba(100, 220, 255, ", // Cyans
      "rgba(255, 255, 255, ", // White stars
    ];

    // Initialize particles
    for (let i = 0; i < starCount; i++) {
      const rx = Math.random() * width;
      const ry = Math.random() * height;
      stars.push({
        x: rx,
        y: ry,
        baseX: rx,
        baseY: ry,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.4 + 0.1,
        angle: Math.random() * Math.PI * 2,
        distanceToCenter: 0,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.6 + 0.2,
        orbitalSpeed: (Math.random() * 0.03 + 0.01) * (Math.random() > 0.5 ? 1 : -1),
      });
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      // Fade out slowly by putting target far away
      mouseRef.current.targetX = -1000;
      mouseRef.current.targetY = -1000;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Initial positioning for black hole at center if mouse not moved yet
    mouseRef.current.targetX = width * 0.68; // positioned right over the right card area initially
    mouseRef.current.targetY = height * 0.5;
    mouseRef.current.x = width * 0.68;
    mouseRef.current.y = height * 0.5;
    mouseRef.current.active = true;

    // Loop
    const render = () => {
      // Smoothly interpolate mouse position for fluid movement
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // Black hole constants
      const gravitationalReach = 320;
      const eventHorizon = 28;
      const outerGlowRadius = 65;

      // Draw Grid with Gravitational Spacetime Distortion
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 1;
      const gridSize = 50;

      // Draw vertical bent lines
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        for (let y = 0; y < height; y += 15) {
          let drawX = x;
          let drawY = y;

          // Calculate displacement due to black hole gravity
          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < gravitationalReach && dist > eventHorizon) {
            // Strong pull closer to event horizon
            const pullStrength = Math.pow(1 - dist / gravitationalReach, 1.8);
            const shiftAmount = pullStrength * (dist - eventHorizon) * 0.55;
            drawX += (dx / dist) * shiftAmount;
            drawY += (dy / dist) * shiftAmount;
          }

          if (y === 0) ctx.moveTo(drawX, drawY);
          else ctx.lineTo(drawX, drawY);
        }
        ctx.stroke();
      }

      // Draw horizontal bent lines
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        for (let x = 0; x < width; x += 15) {
          let drawX = x;
          let drawY = y;

          const dx = mouse.x - x;
          const dy = mouse.y - y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < gravitationalReach && dist > eventHorizon) {
            const pullStrength = Math.pow(1 - dist / gravitationalReach, 1.8);
            const shiftAmount = pullStrength * (dist - eventHorizon) * 0.55;
            drawX += (dx / dist) * shiftAmount;
            drawY += (dy / dist) * shiftAmount;
          }

          if (x === 0) ctx.moveTo(drawX, drawY);
          else ctx.lineTo(drawX, drawY);
        }
        ctx.stroke();
      }

      // Render accretion and spiral particles
      stars.forEach((star) => {
        // Natural drift
        star.baseX += Math.cos(star.angle) * star.speed;
        star.baseY += Math.sin(star.angle) * star.speed;

        // Wrap around screen
        if (star.baseX < 0) star.baseX = width;
        if (star.baseX > width) star.baseX = 0;
        if (star.baseY < 0) star.baseY = height;
        if (star.baseY > height) star.baseY = 0;

        // Default position is natural drift
        star.x = star.baseX;
        star.y = star.baseY;

        // Gravitational interaction with the Black Hole
        const dx = mouse.x - star.x;
        const dy = mouse.y - star.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < gravitationalReach) {
          // Calculate angle relative to black hole
          let currentAngle = Math.atan2(dy, dx);
          
          // Spiral velocity: combine radial pull with orbital swirl
          const force = Math.pow(1 - dist / gravitationalReach, 1.5);
          
          // Speed up spiraling as it approaches center
          const swirlSpeed = star.orbitalSpeed * (1 + force * 4.5);
          currentAngle += swirlSpeed;

          // Pull radius closer
          const targetRadius = dist * (1 - force * 0.08) - (force * 1.5);

          if (targetRadius <= eventHorizon + 3) {
            // Sucked past event horizon, respawn far away outside reach
            const spawnAngle = Math.random() * Math.PI * 2;
            const spawnDist = gravitationalReach + Math.random() * 300;
            star.baseX = mouse.x + Math.cos(spawnAngle) * spawnDist;
            star.baseY = mouse.y + Math.sin(spawnAngle) * spawnDist;
            star.x = star.baseX;
            star.y = star.baseY;
          } else {
            // Project spiral coordinates
            star.x = mouse.x - Math.cos(currentAngle) * targetRadius;
            star.y = mouse.y - Math.sin(currentAngle) * targetRadius;
            
            // Brighten up heavily in the high-energy accretion zone
            star.alpha = 0.3 + force * 0.7;
          }
        } else {
          // Outside gravitational reach, fade to normal drift opacity
          star.alpha += (0.4 - star.alpha) * 0.05;
        }

        // Draw star particle
        ctx.fillStyle = star.color + star.alpha + ")";
        ctx.beginPath();
        // Accretion zone particles get slightly larger and streakier
        const sizeMultiplier = dist < gravitationalReach ? 1 + (1 - dist / gravitationalReach) * 1.5 : 1;
        ctx.arc(star.x, star.y, star.size * sizeMultiplier, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw the Black Hole core itself
      if (mouse.x > -500) {
        // 1. Outer gravitational gravitational lensing ring (glowing ring)
        ctx.shadowColor = "rgba(255, 80, 0, 0.95)";
        ctx.shadowBlur = outerGlowRadius;
        ctx.strokeStyle = "rgba(255, 120, 0, 0.85)";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, eventHorizon + 4, 0, Math.PI * 2);
        ctx.stroke();

        // 2. Swirling high-energy gas ring (Accretion disk edge)
        ctx.shadowBlur = 12;
        ctx.shadowColor = "rgba(255, 230, 100, 0.9)";
        ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, eventHorizon + 1, 0, Math.PI * 2);
        ctx.stroke();

        // Reset shadow for performance
        ctx.shadowBlur = 0;

        // 3. The absolute black Event Horizon core
        ctx.fillStyle = "#010103";
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, eventHorizon, 0, Math.PI * 2);
        ctx.fill();

        // 4. Subtle center core shadow overlay
        const gradient = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          eventHorizon
        );
        gradient.addColorStop(0, "rgba(0,0,0,1)");
        gradient.addColorStop(0.8, "rgba(0,0,0,1)");
        gradient.addColorStop(1, "rgba(0,0,0,0.85)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, eventHorizon, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#070104] -z-10 select-none pointer-events-none">
      {/* Microscopic organic noise texture overlay for high-end tactile look */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.022] pointer-events-none mix-blend-overlay z-10">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>

      {/* Underlying warm cosmic fluid gradients to color the lensed background */}
      <motion.div
        className="absolute w-[95vw] h-[95vw] md:w-[65vw] md:h-[65vw] rounded-full bg-gradient-to-tr from-[#941126] to-[#d62828] opacity-55 blur-[140px]"
        initial={{ x: "-10%", y: "-5%", scale: 1 }}
        animate={{
          x: ["-5%", "-15%", "-5%"],
          y: ["0%", "-10%", "0%"],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute bottom-[-15%] right-[-15%] w-[95vw] h-[95vw] md:w-[70vw] md:h-[70vw] rounded-full bg-gradient-to-tr from-[#c48d1e] via-[#e27d18] to-[#ff6f00] opacity-50 blur-[150px]"
        initial={{ x: "5%", y: "10%", scale: 0.95 }}
        animate={{
          x: ["0%", "10%", "0%"],
          y: ["5%", "15%", "5%"],
          scale: [0.95, 1.08, 0.95],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-[-15%] right-[10%] w-[85vw] h-[85vw] md:w-[55vw] md:h-[55vw] rounded-full bg-gradient-to-bl from-[#a855f7] to-[#ec4899] opacity-35 blur-[130px]"
        initial={{ x: "10%", y: "-10%", scale: 0.95 }}
        animate={{
          x: ["15%", "5%", "15%"],
          y: ["-5%", "-15%", "-5%"],
          scale: [0.95, 1.1, 0.95],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* The main gravity lensing canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full mix-blend-screen opacity-90" />
    </div>
  );
}
