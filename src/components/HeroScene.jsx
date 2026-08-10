import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, MeshWobbleMaterial, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Starfield particle system
const Starfield = ({ mouse }) => {
  const ref = useRef();
  
  const [positions, colors] = useMemo(() => {
    const count = 3500;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    
    const palette = [
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#3b82f6'),
      new THREE.Color('#06b6d4'),
      new THREE.Color('#ec4899')
    ];

    for (let i = 0; i < count; i++) {
      const r = 2.5 * Math.cbrt(Math.random());
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const color = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = color.r;
      col[i * 3 + 1] = color.g;
      col[i * 3 + 2] = color.b;
    }
    return [pos, col];
  }, []);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.05;
      ref.current.rotation.y -= delta * 0.08;
      // Mouse interaction parallax
      ref.current.rotation.x += (mouse.current.y * 0.05 - ref.current.rotation.x) * 0.02;
      ref.current.rotation.y += (mouse.current.x * 0.05 - ref.current.rotation.y) * 0.02;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} colors={colors} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          vertexColors
          size={0.007}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.8}
        />
      </Points>
    </group>
  );
};

// Cyberpunk Holographic Platform
const HolographicPlatform = () => {
  const ringRef1 = useRef();
  const ringRef2 = useRef();
  const coreRef = useRef();

  useFrame((state, delta) => {
    if (ringRef1.current) ringRef1.current.rotation.z += delta * 0.3;
    if (ringRef2.current) ringRef2.current.rotation.z -= delta * 0.5;
    if (coreRef.current) coreRef.current.rotation.y += delta * 0.2;
  });

  return (
    <group position={[0, -1.2, 0]}>
      {/* Outer Ring */}
      <mesh ref={ringRef1} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.6, 1.65, 64]} />
        <meshBasicMaterial color="#8b5cf6" side={THREE.DoubleSide} transparent opacity={0.6} />
      </mesh>

      {/* Inner Cyan Ring */}
      <mesh ref={ringRef2} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.2, 1.23, 64]} />
        <meshBasicMaterial color="#06b6d4" side={THREE.DoubleSide} transparent opacity={0.8} />
      </mesh>

      {/* Center Hologram Base Grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <cylinderGeometry args={[1.5, 1.5, 0.1, 32]} />
        <meshStandardMaterial color="#0a0b16" roughness={0.2} metalness={0.8} />
      </mesh>
    </group>
  );
};

// Floating Tech Orbs
const OrbitingTech = ({ name, color, position, speed }) => {
  const ref = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed;
    ref.current.position.x = position[0] + Math.sin(t) * 0.3;
    ref.current.position.y = position[1] + Math.cos(t * 1.5) * 0.2;
    ref.current.position.z = position[2] + Math.cos(t) * 0.3;
    ref.current.rotation.y += 0.01;
  });

  return (
    <group ref={ref} position={position}>
      <mesh scale={0.25}>
        <octahedronGeometry args={[1]} />
        <MeshWobbleMaterial color={color} factor={0.4} speed={2} wireframe emissive={color} emissiveIntensity={0.6} />
      </mesh>
      <Html distanceFactor={8} position={[0, -0.4, 0]} center>
        <div className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider text-white bg-[#0a0b16]/80 border border-purple-500/40 backdrop-blur-md whitespace-nowrap shadow-[0_0_10px_rgba(139,92,246,0.3)]">
          {name}
        </div>
      </Html>
    </group>
  );
};

// Central Stylized Developer Hologram / Laptop Model
const DeveloperWorkspaceModel = () => {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={groupRef} position={[0, 0.1, 0]}>
        {/* Holographic Laptop Base */}
        <mesh position={[0, -0.3, 0]}>
          <boxGeometry args={[1.4, 0.06, 0.9]} />
          <meshStandardMaterial color="#121426" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Laptop Screen */}
        <mesh position={[0, 0.25, -0.42]} rotation={[0.15, 0, 0]}>
          <boxGeometry args={[1.35, 0.85, 0.04]} />
          <meshStandardMaterial color="#0a0b16" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Screen Glowing Display */}
        <mesh position={[0, 0.25, -0.39]} rotation={[0.15, 0, 0]}>
          <planeGeometry args={[1.25, 0.75]} />
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.9} />
        </mesh>

        {/* Floating Holographic Code Window above Laptop */}
        <Html transform position={[0, 0.35, -0.35]} rotation={[0.15, 0, 0]} scale={0.15}>
          <div className="w-[480px] p-4 bg-[#03030b]/90 rounded-xl border border-cyan-500/50 shadow-[0_0_30px_rgba(6,182,212,0.4)] backdrop-blur-lg font-mono text-xs text-cyan-300">
            <div className="flex items-center gap-1.5 mb-3 border-b border-gray-800 pb-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
              <span className="text-[10px] text-gray-500 ml-2">DeveloperEnvironment.tsx</span>
            </div>
            <pre className="text-gray-300 leading-relaxed">
              <span className="text-purple-400">const</span> developer = &#123;<br />
              &nbsp;&nbsp;name: <span className="text-green-400">"Ritik Jagnit"</span>,<br />
              &nbsp;&nbsp;role: <span className="text-green-400">"Full Stack Developer"</span>,<br />
              &nbsp;&nbsp;stack: [<span className="text-cyan-400">"Java"</span>, <span className="text-cyan-400">"Spring Boot"</span>, <span className="text-cyan-400">"React"</span>],<br />
              &nbsp;&nbsp;status: <span className="text-yellow-400">"Building Scalable Software"</span><br />
              &#125;;
            </pre>
          </div>
        </Html>
      </group>
    </Float>
  );
};

const HeroScene = ({ mouse }) => {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0.5, 3.8], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#8b5cf6" />
        <pointLight position={[-3, 2, 2]} intensity={1} color="#06b6d4" />
        <pointLight position={[3, -2, -2]} intensity={0.8} color="#ec4899" />

        <Starfield mouse={mouse} />
        <HolographicPlatform />
        <DeveloperWorkspaceModel />

        {/* Orbiting Tech Nodes */}
        <OrbitingTech name="Java" color="#f89820" position={[-1.4, 0.6, 0.4]} speed={0.8} />
        <OrbitingTech name="React" color="#61DAFB" position={[1.4, 0.8, -0.3]} speed={0.7} />
        <OrbitingTech name="Spring Boot" color="#6db33f" position={[-1.2, -0.4, -0.5]} speed={0.9} />
        <OrbitingTech name="TypeScript" color="#3178C6" position={[1.3, -0.5, 0.5]} speed={0.65} />
      </Canvas>
    </div>
  );
};

export default HeroScene;
