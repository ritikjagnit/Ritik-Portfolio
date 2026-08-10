import { motion } from 'framer-motion';
import { Layers, ShieldCheck, Terminal, Cpu, Sparkles } from 'lucide-react';

const principles = [
  {
    icon: <Layers className="w-6 h-6 text-purple-400" />,
    title: "Clean Architecture & Scalability",
    description: "Structuring modular backends with Java and Spring Boot. Adhering to SOLID principles, REST API best practices, and clean database abstraction layers."
  },
  {
    icon: <Terminal className="w-6 h-6 text-cyan-400" />,
    title: "Frontend Engineering Excellence",
    description: "Crafting reactive, high-performance UI systems in React and TypeScript. Prioritizing layout consistency, responsive design, and smooth user interactions."
  },
  {
    icon: <Cpu className="w-6 h-6 text-blue-400" />,
    title: "Practical AI & Automation Integration",
    description: "Integrating LLM APIs and computer vision algorithms into real-world applications (like AI mock interview evaluation and food nutrition tracking)."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-pink-400" />,
    title: "Production Mindset & Continuous Learning",
    description: "Building software designed for real deployment. Relentlessly refining code quality, git version control practices, and expanding full-stack skills."
  }
];

const EngineeringSection = () => {
  return (
    <section className="py-28 relative bg-[#03030b] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[180px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300 uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Developer Ethos</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-6">
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">Principles</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-300 text-base max-w-2xl mx-auto leading-relaxed">
            The core software engineering standards that guide how I design, develop, and deliver digital products.
          </p>
        </motion.div>

        {/* Grid of Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {principles.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card p-8 rounded-3xl border border-gray-800 hover:border-purple-500/50 transition-all shadow-xl group relative"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3.5 rounded-2xl bg-[#0a0b16] border border-gray-800 group-hover:border-purple-500/40 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all">
                  {item.icon}
                </div>
                <h3 className="font-display text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                  {item.title}
                </h3>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default EngineeringSection;
