import { motion } from "framer-motion";
import { Braces, Coffee, Type, Code2, Box, Palette, Globe, Hammer, Package, GitBranch } from "lucide-react";
import { useInView } from "react-intersection-observer";

interface SkillCardProps {
  name: string;
  category: string;
  Icon: React.ElementType;
  index: number;
}

const skillCards = [
  { name: "C/C++", category: "Programming", Icon: Braces },
  { name: "JavaScript", category: "Frontend", Icon: Coffee },
  { name: "Python", category: "Programming", Icon: Type },
  { name: "React", category: "Frontend", Icon: Code2 },
  { name: "Three.js", category: "3D", Icon: Box },
  { name: "TailwindCSS", category: "Styling", Icon: Palette },
  { name: "HTML5", category: "Frontend", Icon: Globe },
  { name: "CSS3", category: "Styling", Icon: Hammer },
  { name: "Node.js", category: "Backend", Icon: Package },
  { name: "Git", category: "Tools", Icon: GitBranch },
];

const SkillCard = ({ name, category, Icon: IconComponent, index }: SkillCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ 
        y: -12, 
        scale: 1.05,
        boxShadow: "0 35px 60px -12px rgba(0, 0, 0, 0.4)"
      }}
      transition={{ 
        duration: 0.6, 
        ease: "easeOut",
        delay: index * 0.05 
      }}
      className="group relative w-full p-8 rounded-3xl bg-slate-900/30 border border-slate-800/50 backdrop-blur-xl hover:border-white/20 hover:shadow-glow-subtle hover:shadow-white/10 transition-all duration-700 cursor-pointer overflow-hidden"
    >
      {/* Subtle inner highlight border */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-white/5 to-slate-200/5 p-[1px]" />
      
      <div className="relative z-10 flex flex-col items-center h-full">
        {/* Icon */}
        <motion.div
          className="w-20 h-20 mb-8 rounded-2xl p-5 flex items-center justify-center bg-gradient-to-br from-slate-800/50 to-slate-900/30 border border-slate-700/50 shadow-xl"
          whileHover={{ scale: 1.15, rotate: 8 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          <IconComponent className="w-12 h-12 text-slate-200 drop-shadow-lg group-hover:text-white group-hover:drop-shadow-2xl transition-colors duration-500" />
        </motion.div>

        {/* Skill Name */}
        <h3 className="text-2xl font-bold text-white mb-3 leading-tight tracking-tight text-center">
          {name}
        </h3>

        {/* Category */}
        <span className="px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider text-slate-400 bg-slate-800/60 border border-slate-700/50 backdrop-blur-sm hover:bg-slate-700/70 hover:text-slate-300 transition-all duration-300">
          {category}
        </span>
      </div>

      {/* Hover glow overlay */}
      <motion.div 
        className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/10 via-transparent to-slate-200/10 opacity-0 group-hover:opacity-100 blur-xl"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.div>
  );
};

const PremiumSkillsSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section id="skills" className="min-h-screen py-32 relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#10b98120_0%,transparent_50%)]" />
        <div className="absolute top-20 right-20 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#3b82f620_0%,transparent_50%)]" />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-slate-900/50 border border-slate-800 backdrop-blur-xl mb-8 hover:border-white/30 transition-colors duration-300">
            <div className="w-2 h-2 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium uppercase tracking-widest text-slate-400">Mastery</span>
          </div>
          
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-black bg-gradient-to-r from-white via-slate-100 to-slate-200 bg-clip-text text-transparent mb-6 leading-none">
            Skills
          </h2>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 lg:gap-8"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
              }
            }
          }}
        >
          {skillCards.map((skill, index) => (
            <SkillCard key={skill.name} {...skill} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PremiumSkillsSection;

