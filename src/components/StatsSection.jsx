import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Code, GitBranch, Users, Award, ShieldCheck } from 'lucide-react';

const statsData = [
  {
    icon: <GitBranch className="w-6 h-6 text-purple-400" />,
    value: 14,
    suffix: "+",
    label: "Public Repositories",
    subtext: "Verified GitHub Projects"
  },
  {
    icon: <Users className="w-6 h-6 text-cyan-400" />,
    value: 12,
    suffix: "+",
    label: "GitHub Followers",
    subtext: "Community Developers"
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
    value: 100,
    suffix: "%",
    label: "Verified Codebase",
    subtext: "Real Project Architecture"
  },
  {
    icon: <Award className="w-6 h-6 text-blue-400" />,
    value: 2,
    suffix: "+",
    label: "Engineering Milestones",
    subtext: "Diploma + Professional Developer"
  }
];

const CounterNumber = ({ value, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const duration = 1200;
    const increment = Math.ceil(end / (duration / 16));

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-display text-4xl sm:text-5xl font-extrabold text-white">
      {count}{suffix}
    </span>
  );
};

const StatsSection = () => {
  return (
    <section className="py-20 relative bg-[#03030b] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card p-8 rounded-3xl border border-gray-800 hover:border-purple-500/50 transition-all shadow-xl group relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-xl pointer-events-none"></div>

              <div className="p-3 rounded-2xl bg-[#0a0b16] border border-gray-800 w-fit mb-6 group-hover:border-purple-500/40 group-hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all">
                {stat.icon}
              </div>

              <div>
                <CounterNumber value={stat.value} suffix={stat.suffix} />
                <h4 className="font-display text-base font-bold text-gray-200 mt-2">
                  {stat.label}
                </h4>
                <p className="text-xs font-mono text-cyan-400 mt-1">
                  {stat.subtext}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
