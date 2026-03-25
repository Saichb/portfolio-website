import { motion } from "framer-motion";
import { Trophy, Calendar, Star, Award } from "lucide-react";

interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  icon: any;
  highlight: string;
}

const achievements: Achievement[] = [
    {
      id: "coding",
      title: "Coding Competition 10th Place",
      description: "Secured 10th place in inter-college coding competition with Python algorithms and problem-solving.",
      date: "2025",
      icon: Trophy,
      highlight: "10th Place",
    },
  {
    id: "coding",
    title: "Coding Competition Winner",
    description: "10st place in inter-college coding challenge with Python algorithms.",
    date: "2024",
    icon: Star,
    highlight: "10st Place",
  },
  {
    id: "project",
    title: "Best Project Award",
    description: "Outstanding project recognition for Smart City analysis dashboard.",
    date: "2025",
    icon: Award,
    highlight: "Best Project",
  },
];

const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-24 relative bg-gradient-to-b from-slate-900/50 to-slate-950/50">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Achievements
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-r from-primary via-teal-400 to-blue-400 bg-clip-text text-transparent mb-6">
            Honors & Recognition
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Celebrating key milestones and competitive successes in my journey.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {achievements.map((achievement, i) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group relative"
            >
              <div className="glass rounded-2xl p-8 h-full border border-border/30 hover:border-primary/50 hover:shadow-glow-primary transition-all duration-500 hover:bg-gradient-to-br from-primary/5 backdrop-blur-xl"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-purple-500 to-blue-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500 animate-pulse group-hover:animate-none" />
                <div className="relative">
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center group-hover:glow-primary transition-all">
                    <achievement.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="absolute top-4 left-4 px-2 py-1 rounded-md bg-gradient-to-r from-primary to-teal-500 text-white text-xs font-bold uppercase tracking-wider shadow-md">
                    {achievement.highlight}
                  </div>
                  <h3 className="text-foreground font-bold text-xl mb-3 mt-12 leading-tight">{achievement.title}</h3>
                  <p className="text-muted-foreground/80 mb-4 leading-relaxed">{achievement.description}</p>
                  <div className="flex items-center gap-2 text-sm text-primary font-semibold">
                    <Calendar className="w-4 h-4" />
                    {achievement.date}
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

