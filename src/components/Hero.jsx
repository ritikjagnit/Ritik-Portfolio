import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Sparkles, Terminal } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import HeroScene from './HeroScene';

const Hero = () => {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#03030b]">
      {/* Ambient Radial Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Headline & Typography */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 backdrop-blur-md shadow-[0_0_15px_rgba(139,92,246,0.2)]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono font-medium tracking-wider text-purple-300 uppercase">
              Available for Full-Stack & AI Roles
            </span>
          </motion.div>

          {/* Subtitle / Role Tag */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-2 text-cyan-400 font-mono text-sm font-semibold tracking-widest uppercase mb-3"
          >
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span>FULL STACK DEVELOPER (Java + React)</span>
          </motion.div>

          {/* Main Name Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-extrabold tracking-tight text-white mb-6 leading-[1.05]"
          >
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300 drop-shadow-[0_0_35px_rgba(139,92,246,0.4)]">
              Ritik Jagnit
            </span>
          </motion.h1>

          {/* Bio Statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-gray-300 text-lg sm:text-xl max-w-2xl leading-relaxed mb-8"
          >
            Building scalable, practical applications with <span className="text-purple-300 font-medium">Java</span>, <span className="text-cyan-300 font-medium">Spring Boot</span>, and <span className="text-blue-300 font-medium">React</span>. Focus on clean code, AI-driven platforms, and production-level software engineering.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            <a
              href="#projects"
              className="group relative px-7 py-3.5 rounded-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white font-medium text-base shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2 overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="/Ritik_Jagnit CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-full bg-[#0a0b16] border border-purple-500/40 hover:border-cyan-400 text-gray-200 hover:text-white font-medium text-base transition-all duration-300 backdrop-blur-md hover:bg-purple-500/10 flex items-center gap-2 shadow-[0_0_15px_rgba(10,11,22,0.8)]"
            >
              <Download className="w-4 h-4 text-purple-400" />
              <span>Download CV</span>
            </a>

            <a
              href="#contact"
              className="px-6 py-3.5 rounded-full bg-transparent border border-gray-800 hover:border-gray-600 text-gray-300 hover:text-white font-medium text-base transition-all duration-300 hover:bg-gray-900/50"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex items-center gap-4 text-gray-400"
          >
            <span className="text-xs uppercase tracking-widest text-gray-500 font-mono">Connect:</span>
            <a
              href="https://github.com/ritikjagnit"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-full bg-[#0a0b16] border border-gray-800 hover:border-purple-500 text-gray-400 hover:text-purple-400 transition-all hover:scale-110 shadow-lg"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/ritik-jagnit-846116254/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-full bg-[#0a0b16] border border-gray-800 hover:border-blue-500 text-gray-400 hover:text-blue-400 transition-all hover:scale-110 shadow-lg"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:ritikjagnit@gmail.com"
              aria-label="Send Email"
              className="p-2.5 rounded-full bg-[#0a0b16] border border-gray-800 hover:border-cyan-500 text-gray-400 hover:text-cyan-400 transition-all hover:scale-110 shadow-lg"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="lg:col-span-5 h-[450px] sm:h-[550px] w-full relative flex items-center justify-center"
        >
          {/* Glass Card Container for 3D Scene */}
          <div className="w-full h-full rounded-3xl border border-purple-500/20 bg-[#0a0b16]/60 backdrop-blur-xl shadow-[0_0_50px_rgba(139,92,246,0.15)] overflow-hidden relative group">
            <HeroScene mouse={mouse} />
            
            {/* Top Indicator */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1 rounded-full bg-[#03030b]/80 border border-gray-800 text-[11px] font-mono text-gray-400 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Interactive 3D Workspace</span>
            </div>

            {/* Bottom Floating Tag */}
            <div className="absolute bottom-4 right-4 z-10 text-[10px] font-mono text-gray-500 uppercase tracking-widest bg-[#03030b]/80 px-3 py-1 rounded-full border border-gray-800">
              Drag / Hover to Interact
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[10px] font-mono text-gray-500 tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border-2 border-gray-700 flex justify-center p-1"
        >
          <div className="w-1.5 h-2.5 bg-gradient-to-b from-purple-500 to-cyan-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
