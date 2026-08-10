import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Home, User, Cpu, Code2, Briefcase, Award, Mail, Download, Sparkles, X, CornerDownLeft, Copy, Check } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';

const commandsList = [
  { id: 'home', title: 'Jump to Home Section', category: 'Navigation', icon: <Home className="w-4 h-4 text-purple-400" />, action: () => scrollToSection('home') },
  { id: 'about', title: 'Jump to About Me', category: 'Navigation', icon: <User className="w-4 h-4 text-cyan-400" />, action: () => scrollToSection('about') },
  { id: 'skills', title: 'Jump to Technical Arsenal (3D Skills)', category: 'Navigation', icon: <Cpu className="w-4 h-4 text-blue-400" />, action: () => scrollToSection('skills') },
  { id: 'projects', title: 'Jump to Featured Projects Showcase', category: 'Navigation', icon: <Code2 className="w-4 h-4 text-emerald-400" />, action: () => scrollToSection('projects') },
  { id: 'experience', title: 'Jump to Journey & Experience Timeline', category: 'Navigation', icon: <Briefcase className="w-4 h-4 text-yellow-400" />, action: () => scrollToSection('experience') },
  { id: 'certifications', title: 'Jump to Holographic Credentials', category: 'Navigation', icon: <Award className="w-4 h-4 text-pink-400" />, action: () => scrollToSection('certifications') },
  { id: 'github', title: 'Jump to GitHub & Open Source Analytics', category: 'Navigation', icon: <Github className="w-4 h-4 text-purple-400" />, action: () => scrollToSection('github') },
  { id: 'contact', title: 'Jump to Contact Section', category: 'Navigation', icon: <Mail className="w-4 h-4 text-cyan-400" />, action: () => scrollToSection('contact') },
  { id: 'cv', title: 'Download Ritik Jagnit CV (PDF)', category: 'Actions', icon: <Download className="w-4 h-4 text-purple-400" />, action: () => window.open('/Ritik_Jagnit CV.pdf', '_blank') },
  { id: 'email', title: 'Copy Email Address (ritikjagnit@gmail.com)', category: 'Actions', icon: <Copy className="w-4 h-4 text-cyan-400" />, action: (setCopied) => copyToClipboard('ritikjagnit@gmail.com', setCopied) },
  { id: 'hire', title: 'Execute Recruiter Hire Protocol (sudo hire)', category: 'Actions', icon: <Sparkles className="w-4 h-4 text-amber-400 font-bold" />, action: () => window.location.href = "mailto:ritikjagnit@gmail.com?subject=Job%20Opportunity%20for%20Ritik%20Jagnit" }
];

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};

const copyToClipboard = (text, setCopied) => {
  navigator.clipboard.writeText(text);
  if (setCopied) {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
};

const CommandPalette = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const filteredCommands = commandsList.filter(cmd =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < filteredCommands.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : filteredCommands.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        executeItem(filteredCommands[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  const executeItem = (cmd) => {
    if (cmd.id === 'email') {
      cmd.action(setCopied);
    } else {
      cmd.action();
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-20 px-4 sm:px-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#03030b]/80 backdrop-blur-xl -z-10"
        />

        {/* Command Palette Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="w-full max-w-xl bg-[#0a0b16] border border-purple-500/40 rounded-3xl shadow-[0_0_80px_rgba(139,92,246,0.3)] overflow-hidden text-white font-mono"
        >
          {/* Top Search Line */}
          <div className="p-4 border-b border-gray-800 flex items-center gap-3 bg-[#121426]/80">
            <Search className="w-5 h-5 text-cyan-400 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search section, commands, or press Esc to close..."
              className="w-full bg-transparent border-none outline-none text-white placeholder-gray-500 text-sm"
            />
            {copied ? (
              <span className="text-xs text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/30">
                <Check className="w-3.5 h-3.5" /> Copied!
              </span>
            ) : (
              <button
                onClick={onClose}
                className="p-1 text-gray-500 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Results List */}
          <div className="max-h-[320px] overflow-y-auto p-2 space-y-1 no-scrollbar bg-[#03030b]/90">
            {filteredCommands.length === 0 ? (
              <div className="p-8 text-center text-xs text-gray-500">
                No matching commands found.
              </div>
            ) : (
              filteredCommands.map((cmd, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <div
                    key={cmd.id}
                    onClick={() => executeItem(cmd)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`px-4 py-3 rounded-2xl flex items-center justify-between cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-purple-600/30 border border-purple-500/50 text-white shadow-[0_0_15px_rgba(139,92,246,0.3)]'
                        : 'text-gray-300 hover:bg-[#121426]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-[#0a0b16] border border-gray-800">
                        {cmd.icon}
                      </div>
                      <div>
                        <span className="text-xs font-bold block">{cmd.title}</span>
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest">
                          {cmd.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isSelected && (
                        <span className="text-[10px] text-cyan-400 flex items-center gap-1">
                          Press <CornerDownLeft className="w-3 h-3" />
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Hints */}
          <div className="px-4 py-2.5 bg-[#0a0b16] border-t border-gray-800 text-[10px] text-gray-500 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span>↑↓ Navigate</span>
              <span>↵ Select</span>
              <span>Esc Close</span>
            </div>
            <span className="text-cyan-400 font-bold">Ritik Jagnit OS</span>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CommandPalette;
