import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Html } from '@react-three/drei';

export const skillsUniverseData = [
  { name: 'Java', category: 'Backend', color: '#f89820', position: [-2.2, 1.2, 0.4], desc: 'Core Java, OOPs, Collections, Multi-threading' },
  { name: 'Spring Boot', category: 'Backend', color: '#6db33f', position: [2.2, 1.4, -0.8], desc: 'REST APIs, Spring Security, JPA, Microservices' },
  { name: 'React', category: 'Frontend', color: '#61DAFB', position: [0, 2.1, -0.5], desc: 'Hooks, State Management, Modern React Ecosystem' },
  { name: 'TypeScript', category: 'Frontend', color: '#3178C6', position: [-1.8, -1.2, -0.6], desc: 'Strong Typing, Interfaces, Enterprise Codebase' },
  { name: 'JavaScript', category: 'Frontend', color: '#F7DF1E', position: [1.8, -1.3, 0.6], desc: 'ES6+, Async/Await, DOM, Web APIs' },
  { name: 'Node.js', category: 'Backend', color: '#339933', position: [0, -2.0, 0.8], desc: 'Server Runtime, Event-driven architecture, APIs' },
  { name: 'MySQL', category: 'Database', color: '#4479A1', position: [-2.6, -0.1, 0.8], desc: 'Relational DB, Complex SQL, Query Optimization' },
  { name: 'Python', category: 'AI & Tools', color: '#3776AB', position: [2.6, 0.1, 0.7], desc: 'Automation, AI Scripting, Data Analytics' },
  { name: 'Tailwind CSS', category: 'Frontend', color: '#38BDF8', position: [1.1, 0.7, 1.2], desc: 'Utility-first styling, Glassmorphism, UI Layouts' },
  { name: 'Git & GitHub', category: 'Tools', color: '#F05032', position: [-1.2, 0.5, -1.2], desc: 'Version Control, CI/CD workflows, Open Source' }
];

const SkillNode3D = ({ skill, selectedSkill, onSelectSkill }) => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  const isSelected = selectedSkill === skill.name;

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.3;
      meshRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={1} floatIntensity={2}>
      <group position={skill.position}>
        <mesh
          ref={meshRef}
          onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
          onPointerOut={() => setHovered(false)}
          onClick={(e) => { e.stopPropagation(); onSelectSkill(skill.name); }}
          scale={hovered || isSelected ? 1.35 : 1}
        >
          <octahedronGeometry args={[0.55]} />
          <meshStandardMaterial
            color={skill.color}
            wireframe={!hovered && !isSelected}
            emissive={skill.color}
            emissiveIntensity={hovered || isSelected ? 0.9 : 0.25}
          />
        </mesh>

        <Html distanceFactor={10} position={[0, -0.9, 0]} center>
          <button
            onClick={() => onSelectSkill(skill.name)}
            className={`px-3 py-1 rounded-full text-xs font-mono font-bold whitespace-nowrap transition-all duration-300 border backdrop-blur-md shadow-lg ${
              isSelected || hovered
                ? 'bg-purple-600/90 text-white border-cyan-400 scale-110 shadow-[0_0_20px_rgba(6,182,212,0.6)]'
                : 'bg-[#0a0b16]/80 text-gray-300 border-gray-700 hover:border-purple-400'
            }`}
          >
            {skill.name}
          </button>
        </Html>
      </group>
    </Float>
  );
};

const SkillsUniverse = ({ selectedSkill, onSelectSkill }) => {
  return (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [0, 0, 6.5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <spotLight position={[10, 10, 10]} angle={0.2} penumbra={1} intensity={1.2} />
        <pointLight position={[-10, -10, -10]} intensity={0.6} color="#06b6d4" />

        <group>
          {skillsUniverseData.map((skill, index) => (
            <SkillNode3D
              key={index}
              skill={skill}
              selectedSkill={selectedSkill}
              onSelectSkill={onSelectSkill}
            />
          ))}
        </group>

        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.6}
          maxPolarAngle={Math.PI / 1.4}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
};

export default SkillsUniverse;
