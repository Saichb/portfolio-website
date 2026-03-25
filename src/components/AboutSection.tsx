import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

const highlights = [
  { label: "Projects", value: "5+" },
  { label: "Skills", value: "15+" },
  { label: "Certifications", value: "3+" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-[#020617] to-[#0F172A] relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-4 inline-block">
            ABOUT ME
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">
            My Journey
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed text-lg">
            Passionate Computer Science student with expertise in modern web development, 3D graphics, and data analysis. 
            <span className="text-teal-400 font-semibold">React</span>, <span className="text-blue-400 font-semibold">Three.js</span>, <span className="text-emerald-400 font-semibold">Python ML</span>.
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* LEFT - Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-teal-500/50 hover:shadow-2xl hover:shadow-teal-500/10 transition-all duration-500 hover:scale-[1.02]"
                  whileHover={{ scale: 1.05 }}
                >
                  <Code2 className="w-10 h-10 text-teal-400 mx-auto mb-4 group-hover:rotate-12 transition-transform duration-500" />
                  <div className="text-3xl font-black text-white mb-2">{h.value}</div>
                  <div className="text-slate-400 uppercase text-sm font-bold tracking-wider">{h.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT - Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="justify-self-center"
          >
            <motion.div 
              className="relative w-72 h-72 md:w-96 md:h-96"
              animate={{
                y: [0, -20, 0]
              }}
              transition={{
                duration: 4,
                yoyo: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{
                scale: 1.05,
                rotateY: 10
              }}
            >
              <img
                src="/images/Gemini_Generated_Image_g1bl5wg1bl5wg1bl.png"
                alt="Chinthala Sai"
                className="absolute inset-0 w-full h-full rounded-full object-cover shadow-xl ring-4 ring-white/30"
              />
              <motion.div
                className="absolute inset-1 rounded-full bg-gradient-to-r from-blue-400/10 to-teal-400/10 blur-sm shadow-md shadow-blue-500/20"
                animate={{
                  scale: [1, 1.03, 1]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

