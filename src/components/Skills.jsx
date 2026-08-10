import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Sparkles, Filter, Code } from 'lucide-react';
import SkillsUniverse, { skillsUniverseData } from './SkillsUniverse';
import AnimatedHeading from './AnimatedHeading';

const Skills = ({ selectedSkill, onSelectSkill }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'AI & Tools'];

  const filteredSkillCards = activeCategory === 'All'
    ? skillsUniverseData
    : skillsUniverseData.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="py-28 relative bg-[#03030b] overflow-hidden">
      {/* Ambient background blur */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Animated Section Header */}
        <AnimatedHeading
          badgeText="Interactive 3D Skill Universe"
          badgeIcon={Cpu}
          mainText="Technical"
          highlightText="Arsenal"
          description="Click or drag the 3D interactive universe below. Selecting a skill node will highlight relevant projects in the work showcase."
        />

        {/* 3D Canvas Box */}
        <div className="h-[480px] w-full rounded-3xl border border-purple-500/20 bg-[#0a0b16]/80 overflow-hidden relative shadow-[0_0_50px_rgba(139,92,246,0.15)] mb-12">
          <SkillsUniverse selectedSkill={selectedSkill} onSelectSkill={onSelectSkill} />
          
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none z-10">
            <span className="text-[11px] font-mono text-gray-400 uppercase tracking-widest bg-[#03030b]/90 px-4 py-1.5 rounded-full border border-gray-800 backdrop-blur-md shadow-lg flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span>Drag to rotate • Click orb to filter projects</span>
            </span>
          </div>
        </div>

        {/* Filter Pills & Interactive Cards Breakdown */}
        <div className="space-y-8">
          <div className="flex flex-wrap justify-center items-center gap-3">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-300 border ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white border-transparent shadow-[0_0_20px_rgba(139,92,246,0.4)]'
                    : 'bg-[#0a0b16] text-gray-400 border-gray-800 hover:border-purple-500/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {filteredSkillCards.map((sk, idx) => {
              const isSelected = selectedSkill === sk.name;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4, scale: 1.02 }}
                  onClick={() => onSelectSkill(isSelected ? null : sk.name)}
                  className={`cursor-pointer p-4 rounded-2xl border transition-all duration-300 glass-card ${
                    isSelected
                      ? 'border-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.4)] bg-purple-950/20'
                      : 'border-gray-800/80 hover:border-purple-500/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-white font-display">{sk.name}</span>
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: sk.color }}></span>
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block mb-2">
                    {sk.category}
                  </span>
                  <p className="text-xs text-gray-400 leading-snug">
                    {sk.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
