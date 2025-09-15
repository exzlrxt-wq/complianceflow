'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

const lineATexts = [
  "Transform GST compliance with AI-powered automation",
  "Eliminate manual errors with intelligent tax calculations", 
  "Generate audit-ready reports in seconds, not hours",
  "Scale your business with enterprise-grade compliance tools"
];

const lineBTexts = [
  "Real-time analytics dashboard with live insights",
  "Interactive GST calculator with instant results",
  "Try our platform free for 30 days, no credit card required",
  "Join 10,000+ businesses already using ComplianceFlow"
];

const whyUsPoints = [
  "Bank-grade security with 256-bit encryption",
  "Save 15+ hours weekly with automated workflows", 
  "Make data-driven decisions with AI-powered insights"
];

export default function Hero() {
  const [currentLineA, setCurrentLineA] = useState(0);
  const [currentLineB, setCurrentLineB] = useState(0);
  const demoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const intervalA = setInterval(() => {
      setCurrentLineA((prev) => (prev + 1) % lineATexts.length);
    }, 3000);
    
    const intervalB = setInterval(() => {
      setCurrentLineB((prev) => (prev + 1) % lineBTexts.length);
    }, 3200);

    return () => {
      clearInterval(intervalA);
      clearInterval(intervalB);
    };
  }, []);

  const scrollToDemo = () => {
    const demoSection = document.getElementById('demo');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative overflow-hidden min-h-screen px-6 py-24 bg-gradient-to-br from-gray-950/60 via-slate-950/40 to-zinc-950/60">

      <div className="relative z-10 w-full px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-accent-500/10 to-cyber-500/10 border border-accent-500/20 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="w-2 h-2 bg-accent-400 rounded-full animate-pulse"></div>
              <span className="text-accent-300 text-sm font-medium">AI-Powered Tax Compliance Platform</span>
            </motion.div>

            <motion.h1
              className="font-display font-bold leading-tight tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.span 
                className="block mb-3 relative text-5xl md:text-6xl lg:text-7xl animate-shine"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              >
                <span className="gradient-text-metallic">
                  ComplianceFlow
                </span>
              </motion.span>
              <motion.span 
                className="block space-x-2 text-metallic-200/90"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, letterSpacing: ['0em','0.02em','0em'] }}
                transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
              >
                <span className="align-baseline text-sm md:text-base lg:text-lg uppercase tracking-wide">Where</span>
                <span className="align-baseline font-display text-3xl md:text-4xl lg:text-5xl text-metallic-50">compliance</span>
                <span className="align-baseline text-sm md:text-base lg:text-lg">meets</span>
                <span className="align-baseline font-display text-2xl md:text-3xl lg:text-4xl text-metallic-100">innovation</span>
              </motion.span>
            </motion.h1>
            
            <motion.p
              className="text-lg md:text-xl text-metallic-300 mb-6 font-medium leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              The only platform that transforms complex <span className="text-accent-400 font-semibold">GST compliance</span> into 
              <span className="text-cyber-400 font-semibold"> effortless automation</span> with real-time insights and AI-powered accuracy.
            </motion.p>

            {/* Enhanced animated text section - fixed blank transitions */}
            <motion.div 
              className="relative mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div className="space-y-4">
                <div className="h-10 relative overflow-hidden">
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={`lineA-${currentLineA}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="text-lg font-bold text-metallic-100 absolute w-full font-display flex items-center gap-3"
                    >
                      <motion.div
                        className="w-2 h-2 bg-accent-400 rounded-full"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                      {lineATexts[currentLineA]}
                    </motion.div>
                  </AnimatePresence>
                </div>
                
                <div className="h-8 relative overflow-hidden">
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={`lineB-${currentLineB}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="text-base text-metallic-400 absolute w-full font-medium flex items-center gap-3"
                    >
                      <motion.div
                        className="w-1.5 h-1.5 bg-cyber-400 rounded-full"
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                      {lineBTexts[currentLineB]}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.button
                onClick={scrollToDemo}
                className="group relative bg-gradient-to-r from-accent-600 to-cyber-600 text-white px-8 py-3 rounded-xl font-bold hover:shadow-glow-lg transition-all duration-300 overflow-hidden border border-accent-500/30 text-lg"
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <span className="relative z-10 flex items-center gap-4 font-display">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </motion.div>
                  Try Live Demo
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyber-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-accent-400/20 to-cyber-400/20"
                  animate={{
                    opacity: [0, 0.3, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.button>
              
              <motion.button 
                className="group relative chrome-surface text-metallic-100 px-8 py-3 rounded-xl font-bold border border-chrome-600/40 hover:border-chrome-500/60 transition-all duration-300 overflow-hidden text-lg"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
              >
                <span className="relative z-10 flex items-center gap-4 font-display">
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </motion.div>
                  Start Free Trial
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-metallic-700/20 to-chrome-700/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              className="flex flex-wrap items-center gap-6 mt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      className="w-8 h-8 bg-gradient-to-r from-accent-400 to-cyber-400 rounded-full border-2 border-gray-900"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                    />
                  ))}
                </div>
                <span className="text-metallic-400 text-sm font-medium">10,000+ businesses trust us</span>
              </div>
              <div className="flex items-center gap-2">
                <motion.div
                  className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </motion.div>
                <span className="text-metallic-400 text-sm font-medium">99.9% accuracy rate</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Interactive dashboard mockup */}
            <motion.div
              className="relative"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Main dashboard card */}
              <motion.div
                className="metallic-surface rounded-3xl shadow-metallic-lg p-8 border border-gray-800/20 hover:border-gray-700/30 transition-all duration-500 relative overflow-hidden"
                whileHover={{ scale: 1.02, y: -5 }}
              >
                {/* Animated background pattern */}
                <div className="absolute inset-0 opacity-10">
                  <motion.div
                    className="absolute top-4 right-4 w-32 h-32 bg-gradient-to-r from-accent-400 to-cyber-400 rounded-full blur-2xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <motion.div
                      className="w-3 h-3 bg-green-400 rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <div className="text-lg font-display font-bold text-metallic-100">
                      Live Dashboard
                    </div>
                  </div>

                  {/* Animated metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {[
                      { label: "GST Processed", value: "₹2.5M", color: "from-accent-400 to-cyber-400" },
                      { label: "Accuracy", value: "99.9%", color: "from-green-400 to-emerald-400" },
                      { label: "Time Saved", value: "15hrs", color: "from-purple-400 to-pink-400" },
                      { label: "Errors", value: "0", color: "from-red-400 to-orange-400" }
                    ].map((metric, index) => (
                      <motion.div
                        key={metric.label}
                        className="p-4 rounded-xl bg-gradient-to-r from-gray-900/50 to-slate-900/50 border border-gray-800/30"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className="text-xs text-metallic-400 mb-1">{metric.label}</div>
                        <div className={`text-lg font-bold bg-gradient-to-r ${metric.color} bg-clip-text text-transparent`}>
                          {metric.value}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Animated progress bars */}
                  <div className="space-y-3">
                    {[
                      { label: "Compliance Score", progress: 98, color: "bg-accent-400" },
                      { label: "Data Accuracy", progress: 99, color: "bg-cyber-400" },
                      { label: "System Uptime", progress: 100, color: "bg-green-400" }
                    ].map((item, index) => (
                      <motion.div
                        key={item.label}
                        className="space-y-1"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                      >
                        <div className="flex justify-between text-sm">
                          <span className="text-metallic-300">{item.label}</span>
                          <span className="text-metallic-400">{item.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-800 rounded-full h-2">
                          <motion.div
                            className={`h-2 rounded-full ${item.color}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${item.progress}%` }}
                            transition={{ duration: 1.5, delay: 1.5 + index * 0.2 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Floating elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-accent-500 to-cyber-500 rounded-2xl flex items-center justify-center shadow-glow"
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-cyber-500 to-purple-500 rounded-xl flex items-center justify-center shadow-glow"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}