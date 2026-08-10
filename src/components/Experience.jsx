import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar, GraduationCap, MapPin, CheckCircle } from 'lucide-react';
import AnimatedHeading from './AnimatedHeading';

const experiences = [
  {
    role: 'Software Developer',
    company: 'MBIG IT Services Private Limited',
    type: 'Professional Experience',
    period: 'Present',
    location: 'India',
    description: 'Architecting full-stack applications with React.js and Spring Boot. Building production-level features, optimizing API latency, and delivering real-world software products.',
    achievements: [
      'Engineered responsive React.js frontend interfaces with state management',
      'Developed RESTful Java & Spring Boot backend services',
      'Collaborated on database schemas and SQL query optimizations'
    ],
    current: true,
    icon: <Briefcase className="w-5 h-5 text-purple-400" />
  },
  {
    role: 'Full-Stack Software Trainee & Job Experience',
    company: 'MBIG IT Services (mbig.in)',
    type: 'Industry Training & Work',
    period: '1-Year Gap / Practical Work',
    location: 'India',
    description: 'Dedicated 1-year practical industry gap period focused on intensive full-stack development training and live commercial project execution at mbig.in.',
    achievements: [
      'Completed rigorous hands-on training in React, Java, and Spring Boot',
      'Developed and deployed production features for client applications at mbig.in',
      'Gained real-world software engineering workflow and team experience'
    ],
    current: false,
    icon: <Briefcase className="w-5 h-5 text-cyan-400" />
  },
  {
    role: 'Computer Engineering Student',
    company: 'Government Polytechnic, Sakoli',
    type: 'Academic Education',
    period: '2023 – 2027',
    location: 'Maharashtra, India',
    description: 'Academic computer engineering program. Building strong foundations in data structures, algorithms, object-oriented programming, databases, and software lifecycle principles.',
    achievements: [
      'Studied Core CS: Data Structures, OOPs, DBMS, System Architecture',
      'Built capstone software projects using Java, React, and Web technologies',
      'Continuously applying academic concepts to real-world software engineering'
    ],
    current: false,
    icon: <GraduationCap className="w-5 h-5 text-blue-400" />
  }
];

const Experience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <section id="experience" ref={containerRef} className="py-28 relative bg-[#03030b] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-600/10 rounded-full blur-[200px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Animated Section Header */}
        <AnimatedHeading
          badgeText="Milestones & Timeline"
          badgeIcon={Briefcase}
          mainText="Verified"
          highlightText="Journey"
        />

        {/* Timeline Container */}
        <div className="relative">
          
          {/* Background Static Line */}
          <div className="absolute left-[20px] md:left-1/2 top-4 bottom-4 w-0.5 bg-gray-800 transform md:-translate-x-1/2 rounded-full"></div>

          {/* Self-Drawing Animated Neon Line */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[20px] md:left-1/2 top-4 w-0.5 bg-gradient-to-b from-purple-500 via-blue-500 to-cyan-400 transform md:-translate-x-1/2 rounded-full shadow-[0_0_15px_#06b6d4] z-0"
          />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* 3D Timeline Node Dot */}
                <div className="absolute left-[20px] md:left-1/2 w-10 h-10 rounded-full bg-[#0a0b16] border-2 border-purple-500 transform -translate-x-1/2 flex items-center justify-center z-10 shadow-[0_0_20px_rgba(139,92,246,0.5)]">
                  <div className={`w-3 h-3 rounded-full ${exp.current ? 'bg-cyan-400 animate-pulse shadow-[0_0_10px_#06b6d4]' : 'bg-purple-400'}`} />
                </div>

                {/* Timeline Card */}
                <div className="md:w-1/2 pl-14 md:pl-0">
                  <div className="glass-card p-6 sm:p-8 rounded-3xl border border-gray-800 hover:border-purple-500/50 transition-all duration-300 shadow-xl group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

                    {/* Top Row: Date & Status */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30 font-semibold flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.period}
                      </span>
                      <span className="text-[11px] font-mono text-gray-400 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-purple-400" />
                        {exp.location}
                      </span>
                    </div>

                    {/* Role & Company */}
                    <h3 className="font-display text-2xl font-bold text-white mb-1 group-hover:text-purple-300 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-mono text-purple-400 mb-4 font-semibold">
                      {exp.company}
                    </p>

                    {/* Description */}
                    <p className="text-gray-300 text-sm leading-relaxed mb-6">
                      {exp.description}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-2 pt-4 border-t border-gray-800/80">
                      {exp.achievements.map((ach, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-gray-400 font-mono">
                          <CheckCircle className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span>{ach}</span>
                        </div>
                      ))}
                    </div>

                  </div>
                </div>

                {/* Spacer for MD alternate alignment */}
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
