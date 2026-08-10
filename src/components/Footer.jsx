import { ArrowUp, Mail, Heart } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#03030b] border-t border-gray-800/80 pt-16 pb-12 overflow-hidden text-gray-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1.5px] shadow-[0_0_15px_rgba(139,92,246,0.4)]">
              <div className="w-full h-full bg-[#0a0b16] rounded-[10px] flex items-center justify-center">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-bold text-sm">
                  RJ
                </span>
              </div>
            </div>
            <div>
              <h3 className="font-display font-bold text-white text-base leading-none">Ritik Jagnit</h3>
              <span className="text-[10px] font-mono text-cyan-400 tracking-widest uppercase">Full Stack Developer</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-mono uppercase tracking-wider">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/ritikjagnit"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-full bg-[#0a0b16] border border-gray-800 hover:border-purple-500 text-gray-400 hover:text-purple-400 transition-all hover:scale-110"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/ritik-jagnit-846116254/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-full bg-[#0a0b16] border border-gray-800 hover:border-blue-500 text-gray-400 hover:text-blue-400 transition-all hover:scale-110"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:ritikjagnit@gmail.com"
              aria-label="Send Email"
              className="p-2.5 rounded-full bg-[#0a0b16] border border-gray-800 hover:border-cyan-500 text-gray-400 hover:text-cyan-400 transition-all hover:scale-110"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-gray-500">
          <p>© {new Date().getFullYear()} Ritik Jagnit. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with React, Three.js & Tailwind CSS
          </p>
          
          <button
            onClick={scrollToTop}
            aria-label="Back to Top"
            className="p-2.5 rounded-full bg-[#0a0b16] border border-gray-800 text-gray-400 hover:text-cyan-400 hover:border-cyan-500 transition-all shadow-lg flex items-center gap-1 text-xs"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
