import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, MeshWobbleMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

export default function AvatarModel({ onAvatarClick }) {
  const group = useRef();
  const bellRef = useRef();
  
  // Tentacles setup - Using more tentacles and a more organic shape
  const tentacleCount = 12; // Increased count
  const tentacles = useMemo(() => {
    return Array.from({ length: tentacleCount }).map((_, i) => ({
      id: i,
      phase: (i / tentacleCount) * Math.PI * 2,
      offset: new THREE.Vector3(
        Math.cos((i / tentacleCount) * Math.PI * 2) * 0.25,
        -0.05,
        Math.sin((i / tentacleCount) * Math.PI * 2) * 0.25
      ),
      length: 0.8 + Math.random() * 0.4
    }));
  }, []);

  useFrame((state) => {
    const { clock, pointer } = state;
    const t = clock.getElapsedTime();
    
    // Follow mouse smoothly - Moved Y up by 0.3 units
    if (group.current) {
      group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, pointer.x * 1.2, 0.05);
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, pointer.y * 1.0 + 0.1, 0.05);
      
      // Gentle tilt based on movement
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -pointer.x * 0.5, 0.05);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, pointer.y * 0.3, 0.05);
    }
    
    // Pulse effect
    if (bellRef.current) {
      const pulse = 1 + Math.sin(t * 2) * 0.12;
      bellRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  return (
    <group 
      ref={group}
      onClick={onAvatarClick}
      onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'auto'}
      scale={1.3}
    >
      <Float speed={2.5} rotationIntensity={0.6} floatIntensity={1.2}>
        {/* === JELLYFISH BELL === */}
        <mesh ref={bellRef}>
          <sphereGeometry args={[0.42, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <MeshDistortMaterial 
            color="#c5f0db" 
            speed={2.5} 
            distort={0.45} 
            radius={1}
            transparent 
            opacity={0.75}
            roughness={0}
            metalness={0.6}
          />
        </mesh>
        
        {/* Inner Glow Core */}
        <mesh position={[0, -0.05, 0]}>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
        </mesh>

        {/* === TENTACLES === */}
        {tentacles.map((tent) => (
          <Tentacle key={tent.id} offset={tent.offset} phase={tent.phase} length={tent.length} />
        ))}
      </Float>
      
      {/* Light following the jellyfish */}
      <pointLight intensity={1.5} distance={3} color="#ffffff" />
    </group>
  );
}

function Tentacle({ offset, phase, length }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      // Wave motion for the tentacle - more chaotic/organic
      meshRef.current.rotation.z = Math.sin(t * 2 + phase) * 0.25;
      meshRef.current.rotation.x = Math.cos(t * 1.2 + phase) * 0.15;
      
      // Organic stretch wave
      const scaleY = length * (1 + Math.sin(t * 2.5 + phase) * 0.15);
      meshRef.current.scale.set(1.2, scaleY, 1.2); // Thicker tentacles
    }
  });

  return (
    <mesh ref={meshRef} position={offset} rotation={[Math.PI, 0, 0]}>
      {/* Thicker Cylinder with more segments for better wobbling */}
      <cylinderGeometry args={[0.02, 0.002, 1, 12, 12]} />
      <MeshWobbleMaterial 
        color="#ffffff" 
        factor={0.8} // Increased factor for more organic movement
        speed={1.5} 
        transparent 
        opacity={0.45}
      />
    </mesh>
  );
}
