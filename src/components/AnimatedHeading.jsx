import { motion } from 'framer-motion';

const AnimatedHeading = ({ badgeText, badgeIcon: Icon, mainText, highlightText, description }) => {
  const words = mainText.split(" ");

  return (
    <div className="text-center mb-16 relative z-10">
      {/* Badge Reveal */}
      {badgeText && (
        <motion.div
          initial={{ opacity: 0, y: 15, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-mono text-purple-300 uppercase tracking-widest mb-4 shadow-[0_0_15px_rgba(139,92,246,0.2)]"
        >
          {Icon && <Icon className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />}
          <span>{badgeText}</span>
        </motion.div>
      )}

      {/* Main Staggered Title */}
      <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
        {words.map((word, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0, y: 25, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
            className="inline-block mr-3"
          >
            {word}
          </motion.span>
        ))}
        <br className="hidden sm:block" />
        {highlightText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: words.length * 0.08 }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 drop-shadow-[0_0_30px_rgba(139,92,246,0.4)]"
          >
            {highlightText}
          </motion.span>
        )}
      </h2>

      {/* Expanding Glowing Line */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: "96px", opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="h-1.5 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 mx-auto rounded-full shadow-[0_0_15px_#06b6d4] mb-6"
      />

      {/* Description */}
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-gray-300 text-base max-w-2xl mx-auto leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
};

export default AnimatedHeading;
