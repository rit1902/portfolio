import React, { useMemo } from 'react';

const GlassEffect = React.memo(({ bubbleCount = 5, dripCount = 15 }) => {
  // Rising Bubbles (Minimized for aggressive performance)
  const bubbles = useMemo(() => Array.from({ length: bubbleCount }).map((_, i) => {
    const size = Math.random() * 4 + 2; 
    const left = Math.random() * 100;
    const duration = Math.random() * 4 + 5; 
    const delay = Math.random() * 5;
    const opacity = Math.random() * 0.15 + 0.05;

    return (
      <div
        key={`bubble-${i}`}
        className="bubble"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          left: `${left}%`,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
          background: `rgba(255, 255, 255, ${opacity})`,
          willChange: 'transform'
        }}
      />
    );
  }), [bubbleCount]);

  // Optimized SVG Droplets (Aggressively reduced to eliminate lag)
  const dropletShapes = useMemo(() => {
    const shapes = [];
    
    // Minimal chunks for aesthetic depth without performance cost
    for (let i = 0; i < dripCount; i++) {
      const isBig = Math.random() > 0.85; 
      const r = isBig ? Math.random() * 4 + 3 : Math.random() * 1.5 + 0.5;
      const cx = Math.random() * 100;
      const cy = Math.random() * 100;
      const opacity = Math.random() * 0.3 + 0.1;
      
      const rx = r;
      const ry = isBig ? r * (1.1 + Math.random() * 0.3) : r;
      
      shapes.push(
        <ellipse
          key={`chunk-${i}`}
          cx={`${cx}%`}
          cy={`${cy}%`}
          rx={`${rx}`}
          ry={`${ry}`}
          fill="rgba(255, 255, 255, 0.3)"
          style={{ opacity, pointerEvents: 'none' }}
        />
      );
    }

    // REMOVED 'MIST' PARTICLES FOR MAX PERFORMANCE
    return shapes;
  }, [dripCount]);

  return (
    <div className="glass-bubbles-container" style={{ pointerEvents: 'none', contain: 'strict' }}>
      {bubbles}
      <svg 
        style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      >
        {dropletShapes}
      </svg>
    </div>
  );
});

export default GlassEffect;
