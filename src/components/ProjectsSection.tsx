import { motion, useInView } from "framer-motion";
import { ExternalLink, Calendar, BarChart3, Cpu } from "lucide-react";
import { useRef, useEffect, useState } from "react";

interface Project {
  imageUrl?: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  period: string;
  description: string;
  link?: string;
  tech: string[];
  stats: Array<{ label: string; value: number; suffix: string }>;
}

const projects: Project[] = [
  {
    imageUrl: "/project-images/smart-city.jpg",
    icon: BarChart3,
    title: "Smart City Dataset",
    period: "2025",
    description: "Smart City Citizen Activity Dataset for Mobility, Energy, Lifestyle Trends analysis.",
    link: "https://github.com/Saichb/Smart-City-Citizen-Activity-Dataset-for-Mobility-Energy-Lifestyle-Trends-main",
    tech: ["Python", "Pandas", "Data Science", "ML"],
    stats: [
      { label: "Datasets", value: 1, suffix: "+" },
      { label: "Samples", value: 100000, suffix: "+" },
      { label: "Features", value: 20, suffix: "+" },
    ],
  },
  {
    imageUrl: "/project-images/memory-management.avif",
    icon: Cpu,
    title: "Memory Management System",
    period: "2025",
    description: "Advanced memory management system implementing paging, segmentation, and allocation algorithms.",
    link: "https://github.com/Saichb/Memory-Management-System-in-operating-system-",
    tech: ["C", "Python", "OS", "Simulation"],
    stats: [
      { label: "Algorithms", value: 6, suffix: "" },
      { label: "Processes", value: 50, suffix: "+" },
      { label: "Efficiency", value: 92, suffix: "%" },
    ],
  },
  {
    imageUrl: "/project-images/fitness.jpg",
    icon: BarChart3,
    title: "Health & Fitness App",
    period: "2025",
    description: "Health and fitness tracking application with data analysis and visualization.",
    link: "https://github.com/Saichb/Health-and-Fitness",
    tech: ["Python", "React", "Viz", "ML"],
    stats: [
      { label: "Users", value: 500, suffix: "+" },
      { label: "Metrics", value: 15, suffix: "" },
      { label: "Accuracy", value: 95, suffix: "%" },
    ],
  },
  {
    imageUrl: "/project-images/ev.jpeg",
    icon: BarChart3,
    title: "E-Vision EV Forecasting",
    period: "2025",
    description: "AI-powered electric vehicle insights and forecasting application.",
    link: "https://github.com/Saichb/E-Vision-AI-Powered-Electric-Vehicle-Insights-Forecasting-main",
    tech: ["Python", "ML", "Data Science", "Forecasting"],
    stats: [
      { label: "Predictions", value: 1000, suffix: "+" },
      { label: "Models", value: 4, suffix: "" },
      { label: "Accuracy", value: 94, suffix: "%" },
    ],
  },
];

const AnimatedCounter = ({ value, suffix, delay }: { value: number; suffix: string; delay: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const timeout = setTimeout(() => {
      let start = 0;
      const duration = 1200;
      const step = (timestamp: number) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        setCount(Math.floor(progress * value));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay * 1000);
    return () => clearTimeout(timeout);
  }, [isInView, value, delay]);

  return (
    <span ref={ref} className="text-primary font-bold text-lg block">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Projects</p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Featured Work
          </h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            Selected projects showcasing technical expertise
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group glass rounded-2xl p-6 hover:border-primary/50 hover:shadow-2xl transition-all duration-500 cursor-pointer relative overflow-hidden flex flex-col h-[440px] hover:shadow-glow-primary"
            >
              {/* Prominent project image */}
              <div className="mb-6 relative z-10 flex-shrink-0">
                <motion.div
                  className="w-full h-32 lg:h-36 rounded-2xl overflow-hidden bg-gradient-to-br from-muted to-muted/50 group-hover:shadow-glow-primary/50 transition-all relative"
                  whileHover={{ scale: 1.02 }}
                >
                  {project.imageUrl ? (
                    <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="w-full h-full object-cover block drop-shadow-lg group-hover:brightness-110 transition-all"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <project.icon className="w-16 h-16 text-primary drop-shadow-2xl opacity-90" />
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col relative z-10">
                <div className="flex items-start justify-between mb-3">
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-1.5 hover:bg-primary/10 rounded-lg group-hover:scale-110 transition-all">
                      <ExternalLink className="w-4 h-4 text-muted-foreground/80 group-hover:text-primary" />
                    </a>
                  ) : (
                    <ExternalLink className="w-4 h-4 text-muted-foreground/80 group-hover:text-primary p-1.5 hover:bg-muted rounded-lg group-hover:scale-110 transition-all" />
                  )}
                </div>

                <motion.h3 
                  className="text-lg font-bold text-foreground mb-2 leading-tight line-clamp-2 drop-shadow-sm"
                  whileHover={{ y: -1 }}
                >
                  {project.title}
                </motion.h3>

                <motion.span 
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary/90 mb-3"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <Calendar className="w-3 h-3" />
                  {project.period}
                </motion.span>

                <p className="text-foreground/90 text-sm leading-relaxed mb-6 line-clamp-3 flex-1 drop-shadow-sm">
                  {project.description}
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {project.stats.map((stat, j) => (
                  <motion.div 
                    key={stat.label}
                    className="bg-background/90 backdrop-blur-sm rounded-lg p-2.5 text-center border border-foreground/10 hover:bg-primary/10 group-hover:border-primary/40 transition-all"
                    whileHover={{ scale: 1.02 }}
                  >
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} delay={i * 0.2 + j * 0.1} />
                    <p className="text-foreground/70 text-[10px] uppercase tracking-wider font-bold mt-0.5">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Tech badges */}
              <div className="flex flex-wrap gap-1">
                {project.tech.map((t, j) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, scale: 0.8, y: 8 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 + j * 0.05 }}
                    className="px-2 py-1 text-[10px] font-bold rounded-md bg-gradient-to-r from-primary/30 to-primary/20 text-primary shadow-md hover:shadow-glow-primary hover:bg-primary/40 transition-all"
                    whileHover={{ scale: 1.05, y: -1 }}
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

