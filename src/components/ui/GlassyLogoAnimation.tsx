"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { 
  Float, 
  PerspectiveCamera, 
  Text, 
  MeshTransmissionMaterial, 
  Environment,
  Decal
} from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

const logos = [
  "/logo/WhatsApp Image 2026-04-23 at 3.15.58 PM.jpeg",
  "/logo/black.jpeg",
  "/logo/blue.jpeg",
  "/logo/purple.jpeg",
  "/logo/yellow.jpeg",
  "/logo/WhatsApp Image 2026-04-23 at 3.15.58 PM.jpeg",
  "/logo/blue.jpeg",
  "/logo/purple.jpeg",
];

const GlassOctahedron = () => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const groupRef = useRef<THREE.Group>(null!);
  
  // Load all textures
  const textures = useLoader(THREE.TextureLoader, logos);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.4;
    groupRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    groupRef.current.rotation.z = Math.cos(t * 0.3) * 0.1;
  });

  // Calculate face centers for decal placement
  // An octahedron has 8 faces.
  const faces = useMemo(() => {
    const size = 2;
    // Normals for the 8 faces of an octahedron
    return [
      { pos: [1, 1, 1], rot: [0.6, 0.8, 0] },
      { pos: [1, 1, -1], rot: [0.6, -0.8, 0] },
      { pos: [1, -1, 1], rot: [-0.6, 0.8, 0] },
      { pos: [1, -1, -1], rot: [-0.6, -0.8, 0] },
      { pos: [-1, 1, 1], rot: [0.6, 2.4, 0] },
      { pos: [-1, 1, -1], rot: [0.6, -2.4, 0] },
      { pos: [-1, -1, 1], rot: [-0.6, 2.4, 0] },
      { pos: [-1, -1, -1], rot: [-0.6, -2.4, 0] },
    ].map(f => ({
      position: new THREE.Vector3(...f.pos).normalize().multiplyScalar(1.2),
      rotation: f.rot
    }));
  }, []);

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef}>
        <octahedronGeometry args={[2, 0]} />
        <MeshTransmissionMaterial
          backside
          samples={16}
          thickness={1.5}
          chromaticAberration={0.05}
          anisotropy={0.1}
          distortion={0.1}
          distortionScale={0.1}
          temporalDistortion={0.1}
          transmission={1}
          meshPhysicalMaterial={false}
          color="#ffffff"
          attenuationDistance={0.5}
          attenuationColor="#ffffff"
          transparent
          opacity={0.5}
        />
        
        {/* Decals for each face */}
        {faces.map((face, i) => (
          <Decal
            key={i}
            position={face.position}
            rotation={face.rotation as any}
            scale={[1, 1, 1]}
          >
            <meshBasicMaterial
              map={textures[i]}
              polygonOffset
              polygonOffsetFactor={-1}
              transparent
              opacity={0.8}
            />
          </Decal>
        ))}
      </mesh>

      {/* Internal Core */}
      <mesh scale={0.4}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial 
          color="#ff0000" 
          emissive="#ff0000" 
          emissiveIntensity={2} 
          toneMapped={false} 
        />
      </mesh>
    </group>
  );
};

export const GlassyLogoAnimation = () => {
  return (
    <div className="relative h-full w-full bg-slate-950/40 rounded-[4rem] overflow-hidden">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={40} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        
        <React.Suspense fallback={null}>
          <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <GlassOctahedron />
          </Float>
          <Environment preset="city" />
        </React.Suspense>
      </Canvas>

      {/* Floating UI Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-12 left-12">
          <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Live Render Engine</span>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic drop-shadow-2xl">
            SnapStaff
          </h2>
          <div className="flex gap-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-1 w-8 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                  className="h-full w-full bg-red-600"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
