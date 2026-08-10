import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import { Code2, Server, Database, Cpu } from 'lucide-react';

const RotatingCubeCore = () => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.4;
      meshRef.current.rotation.y += delta * 0.6;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
      <mesh ref={meshRef} scale={1.2}>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshStandardMaterial
          color="#8b5cf6"
          wireframe
          emissive="#8b5cf6"
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  );
};

const Workspace3D = () => {
  return (
    <div className="w-full h-[320px] rounded-2xl border border-purple-500/20 bg-[#0a0b16]/70 backdrop-blur-xl relative overflow-hidden flex items-center justify-center group shadow-[0_0_40px_rgba(139,92,246,0.1)]">
      {/* Ambient Radial Background */}
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/10 via-cyan-500/10 to-transparent rounded-2xl blur pointer-events-none"></div>

      {/* 3D R3F Canvas */}
      <div className="w-full h-full">
        <Canvas camera={{ position: [0, 0, 3.5] }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[3, 3, 3]} intensity={1} color="#06b6d4" />
          <RotatingCubeCore />
        </Canvas>
      </div>

      {/* Holographic Interactive Overlay Cards */}
      <div className="absolute inset-0 p-4 pointer-events-none flex flex-col justify-between">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#03030b]/80 border border-purple-500/30 text-xs font-mono text-purple-300 backdrop-blur-md">
            <Code2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Frontend: React / TS</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#03030b]/80 border border-cyan-500/30 text-xs font-mono text-cyan-300 backdrop-blur-md">
            <Server className="w-3.5 h-3.5 text-purple-400" />
            <span>Backend: Java / Spring</span>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#03030b]/80 border border-cyan-500/30 text-xs font-mono text-cyan-300 backdrop-blur-md">
            <Database className="w-3.5 h-3.5 text-blue-400" />
            <span>Database: MySQL / SQL</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#03030b]/80 border border-purple-500/30 text-xs font-mono text-purple-300 backdrop-blur-md">
            <Cpu className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI: OpenAI / Models</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Workspace3D;
