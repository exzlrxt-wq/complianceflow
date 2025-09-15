import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { theme, actualTheme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-12 h-6 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent"
      style={{
        background: actualTheme === 'dark' 
          ? 'linear-gradient(135deg, #1e293b, #334155)' 
          : 'linear-gradient(135deg, #fbbf24, #f59e0b)'
      }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${actualTheme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {/* Toggle circle */}
      <motion.div
        className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-lg"
        animate={{
          x: actualTheme === 'dark' ? 26 : 2,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30
        }}
        style={{
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
        }}
      >
        {/* Icon inside circle */}
        <div className="flex items-center justify-center w-full h-full text-xs">
          {actualTheme === 'dark' ? '🌙' : '☀️'}
        </div>
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;