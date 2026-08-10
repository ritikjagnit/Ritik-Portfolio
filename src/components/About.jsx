import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Code2, MapPin, Sparkles, CheckCircle } from 'lucide-react';
import Workspace3D from './Workspace3D';
import AnimatedHeading from './AnimatedHeading';

const infoCards = [
  {
    icon: <GraduationCap className="w-6 h-6 text-purple-400" />,
    title: 'Education',
    subtitle: 'Government Polytechnic, Sakoli',
    date: '2023 – 2027',
    description: 'Computer Engineering degree program. Deepening computer science concepts, advanced algorithms, and software engineering.'
  },
  {
    icon: <Briefcase className="w-6 h-6 text-cyan-400" />,
    title: 'Training & Industry Job',
    subtitle: 'MBIG IT Services (mbig.in)',
    date: '1-Year Gap / Experience',
    description: 'Dedicated 1-year practical industry gap period focused on intensive full-stack training and commercial application development at mbig.in.'
  },
  {
    icon: <Briefcase className="w-6 h-6 text-emerald-400" />,
    title: 'Current Role',
    subtitle: 'MBIG IT Services Private Limited',
    date: 'Present',
    description: 'Software Developer architecting production-level full-stack applications using React.js, Java, and Spring Boot.'
  },
  {
    icon: <Code2 className="w-6 h-6 text-blue-400" />,
    title: 'Development Focus',
    subtitle: 'Full Stack & AI Platforms',
    date: 'Specialization',
    description: 'Building practical real-world applications including AI mock interview platforms, nutrition trackers, and business management systems.'
  }
];

const About = () => {
  return (
    <section id="about" className="py-28 relative bg-[#03030b] overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Animated Section Header */}
        <AnimatedHeading
          badgeText="Behind The Code"
          badgeIcon={Sparkles}
          mainText="Crafting Digital Experiences"
          highlightText="That Make an Impact"
        />

        {/* Main Glassmorphism Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Summary Text & 3D Model Widget */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="glass-panel p-8 rounded-3xl relative overflow-hidden border border-purple-500/20 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none"></div>

              <h3 className="font-display text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <span>Passionate Full-Stack Engineer</span>
              </h3>

              <div className="space-y-4 text-gray-300 leading-relaxed text-base">
                <p>
                  My journey into software development started with a deep curiosity during my computer engineering diploma studies at <span className="text-white font-medium">Government Polytechnic, Sakoli</span>. What began as building web components quickly transformed into an obsession for full-stack system architecture.
                </p>
                <p>
                  Today, as a <span className="text-cyan-300 font-semibold">Software Developer at MBIG IT Services</span>, I specialize in combining robust <span className="text-purple-300 font-semibold">Java & Spring Boot</span> backends with reactive, high-performance <span className="text-blue-300 font-semibold">React & TypeScript</span> frontends.
                </p>
                <p>
                  I don't build generic websites — I engineer practical, production-oriented solutions like <span className="text-purple-300 font-medium">AI Mock Interview platforms</span>, <span className="text-cyan-300 font-medium">NutriVision AI tools</span>, and enterprise business management systems.
                </p>
              </div>

              {/* Highlights Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 pt-6 border-t border-gray-800/80">
                {[
                  'Production-Focused Engineering',
                  'Java + Spring Boot Mastery',
                  'React & TypeScript Ecosystem',
                  'AI & Machine Learning Apps'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-2.5 text-xs font-mono text-gray-300">
                    <CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3D Workspace Mini Scene */}
            <Workspace3D />
          </motion.div>

          {/* Right Side: Information Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {infoCards.map((card, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-6 rounded-2xl border border-gray-800 hover:border-purple-500/50 transition-all shadow-xl group relative overflow-hidden flex flex-col justify-between"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-[#0a0b16] border border-gray-800 group-hover:border-purple-500/40 shadow-inner group-hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all">
                      {card.icon}
                    </div>
                    <span className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                      {card.date}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-xs font-mono text-cyan-400 mb-3 font-semibold">
                    {card.subtitle}
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
