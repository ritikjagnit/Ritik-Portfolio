import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MouseTrail = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let particleId = 0;
    const colors = ['#8b5cf6', '#3b82f6', '#06b6d4', '#ec4899'];

    const handleMouseMove = (e) => {
      // Throttle particle creation
      if (Math.random() > 0.4) return;

      const newParticle = {
        id: particleId++,
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)]
      };

      setParticles((prev) => [...prev.slice(-18), newParticle]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9995] overflow-hidden">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0.8, scale: 1, x: p.x - p.size / 2, y: p.y - p.size / 2 }}
            animate={{ opacity: 0, scale: 0, y: p.y - 30 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              position: 'fixed',
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: p.color,
              boxShadow: `0 0 12px ${p.color}`,
              pointerEvents: 'none'
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default MouseTrail;
