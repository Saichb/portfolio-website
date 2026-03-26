import { motion } from "framer-motion";
import { Trophy, Calendar, Star, Award } from "lucide-react";

interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  icon: any;
  highlight: string;
  color: string;
}

const achievements: Achievement[] = [
  {
    id: "general",
    title: "Coding Mastery",
    description: "Mastered diverse coding challenges across platforms building algorithmic foundation",
    date: "Ongoing",
    icon: Trophy,
    highlight: "100+ Codes Solved",
    color: "from-emerald-500 to-green-600",
  },
  {
    id: "gfg",
    title: "GeeksforGeeks Excellence",
    description: "Conquered DSA problems for interview prep and company challenges",
    date: "2023-2025",
    icon: Star,
    highlight: "100+ GFG Solved",
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: "projects",
    title: "Advanced Projects",
    description: "Production-ready full-stack and ML projects from concept to deployment",
    date: "2024-2025",
    icon: Award,
    highlight: "Production Ready",
    color: "from-purple-500 to-violet-600",
  },
];

const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-24 bg-gradient-to-b from-slate-900/80 via-slate-900 to-slate-950/90 border-t border-border/50">
      <div className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary/20 backdrop-blur-sm text-primary text-sm font-bold uppercase tracking-widest rounded-full border border-primary/40 shadow-lg mb-6">
            Professional Honors
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-slate-100 via-white to-slate-200 bg-clip-text text-transparent mb-4 leading-tight">
            Key Technical Achievements
          </h2>
          <p className="text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed px-4">
            Excellence in competitive programming and software engineering
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {achievements.map((achievement, i) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group relative"
            >
              <div className="bg-white/5 hover:bg-white/10 backdrop-blur-xl rounded-2xl p-8 h-full border border-white/20 hover:border-primary/50 shadow-lg hover:shadow-xl transition-all duration-500 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-500 from-primary/20 to-secondary/20" />
                <div className="relative z-10">
                  {/* Large colored logo/icon at top */}
                  <div className={`w-24 h-24 rounded-3xl shadow-2xl border-4 border-white/20 flex items-center justify-center mx-auto mb-6 bg-gradient-to-br ${achievement.color}`}>
                    <achievement.icon className="w-14 h-14 text-white drop-shadow-xl" />
                  </div>
                  {/* Highlight badge */}
                  <div className={`px-4 py-2 rounded-xl bg-gradient-to-r ${achievement.color} text-white text-xs font-bold uppercase tracking-wider shadow-lg border mx-auto mb-6 inline-block`}>
                    {achievement.highlight}
                  </div>
                  <h3 className="text-white font-bold text-xl mb-4 text-center leading-tight">{achievement.title}</h3>
                  <p className="text-slate-300 font-normal text-sm leading-relaxed text-center mb-6">{achievement.description}</p>
                  <div className="flex items-center justify-center gap-2 text-primary font-semibold text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{achievement.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;

