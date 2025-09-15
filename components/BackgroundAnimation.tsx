'use client';
import { motion } from 'framer-motion';

export default function BackgroundAnimation() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden>
      {/* Dark metallic gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-slate-950 to-zinc-950" />
      
      {/* Metallic overlay with darker tones */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/30 via-transparent to-zinc-900/30" />
      
      {/* Animated metallic gradient mesh with darker metallic tones */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 20% 40%, rgba(30, 41, 59, 0.6), transparent),
            radial-gradient(ellipse 60% 80% at 80% 60%, rgba(15, 23, 42, 0.7), transparent),
            radial-gradient(ellipse 100% 60% at 50% 20%, rgba(39, 39, 42, 0.5), transparent),
            radial-gradient(ellipse 70% 70% at 30% 80%, rgba(20, 20, 25, 0.6), transparent)
          `
        }}
        animate={{
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Metallic floating orbs with darker metallic highlights */}
      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-gradient-to-r from-slate-800/50 to-zinc-800/50 blur-3xl"
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -50, 30, 0],
          scale: [1, 1.2, 0.8, 1],
          rotate: [0, 120, 240, 360],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-r from-gray-800/45 to-slate-800/45 blur-3xl"
        animate={{
          x: [0, -80, 40, 0],
          y: [0, 60, -30, 0],
          scale: [1, 0.7, 1.1, 1],
          rotate: [0, -90, -180, -360],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-gradient-to-r from-zinc-800/40 to-gray-800/40 blur-2xl"
        animate={{
          x: [0, 120, -120, 60, 0],
          y: [0, -80, 80, -40, 0],
          rotate: [0, 180, 360, 540, 720],
          scale: [1, 1.3, 0.6, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      {/* Metallic accent elements with darker metallic highlights */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-32 h-32 rounded-full bg-gradient-to-r from-slate-700/30 to-zinc-700/30 blur-xl"
        animate={{
          x: [0, 50, -25, 0],
          y: [0, -30, 15, 0],
          scale: [1, 1.5, 0.7, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-1/4 left-1/3 w-48 h-48 rounded-full bg-gradient-to-r from-gray-700/35 to-slate-700/35 blur-xl"
        animate={{
          x: [0, -60, 30, 0],
          y: [0, 40, -20, 0],
          scale: [1, 0.8, 1.2, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
}
