import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Braces, Coffee, Type, Globe, Hammer, Database, GitBranch, Brain, Users, BarChart3, DownloadCloud, FileText } from "lucide-react";

const categories = [
  {
    title: "Languages",
    skills: ["C/C++", "JavaScript", "Python"],
    color: "from-purple-500 via-pink-500 to-cyan-500",
    Icon: Braces
  },
  {
    title: "Frameworks & Web",
    skills: ["HTML5", "CSS3", "Streamlit", "Responsive Web Design"],
    color: "from-emerald-500 via-teal-500 to-blue-500",
    Icon: Globe
  },
  {
    title: "Libraries & Analysis",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn"],
    color: "from-orange-500 via-yellow-500 to-amber-500",
    Icon: BarChart3
  },
  {
    title: "Databases",
    skills: ["MySQL", "MongoDB"],
    color: "from-indigo-500 via-violet-500 to-purple-500",
    Icon: Database
  },
  {
    title: "Tools & Platforms",
    skills: ["Visual Studio Code", "Git", "GitHub", "Excel (Advanced)", "Power BI Desktop"],
    color: "from-rose-500 via-red-500 to-orange-500",
    Icon: GitBranch
  },
  {
    title: "Soft Skills",
    skills: ["Problem-Solving", "Team Collaboration", "Adaptability"],
    color: "from-lime-500 via-green-500 to-emerald-500",
    Icon: Users
  },
];

const VibrantSkillsSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.5, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "backOut", stiffness: 200 }
    }
  };

  const floatingAnimation = {
    y: [0, -8, 0],
    rotate: [0, 5, -5, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <section id="skills" className="min-h-screen py-32 relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Animated gradient mesh */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '0s'}} />
        <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
        <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-gradient-to-r from-orange-500/20 via-yellow-500/20 to-amber-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}} />
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-3 px-8 py-4 rounded-3xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 backdrop-blur-2xl mb-12 hover:scale-105 transition-all duration-500"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-ping" />
            <span className="text-lg font-bold uppercase tracking-widest bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">
              Skill Arsenal
            </span>
          </motion.div>
          
          <motion.h2
            className="text-6xl md:text-8xl font-black bg-gradient-to-r from-white via-purple-100 to-pink-100 bg-clip-text text-transparent mb-6 leading-tight"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            Technical<br />Mastery
          </motion.h2>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-12"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              variants={categoryVariants}
              className="group"
            >
              {/* Category Header */}
              <motion.div
                className="mb-12 pb-8 border-b-2 border-slate-800/50 relative"
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  className="inline-flex items-center gap-4 mb-4 p-4 rounded-2xl bg-gradient-to-r from-slate-900/50 backdrop-blur-xl border border-slate-700/50"
                  animate={floatingAnimation}
                >
                  <category.Icon className="w-8 h-8 text-transparent bg-gradient-to-br from-purple-400 via-pink-400 to-cyan-400 bg-clip-text drop-shadow-lg" />
                  <h3 className="text-3xl font-black bg-gradient-to-r from-white via-slate-100 to-slate-200 bg-clip-text text-transparent tracking-tight">
                    {category.title}
                  </h3>
                </motion.div>
              </motion.div>

              {/* Skills */}
              <div className="grid grid-cols-2 lg:grid-cols-2 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    className="group relative p-6 rounded-2xl bg-gradient-to-br from-slate-900/70 via-slate-800/60 to-slate-900/70 border border-slate-700/50 backdrop-blur-xl hover:border-transparent hover:shadow-2xl hover:shadow-[0_0_40px_rgba(139,92,246,0.4)] transition-all duration-500 cursor-pointer overflow-hidden"
                    variants={skillVariants}
                    whileHover={{ 
                      scale: 1.08,
                      y: -8,
                      rotateX: 5
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Moving gradient border on hover */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/50 via-pink-500/50 to-cyan-500/50 opacity-0 group-hover:opacity-100 p-[2px]">
                      <div className="h-full w-full rounded-2xl bg-gradient-to-br from-slate-900/90 backdrop-blur-xl" />
                    </div>
                    
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="w-16 h-16 mb-4 rounded-xl p-3 bg-gradient-to-br from-slate-800/80 border border-slate-600/50 flex items-center justify-center">
                        <span className="text-xl font-mono text-white font-bold">
                          {skill.length > 8 ? skill.substring(0, 8) + "..." : skill}
                        </span>
                      </div>
                      <span className="text-lg font-semibold text-white text-center leading-tight">
                        {skill.length <= 8 ? skill : skill.substring(0, 12) + "..."}
                      </span>
                    </div>

                    {/* Hover sparkle */}
                    <motion.div 
                      className="absolute top-4 right-4 w-3 h-3 bg-gradient-to-r from-yellow-400/80 to-orange-400/80 rounded-full opacity-0 group-hover:opacity-100 blur-sm"
                      initial={{ scale: 0 }}
                      animate={{ scale: [1, 1.4, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default VibrantSkillsSection;

