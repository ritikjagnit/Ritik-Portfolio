import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { playHoverSound, playClickSound } from '../utils/sounds';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState('default'); // 'default' | 'button' | 'card' | 'canvas'
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Detect touch-only devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }

    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      if (target.closest('button') || target.closest('a') || target.getAttribute('role') === 'button') {
        if (cursorState !== 'button') {
          playHoverSound();
          setCursorState('button');
        }
      } else if (target.closest('.glass-card') || target.closest('.tilt-card')) {
        setCursorState('card');
      } else if (target.tagName.toLowerCase() === 'canvas') {
        setCursorState('canvas');
      } else {
        setCursorState('default');
      }
    };

    const handleMouseDown = () => {
      playClickSound();
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorState, isVisible]);

  if (isTouch || !isVisible) return null;

  const ringVariants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      scale: 1,
      borderColor: "rgba(139, 92, 246, 0.5)",
      backgroundColor: "rgba(139, 92, 246, 0.05)",
    },
    button: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      scale: 1.5,
      borderColor: "rgba(6, 182, 212, 0.9)",
      backgroundColor: "rgba(6, 182, 212, 0.15)",
    },
    card: {
      x: mousePosition.x - 30,
      y: mousePosition.y - 30,
      scale: 1.8,
      borderColor: "rgba(236, 72, 153, 0.8)",
      backgroundColor: "rgba(236, 72, 153, 0.1)",
    },
    canvas: {
      x: mousePosition.x - 20,
      y: mousePosition.y - 20,
      scale: 1.3,
      borderColor: "rgba(59, 130, 246, 0.8)",
      backgroundColor: "rgba(59, 130, 246, 0.15)",
    }
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none backdrop-blur-[1px]"
        variants={ringVariants}
        animate={cursorState}
        transition={{ type: "spring", stiffness: 400, damping: 25, mass: 0.2 }}
      />
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-cyan-400 pointer-events-none shadow-[0_0_10px_#06b6d4]"
        animate={{
          x: mousePosition.x - 5,
          y: mousePosition.y - 5,
          scale: cursorState === 'button' ? 1.4 : 1,
        }}
        transition={{ type: "spring", stiffness: 1200, damping: 50, mass: 0.05 }}
      />
    </div>
  );
};

export default CustomCursor;

