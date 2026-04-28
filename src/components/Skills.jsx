import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Html, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion';

const skillsData = [
  { name: 'React.js', color: '#61DAFB', position: [-2, 1, 0] },
  { name: 'Java', color: '#f89820', position: [2, 1.5, -1] },
  { name: 'Spring Boot', color: '#6db33f', position: [0, -1, 1.5] },
  { name: 'MySQL', color: '#4479A1', position: [-1.5, -1.5, -1] },
  { name: 'Git', color: '#F05032', position: [1.5, -0.5, 1] },
  { name: 'Tailwind CSS', color: '#38b2ac', position: [0, 2, -1.5] },
];

const SkillNode = ({ position, color, name }) => {
  const meshRef = useRef();
  const [hovered, setHover] = useState(false);

  useFrame((state, delta) => {
    meshRef.current.rotation.x += delta * 0.2;
    meshRef.current.rotation.y += delta * 0.3;
  });

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
        scale={hovered ? 1.2 : 1}
      >
        <octahedronGeometry args={[0.6]} />
        <meshStandardMaterial 
          color={color} 
          wireframe={!hovered} 
          emissive={color}
          emissiveIntensity={hovered ? 0.8 : 0.2}
        />
        <Html distanceFactor={10} position={[0, -1, 0]} center>
          <div className={`px-3 py-1 rounded-full text-sm font-bold backdrop-blur-md border whitespace-nowrap transition-all duration-300 ${
            hovered 
              ? 'bg-white/10 border-white/50 text-white shadow-[0_0_15px_rgba(255,255,255,0.5)]' 
              : 'bg-dark/50 border-gray-700 text-gray-300'
          }`}>
            {name}
          </div>
        </Html>
      </mesh>
    </Float>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative bg-dark-surface overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-500/5 via-dark-surface to-dark-surface"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Interact with the 3D space below. These represent the core technologies I use daily to build modern, scalable web applications.
          </p>
        </motion.div>

        <div className="h-[500px] w-full rounded-3xl border border-gray-800 bg-dark/50 overflow-hidden relative shadow-2xl">
          <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />
            
            <group position={[0, 0, 0]}>
              {skillsData.map((skill, index) => (
                <SkillNode key={index} {...skill} />
              ))}
            </group>

            <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={20} blur={2} far={4} />
            <OrbitControls 
              enableZoom={false} 
              autoRotate 
              autoRotateSpeed={0.5} 
              maxPolarAngle={Math.PI / 1.5} 
              minPolarAngle={Math.PI / 3}
            />
          </Canvas>
          
          <div className="absolute bottom-4 left-0 w-full text-center pointer-events-none">
            <span className="text-xs text-gray-500 uppercase tracking-widest bg-dark/80 px-4 py-2 rounded-full border border-gray-800 backdrop-blur-md">
              Drag to rotate
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
