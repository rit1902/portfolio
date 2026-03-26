import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, Html, PerspectiveCamera } from '@react-three/drei';
import AvatarModel from './AvatarModel';
import { motion, AnimatePresence } from 'framer-motion';

// Simple Failsafe Error Boundary
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const HeroAvatar3D = () => {
  const [sayHi, setSayHi] = useState(false);

  const handleAvatarClick = () => {
    setSayHi(true);
    setTimeout(() => setSayHi(false), 3000);
  };

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '45vw', height: '100%', zIndex: 5, pointerEvents: 'auto' }}>
      <ErrorBoundary fallback={<div style={{ padding: '2rem', color: '#ffffff' }}>[Visual Preview Unavailable]</div>}>
        <Canvas gl={{ antialias: true, alpha: true }} dpr={[1, 2]}>
          <PerspectiveCamera makeDefault position={[0, 0.2, 3]} fov={45} />
          
          {/* Oceanic / Ethereal Lighting for Jellyfish */}
          <ambientLight intensity={0.4} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8cb39d" />
          <directionalLight position={[0, 5, 5]} intensity={0.8} color="#a7c4b5" />
          
          <Suspense fallback={<Html center><div style={{ color: '#fff', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', padding: '8px 16px', borderRadius: '30px' }}>Initializing...</div></Html>}>
            <AvatarModel onAvatarClick={handleAvatarClick} />
            <ContactShadows position={[0, -1.2, 0]} opacity={0.3} scale={6} blur={3} far={4} color="#1f3027" />
          </Suspense>
          
          <Environment preset="night" />
        </Canvas>
      </ErrorBoundary>

      <AnimatePresence>
        {sayHi && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -20 }}
            style={{ 
              position: 'absolute', 
              top: '40%', left: '60%', 
              background: 'rgba(255, 255, 255, 0.1)', 
              backdropFilter: 'blur(20px)',
              padding: '1rem 2rem', 
              borderRadius: '2rem', 
              boxShadow: 'var(--shadow-md)', 
              color: '#ffffff', 
              fontWeight: '600', 
              border: '1.5px solid rgba(255,255,255,0.15)',
              pointerEvents: 'none',
              zIndex: 100
            }}
          >
            Floating in Code. 🌊
            <div style={{ position: 'absolute', bottom: '-10px', left: '20px', width: '20px', height: '20px', background: 'inherit', transform: 'rotate(45deg)', borderRight: '1.5px solid rgba(255,255,255,0.15)', borderBottom: '1.5px solid rgba(255,255,255,0.15)' }} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HeroAvatar3D;
