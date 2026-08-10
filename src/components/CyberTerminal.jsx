import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, CornerDownLeft, Sparkles, Shield, Trash2, CheckCircle2 } from 'lucide-react';

const availableCommands = [
  { cmd: 'help', desc: 'List all available terminal commands' },
  { cmd: 'about', desc: 'Display Ritik Jagnit\'s profile & journey' },
  { cmd: 'skills', desc: 'Show full-stack & AI technology arsenal' },
  { cmd: 'projects', desc: 'List top open-source engineering projects' },
  { cmd: 'contact', desc: 'Get direct email & LinkedIn credentials' },
  { cmd: 'sudo hire', desc: 'Execute instant recruiter hiring protocol' },
  { cmd: 'clear', desc: 'Clear the terminal output screen' }
];

const CyberTerminal = () => {
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: 'RITIK_JAGNIT_OS [Version 2.4.0]\nType "help" or click quick commands below to explore.'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isHireMode, setIsHireMode] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const command = inputVal.trim().toLowerCase();
    if (!command) return;

    const newHistory = [...history, { type: 'user', text: `$ ${inputVal}` }];

    switch (command) {
      case 'help':
        newHistory.push({
          type: 'response',
          text: availableCommands.map(c => `  ${c.cmd.padEnd(12)} - ${c.desc}`).join('\n')
        });
        break;

      case 'about':
      case 'whoami':
        newHistory.push({
          type: 'response',
          text: `NAME: Ritik Jagnit\nROLE: Full Stack Developer (Java + React)\nCOMPANY: MBIG IT Services Private Limited (mbig.in)\nLOCATION: Bhandara, Maharashtra, India\nBIO: Passionate engineer focused on building practical, scalable applications with clean architecture and AI integrations.`
        });
        break;

      case 'skills':
        newHistory.push({
          type: 'response',
          text: `BACKEND  :: Java, Spring Boot, Node.js, Express, REST APIs\nFRONTEND :: React.js, TypeScript, JavaScript, Tailwind CSS, HTML/CSS\nDATABASE :: MySQL, Relational Schemas\nAI & TOOLS:: OpenAI API, SpeechRecognition, Python, Git, GitHub`
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'response',
          text: `1. Ai_Mock_Interview           [Next.js + TypeScript + OpenAI]\n2. nutrivision-app             [React + Python + Computer Vision]\n3. Local-Business-Management   [Java + Spring Boot + Node.js]\n4. JarvisX                     [Python + Speech Automation]\n5. Employee-Management-System  [React + Node.js]\n6. Ritik-Footware-Store        [TypeScript + React]`
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'response',
          text: `EMAIL    : ritikjagnit@gmail.com\nLINKEDIN : linkedin.com/in/ritik-jagnit-846116254/\nGITHUB   : github.com/ritikjagnit`
        });
        break;

      case 'sudo hire':
        setIsHireMode(true);
        newHistory.push({
          type: 'hire',
          text: `[RECRUITER HIRING PROTOCOL ACTIVATED]\n✅ Credentials Verified: Ritik Jagnit is available for Full-Stack & AI Roles.\n🚀 Redirecting to direct mailto prompt: ritikjagnit@gmail.com`
        });
        setTimeout(() => {
          window.location.href = "mailto:ritikjagnit@gmail.com?subject=Job%20Opportunity%20for%20Ritik%20Jagnit";
        }, 1500);
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'date':
        newHistory.push({
          type: 'response',
          text: `System Timestamp: ${new Date().toLocaleString()}`
        });
        break;

      default:
        newHistory.push({
          type: 'error',
          text: `Command not recognized: "${command}". Type "help" for a list of available commands.`
        });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const executeQuickCommand = (cmdText) => {
    setInputVal(cmdText);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
  };

  return (
    <section className="py-24 relative bg-[#03030b] overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-mono text-purple-300 uppercase tracking-widest mb-4">
            <Terminal className="w-3.5 h-3.5" />
            <span>Interactive CLI Console</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Developer <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">Terminal</span>
          </h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto font-mono">
            Type CLI commands or click the shortcut chips below to query Ritik's system profile.
          </p>
        </motion.div>

        {/* Quick Command Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {availableCommands.map((c, i) => (
            <button
              key={i}
              onClick={() => executeQuickCommand(c.cmd)}
              className={`px-3 py-1 rounded-full text-xs font-mono border transition-all ${
                c.cmd === 'sudo hire'
                  ? 'bg-purple-600/20 text-purple-300 border-purple-500/50 hover:bg-purple-600/40 shadow-[0_0_15px_rgba(139,92,246,0.3)]'
                  : 'bg-[#0a0b16] text-gray-400 border-gray-800 hover:border-cyan-500/50 hover:text-white'
              }`}
            >
              $ {c.cmd}
            </button>
          ))}
        </div>

        {/* Cyberpunk Terminal Window */}
        <div className="rounded-3xl border border-purple-500/30 bg-[#060712] shadow-[0_0_50px_rgba(139,92,246,0.2)] overflow-hidden font-mono text-xs sm:text-sm text-gray-200">
          
          {/* Top Bar */}
          <div className="px-6 py-3.5 bg-[#0a0b16] border-b border-gray-800/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
              <span className="ml-3 text-xs text-gray-400 font-semibold tracking-wider">
                ritik@cyber-node:~ (bash)
              </span>
            </div>

            <button
              onClick={() => setHistory([])}
              title="Clear Console"
              className="text-gray-500 hover:text-white transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Terminal Screen Area */}
          <div
            onClick={() => inputRef.current?.focus()}
            className="p-6 h-[340px] overflow-y-auto space-y-3 no-scrollbar cursor-text bg-[#03030b]/90"
          >
            {history.map((item, idx) => (
              <div key={idx} className="leading-relaxed">
                {item.type === 'user' && (
                  <span className="text-cyan-400 font-bold">{item.text}</span>
                )}

                {item.type === 'system' && (
                  <span className="text-purple-400 font-semibold whitespace-pre-line">{item.text}</span>
                )}

                {item.type === 'response' && (
                  <span className="text-gray-300 whitespace-pre-line block mt-1 pl-4 border-l-2 border-purple-500/40">
                    {item.text}
                  </span>
                )}

                {item.type === 'hire' && (
                  <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/50 text-cyan-300 whitespace-pre-line my-2 animate-pulse">
                    {item.text}
                  </div>
                )}

                {item.type === 'error' && (
                  <span className="text-red-400">{item.text}</span>
                )}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input Prompt Line */}
          <form onSubmit={handleCommandSubmit} className="px-6 py-3 bg-[#0a0b16] border-t border-gray-800/80 flex items-center gap-3">
            <span className="text-emerald-400 font-bold flex-shrink-0">ritik@cyber-node:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type 'help' or 'sudo hire'..."
              className="w-full bg-transparent border-none outline-none text-cyan-300 placeholder-gray-600 font-mono text-xs sm:text-sm"
            />
            <button type="submit" className="text-purple-400 hover:text-cyan-400 transition-colors">
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default CyberTerminal;
