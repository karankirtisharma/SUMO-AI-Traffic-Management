import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [isClicking, setIsClicking] = useState(false);
  const [cursorVariant, setCursorVariant] = useState('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only enable custom cursor on desktop
    if (window.innerWidth < 768) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.closest('button')) {
        setCursorVariant('button');
      } else if (target.tagName === 'A' || target.closest('a')) {
        setCursorVariant('link');
      } else if (target.classList.contains('card-hover') || target.closest('.card-hover')) {
        setCursorVariant('card');
      }
    };

    const handleMouseLeave = () => {
      setCursorVariant('default');
    };

    // Add event listeners to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, .card-hover');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter as EventListener);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter as EventListener);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, [cursorX, cursorY]);

  const variants = {
    default: {
      width: 32,
      height: 32,
      backgroundColor: 'rgba(245, 158, 11, 0.6)',
      border: 'none',
      scale: 1,
    },
    button: {
      width: 60,
      height: 60,
      backgroundColor: 'transparent',
      border: '2px solid rgba(245, 158, 11, 0.8)',
      scale: 1.2,
    },
    link: {
      width: 40,
      height: 40,
      backgroundColor: 'rgba(245, 158, 11, 0.3)',
      border: 'none',
      scale: 1.1,
    },
    card: {
      width: 80,
      height: 80,
      backgroundColor: 'transparent',
      border: '2px solid rgba(245, 158, 11, 0.6)',
      scale: 1,
    },
  };

  // Don't render on mobile
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    return null;
  }

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-50 rounded-full mix-blend-difference"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
      }}
      variants={variants}
      animate={cursorVariant}
      transition={{
        type: 'spring',
        stiffness: 500,
        damping: 28,
      }}
    >
      {isClicking && (
        <motion.div
          className="absolute inset-0 rounded-full bg-yellow-400"
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.div>
  );
};

export default CustomCursor;
