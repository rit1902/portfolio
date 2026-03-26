import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

const InteractiveAvatar = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Use springs to make the movement incredibly smooth and fluid
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const rotateX = useTransform(smoothY, [-100, 100], [20, -20]);
  const rotateY = useTransform(smoothX, [-100, 100], [-20, 20]);
  // Subtle glare movement based on rotation
  const glareX = useTransform(smoothX, [-100, 100], ['50%', '-50%']);
  const glareY = useTransform(smoothY, [-100, 100], ['50%', '-50%']);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div 
      style={{ perspective: 1200, display: 'inline-block', position: 'relative', cursor: 'pointer' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          width: 'clamp(200px, 20vw, 260px)',
          aspectRatio: '1/1',
          borderRadius: '50%',
          boxShadow: 'var(--shadow-lg)',
          overflow: 'hidden',
          border: '8px solid var(--bg-light)',
          background: 'var(--sage-green)',
          position: 'relative'
        }}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <img 
          src="/avatar.png" 
          alt="3D Interactive Avatar" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          draggable="false"
        />
        
        {/* Dynamic Glare Effect */}
        <motion.div 
          style={{
            position: 'absolute',
            top: 0, left: 0, width: '200%', height: '200%',
            background: 'radial-gradient(circle at center, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 60%)',
            pointerEvents: 'none',
            x: glareX,
            y: glareY,
          }}
        />
      </motion.div>
    </div>
  );
};

export default InteractiveAvatar;
