import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, ExternalLink, Code2, Users, BookOpen, Sparkles, RefreshCw } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';

const fallbackProfile = {
  login: "ritikjagnit",
  name: "Ritik Jagnit",
  public_repos: 14,
  followers: 12,
  following: 0,
  avatar_url: "https://avatars.githubusercontent.com/u/180440694?v=4",
  html_url: "https://github.com/ritikjagnit",
  bio: "💻 Full-Stack Developer (Java + React) | 📊 Building scalable & practical applications | 🎯 Focus: Problem-solving + Production-level skills"
};

const fallbackRepos = [
  {
    id: 1,
    name: "Ai_Mock_Interview",
    html_url: "https://github.com/ritikjagnit/Ai_Mock_Interview",
    description: "AI-powered interview practice platform with automated question generation and feedback.",
    language: "TypeScript",
    stargazers_count: 3,
    forks_count: 1
  },
  {
    id: 2,
    name: "nutrivision-app",
    html_url: "https://github.com/ritikjagnit/nutrivision-app",
    description: "Computer vision and AI food recognition system for nutritional tracking.",
    language: "TypeScript",
    stargazers_count: 2,
    forks_count: 0
  },
  {
    id: 3,
    name: "Local-Business-Management-System",
    html_url: "https://github.com/ritikjagnit/Local-Business-Management-System",
    description: "Enterprise local merchant management solution powered by Java and Spring Boot.",
    language: "Java",
    stargazers_count: 2,
    forks_count: 0
  },
  {
    id: 4,
    name: "JarvisX",
    html_url: "https://github.com/ritikjagnit/JarvisX",
    description: "Python voice assistant automating desktop tasks and custom scripts.",
    language: "Python",
    stargazers_count: 1,
    forks_count: 0
  }
];

const languageColors = {
  TypeScript: '#3178c6',
  Java: '#f89820',
  JavaScript: '#f7df1e',
  Python: '#3776ab',
  HTML: '#e34c26',
  CSS: '#563d7c'
};

const GitHubSection = () => {
  const [profile, setProfile] = useState(fallbackProfile);
  const [repos, setRepos] = useState(fallbackRepos);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/ritikjagnit'),
          fetch('https://api.github.com/users/ritikjagnit/repos?sort=updated&per_page=6')
        ]);

        if (userRes.ok) {
          const userData = await userRes.json();
          setProfile(userData);
        }

        if (reposRes.ok) {
          const reposData = await reposRes.json();
          if (Array.isArray(reposData) && reposData.length > 0) {
            setRepos(reposData.slice(0, 6));
          }
        }
      } catch (err) {
        // Silently handle offline/rate-limit fallback
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, []);

  return (
    <section id="github" className="py-28 relative bg-[#03030b] overflow-hidden">
      {/* Background radial ambient lights */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-mono text-purple-300 uppercase tracking-widest mb-4">
            <Github className="w-3.5 h-3.5" />
            <span>Open Source Activity</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white mb-6">
            GitHub & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">Repositories</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 mx-auto rounded-full mb-6"></div>
          <p className="text-gray-300 text-base max-w-2xl mx-auto leading-relaxed">
            Live telemetry connected to GitHub profile <code className="text-cyan-400 font-mono">@ritikjagnit</code>.
          </p>
        </motion.div>

        {/* Profile Card & Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* GitHub Profile Banner Card */}
          <div className="lg:col-span-5 glass-panel p-8 rounded-3xl border border-purple-500/20 shadow-2xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div>
              <div className="flex items-center gap-5 mb-6">
                <img
                  src={profile.avatar_url}
                  alt={profile.name}
                  className="w-20 h-20 rounded-2xl border-2 border-purple-500/50 shadow-[0_0_20px_rgba(139,92,246,0.4)] object-cover"
                />
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">{profile.name}</h3>
                  <a
                    href={profile.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-cyan-400 hover:text-white transition-colors flex items-center gap-1 mt-1"
                  >
                    <span>@{profile.login}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-6 font-mono bg-[#121426] p-4 rounded-xl border border-gray-800">
                {profile.bio}
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-800/80">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#121426]/60 border border-gray-800">
                <BookOpen className="w-5 h-5 text-purple-400" />
                <div>
                  <span className="text-xl font-bold font-display text-white">{profile.public_repos}</span>
                  <span className="text-[10px] font-mono text-gray-400 block uppercase">Public Repos</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#121426]/60 border border-gray-800">
                <Users className="w-5 h-5 text-cyan-400" />
                <div>
                  <span className="text-xl font-bold font-display text-white">{profile.followers}</span>
                  <span className="text-[10px] font-mono text-gray-400 block uppercase">Followers</span>
                </div>
              </div>
            </div>

            <a
              href={profile.html_url}
              target="_blank"
              rel="noreferrer"
              className="mt-6 w-full py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-mono font-semibold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all"
            >
              <Github className="w-4 h-4" />
              <span>Visit GitHub Profile</span>
            </a>
          </div>

          {/* Repository Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {repos.map((repo, idx) => (
              <motion.a
                key={repo.id || idx}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-card p-6 rounded-2xl border border-gray-800 hover:border-purple-500/50 transition-all flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-display text-lg font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2 truncate">
                      <Code2 className="w-4 h-4 text-purple-400 flex-shrink-0" />
                      <span className="truncate">{repo.name}</span>
                    </h4>
                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors flex-shrink-0" />
                  </div>

                  <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed mb-4">
                    {repo.description || "Production repository by Ritik Jagnit built with full-stack best practices."}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-800/80 text-xs font-mono text-gray-400">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: languageColors[repo.language] || '#8b5cf6' }}
                    />
                    <span>{repo.language || 'TypeScript'}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 hover:text-amber-400 transition-colors">
                      <Star className="w-3.5 h-3.5 text-amber-400" />
                      {repo.stargazers_count || 0}
                    </span>
                    <span className="flex items-center gap-1 hover:text-purple-400 transition-colors">
                      <GitFork className="w-3.5 h-3.5" />
                      {repo.forks_count || 0}
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default GitHubSection;
