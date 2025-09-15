import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface HanddrawnTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  strokeColor?: string;
  fillColor?: string;
  strokeWidth?: number;
}

export default function HanddrawnText({ 
  text, 
  className = '', 
  delay = 0, 
  duration = 3,
  strokeColor = '#00e5ff',
  fillColor = 'transparent',
  strokeWidth = 2
}: HanddrawnTextProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!pathRef.current) return;
    
    const path = pathRef.current;
    const length = path.getTotalLength();
    
    // Set up the starting positions
    path.style.strokeDasharray = length.toString();
    path.style.strokeDashoffset = length.toString();
  }, []);

  const generateHanddrawnPath = (text: string, width: number, height: number) => {
    // Simple handdrawn effect - you can make this more sophisticated
    const chars = text.length;
    const charWidth = width / chars;
    let path = `M 10 ${height / 2}`;
    
    for (let i = 0; i < chars; i++) {
      const x = 10 + i * charWidth + Math.random() * 5 - 2.5; // Add slight randomness
      const y = height / 2 + Math.sin(i * 0.5) * 10 + Math.random() * 8 - 4;
      
      if (i === 0) {
        path += ` L ${x} ${y}`;
      } else {
        // Create curves for more natural handdrawn look
        const prevX = 10 + (i - 1) * charWidth;
        const prevY = height / 2 + Math.sin((i - 1) * 0.5) * 10;
        const cp1x = prevX + charWidth * 0.3;
        const cp1y = prevY + Math.random() * 10 - 5;
        const cp2x = x - charWidth * 0.3;
        const cp2y = y + Math.random() * 10 - 5;
        
        path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x} ${y}`;
      }
    }
    
    return path;
  };


  return (
    <div className={`relative inline-block ${className}`}>
      {/* Regular text (hidden but used for sizing) */}
      <span className="opacity-0 select-none pointer-events-none">{text}</span>
      
      {/* Handdrawn overlay */}
      <motion.svg
        ref={svgRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 300 60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay, duration: 0.3 }}
      >
        <motion.path
          ref={pathRef}
          d={generateHanddrawnPath(text, 300, 60)}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ 
            strokeDashoffset: 1000, 
            fill: 'transparent',
            opacity: 1
          }}
          animate={{ 
            strokeDashoffset: 0, 
            fill: fillColor,
            opacity: 1
          }}
          transition={{
            strokeDashoffset: {
              duration: duration,
              ease: "easeInOut",
              delay: delay
            },
            fill: {
              duration: 0.3,
              delay: delay + duration - 0.3
            }
          }}
          style={{
            filter: 'drop-shadow(0 0 8px currentColor)'
          }}
        />
      </motion.svg>
      
      {/* Text content - only show after drawing is complete */}
      <motion.span
        className="relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ 
          delay: delay + duration, 
          duration: 0.3,
          ease: "easeOut"
        }}
      >
        {text}
      </motion.span>
    </div>
  );
}
