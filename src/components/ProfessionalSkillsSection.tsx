import { motion } from "framer-motion";
import { 
  Braces, Coffee, Type, Globe, Hammer, Database, GitBranch, BarChart3, FileText, 
  Users, ShieldCheck, Server, Cloud, Zap, Star, Target, Brain, Code, 
  Play, Layers, Smartphone, Package, Settings, Clock, TrendingUp, PieChart, Activity
} from "lucide-react";

const categories = [
  {
    title: "Programming Languages",
    skills: [
      {name: "C/C++", icon: Braces},
      {name: "JavaScript", icon: Coffee},
      {name: "Python", icon: Type},
      {name: "TypeScript", icon: Code}
    ]
  },
  {
    title: "Web Development",
    skills: [
      {name: "HTML5", icon: Globe},
      {name: "CSS3", icon: Hammer},
      {name: "Tailwind CSS", icon: Layers},
      {name: "React", icon: Smartphone}
    ]
  },
  {
    title: "Data Analysis",
    skills: [
      {name: "Pandas", icon: BarChart3},
      {name: "NumPy", icon: Brain},
      {name: "Matplotlib", icon: PieChart},
      {name: "Seaborn", icon: TrendingUp}
    ]
  },
  {
    title: "Backend & Database",
    skills: [
      {name: "MySQL", icon: Database},
      {name: "MongoDB", icon: Server},
      {name: "Streamlit", icon: Play}
    ]
  },
  {
    title: "Tools & Platforms",
    skills: [
      {name: "VS Code", icon: FileText},
      {name: "Git/GitHub", icon: GitBranch},
      {name: "Power BI", icon: Activity},
      {name: "Advanced Excel", icon: Package}
    ]
  },
  {
    title: "Professional Skills",
    skills: [
      {name: "Problem Solving", icon: ShieldCheck},
      {name: "Team Collaboration", icon: Users},
      {name: "Time Management", icon: Clock}
    ]
  },
];

const ProfessionalSkillsSection = () => {
  return (
    <section id="skills" className="py-32 relative bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/30 via-transparent to-transparent" />
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-24">
          <motion.h2 
            className="text-5xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent mb-6 leading-tight tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Technical Skills
          </motion.h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Animated mastery indicators for core competencies and tools
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-12">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative bg-gradient-to-br from-white via-slate-50/90 to-white/80 group-hover:from-blue-50/70 group-hover:to-indigo-50/50 backdrop-blur-xl rounded-3xl border border-slate-200/60 shadow-xl hover:shadow-2xl hover:shadow-[0_35px_70px_-15px_rgba(59,130,246,0.3)] hover:border-blue-300/80 ring-1 ring-transparent hover:ring-blue-200/50 transition-all duration-800 p-10 pb-14 min-h-[520px] flex flex-col justify-between overflow-hidden">
                {/* Animated Category Header */}
                <motion.div 
                  className="mb-10"
                  initial={{ scale: 0.9 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <h3 className="text-3xl font-bold text-slate-900 mb-6 pb-6 border-b border-slate-200/60 flex items-center gap-4">
                    <motion.div
                      className="w-12 h-12 bg-gradient-to-r from-indigo-500 via-blue-500 to-purple-500 text-white rounded-2xl flex items-center justify-center shadow-2xl drop-shadow-2xl border-2 border-white/20 ring-2 ring-white/10"
                      animate={{ 
                        rotate: [0, 360],
                        scale: [1, 1.05, 1]
                      }}
                      transition={{ 
                        rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity, repeatType: "reverse" }
                      }}
                    >
                      <Star className="w-6 h-6 animate-pulse" />
                    </motion.div>
                    {category.title}
                  </h3>
                </motion.div>

                {/* Enhanced Skills Grid */}
                <div className="grid grid-cols-2 gap-5 md:gap-7 relative">
                  {/* Floating particles */}
                  <motion.div 
                    className="absolute inset-0"
                    animate={{ 
                      background: [
                        "radial-gradient(circle at 20% 80%, rgba(59,130,246,0.1) 0%, transparent 50%)",
                        "radial-gradient(circle at 80% 20%, rgba(99,102,241,0.1) 0%, transparent 50%)"
                      ]
                    }}
                    transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
                  />
                  
                  {category.skills.map((skill, skillIndex) => {
                    const Icon = skill.icon;
                    return (
                      <motion.div
                        key={skill.name}
                        className="relative px-7 py-6 rounded-2xl bg-gradient-to-r from-white/95 to-slate-50/90 border border-slate-200/80 hover:border-gradient-blue hover:bg-gradient-to-r hover:from-blue-50/90 hover:to-indigo-50/90 hover:shadow-2xl hover:shadow-blue-200/70 transition-all duration-700 cursor-pointer overflow-hidden flex items-center gap-4 h-22 group/icon hover:-translate-y-2 hover:rotate-[2deg]"
                        initial={{ 
                          scale: 0.92, 
                          opacity: 0,
                          rotateX: -10
                        }}
                        whileInView={{ 
                          scale: 1, 
                          opacity: 1,
                          rotateX: 0
                        }}
                        whileHover={{ 
                          scale: 1.08, 
                          rotateY: 8,
                          rotateX: 5
                        }}
                        viewport={{ once: true }}
                        transition={{ 
                          type: "spring", 
                          stiffness: 350,
                          damping: 12,
                          delay: skillIndex * 0.08 
                        }}
                      >
                        {/* Multi-layer animated background */}
                        <motion.div 
                          className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-indigo-400/10 to-purple-400/20 -z-10 opacity-0 group-hover/icon:opacity-100 rounded-2xl blur"
                          initial={{ scale: 0.8 }}
                          animate={{ 
                            scale: [1, 1.15, 1],
                            rotate: [0, 10, 0]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatType: "reverse"
                          }}
                        />
                        
                        {/* Icon frame with advanced animation */}
                        <motion.div 
                          className="w-14 h-14 bg-gradient-to-br from-slate-100/90 to-white/80 backdrop-blur-md rounded-2xl border-2 border-slate-200/70 flex items-center justify-center shadow-lg group-hover/icon:shadow-blue-400/60 group-hover/icon:border-blue-300/80 transition-all duration-500 flex-shrink-0 relative overflow-hidden"
                          initial={{ rotateZ: -45 }}
                          animate={{
                            rotateZ: [ -45, 0, 45, 0 ],
                            scale: [0.95, 1, 1.05, 1]
                          }}
                          transition={{
                            rotateZ: { duration: 4, repeat: Infinity, repeatType: "loop" },
                            scale: { duration: 3, repeat: Infinity, repeatType: "reverse" }
                          }}
                          whileHover={{
                            scale: 1.2,
                            rotateZ: 360
                          }}
                        >
                          <motion.div 
                            className="absolute inset-2 bg-gradient-to-r from-yellow-300/30 to-orange-300/20 rounded-xl blur opacity-0 group-hover/icon:opacity-70 transition-opacity"
                            animate={{
                              scale: [1, 1.4, 1]
                            }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          />
                          <Icon className="w-7 h-7 text-slate-700 group-hover/icon:text-gradient-blue group-hover/icon:scale-110 drop-shadow-md origin-center z-10 relative" />
                        </motion.div>

                        {/* Animated skill text with particle effect */}
                        <motion.span 
                          className="font-semibold text-slate-800 text-base md:text-lg leading-tight font-mono truncate flex-1 relative"
                          animate={{ 
                            x: [0, 3, -3, 0],
                            scale: [1, 1.02, 1]
                          }}
                          transition={{ 
                            x: { duration: 2.5, repeat: Infinity, repeatType: "reverse" },
                            scale: { duration: 2, repeat: Infinity, repeatType: "reverse" }
                          }}
                        >
                          {skill.name}
                          <motion.div 
                            className="absolute top-1/2 right-0 -translate-y-1/2 w-2 h-2 bg-gradient-to-b from-green-400 to-emerald-500 rounded-full opacity-0 group-hover/icon:opacity-100 shadow-glow-green"
                            animate={{ 
                              scale: [0, 2, 0],
                              y: [0, -8, 0]
                            }}
                            transition={{ 
                              duration: 1.2,
                              repeat: Infinity,
                              delay: 1
                            }}
                          />
                        </motion.span>
                        
                        {/* Progress sparkle trail */}
                        <motion.div 
                          className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent rounded-full opacity-0 group-hover/icon:opacity-80 blur-sm"
                          initial={{ width: 0 }}
                          animate={{ 
                            width: ["0%", "100%", "0%"]
                          }}
                          transition={{ 
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProfessionalSkillsSection;

