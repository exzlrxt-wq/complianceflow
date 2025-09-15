/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Clash Display', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'SF Mono', 'Consolas', 'monospace'],
      },
      colors: {
        // Professional Metallic Palette
        metallic: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
        steel: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
        platinum: {
          50: '#fafafa',
          100: '#f4f4f5',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#3f3f46',
          800: '#27272a',
          900: '#18181b',
        },
        chrome: {
          50: '#fefefe',
          100: '#fdfdfd',
          200: '#f8f9fa',
          300: '#f1f3f4',
          400: '#e8eaed',
          500: '#dadce0',
          600: '#bdc1c6',
          700: '#9aa0a6',
          800: '#5f6368',
          900: '#202124',
        },
        // Enhanced accent colors with metallic finish
        accent: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        cyber: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        // Legacy colors for compatibility
        base: {
          100: "#0f172a",
          200: "#1e293b",
        },
        muted: "#94a3b8",
      },
      boxShadow: {
        glow: "0 0 20px rgba(16, 185, 129, 0.35)",
        'glow-lg': "0 0 40px rgba(16, 185, 129, 0.25)",
        'glow-xl': "0 0 60px rgba(16, 185, 129, 0.2)",
        'metallic': "0 4px 20px rgba(0, 0, 0, 0.15), 0 1px 3px rgba(0, 0, 0, 0.2)",
        'metallic-lg': "0 10px 40px rgba(0, 0, 0, 0.2), 0 4px 6px rgba(0, 0, 0, 0.1)",
        'inset-metallic': "inset 0 2px 4px rgba(0, 0, 0, 0.1), inset 0 -2px 4px rgba(255, 255, 255, 0.05)",
        'chrome': "0 2px 8px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)",
      },
      backgroundImage: {
        "hero-gradient": "radial-gradient(60% 60% at 50% 40%, rgba(16,185,129,0.12) 0%, rgba(59,130,246,0.08) 50%, rgba(0,0,0,0) 100%)",
        "glass": "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
        "metallic-gradient": "linear-gradient(135deg, rgba(248,250,252,0.1) 0%, rgba(226,232,240,0.05) 50%, rgba(15,23,42,0.1) 100%)",
        "chrome-gradient": "linear-gradient(135deg, rgba(254,254,254,0.1) 0%, rgba(241,243,244,0.08) 25%, rgba(232,234,237,0.06) 50%, rgba(189,193,198,0.04) 75%, rgba(95,99,104,0.02) 100%)",
        "steel-mesh": "radial-gradient(circle at 25% 25%, rgba(148,163,184,0.1) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(71,85,105,0.1) 0%, transparent 50%)",
      },
      backdropBlur: {
        xs: "2px",
        'sm': '4px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      animation: {
        'metallic-shine': 'metallic-shine 3s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slide-up 0.6s ease-out',
        'fade-in': 'fade-in 0.8s ease-out',
      },
      keyframes: {
        'metallic-shine': {
          '0%, 100%': { transform: 'translateX(-100%) skewX(-15deg)' },
          '50%': { transform: 'translateX(100%) skewX(-15deg)' },
        },
        'glow-pulse': {
          '0%, 100%': { 
            boxShadow: '0 0 20px rgba(16, 185, 129, 0.3), 0 0 40px rgba(59, 130, 246, 0.2)' 
          },
          '50%': { 
            boxShadow: '0 0 30px rgba(16, 185, 129, 0.5), 0 0 60px rgba(59, 130, 246, 0.3)' 
          },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '112': '28rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
};
