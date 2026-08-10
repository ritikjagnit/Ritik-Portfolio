import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles, User, MessageSquare } from 'lucide-react';

const promptKnowledge = [
  {
    keywords: ['stack', 'tech', 'skills', 'technologies', 'java', 'react'],
    prompt: "What is Ritik's tech stack?",
    answer: "Ritik specializes in Java, Spring Boot, React.js, TypeScript, Node.js, Express, MySQL, and Python. He focuses on clean architecture, REST APIs, and AI integrations."
  },
  {
    keywords: ['work', 'experience', 'mbig', 'company', 'job', 'role'],
    prompt: "Tell me about Ritik's work at MBIG IT Services.",
    answer: "Ritik is a Software Developer at MBIG IT Services Private Limited (mbig.in). He architected full-stack applications using React.js and Spring Boot, and completed a dedicated 1-year hands-on training + job gap period."
  },
  {
    keywords: ['projects', 'ai', 'mock', 'nutrivision', 'jarvis'],
    prompt: "What AI projects has Ritik built?",
    answer: "Ritik built several real-world AI applications including: 1) AI Mock Interview Platform (Next.js + OpenAI), 2) NutriVision App (React + Computer Vision for food macros), and 3) JarvisX (Python Voice Assistant)."
  },
  {
    keywords: ['contact', 'hire', 'email', 'linkedin', 'reach'],
    prompt: "How can I contact Ritik for a job?",
    answer: "You can reach Ritik directly via email at ritikjagnit@gmail.com or connect on LinkedIn at linkedin.com/in/ritik-jagnit-846116254/. He is available for full-stack and AI engineering opportunities!"
  }
];

const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hi! I'm Ritik's AI Portfolio Assistant. Ask me anything about Ritik's experience, tech stack, or projects!"
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend) => {
    const query = (textToSend || inputVal).trim();
    if (!query) return;

    // Add User Message
    const userMsg = { sender: 'user', text: query };
    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    // Find Answer matching keywords
    let matchedAnswer = "Ritik is a Full Stack Developer specializing in Java, Spring Boot, React, and AI applications. You can contact him directly at ritikjagnit@gmail.com!";
    const queryLower = query.toLowerCase();

    for (const item of promptKnowledge) {
      if (item.keywords.some(k => queryLower.includes(k))) {
        matchedAnswer = item.answer;
        break;
      }
    }

    // Simulate AI thinking delay
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { sender: 'bot', text: matchedAnswer }]);
    }, 700);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9990]">
      {/* Trigger Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open AI Assistant"
            className="group relative p-4 rounded-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:shadow-[0_0_40px_rgba(6,182,212,0.8)] transition-all transform hover:scale-110 flex items-center gap-2"
          >
            <Bot className="w-6 h-6 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider pr-1 hidden sm:inline">
              Ask AI Ritik
            </span>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="w-[350px] sm:w-[400px] h-[480px] bg-[#0a0b16] border border-purple-500/40 rounded-3xl shadow-[0_0_60px_rgba(139,92,246,0.3)] flex flex-col overflow-hidden text-white backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="p-4 bg-[#121426] border-b border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-purple-600/30 border border-purple-500/50">
                  <Bot className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">AI Portfolio Assistant</h4>
                  <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                    Online • Verified Knowledge
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Prompt Chips */}
            <div className="p-2.5 bg-[#060712] border-b border-gray-800/80 flex gap-2 overflow-x-auto no-scrollbar">
              {promptKnowledge.map((pk, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(pk.prompt)}
                  className="px-2.5 py-1 rounded-full text-[10px] font-mono whitespace-nowrap bg-[#121426] border border-gray-800 text-gray-300 hover:border-cyan-400 hover:text-cyan-300 transition-colors flex-shrink-0"
                >
                  {pk.prompt}
                </button>
              ))}
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#03030b]/80 text-xs font-sans no-scrollbar">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-7 h-7 rounded-full bg-purple-600/20 border border-purple-500/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Bot className="w-4 h-4 text-cyan-400" />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] p-3 rounded-2xl leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-br-none'
                        : 'bg-[#121426] border border-gray-800 text-gray-200 rounded-bl-none shadow-md'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5 items-center">
                  <div className="w-7 h-7 rounded-full bg-purple-600/20 border border-purple-500/40 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="p-3 rounded-2xl bg-[#121426] border border-gray-800 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
              className="p-3 bg-[#121426] border-t border-gray-800 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Ask about Ritik..."
                className="w-full bg-[#0a0b16] border border-gray-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white hover:shadow-lg transition-all flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIChatWidget;
