import React, { useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { HeritageArch, HeritagePillar, HeritageLotus, HeritageFloralMotif } from './HeritageIcons';

const ParallaxBackground = () => {
  const { scrollYProgress } = useScroll();
  
  // High-performance spring for silky smooth scrolling
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 30,
    stiffness: 150,
    mass: 0.1
  });
  
  // Grouped transformations for Layer Pooling (Foreground, Middle, Background)
  const yBg = useTransform(smoothProgress, [0, 1], [0, -400]);
  const yMid = useTransform(smoothProgress, [0, 1], [0, -800]);
  const yFore = useTransform(smoothProgress, [0, 1], [0, 1200]);

  const gold = "#d4af37";

  return (
    <div style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      width: '100vw', 
      height: '100vh', 
      zIndex: -10, 
      overflow: 'hidden', 
      pointerEvents: 'none',
      contain: 'strict',
      background: '#2d0a0a' // Deep Maroon Base
    }}>
      
      {/* BACKGROUND LAYER (Deep Arches & Far Pillars) */}
      <motion.div style={{ y: yBg, opacity: 0.8, willChange: 'transform', position: 'absolute', width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', top: '5%', left: '50%', transform: 'translateX(-50%)', width: '1000px' }}>
          <HeritageArch opacity={0.2} color={gold} />
        </div>
        
        {/* Distant Architectural Pillars - Denser */}
        <div style={{ position: 'absolute', bottom: '0%', left: '0%', width: '150px' }}>
          <HeritagePillar opacity={0.15} color={gold} />
        </div>
        <div style={{ position: 'absolute', bottom: '0%', left: '15%', width: '120px' }}>
          <HeritagePillar opacity={0.1} color={gold} />
        </div>
        <div style={{ position: 'absolute', bottom: '0%', right: '0%', width: '150px' }}>
          <HeritagePillar opacity={0.15} color={gold} />
        </div>
        <div style={{ position: 'absolute', bottom: '0%', right: '15%', width: '120px' }}>
          <HeritagePillar opacity={0.1} color={gold} />
        </div>
      </motion.div>

      {/* MIDDLE LAYER (Flowers & Medium Arches) */}
      <motion.div style={{ y: yMid, willChange: 'transform', position: 'absolute', width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', top: '10%', left: '5%', width: '300px', transform: 'rotate(15deg)' }}>
          <HeritageFloralMotif opacity={0.3} color={gold} />
        </div>
        <div style={{ position: 'absolute', top: '15%', left: '30%', width: '150px', opacity: 0.1 }}>
             <HeritageFloralMotif color={gold} />
        </div>
        
        <div style={{ position: 'absolute', top: '30%', right: '2%', width: '500px' }}>
          <HeritageArch opacity={0.25} color={gold} />
        </div>
        <div style={{ position: 'absolute', bottom: '20%', right: '20%', width: '200px', opacity: 0.15 }}>
             <HeritageLotus color={gold} />
        </div>
        
        <div style={{ position: 'absolute', bottom: '10%', left: '10%', width: '400px' }}>
          <HeritageLotus opacity={0.3} color={gold} />
        </div>
      </motion.div>

      {/* FOREGROUND LAYER (Intricate Flowers & Sharp Details) */}
      <motion.div style={{ y: yFore, willChange: 'transform', position: 'absolute', width: '100%', height: '100%' }}>
        <div style={{ position: 'absolute', top: '20%', right: '5%', width: '400px' }}>
          <HeritageLotus opacity={0.3} color={gold} />
        </div>
        
        <div style={{ position: 'absolute', bottom: '5%', right: '8%', width: '350px', transform: 'rotate(-25deg)' }}>
          <HeritageFloralMotif opacity={0.3} color={gold} />
        </div>
        <div style={{ position: 'absolute', bottom: '15%', right: '40%', width: '150px', opacity: 0.1 }}>
             <HeritageFloralMotif color={gold} />
        </div>
        
        <div style={{ position: 'absolute', bottom: '-5%', left: '2%', width: '250px' }}>
          <HeritagePillar opacity={0.2} color={gold} />
        </div>
      </motion.div>

      {/* Atmospheric Gradients */}
      <div style={{ 
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
        background: 'radial-gradient(circle at 50% 50%, transparent 20%, rgba(45, 10, 10, 0.5) 100%)' 
      }} />
    </div>
  );
};

export default ParallaxBackground;
