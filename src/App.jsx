import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import MouseTrail from './components/MouseTrail';
import CyberParticles from './components/CyberParticles';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CyberTerminal from './components/CyberTerminal';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import CertificationsSection from './components/CertificationsSection';
import GitHubSection from './components/GitHubSection';
import StatsSection from './components/StatsSection';
import EngineeringSection from './components/EngineeringSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatWidget from './components/AIChatWidget';
import CommandPalette from './components/CommandPalette';

function App() {
  const [loading, setLoading] = useState(true);
  const [selectedSkillFilter, setSelectedSkillFilter] = useState(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectSkill = (skillName) => {
    setSelectedSkillFilter(prev => prev === skillName ? null : skillName);
    if (skillName) {
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <AnimatePresence>
        {loading && (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      <div className="bg-[#03030b] text-gray-100 min-h-screen font-sans selection:bg-purple-500/30 selection:text-purple-200 relative">
        <CustomCursor />
        <MouseTrail />
        <CyberParticles />
        <ScrollProgress />
        <Navbar onOpenSearch={() => setIsCommandPaletteOpen(true)} />
        
        <main>
          <Hero />
          <About />
          <CyberTerminal />
          <Skills
            selectedSkill={selectedSkillFilter}
            onSelectSkill={handleSelectSkill}
          />
          <Projects
            selectedSkill={selectedSkillFilter}
          />
          <Experience />
          <CertificationsSection />
          <GitHubSection />
          <StatsSection />
          <EngineeringSection />
          <Contact />
        </main>

        <Footer />
        <AIChatWidget />
        <CommandPalette
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
        />
      </div>
    </>
  );
}

export default App;
