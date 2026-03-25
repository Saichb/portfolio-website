import { motion } from "framer-motion";
import { useState } from "react";
import { Award, Clock, ExternalLink, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type CertType = "image" | "pdf";

interface Certificate {
  id: string;
  title: string;
  provider: string;
  detail: string;
  highlight: string;
  src: string;
  type: CertType;
}

const certs: Certificate[] = [
  {
    id: "cse",
    title: "C Programming Training",
    provider: "CSE Pathshala",
    detail: "35+ hours of comprehensive training",
    highlight: "35+ hrs",
    src: "/certificates/cse-pathshala.png",
    type: "image",
  },
  {
    id: "genai",
    title: "Generative AI Tools",
    provider: "Udemy",
    detail: "Modern AI tools & prompt engineering",
    highlight: "AI/ML",
    src: "/certificates/udemy-screenshot.png",
    type: "image",
  },
  {
    id: "hardware",
    title: "Hardware & OS",
    provider: "Coursera",
    detail: "Computer architecture & operating systems",
    highlight: "Systems",
    src: "/certificates/coursera-screenshot.png",
    type: "image",
  },
];

const TrainingSection = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const [hoverCert, setHoverCert] = useState<string | null>(null);
  const selectedCert = selected ? certs.find((c) => c.id === selected) : null;

  const closeModal = () => setSelected(null);

  return (
    <>
      <section id="training" className="py-24 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Certifications
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground">
              Training & Courses
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 relative">
            {certs.map((cert, i) => {
              const isHovered = hoverCert === cert.id;

              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="relative group"
                >
                  {/* Card content */}
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="glass rounded-xl p-6 hover:border-primary/30 transition-all duration-300 relative overflow-visible cursor-pointer hover:shadow-glow-primary"
                    onMouseEnter={() => setHoverCert(cert.id)}
                    onMouseLeave={() => setHoverCert(null)}
                    onClick={() => setSelected(cert.id)}
                  >
                    <div className="absolute top-4 right-4 px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
                      {cert.highlight}
                    </div>

                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-teal-sm transition-shadow">
                      <Award className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-foreground font-bold text-lg mb-1">{cert.title}</h3>
                    <p className="text-primary text-sm font-medium mb-2">{cert.provider}</p>
                    <p className="text-muted-foreground/70 text-sm flex items-center gap-1.5">
                      <Clock className="w-3 h-3" /> {cert.detail}
                    </p>
                    <div className="mt-4 pt-4 border-t border-border/30">
                      <span className="text-xs text-muted-foreground/50 flex items-center gap-1 group-hover:text-primary transition-colors">
                        View Certificate <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                  </motion.div>

                  {/* Small, suitable size 3D certificate preview on hover - positioned over card center */}
                  {isHovered && (
                    <motion.div 
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-24 bg-white/95 backdrop-blur-md rounded-lg shadow-2xl border-2 border-primary/50 z-20 overflow-hidden"
                      initial={{ opacity: 0, scale: 0.6, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.6, y: 10 }}
                      transition={{ duration: 0.25, type: "spring" }}
                    >
                      <img 
                        src={cert.src} 
                        alt={cert.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {selectedCert && (
        <Dialog open={true} onOpenChange={closeModal}>
          <DialogContent className="max-w-4xl max-h-[90vh] p-0">
            <div className="p-6 relative">
              <DialogClose asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-4 right-4"
                >
                  <X className="h-4 w-4" />
                </Button>
              </DialogClose>
              <DialogHeader className="text-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">
                  {selectedCert.title} - {selectedCert.provider}
                </h2>
              </DialogHeader>
              <div className="w-full max-h-[60vh] overflow-auto rounded-xl border mx-auto">
                <img
                  src={selectedCert.src}
                  alt={selectedCert.title}
                  className="max-w-full max-h-[60vh] object-contain mx-auto"
                />
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default TrainingSection;

