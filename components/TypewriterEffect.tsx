import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface TypewriterEffectProps {
  words: string[];
  className?: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  delayBetweenWords?: number;
  cursorColor?: string;
  textColor?: string;
  loop?: boolean;
}

export default function TypewriterEffect({
  words,
  className = '',
  typeSpeed = 100,
  deleteSpeed = 50,
  delayBetweenWords = 2000,
  cursorColor = '#00e5ff',
  textColor = '#ffffff',
  loop = true
}: TypewriterEffectProps) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);

  useEffect(() => {
    if (words.length === 0) return;

    const currentWord = words[currentWordIndex];
    
    if (isWaiting) {
      const waitTimer = setTimeout(() => {
        setIsWaiting(false);
        setIsDeleting(true);
      }, delayBetweenWords);
      return () => clearTimeout(waitTimer);
    }

    if (!isDeleting) {
      // Typing
      if (currentText.length < currentWord.length) {
        const timer = setTimeout(() => {
          setCurrentText(currentWord.slice(0, currentText.length + 1));
        }, typeSpeed + Math.random() * 50); // Add slight randomness for more natural feel
        return () => clearTimeout(timer);
      } else {
        // Word complete, start waiting
        setIsWaiting(true);
      }
    } else {
      // Deleting
      if (currentText.length > 0) {
        const timer = setTimeout(() => {
          setCurrentText(currentText.slice(0, -1));
        }, deleteSpeed);
        return () => clearTimeout(timer);
      } else {
        // Deletion complete, move to next word
        setIsDeleting(false);
        if (loop || currentWordIndex < words.length - 1) {
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }
  }, [currentText, currentWordIndex, isDeleting, isWaiting, words, typeSpeed, deleteSpeed, delayBetweenWords, loop]);

  return (
    <div className={`relative inline-block ${className}`}>
      <motion.span
        style={{ color: textColor }}
        className="font-bold"
        key={currentText}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.1 }}
      >
        {currentText}
        
        {/* Animated cursor */}
        <motion.span
          style={{ color: cursorColor }}
          animate={{
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="ml-1"
        >
          |
        </motion.span>
      </motion.span>
      
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 blur-sm opacity-50 pointer-events-none"
        style={{ color: cursorColor }}
        animate={{
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {currentText}|
      </motion.div>
    </div>
  );
}
