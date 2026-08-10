import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Sparkles, MessageSquare } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin, FaWhatsapp as Whatsapp } from 'react-icons/fa';
import AnimatedHeading from './AnimatedHeading';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields (Name, Email, and Message).');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('loading');

    // Format WhatsApp message string
    const whatsappNumber = "917666407223";
    const text = `*New Portfolio Inquiry*%0A%0A*Name:* ${encodeURIComponent(formData.name)}%0A*Email:* ${encodeURIComponent(formData.email)}%0A*Subject:* ${encodeURIComponent(formData.subject || 'Portfolio Contact')}%0A%0A*Message:*%0A${encodeURIComponent(formData.message)}`;

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${text}`;

    setTimeout(() => {
      setStatus('success');
      window.open(whatsappUrl, '_blank');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 6000);
    }, 800);
  };

  return (
    <section id="contact" className="py-28 relative bg-[#03030b] overflow-hidden">
      {/* Ambient background blur */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[180px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[180px] pointer-events-none"></div>
      <div className="absolute inset-0 bg-cyber-grid opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Animated Section Header */}
        <AnimatedHeading
          badgeText="Get In Touch"
          badgeIcon={Mail}
          mainText="Let's Build Something"
          highlightText="Extraordinary."
          description="Have a project in mind, a software engineering opportunity, or a technical inquiry? Send a message directly to Ritik's WhatsApp (+91 7666407223)."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-panel p-8 rounded-3xl border border-purple-500/20 shadow-2xl space-y-6">
              <h3 className="font-display text-2xl font-bold text-white mb-6">Contact Channels</h3>

              {/* WhatsApp Card */}
              <a
                href="https://api.whatsapp.com/send?phone=917666407223"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#121426]/60 border border-gray-800 hover:border-emerald-500/50 transition-all group"
              >
                <div className="p-3.5 rounded-xl bg-[#0a0b16] border border-gray-800 group-hover:border-emerald-500/50 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all">
                  <Whatsapp className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">Direct WhatsApp</span>
                  <span className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                    +91 7666407223
                  </span>
                </div>
              </a>

              {/* Email Card */}
              <a
                href="mailto:ritikjagnit@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#121426]/60 border border-gray-800 hover:border-purple-500/50 transition-all group"
              >
                <div className="p-3.5 rounded-xl bg-[#0a0b16] border border-gray-800 group-hover:border-purple-500/50 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all">
                  <Mail className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">Direct Email</span>
                  <span className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                    ritikjagnit@gmail.com
                  </span>
                </div>
              </a>

              {/* LinkedIn Card */}
              <a
                href="https://www.linkedin.com/in/ritik-jagnit-846116254/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#121426]/60 border border-gray-800 hover:border-blue-500/50 transition-all group"
              >
                <div className="p-3.5 rounded-xl bg-[#0a0b16] border border-gray-800 group-hover:border-blue-500/50 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all">
                  <Linkedin className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">LinkedIn Profile</span>
                  <span className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                    linkedin.com/in/ritik-jagnit
                  </span>
                </div>
              </a>

              {/* GitHub Card */}
              <a
                href="https://github.com/ritikjagnit"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#121426]/60 border border-gray-800 hover:border-cyan-500/50 transition-all group"
              >
                <div className="p-3.5 rounded-xl bg-[#0a0b16] border border-gray-800 group-hover:border-cyan-500/50 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all">
                  <Github className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">GitHub Profile</span>
                  <span className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                    github.com/ritikjagnit
                  </span>
                </div>
              </a>

              {/* Location Card */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#121426]/60 border border-gray-800">
                <div className="p-3.5 rounded-xl bg-[#0a0b16] border border-gray-800">
                  <MapPin className="w-5 h-5 text-pink-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">Location</span>
                  <span className="text-sm font-bold text-white">
                    Bhandara, Maharashtra, India
                  </span>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Holographic Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="glass-panel p-8 sm:p-10 rounded-3xl border border-purple-500/20 shadow-2xl space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-gray-300 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#121426] border border-gray-800 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-sans text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#121426] border border-gray-800 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-sans text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-gray-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Collaboration / Full Stack Inquiry"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#121426] border border-gray-800 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-sans text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-gray-300 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or inquiry..."
                  className="w-full px-4 py-3.5 rounded-xl bg-[#121426] border border-gray-800 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-sans text-sm resize-none"
                />
              </div>

              {/* Status Banner */}
              <AnimatePresence mode="wait">
                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}

                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>Opening WhatsApp with your formatted message to +91 7666407223...</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-500 text-white font-mono font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] transition-all disabled:opacity-50"
              >
                {status === 'loading' ? (
                  <span>Redirecting to WhatsApp...</span>
                ) : (
                  <>
                    <Whatsapp className="w-4 h-4" />
                    <span>Send Message to WhatsApp (+91 7666407223)</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
