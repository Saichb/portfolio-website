import { motion } from "framer-motion";
import { Camera, Sparkles } from "lucide-react";
import { useState } from "react";
import profilePhoto from "@/assets/profile-photo.jpg";
import workingPhoto from "@/assets/working-photo.jpg";
import presentingPhoto from "@/assets/presenting-photo.jpg";

const photos = [
  {
    src: profilePhoto,
    title: "Profile",
    caption: "Chinthala Sai — CSE Student & Developer",
    span: "md:row-span-2",
    aspect: "aspect-[3/4]",
  },
  {
    src: workingPhoto,
    title: "At Work",
    caption: "Building data-driven solutions",
    span: "",
    aspect: "aspect-video",
  },
  {
    src: presentingPhoto,
    title: "Presenting",
    caption: "Sharing ideas & tech insights",
    span: "",
    aspect: "aspect-video",
  },
];

const PhotoSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="photos" className="py-24 relative">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[180px]" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Camera className="w-3.5 h-3.5 text-primary" />
            <span className="text-primary text-xs font-semibold tracking-widest uppercase">Gallery</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-3">
            Behind the <span className="gradient-text">Scenes</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto text-sm">
            A glimpse into my journey — from coding sessions to presentations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative group cursor-pointer overflow-hidden rounded-2xl ${photo.span}`}
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div className={`${photo.aspect} w-full overflow-hidden`}>
                <motion.img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover"
                  animate={{
                    scale: activeIndex === i ? 1.08 : 1,
                  }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-5">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={activeIndex === i ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    <span className="text-primary text-xs font-bold uppercase tracking-wider">{photo.title}</span>
                  </div>
                  <p className="text-foreground text-sm font-medium">{photo.caption}</p>
                </motion.div>
              </div>

              {/* Border glow on hover */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/30 transition-colors duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoSection;
