import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface OutlinedTextProps {
  text: string;
  className?: string;
  strokeColor?: string;
  fillColor?: string;
  strokeWidth?: number;
  animationType?: 'draw' | 'glow' | 'pulse' | 'scan' | 'glitch';
  delay?: number;
}

export default function OutlinedText({
  text,
  className = '',
  strokeColor = '#00e5ff',
  fillColor = 'transparent',
  strokeWidth = 2,
  animationType = 'draw',
  delay = 0
}: OutlinedTextProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay * 1000);
    return () => clearTimeout(timer);
  }, [delay]);

  const getAnimationStyles = () => {
    switch (animationType) {
      case 'draw':
        return {
          WebkitTextStroke: `${strokeWidth}px ${strokeColor}`,
          WebkitTextFillColor: fillColor,
          color: 'transparent',
        };
      case 'glow':
        return {
          WebkitTextStroke: `${strokeWidth}px ${strokeColor}`,
          WebkitTextFillColor: fillColor,
          color: 'transparent',
          textShadow: `0 0 20px ${strokeColor}, 0 0 40px ${strokeColor}, 0 0 60px ${strokeColor}`,
        };
      case 'pulse':
        return {
          WebkitTextStroke: `${strokeWidth}px ${strokeColor}`,
          WebkitTextFillColor: fillColor,
          color: 'transparent',
        };
      case 'scan':
        return {
          WebkitTextStroke: `${strokeWidth}px ${strokeColor}`,
          WebkitTextFillColor: 'transparent',
          color: 'transparent',
          position: 'relative' as const,
        };
      case 'glitch':
        return {
          WebkitTextStroke: `${strokeWidth}px ${strokeColor}`,
          WebkitTextFillColor: fillColor,
          color: 'transparent',
          position: 'relative' as const,
        };
      default:
        return {};
    }
  };

  const getAnimationVariants = () => {
    switch (animationType) {
      case 'draw':
        return {
          hidden: {
            WebkitTextFillColor: 'transparent',
            textShadow: 'none'
          },
          visible: {
            WebkitTextFillColor: fillColor !== 'transparent' ? fillColor : strokeColor,
            textShadow: `0 0 10px ${strokeColor}`,
            transition: {
              duration: 2,
              ease: "easeInOut"
            }
          }
        };
      case 'glow':
        return {
          hidden: { 
            textShadow: 'none',
            opacity: 0.5 
          },
          visible: {
            textShadow: `0 0 20px ${strokeColor}, 0 0 40px ${strokeColor}, 0 0 60px ${strokeColor}`,
            opacity: 1,
            transition: {
              duration: 1.5,
              repeat: Infinity,
              repeatType: "reverse" as const
            }
          }
        };
      case 'pulse':
        return {
          hidden: { scale: 1, opacity: 0.7 },
          visible: {
            scale: [1, 1.05, 1],
            opacity: [0.7, 1, 0.7],
            transition: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }
        };
      case 'scan':
        return {
          hidden: { opacity: 0 },
          visible: { 
            opacity: 1,
            transition: { duration: 0.5 }
          }
        };
      case 'glitch':
        return {
          hidden: { opacity: 1 },
          visible: {
            opacity: [1, 0.8, 1, 0.9, 1],
            x: [0, -2, 2, -1, 0],
            transition: {
              duration: 0.5,
              repeat: Infinity,
              repeatDelay: 3
            }
          }
        };
      default:
        return {};
    }
  };

  return (
    <div className={`relative inline-block ${className}`}>
      <motion.span
        style={{
          ...getAnimationStyles(),
          WebkitTextFillColor: fillColor !== 'transparent' ? fillColor : strokeColor,
        }}
        initial={{ 
          opacity: 0,
          scale: 0.95
        }}
        animate={{ 
          opacity: isVisible ? 1 : 0,
          scale: isVisible ? 1 : 0.95
        }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
          delay: delay
        }}
        className="relative z-10 font-bold"
      >
        {text}
        
        {/* Additional effects based on animation type */}
        {animationType === 'scan' && isVisible && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "linear"
            }}
            style={{
              background: `linear-gradient(90deg, transparent, ${strokeColor}40, transparent)`,
              width: '20px'
            }}
          />
        )}
        
        {animationType === 'glitch' && (
          <>
            <motion.span
              className="absolute inset-0 text-red-500"
              style={{
                WebkitTextStroke: `${strokeWidth}px #ff0040`,
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
              }}
              animate={{
                opacity: [0, 0.8, 0],
                x: [-2, 2, -1],
                y: [1, -1, 0]
              }}
              transition={{
                duration: 0.2,
                repeat: Infinity,
                repeatDelay: 4
              }}
            >
              {text}
            </motion.span>
            <motion.span
              className="absolute inset-0 text-blue-500"
              style={{
                WebkitTextStroke: `${strokeWidth}px #0040ff`,
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
              }}
              animate={{
                opacity: [0, 0.6, 0],
                x: [2, -2, 1],
                y: [-1, 1, 0]
              }}
              transition={{
                duration: 0.15,
                repeat: Infinity,
                repeatDelay: 4.5
              }}
            >
              {text}
            </motion.span>
          </>
        )}
      </motion.span>
      
      {/* Background glow effect */}
      {(animationType === 'glow' || animationType === 'pulse') && isVisible && (
        <motion.div
          className="absolute inset-0 blur-lg opacity-50 pointer-events-none"
          style={{
            WebkitTextStroke: `${strokeWidth * 2}px ${strokeColor}`,
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
          }}
          initial={{ opacity: 0 }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            opacity: { duration: 0.5, delay: delay },
            scale: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          {text}
        </motion.div>
      )}
    </div>
  );
}
