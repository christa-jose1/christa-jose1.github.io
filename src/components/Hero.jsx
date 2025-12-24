// src/components/sections/Hero.tsx - FULL FUTURISTIC 3D DESK SCENE (LIMITED MOUSE ROTATION + ALL ANIMATIONS)
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense } from 'react';
import { OrbitControls, Float, RoundedBox, Preload } from '@react-three/drei';
import * as THREE from 'three';

// Fixed code line presets (varied widths/offsets/colors - cyan/multi theme)
const codeLinePresets = [
  // 8 lines
  [
    { width: 0.75, offset: 0.0, color: '#ff6b9d' },
    { width: 0.55, offset: 0.03, color: '#50fa7b' },
    { width: 0.85, offset: -0.02, color: '#f1fa8c' },
    { width: 0.45, offset: 0.04, color: '#bd93f9' },
    { width: 0.7, offset: -0.01, color: '#00f5ff' },
    { width: 0.6, offset: 0.02, color: '#ff6b9d' },
    { width: 0.8, offset: -0.03, color: '#50fa7b' },
    { width: 0.5, offset: 0.01, color: '#f1fa8c' }
  ],
  // 7 lines
  [
    { width: 0.7, offset: 0.02, color: '#bd93f9' },
    { width: 0.5, offset: -0.03, color: '#00f5ff' },
    { width: 0.8, offset: 0.05, color: '#ff6b9d' },
    { width: 0.55, offset: 0, color: '#50fa7b' },
    { width: 0.65, offset: -0.02, color: '#f1fa8c' },
    { width: 0.6, offset: 0.04, color: '#bd93f9' },
    { width: 0.75, offset: -0.01, color: '#00f5ff' }
  ],
  // 6 lines
  [
    { width: 0.8, offset: 0, color: '#f1fa8c' },
    { width: 0.5, offset: 0.03, color: '#bd93f9' },
    { width: 0.7, offset: -0.02, color: '#00f5ff' },
    { width: 0.6, offset: 0.04, color: '#ff6b9d' },
    { width: 0.45, offset: -0.01, color: '#50fa7b' },
    { width: 0.75, offset: 0.02, color: '#f1fa8c' }
  ],
  // 5 lines
  [
    { width: 0.6, offset: 0.02, color: '#00f5ff' },
    { width: 0.4, offset: -0.03, color: '#ff6b9d' },
    { width: 0.85, offset: 0, color: '#50fa7b' },
    { width: 0.5, offset: 0.04, color: '#f1fa8c' },
    { width: 0.7, offset: -0.01, color: '#bd93f9' }
  ],
  // 4 lines
  [
    { width: 0.55, offset: 0, color: '#bd93f9' },
    { width: 0.8, offset: 0.03, color: '#00f5ff' },
    { width: 0.4, offset: -0.02, color: '#ff6b9d' },
    { width: 0.7, offset: 0.01, color: '#50fa7b' }
  ]
];

// FloatingCodeBlock
const FloatingCodeBlock = ({ position, rotation, scale = 1, color = '#00f5ff', lines = 6, delay = 0 }) => {
  const ref = useRef(null);
  const glowRef = useRef(null);
  const typingRefs = useRef([]);

  const preset = codeLinePresets[Math.min(lines - 4, 4)];
  const codeLines = preset.slice(0, lines);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + delay) * 0.08;
      ref.current.rotation.y = rotation[1] + Math.sin(state.clock.elapsedTime * 0.3 + delay) * 0.02;
    }
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.15 + Math.sin(state.clock.elapsedTime * 2 + delay) * 0.1;
    }
    typingRefs.current.forEach((mesh, i) => {
      if (mesh) {
        const progress = ((state.clock.elapsedTime * 0.8 + delay + i * 0.2) % 3) / 3;
        mesh.scale.x = progress < 1 ? progress : 1;
      }
    });
  });

  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      <mesh>
        <planeGeometry args={[1.1, 0.8]} />
        <meshPhysicalMaterial color="#0a1428" transparent opacity={0.75} roughness={0.1} metalness={0.1} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={glowRef} position={[0, 0, -0.02]}>
        <planeGeometry args={[1.2, 0.9]} />
        <meshBasicMaterial color={color} transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.4, 0.001]}><planeGeometry args={[1.1, 0.015]} /><meshBasicMaterial color={color} transparent opacity={0.6} /></mesh>
      <mesh position={[0, -0.4, 0.001]}><planeGeometry args={[1.1, 0.008]} /><meshBasicMaterial color={color} transparent opacity={0.3} /></mesh>
      <mesh position={[-0.55, 0, 0.001]}><planeGeometry args={[0.008, 0.8]} /><meshBasicMaterial color={color} transparent opacity={0.4} /></mesh>
      <mesh position={[0.55, 0, 0.001]}><planeGeometry args={[0.008, 0.8]} /><meshBasicMaterial color={color} transparent opacity={0.4} /></mesh>
      {codeLines.map((line, i) => (
        <mesh key={i} ref={el => el && (typingRefs.current[i] = el)} position={[-0.42 + line.offset, 0.28 - i * 0.1, 0.002]}>
          <planeGeometry args={[line.width, 0.035]} />
          <meshBasicMaterial color={line.color} transparent opacity={0.95} />
        </mesh>
      ))}
      <mesh position={[0.3, 0.28 - (lines - 1) * 0.1, 0.003]}>
        <planeGeometry args={[0.015, 0.04]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
    </group>
  );
};

// GlowParticle (fixed)
const fixedGlowParticles = Array.from({ length: 18 }, (_, i) => ({
  position: [(i % 6 - 3) * 1.5, (Math.floor(i / 6) % 3) * 1 + 0.8, (i % 5 - 2) * 1.5],
  color: ['#00f5ff', '#915eff', '#ff6b9d', '#50fa7b'][i % 4],
  size: 0.2 + (i % 5) * 0.08,
  speed: 0.25 + (i % 4) * 0.1
}));

const GlowParticle = ({ position, color, size, speed }) => {
  const ref = useRef(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3;
      ref.current.position.x = position[0] + Math.cos(state.clock.elapsedTime * speed * 0.5) * 0.1;
      ref.current.scale.setScalar(size * (0.85 + Math.sin(state.clock.elapsedTime * 2 * speed) * 0.15));
    }
  });
  return <mesh ref={ref} position={position}><sphereGeometry args={[1, 16, 16]} /><meshBasicMaterial color={color} transparent opacity={0.25} /></mesh>;
};

// FloatingParticles (fixed, 100 particles)
const fixedFloatingParticles = Array.from({ length: 100 }, (_, i) => ({
  position: [(i % 10 - 5) * 1.2, (Math.floor(i / 10) % 10 - 5) * 0.6, (Math.floor(i / 100) - 0.5) * 8],
  size: 0.008 + (i % 10) * 0.003,
  speed: 0.2 + (i % 5) * 0.1,
  offset: (i % 12) * 0.5,
  color: ['#00f5ff', '#915eff', '#ff6b9d', '#50fa7b', '#f1fa8c'][i % 5]
}));

const FloatingParticles = () => {
  const ref = useRef(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.children.forEach((child, i) => {
        const p = fixedFloatingParticles[i];
        child.position.y = p.position[1] + Math.sin(state.clock.elapsedTime * p.speed + p.offset) * 0.5;
        child.position.x = p.position[0] + Math.cos(state.clock.elapsedTime * p.speed * 0.5 + p.offset) * 0.2;
      });
    }
  });
  return (
    <group ref={ref}>
      {fixedFloatingParticles.map((p, i) => (
        <mesh key={i} position={p.position}>
          <sphereGeometry args={[p.size, 8, 8]} />
          <meshBasicMaterial color={p.color} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
};

// Laptop
const Laptop = () => {
  const screenRef = useRef(null);
  const keyMeshes = useRef([]);

  const keyPositions = Array.from({ length: 56 }, (_, i) => [-0.52 + (i % 14) * 0.08, 0.12 - Math.floor(i / 14) * 0.065]);

  const screenWidths = [0.8, 0.55, 0.9, 0.45, 0.75, 0.6, 0.5, 0.85, 0.4, 0.7, 0.65, 0.75];

  useFrame((state) => {
    if (screenRef.current?.material) {
      screenRef.current.material.emissiveIntensity = 1.0 + Math.sin(state.clock.elapsedTime * 1.5) * 0.3;
    }
    const keyIndex = Math.floor(state.clock.elapsedTime * 8) % keyMeshes.current.length;
    keyMeshes.current.forEach((mesh, i) => {
      if (mesh?.material) {
        const active = i === keyIndex;
        mesh.position.y = active ? -0.008 : 0;
        mesh.material.opacity = active ? 0.9 : 0.4;
      }
    });
  });

  return (
    <group>
      {/* Full laptop geometry */}
      <mesh position={[0, -0.02, 0.15]} rotation={[-0.08, 0, 0]}>
        <RoundedBox args={[1.4, 0.04, 0.9]} radius={0.015}>
          <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.15} />
        </RoundedBox>
      </mesh>
      <mesh position={[0, 0, 0.15]} rotation={[-0.08, 0, 0]}>
        <RoundedBox args={[1.3, 0.015, 0.8]} radius={0.008}>
          <meshStandardMaterial color="#0a0f1a" metalness={0.7} roughness={0.3} />
        </RoundedBox>
      </mesh>
      <group position={[0, 0.015, 0.18]} rotation={[-0.08, 0, 0]}>
        {keyPositions.map((pos, i) => (
          <mesh key={i} ref={el => el && (keyMeshes.current[i] = el)} position={[pos[0], 0, pos[1]]}>
            <RoundedBox args={[0.06, 0.012, 0.045]} radius={0.004}>
              <meshBasicMaterial color="#915eff" transparent opacity={0.4} />
            </RoundedBox>
          </mesh>
        ))}
      </group>
      <mesh position={[0, 0.012, -0.18]} rotation={[-0.08, 0, 0]}>
        <RoundedBox args={[0.35, 0.005, 0.22]} radius={0.01}>
          <meshStandardMaterial color="#151530" metalness={0.8} roughness={0.2} />
        </RoundedBox>
      </mesh>
      <mesh position={[0, 0.02, -0.32]}>
        <boxGeometry args={[1.3, 0.04, 0.025]} />
        <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.1} />
      </mesh>
      <group position={[0, 0.48, -0.36]} rotation={[0.15, 0, 0]}>
        <mesh>
          <RoundedBox args={[1.45, 0.95, 0.02]} radius={0.01}>
            <meshStandardMaterial color="#1a1a2e" metalness={0.9} roughness={0.1} />
          </RoundedBox>
        </mesh>
        <mesh position={[0, 0, 0.012]}>
          <RoundedBox args={[1.4, 0.9, 0.008]} radius={0.008}>
            <meshStandardMaterial color="#0a0a15" metalness={0.5} roughness={0.4} />
          </RoundedBox>
        </mesh>
        <mesh ref={screenRef} position={[0, 0, 0.018]}>
          <planeGeometry args={[1.28, 0.78]} />
          <meshStandardMaterial color="#0a1628" emissive="#00f5ff" emissiveIntensity={1.0} />
        </mesh>
        {screenWidths.map((width, i) => (
          <mesh key={i} position={[-0.45, 0.32 - i * 0.055, 0.02]}>
            <planeGeometry args={[width, 0.022]} />
            <meshBasicMaterial color={i % 4 === 0 ? '#00f5ff' : i % 4 === 1 ? '#915eff' : i % 4 === 2 ? '#50fa7b' : '#ff6b9d'} transparent opacity={0.9} />
          </mesh>
        ))}
        <pointLight position={[0, 0, 0.2]} intensity={1} color="#00f5ff" distance={2} />
      </group>
      <mesh position={[0, 0.48, -0.375]} rotation={[0.15, Math.PI, 0]}>
        <circleGeometry args={[0.06, 32]} />
        <meshBasicMaterial color="#915eff" transparent opacity={0.3} />
      </mesh>
    </group>
  );
};

// DeskAccessories
const DeskAccessories = () => {
  const steamRef = useRef(null);

  useFrame((state) => {
    if (steamRef.current) {
      steamRef.current.children.forEach((child, i) => {
        child.position.y = 0.1 + ((state.clock.elapsedTime * 0.3 + i * 0.2) % 0.3);
        child.material.opacity = 0.3 - ((state.clock.elapsedTime * 0.3 + i * 0.2) % 0.3);
      });
    }
  });

  return (
    <group>
      {/* Coffee mug + steam */}
      <group position={[-0.95, 0.02, 0.4]}>
        <mesh><cylinderGeometry args={[0.06, 0.055, 0.12, 16]} /><meshStandardMaterial color="#1a1a2e" metalness={0.3} roughness={0.6} /></mesh>
        <mesh position={[0, 0.04, 0]}><cylinderGeometry args={[0.052, 0.052, 0.02, 16]} /><meshStandardMaterial color="#3d2817" metalness={0.2} roughness={0.8} /></mesh>
        <mesh position={[0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.035, 0.012, 8, 16, Math.PI]} /><meshStandardMaterial color="#1a1a2e" metalness={0.3} roughness={0.6} /></mesh>
        <group ref={steamRef} position={[0, 0.06, 0]}>
          <mesh position={[0, 0.1, 0]}><sphereGeometry args={[0.015, 8, 8]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.2} /></mesh>
          <mesh position={[0, 0.13, 0]}><sphereGeometry args={[0.015, 8, 8]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.15} /></mesh>
          <mesh position={[0, 0.16, 0]}><sphereGeometry args={[0.015, 8, 8]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.1} /></mesh>
        </group>
      </group>
      {/* Plant */}
      <group position={[1, 0.02, 0.35]}>
        <mesh><cylinderGeometry args={[0.055, 0.045, 0.08, 16]} /><meshStandardMaterial color="#2d4a3e" metalness={0.2} roughness={0.8} /></mesh>
        <mesh position={[0, 0.035, 0]}><cylinderGeometry args={[0.048, 0.048, 0.015, 16]} /><meshStandardMaterial color="#1a1208" roughness={1} /></mesh>
        <mesh position={[0, 0.08, 0]} rotation={[0.3, 0, 0]}><sphereGeometry args={[0.025, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#2d5a3e" /></mesh>
        <mesh position={[0.02, 0.095, 0]} rotation={[0.2, 0.8, 0.2]}><sphereGeometry args={[0.025, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#2d5a3e" /></mesh>
        <mesh position={[-0.02, 0.11, 0]} rotation={[0.1, 1.6, 0.4]}><sphereGeometry args={[0.025, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#2d5a3e" /></mesh>
        <mesh position={[0, 0.125, 0.02]} rotation={[0, 2.4, 0.6]}><sphereGeometry args={[0.025, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#2d5a3e" /></mesh>
        <mesh position={[0, 0.14, -0.02]} rotation={[-0.1, 3.2, 0.8]}><sphereGeometry args={[0.025, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#2d5a3e" /></mesh>
      </group>
      {/* Desk mat */}
      <mesh position={[0, -0.04, 0.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <RoundedBox args={[2, 1.2, 0.01]} radius={0.02}>
          <meshStandardMaterial color="#0a0f18" metalness={0.3} roughness={0.8} />
        </RoundedBox>
      </mesh>
      {/* Desk edge glow */}
      <mesh position={[0, -0.048, 0.65]}>
        <boxGeometry args={[2.2, 0.008, 0.008]} />
        <meshBasicMaterial color="#00f5ff" transparent opacity={0.5} />
      </mesh>
      {/* Phone stand */}
      <group position={[0.9, 0.02, -0.1]} rotation={[0, -0.3, 0]}>
        <mesh rotation={[0.5, 0, 0]}>
          <RoundedBox args={[0.08, 0.14, 0.01]} radius={0.003}>
            <meshStandardMaterial color="#1a1a2e" metalness={0.8} roughness={0.2} />
          </RoundedBox>
        </mesh>
        <mesh position={[0, 0.06, 0.005]} rotation={[0.5, 0, 0]}>
          <planeGeometry args={[0.065, 0.11]} />
          <meshStandardMaterial color="#0a1628" emissive="#915eff" emissiveIntensity={0.2} />
        </mesh>
      </group>
    </group>
  );
};

const Scene = () => (
  <group position={[0, -0.3, 0]}>
    <Float speed={0.3} rotationIntensity={0.01} floatIntensity={0.03}>
      <Laptop />
      <DeskAccessories />
    </Float>
    <FloatingCodeBlock position={[-2.2, 0.8, -0.8]} rotation={[0, 0.4, 0]} color="#00f5ff" lines={7} delay={0} />
    <FloatingCodeBlock position={[-2.5, 0.1, 0]} rotation={[0, 0.5, 0]} color="#915eff" lines={5} scale={0.75} delay={1} />
    <FloatingCodeBlock position={[2.2, 1, -0.8]} rotation={[0, -0.4, 0]} color="#ff6b9d" lines={6} delay={0.5} />
    <FloatingCodeBlock position={[2.4, 0, 0.2]} rotation={[0, -0.5, 0]} color="#50fa7b" lines={4} scale={0.65} delay={1.5} />
    <FloatingCodeBlock position={[-1.5, 1.6, -1.2]} rotation={[0.05, 0.25, 0]} color="#00f5ff" lines={5} scale={0.6} delay={2} />
    <FloatingCodeBlock position={[1.5, 1.4, -1.2]} rotation={[-0.05, -0.25, 0]} color="#bd93f9" lines={5} scale={0.65} delay={2.5} />
    <FloatingCodeBlock position={[0, 1.8, -1.8]} rotation={[0.1, 0, 0]} color="#f1fa8c" lines={8} scale={0.9} delay={3} />
    {fixedGlowParticles.map((p, i) => <GlowParticle key={i} position={p.position} color={p.color} size={p.size} speed={p.speed} />)}
    <FloatingParticles />
    <ambientLight intensity={0.8} />
    <directionalLight position={[5, 10, 5]} intensity={1.5} color="#ffffff" />
    <pointLight position={[0, 3, 2]} intensity={1} color="#ffffff" />
    <pointLight position={[-3, 1.5, 1]} intensity={1.2} color="#00f5ff" />
    <pointLight position={[3, 1.5, 1]} intensity={1.2} color="#ff6b9d" />
    <pointLight position={[0, 1, -2]} intensity={1} color="#915eff" />
    <spotLight position={[0, 4, 4]} angle={0.6} penumbra={1} intensity={0.8} color="#ffffff" />
    <pointLight position={[-1.5, 0.5, 1.5]} intensity={0.5} color="#00f5ff" />
    <pointLight position={[1.5, 0.5, 1.5]} intensity={0.5} color="#ff6b9d" />
  </group>
);

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <Canvas
          shadows
          camera={{ position: [2.5, 1.2, 4], fov: 42 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.12}
              maxPolarAngle={Math.PI / 2.1}
              minPolarAngle={Math.PI / 3.2}
              maxAzimuthAngle={Math.PI / 5}
              minAzimuthAngle={-Math.PI / 5}
            />
            <fog attach="fog" args={['#050816', 6, 16]} />
            <Scene />
          </Suspense>
          <Preload all />
        </Canvas>
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/10 via-transparent to-purple-900/10 pointer-events-none" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-8 z-10">
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <motion.h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8">
            Hi, I'm <motion.span className="text-cyan-400" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>Your Name</motion.span>
          </motion.h1>
          <motion.p className="text-2xl md:text-4xl text-gray-300 max-w-4xl">
            I develop full-stack applications,<br className="hidden sm:block" /> AI-powered solutions & 3D experiences
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-8 h-14 border-2 border-cyan-400 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 24, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-2 h-5 bg-cyan-400 rounded-full mt-2"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;