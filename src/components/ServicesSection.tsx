import { motion } from "framer-motion";
import { BarChart3, Globe, Brain, Terminal } from "lucide-react";

const services = [
  {
    icon: BarChart3,
    title: "Data Analysis & Visualization",
    description: "Turn raw data into actionable insights with Python, Pandas, and powerful visualization libraries.",
    gradient: "from-primary/20 to-emerald-500/10",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Build responsive, modern frontends with clean HTML, CSS, and JavaScript.",
    gradient: "from-cyan-500/20 to-primary/10",
  },
  {
    icon: Brain,
    title: "Machine Learning Basics",
    description: "Implement classification, regression, and clustering models using Scikit-learn.",
    gradient: "from-emerald-500/20 to-teal-500/10",
  },
  {
    icon: Terminal,
    title: "Python Development",
    description: "Develop efficient scripts, automation tools, and data pipelines with Python.",
    gradient: "from-teal-500/20 to-primary/10",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 relative">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-3">Services</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">What I Offer</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="glass rounded-xl p-6 hover:border-primary/30 transition-all duration-300 group text-center relative overflow-hidden"
            >
              {/* Gradient bg on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${s.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:glow-teal-sm transition-shadow">
                  <s.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-foreground font-bold mb-3">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
