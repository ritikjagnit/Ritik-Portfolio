import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, Send, Search } from 'lucide-react';
import AudioVisualizer from './AudioVisualizer';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = ({ onOpenSearch }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Determine active section based on scroll position
      const sections = navItems.map(item => item.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#03030b]/80 backdrop-blur-xl border-b border-purple-500/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Monogram */}
          <a
            href="#home"
            className="group flex items-center gap-3 text-white font-display text-xl font-bold tracking-wide"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-blue-600 to-cyan-400 p-[1.5px] shadow-[0_0_15px_rgba(139,92,246,0.4)] group-hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] transition-all">
              <div className="w-full h-full bg-[#0a0b16] rounded-[10px] flex items-center justify-center">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-bold text-sm">
                  RJ
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold group-hover:text-purple-300 transition-colors leading-none text-base">
                Ritik Jagnit
              </span>
              <span className="text-[10px] text-cyan-400 font-mono tracking-widest leading-tight">
                DEV.PORTFOLIO
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#0a0b16]/60 border border-gray-800/80 rounded-full px-4 py-1.5 backdrop-blur-md shadow-lg">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`relative px-4 py-1.5 text-xs font-mono tracking-wider uppercase transition-colors duration-200 ${
                    isActive ? 'text-white font-bold' : 'text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-gradient-to-r from-purple-600/40 to-cyan-500/40 border border-purple-500/50 rounded-full -z-10 shadow-[0_0_15px_rgba(139,92,246,0.3)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Right CTA Button & Ambient Audio */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenSearch}
              title="Search Spotlight (Ctrl + K)"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0a0b16] border border-gray-800 hover:border-purple-500 text-gray-400 hover:text-white transition-all text-xs font-mono"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-[10px] text-gray-500 uppercase tracking-wider bg-gray-900 px-1.5 py-0.5 rounded border border-gray-800 font-bold">
                ⌘K
              </span>
            </button>
            <AudioVisualizer />
            <a
              href="#contact"
              className="relative group px-5 py-2 rounded-full text-xs font-mono font-semibold tracking-wider uppercase text-white bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all overflow-hidden flex items-center gap-2"
            >
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span>Let's Talk</span>
              <Send className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="md:hidden p-2 rounded-xl bg-[#0a0b16] border border-gray-800 text-gray-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Cyberpunk Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#03030b]/95 backdrop-blur-2xl flex flex-col justify-center px-8 md:hidden"
          >
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="flex flex-col gap-6 items-start">
              <span className="text-xs uppercase tracking-[0.3em] font-mono text-cyan-400 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" /> Navigation
              </span>

              {navItems.map((item, idx) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="font-display text-3xl font-bold text-gray-200 hover:text-cyan-400 transition-colors flex items-center justify-between w-full border-b border-gray-900 pb-3"
                >
                  <span>{item.name}</span>
                  <span className="text-xs font-mono text-gray-600">0{idx + 1}</span>
                </motion.a>
              ))}

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full mt-4 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-500 text-center font-mono font-bold uppercase tracking-wider text-white shadow-lg"
              >
                Let's Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
