import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Coffee, Braces, Code2, Globe, Box, BarChart3, Hammer, ChevronRight, BadgeCheck, Shield, Zap, Award, Github, Database as DatabaseIcon, Download, GitBranch, Brain, Sparkles, Users, Package, Type, Palette } from "lucide-react";
 // 3D imports removed for lighter skill icons focus


// ParticleField removed - replaced with icon animations


// Mouse position tracking removed for flat icon layout


interface Skill {
  name: string;
  Icon: React.ElementType;
  color: string;
  level: number;
  category: string;
}

const SkillItem = ({ skill, index }: { skill: Skill; index: number }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30, scale: 0.8 },
        visible: { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          transition: {
            duration: 0.5,
            ease: "easeOut"
          }
        }
      }}
      whileHover={{ 
        scale: 1.1, 
        y: -10,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
      }}
      className="group relative p-6 rounded-2xl bg-gradient-to-b from-slate-900/50 to-slate-900/20 border border-slate-800/50 backdrop-blur-xl hover:border-teal-500/30 hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-500 cursor-pointer overflow-hidden"
    >
      {/* Icon container with brand color & animation */}
        <motion.div 
          className="w-20 h-20 mx-auto mb-4 rounded-2xl p-5 flex items-center justify-center relative shadow-2xl overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${skill.color}, ${skill.color}80)` }}
          animate={{
            rotate: index % 3 === 0 ? [0, 360] : undefined,
            scale: index % 3 === 1 ? [1, 1.1, 1] : undefined,
            y: [0, -5, 0]
          }}
          transition={{
            duration: 10 + index,
            repeat: Infinity,
            ease: "linear"
          }}
          whileHover={{ scale: 1.2, rotate: 5 }}
        >
          <skill.Icon className="w-10 h-10 text-white drop-shadow-2xl relative z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent blur animate-pulse" />
        </motion.div>

      {/* Skill name */}
      <h4 className="text-lg font-bold text-center mb-3 bg-gradient-to-r from-slate-100 via-white to-slate-200 bg-clip-text text-transparent tracking-tight">
        {skill.name}
      </h4>

      {/* Category tag */}
      <div className="flex items-center justify-center gap-2 mb-4">
        <div className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-800/60 border border-slate-700/50 text-slate-300">
          {skill.category}
        </div>
      </div>

      {/* Animated progress bar */}
        <div className="w-full bg-slate-800/50 rounded-full h-2 overflow-hidden border border-slate-700/50">
        <motion.div 
          className={`h-full bg-gradient-to-r from-[${skill.color}] to-[${skill.color}80] rounded-full shadow-[0 0 20px ${skill.color}20]`}
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ duration: 1.5, delay: index * 0.1 }}
        />
      </div>

      {/* Level text */}
      <div className="text-center mt-2 text-sm font-mono text-slate-400">
        {skill.level}%
      </div>

      {/* Hover glow ring */}
      <motion.div
        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-teal-500/20 opacity-0 group-hover:opacity-100"
        style={{ filter: "blur(20px)" }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.div>
  );
};

const skills = [
  { name: 'C/C++', Icon: Braces, color: '#A3A4A8', level: 98, category: 'Programming' },
  { name: 'JavaScript', Icon: Coffee, color: '#F7DF1E', level: 92, category: 'Frontend' },
  { name: 'Python', Icon: Type, color: '#3776AB', level: 88, category: 'Programming' },
  { name: 'React', Icon: Code2, color: '#61DAFB', level: 95, category: 'Frontend' },
  { name: 'Three.js', Icon: Box, color: '#F5F5F5', level: 90, category: '3D' },
  { name: 'TailwindCSS', Icon: Palette, color: '#06B6D4', level: 85, category: 'Styling' },
  { name: 'HTML5', Icon: Globe, color: '#E34F26', level: 95, category: 'Frontend' },
  { name: 'CSS3', Icon: Hammer, color: '#1572B6', level: 90, category: 'Styling' },
  { name: 'Node.js', Icon: Package, color: '#68A063', level: 80, category: 'Backend' },
  { name: 'Git', Icon: GitBranch, color: '#F05032', level: 92, category: 'Tools' },
  { name: 'MySQL', Icon: DatabaseIcon, color: '#4479A1', level: 85, category: 'Database' },
  { name: 'MongoDB', Icon: DatabaseIcon, color: '#47A248', level: 82, category: 'Database' },
  { name: 'Pandas', Icon: BarChart3, color: '#150458', level: 87, category: 'Data' },

];

const SkillsSection = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });

  return (
    <section id="skills" className="min-h-screen py-24 relative overflow-hidden" ref={containerRef}>
      {/* Perfect dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#0F172A] to-[#020617] opacity-95" />
      
      {/* Icon animation backdrop */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-blue-500/5 to-purple-500/5 animate-pulse" />


      <div className="container mx-auto px-6 relative z-20 h-screen flex flex-col justify-center items-center">
        {/* Header with enhanced animations */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-slate-900/80 to-slate-800/80 border border-slate-700/50 backdrop-blur-xl shadow-2xl mb-8 hover:shadow-glow-teal hover:scale-105 transition-all duration-500"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Sparkles className="w-5 h-5 text-teal-400 animate-pulse" />
            <span className="text-slate-200 text-sm font-bold uppercase tracking-[2px] letter-spacing-1">Tech Mastery</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-[5rem] font-black bg-gradient-to-r from-slate-100 via-teal-50 to-slate-200 bg-clip-text text-transparent mb-6 tracking-tight leading-tight"
          >
            Skills <span className="block bg-gradient-to-r from-teal-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-2xl">Arsenal</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-slate-400 max-w-3xl mx-auto text-xl md:text-2xl leading-relaxed font-medium backdrop-blur-sm"
          >
            Elite technologies mastered through real-world projects and continuous innovation
          </motion.p>
        </motion.div>

        {/* Perfect responsive grid */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 max-w-6xl w-full"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { 
              opacity: 1,
              transition: {
                staggerChildren: 0.08,
                delayChildren: 0.4
              }
            }
          }}
        >
          {skills.map((skill, index) => (
            <SkillItem key={skill.name} skill={skill} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;

