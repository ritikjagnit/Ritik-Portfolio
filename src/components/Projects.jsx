import { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, CheckCircle2, Sparkles, Code2, ArrowUpRight } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import ProjectModal from './ProjectModal';
import AnimatedHeading from './AnimatedHeading';

export const projectsData = [
  {
    title: 'AI Mock Interview Platform',
    category: 'AI & Next.js',
    featured: true,
    problem: 'Job seekers lack accessible platforms for practicing technical interviews with realistic, real-time AI feedback.',
    solution: 'Engineered an AI-driven interview preparation system using Next.js, TypeScript, and OpenAI API that generates customized question sets, analyzes candidate answers, and provides performance analytics.',
    features: [
      'Real-time AI question & answer evaluation',
      'Role-specific custom question generation',
      'Comprehensive performance feedback & analytics',
      'Modern, responsive cyberpunk UI architecture'
    ],
    tech: ['TypeScript', 'Next.js', 'React', 'Tailwind CSS', 'OpenAI API'],
    github: 'https://github.com/ritikjagnit/Ai_Mock_Interview',
    live: '#',
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop'
  },
  {
    title: 'NutriVision App',
    category: 'React & AI Vision',
    featured: true,
    problem: 'Users struggle to log dietary nutritional metrics quickly and accurately using manual data entry.',
    solution: 'Built a web application leveraging computer vision and machine learning logic to automatically identify food items from images and generate detailed macro/micronutrient dashboards.',
    features: [
      'AI-driven image food recognition',
      'Automated nutritional macro breakdowns',
      'Interactive health tracking dashboard',
      'TypeScript + React responsive interface'
    ],
    tech: ['TypeScript', 'React', 'Tailwind CSS', 'Python', 'Node.js'],
    github: 'https://github.com/ritikjagnit/nutrivision-app',
    live: '#',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Local Business Management System',
    category: 'Java & Spring Boot',
    featured: true,
    problem: 'Local merchants and small businesses lack centralized software tools for tracking inventory, staff, and sales.',
    solution: 'Designed and deployed a full-stack enterprise management system powered by Java, Spring Boot, and Node.js for streamlined business operations.',
    features: [
      'Centralized inventory & stock tracking',
      'Staff management & attendance portal',
      'Sales analytics & revenue reports',
      'Scalable Java backend API structure'
    ],
    tech: ['Java', 'Spring Boot', 'JavaScript', 'Node.js', 'MySQL', 'HTML/CSS'],
    github: 'https://github.com/ritikjagnit/Local-Business-Management-System',
    live: '#',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop'
  },
  {
    title: 'JarvisX Voice Assistant',
    category: 'Python & Automation',
    featured: false,
    problem: 'Repetitive system operations and desktop tasks require manual intervention and slow down workflows.',
    solution: 'Developed an intelligent Python voice assistant utilizing speech recognition models to automate system control, web queries, and custom task scripts.',
    features: [
      'Speech recognition & voice commands',
      'Automated system control scripts',
      'Extensible modular task modules'
    ],
    tech: ['Python', 'SpeechRecognition', 'AI Scripting', 'Git & GitHub'],
    github: 'https://github.com/ritikjagnit/JarvisX',
    live: '#',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Employee Management System',
    category: 'Full-Stack Web',
    featured: false,
    problem: 'Organizations need lightweight tools to manage employee records, roles, and administrative tasks.',
    solution: 'Built a clean full-stack web portal for employee data management, role assignment, and administrative tracking.',
    features: [
      'CRUD operations for employee records',
      'Role-based interface access',
      'Responsive React user interface'
    ],
    tech: ['JavaScript', 'React', 'Node.js', 'HTML/CSS'],
    github: 'https://github.com/ritikjagnit/Employee-Management-System',
    live: '#',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop'
  },
  {
    title: 'Ritik Footwear Store',
    category: 'TypeScript & E-Commerce',
    featured: false,
    problem: 'Footwear retailers need modern, high-speed digital storefronts with seamless cart and filter experiences.',
    solution: 'Constructed an e-commerce platform built with React, TypeScript, and Tailwind CSS focusing on dynamic catalog filtering and intuitive checkout flows.',
    features: [
      'Dynamic product catalog & search filters',
      'Interactive shopping cart state management',
      'Optimized mobile UI styling'
    ],
    tech: ['TypeScript', 'React', 'Tailwind CSS', 'JavaScript'],
    github: 'https://github.com/ritikjagnit/Ritik-Footware-Store',
    live: '#',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop'
  }
];

const TiltCard3D = ({ children }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 350, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 350, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="tilt-card relative w-full h-full"
    >
      <div style={{ transform: "translateZ(20px)", transformStyle: "preserve-3d" }} className="w-full h-full">
        {children}
      </div>
    </motion.div>
  );
};

const Projects = ({ selectedSkill }) => {
  const [filter, setFilter] = useState('All');
  const [selectedModalProject, setSelectedModalProject] = useState(null);

  const filterOptions = ['All', 'React', 'Java', 'TypeScript', 'Python', 'AI'];

  const filteredProjects = projectsData.filter(project => {
    if (selectedSkill) {
      return project.tech.some(t => t.toLowerCase().includes(selectedSkill.toLowerCase())) ||
             project.title.toLowerCase().includes(selectedSkill.toLowerCase());
    }

    if (filter === 'All') return true;
    return project.tech.some(t => t.toLowerCase().includes(filter.toLowerCase())) ||
           project.category.toLowerCase().includes(filter.toLowerCase());
  });

  return (
    <section id="projects" className="py-28 relative bg-[#03030b] overflow-hidden">
      {/* Background radial blurs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[180px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[180px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-cyber-grid opacity-15 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Animated Section Header */}
        <AnimatedHeading
          badgeText="Product & Engineering Showcase"
          badgeIcon={Code2}
          mainText="Featured"
          highlightText="Projects"
        />

          {selectedSkill && (
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-purple-600/20 border border-purple-500/50 text-xs font-mono text-purple-300">
              <span>Filtered by 3D Skill Selection: <strong>{selectedSkill}</strong></span>
              <button
                onClick={() => setFilter('All')}
                className="ml-2 text-cyan-400 hover:text-white font-bold"
              >
                Clear Filter
              </button>
            </div>
          )}

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3">
            {filterOptions.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => setFilter(opt)}
                className={`px-5 py-2 rounded-full text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-300 ${
                  filter === opt && !selectedSkill
                    ? 'bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]'
                    : 'bg-[#0a0b16] text-gray-400 border border-gray-800 hover:border-purple-500/50 hover:text-white'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setSelectedModalProject(project)}
                className="cursor-pointer h-full"
              >
                <TiltCard3D>
                  <div className="glass-card h-full rounded-3xl overflow-hidden border border-gray-800/80 hover:border-purple-500/50 transition-all duration-500 group flex flex-col justify-between shadow-xl relative">
                    
                    {/* Card Top Media */}
                    <div className="relative h-56 w-full overflow-hidden bg-[#121426]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b16] via-[#0a0b16]/30 to-transparent"></div>
                      
                      {project.featured && (
                        <div className="absolute top-4 left-4 z-10 bg-purple-600 text-white text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                          Featured
                        </div>
                      )}

                      <div className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#03030b]/80 border border-gray-800 text-gray-400 group-hover:text-cyan-400 group-hover:border-cyan-500 transition-all">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Card Content Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest block mb-1">
                          {project.category}
                        </span>
                        <h3 className="font-display text-2xl font-bold text-white group-hover:text-purple-300 transition-colors mb-3">
                          {project.title}
                        </h3>
                        <p className="text-gray-400 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                          {project.problem}
                        </p>
                      </div>

                      {/* Tech Stack Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.tech.slice(0, 4).map((tech, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-mono text-gray-300 bg-[#121426] px-2.5 py-1 rounded-md border border-gray-800"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 4 && (
                          <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-2 py-1 rounded-md border border-purple-500/20">
                            +{project.tech.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-800/80">
                        <span className="text-xs font-mono text-purple-400 group-hover:text-cyan-300 transition-colors flex items-center gap-1 font-semibold">
                          View Details & Architecture →
                        </span>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 text-gray-400 hover:text-white transition-colors"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </div>

                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedModalProject}
        onClose={() => setSelectedModalProject(null)}
      />
    </section>
  );
};

export default Projects;
