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
    title: "Smart City Citizen Activity Dataset",
    period: "2025",
    description: "Smart City Citizen Activity Dataset for Mobility, Energy, Lifestyle Trends.",
    link: "https://github.com/Saichb/Smart-City-Citizen-Activity-Dataset-for-Mobility-Energy-Lifestyle-Trends-main",
    tech: ["Python", "Pandas", "Data Science", "ML"],
    stats: [
      { label: "Datasets", value: 1, suffix: "+" },
      { label: "Samples", value: 100000, suffix: "+" },
      { label: "Features", value: 20, suffix: "+" },
    ],
  },
  {
    icon: BarChart3,
    title: "Smart City Dataset Analysis",
    period: "May – Jun 2025",
    description:
      "EDA on mobility, energy data with ML models. GitHub: github.com/yourusername/smart-city-analysis",
    tech: ["Python", "Pandas", "Scikit-learn", "Matplotlib"],
    stats: [
      { label: "Datasets", value: 5, suffix: "+" },
      { label: "Models", value: 3, suffix: "" },
      { label: "Accuracy", value: 87, suffix: "%" },
    ],
  },
  {
    icon: Cpu,
    title: "Memory Management Simulator",
    period: "Jan – Feb 2025",
    description:
      "Paging, segmentation simulation. GitHub: github.com/yourusername/memory-manager",
    tech: ["Python", "C", "OS"],
    stats: [
      { label: "Algorithms", value: 4, suffix: "" },
      { label: "Tests", value: 12, suffix: "+" },
      { label: "Speedup", value: 40, suffix: "%" },
    ],
  },
  {
    icon: BarChart3,
    title: "Portfolio Website",
    period: "2024",
    description:
      "React + Three.js + Tailwind portfolio with 3D animations. GitHub: github.com/yourusername/portfolio",
    tech: ["React", "TypeScript", "Three.js", "Tailwind"],
    stats: [
      { label: "Components", value: 20, suffix: "+" },
      { label: "Animations", value: 5, suffix: "" },
      { label: "Responsive", value: 100, suffix: "%" },
    ],
  },
  {
    imageUrl: "/project-images/memory-management.avif",
    icon: Cpu,
    title: "Memory-Management-System-in-operating-system",
    period: "2025",
    description: "Advanced memory management system implementing paging, segmentation, and allocation algorithms for operating systems.",
    link: "https://github.com/Saichb/Memory-Management-System-in-operating-system-",
    tech: ["C", "Python", "Operating Systems", "Simulation"],
    stats: [
      { label: "Algorithms", value: 6, suffix: "" },
      { label: "Processes", value: 50, suffix: "+" },
      { label: "Efficiency", value: 92, suffix: "%" },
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
    <span ref={ref} className="text-primary font-bold text-lg">
      {count}{suffix}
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
          className="mb-16"
        >
          <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-3">Projects</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">
            Featured Work
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="group glass rounded-2xl p-8 hover:border-primary/30 transition-all duration-500 cursor-pointer relative overflow-hidden"
            >
              {project.imageUrl && (
                <div 
                  className="absolute inset-0 opacity-30 z-0 bg-cover bg-center bg-no-repeat" 
                  style={{backgroundImage: `url(${project.imageUrl})`}}
                />
              )}
              <div className="relative z-10 text-foreground drop-shadow-2xl p-8 flex items-start justify-between mb-2">
                <motion.div
                  whileHover={{ rotateY: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-12 h-12 rounded-xl overflow-hidden group-hover:glow-teal-sm transition-all relative"
                  style={{perspective: '1000px'}}
                >
                  {project.imageUrl ? (
                    <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="w-full h-full object-cover block"
                    />
                  ) : (
                    <project.icon className="w-6 h-6 text-primary" />
                  )}
                </motion.div>
                {project.link ? (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-block p-0.5">
                    <ExternalLink className="w-5 h-5 text-muted-foreground/40 group-hover:text-primary group-hover:rotate-45 transition-all duration-300" />
                  </a>
                ) : (
                  <ExternalLink className="w-5 h-5 text-muted-foreground/40 group-hover:text-primary group-hover:rotate-45 transition-all duration-300" />
                )}
              </div>

              <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground/70 mb-4">
                <Calendar className="w-3 h-3" /> {project.period}
              </span>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Animated stats */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {project.stats.map((stat, j) => (
                  <div key={stat.label} className="bg-background/50 rounded-lg p-3 text-center group-hover:bg-primary/5 transition-colors">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} delay={i * 0.2 + j * 0.1} />
                    <p className="text-muted-foreground/60 text-[10px] uppercase tracking-wider">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, j) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 + j * 0.05 }}
                    className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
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
