import React from "react";
import { motion } from "framer-motion";
import { 
  Braces, Coffee, Type, Globe, Hammer, Database, GitBranch, BarChart3, Users, 
  ShieldCheck, FileText, Zap, Code, ChevronRight, Play, Layers, Smartphone, 
  Package, Settings, Clock, TrendingUp, PieChart, Activity, Server, Cloud, 
  Star, Target, Brain 
} from "lucide-react";

interface Skill {
  name: string;
  icon: React.ElementType;
  color: string;
}

interface Category {
  title: string;
  skills: Skill[];
}

const categories: Category[] = [
  {
    title: "Languages",
    skills: [
      { name: "C/C++", icon: Braces, color: "#5C6370" },
      { name: "JavaScript", icon: Coffee, color: "#F7DF1E" },
      { name: "Python", icon: Type, color: "#3776AB" },
      { name: "TypeScript", icon: Code, color: "#3178C6" }
    ],
  },
  {
    title: "Web & Frameworks",
    skills: [
      { name: "HTML5", icon: Globe, color: "#E34F26" },
      { name: "CSS3", icon: Hammer, color: "#1572B6" },
      { name: "Tailwind CSS", icon: Layers, color: "#36D9B4" },
      { name: "React", icon: Smartphone, color: "#61DAFB" }
    ],
  },
  {
    title: "Data Analysis",
    skills: [
      { name: "Pandas", icon: BarChart3, color: "#150458" },
      { name: "NumPy", icon: Brain, color: "#4D77CF" },
      { name: "Matplotlib", icon: PieChart, color: "#E24D42" },
      { name: "Seaborn", icon: TrendingUp, color: "#558CC0" }
    ],
  },
  {
    title: "Backend & DB",
    skills: [
      { name: "MySQL", icon: Database, color: "#4479A1" },
      { name: "MongoDB", icon: Server, color: "#47A248" },
      { name: "Streamlit", icon: Play, color: "#FE4C59" }
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "VS Code", icon: FileText, color: "#007ACC" },
      { name: "Git/GitHub", icon: GitBranch, color: "#F05032" },
      { name: "Power BI", icon: Activity, color: "#F2C811" },
      { name: "Advanced Excel", icon: Package, color: "#107C41" }
    ],
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Problem Solving", icon: ShieldCheck, color: "#10B981" },
      { name: "Teamwork", icon: Users, color: "#3B82F6" },
      { name: "Time Management", icon: Clock, color: "#F59E0B" }
    ],
  },
];

const DarkPremiumSkillsSection = () => {
  return (
    <section id="skills" className="py-24 lg:py-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_0%,rgba(147,51,234,0.1),transparent)]" />
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16 lg:mb-24">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-slate-800/60 backdrop-blur-xl border border-slate-700/60 mb-8 mx-auto max-w-max"
          >
            <motion.div 
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              className="w-2.5 h-2.5 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full shadow-lg"
            />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200">Technical Mastery</span>
          </motion.div>
          <motion.h2 
            className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-slate-100 via-blue-100 to-slate-200 bg-clip-text text-transparent mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Professional Skills
          </motion.h2>
          <motion.p 
            className="text-base lg:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Animated skill indicators showcasing technical expertise and professional competencies
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              className="group bg-slate-900/90 backdrop-blur-xl border border-slate-800/70 rounded-3xl p-8 lg:p-10 hover:shadow-2xl hover:shadow-slate-400/30 hover:shadow-[0_25px_50px_-12px_rgba(255,255,255,0.1)] hover:border-white/30 hover:-translate-y-3 transition-all duration-700 relative overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
            >
              <motion.div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"
                initial={{ scale: 0 }}
                animate={{ scale: 1.2 }}
                transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
              >
                <div className="absolute top-10 left-10 w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-xl" />
                <div className="absolute bottom-20 right-10 w-2 h-2 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full blur-lg" />
                <div className="absolute top-1/2 left-5 w-1.5 h-1.5 bg-gradient-to-r from-indigo-400 to-violet-400 rounded-full blur-sm" />
              </motion.div>

              <div className="flex items-center gap-4 mb-10 pb-8 border-b border-slate-800/60 relative z-10">
                <motion.div 
                  className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-700 p-3.5 flex items-center justify-center shrink-0 border-2 border-slate-600/50 shadow-xl group-hover:border-blue-500/60"
                  whileHover={{ scale: 1.1, rotate: 180 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <motion.div 
                    className="absolute inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl blur opacity-0 group-hover:opacity-100"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  {category.skills[0]?.icon ? React.createElement(category.skills[0].icon, { 
                    className: "w-7 h-7 drop-shadow-lg", 
                    style: { color: category.skills[0]?.color } 
                  }) : null}
                </motion.div>
                <motion.h3 
                  className="text-xl lg:text-2xl font-bold text-white"
                  whileHover={{ scale: 1.02, x: 5 }}
                >
                  {category.title}
                </motion.h3>
              </div>

              <ul className="space-y-3 relative z-10">
                {category.skills.map((skill, skillIndex) => (
                  <motion.li 
                    key={skill.name}
                    className="flex items-center gap-4 p-3 lg:p-4 rounded-2xl group/skill bg-slate-800/50 border border-slate-700/60 hover:bg-gradient-to-r hover:from-slate-700/80 hover:to-blue-500/10 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/20 hover:pl-6 transition-all duration-500 overflow-hidden relative"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: skillIndex * 0.1 }}
                    whileHover={{ scale: 1.02, rotateX: 5 }}
                  >
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-transparent -skew-x-12 opacity-0 group-hover/skill:opacity-100"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />

                    <motion.div 
                      className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-600 p-2.5 flex items-center justify-center border border-slate-600/60 shadow-md flex-shrink-0 group-hover/skill:shadow-blue-500/40 group-hover/skill:border-blue-400/70 transition-all duration-500 relative overflow-hidden"
                      whileHover={{ scale: 1.15, rotate: 360 }}
                      animate={{ 
                        scale: [1, 1.05, 1],
                        rotate: [0, 10, -10, 0]
                      }}
                      transition={{ 
                        duration: 3,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }}
                    >
                      <motion.div 
                        className="absolute inset-0.5 bg-gradient-to-r from-[${skill.color}]/20 rounded-lg blur opacity-0 group-hover/skill:opacity-80"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                      {React.createElement(skill.icon, { 
                        className: "w-5 h-5 drop-shadow-lg z-10", 
                        style: { color: skill.color } 
                      })}
                      <motion.div 
                        className="absolute top-1 right-1 w-1.5 h-1.5 bg-white rounded-full opacity-0 group-hover/skill:opacity-100 shadow-glow-white"
                        animate={{ scale: [0, 1.5, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 1.5 }}
                      />
                    </motion.div>

                    <motion.span 
                      className="font-semibold text-slate-200 text-sm lg:text-base leading-tight flex-1 relative"
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                    >
                      {skill.name}
                    </motion.span>

                    <motion.div 
                      className="w-5 h-5 text-slate-500 group-hover/skill:text-blue-400 ml-auto flex-shrink-0"
                      animate={{ x: [0, 8, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
                      whileHover={{ scale: 1.2, rotate: 90 }}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </motion.div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DarkPremiumSkillsSection;

