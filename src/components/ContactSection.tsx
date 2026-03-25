import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, ArrowUpRight, Send } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import { useToast } from "@/components/ui/use-toast";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "chk317879@gmail.com",
    href: "mailto:chk317879@gmail.com",
    color: "group-hover:text-red-400",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8340468547",
    href: "tel:+918340468547",
    color: "group-hover:text-green-400",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "ch-sai",
    href: "https://www.linkedin.com/in/ch-sai",
    color: "group-hover:text-blue-400",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Saichb",
    href: "https://github.com/Saichb",
    color: "group-hover:text-purple-400",
  },
];

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    emailjs.init("service_nosmsmh");
  }, []); 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    try {
      await emailjs.sendForm('service_nosmsmh', '20568fef-9aaa-4b88-abe9-d5a70f1b9e31', formRef.current);
      toast({
        title: "Success!",
        description: "Message sent successfully!",
      });
      if (formRef.current) {
        formRef.current.reset();
        setFormData({ name: "", email: "", message: "" });
      }
    } catch (error) {
      console.error("EmailJS error:", error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[200px]" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Let's Connect
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            I'm always open to new opportunities and collaborations. Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Contact links */}
          <div className="grid sm:grid-cols-2 gap-4">
            {contactLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="glass rounded-xl p-5 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className={`w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:glow-teal-sm transition-shadow`}>
                  <link.icon className={`w-5 h-5 text-primary ${link.color} transition-colors`} />
                </div>
                <p className="text-foreground font-bold text-sm mb-0.5">{link.label}</p>
                <p className="text-muted-foreground text-xs flex items-center gap-1">
                  {link.value}
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </p>
              </motion.a>
            ))}
          </div>

          {/* Contact form */}
          <motion.form
            ref={formRef}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass rounded-xl p-6 space-y-4"
          >
            <h3 className="text-foreground font-bold text-lg mb-2">Send a Message</h3>
            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border/50 text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
            />
            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border/50 text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border/50 text-foreground text-sm placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors resize-none"
            />
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-all glow-teal-sm"
            >
              Send Message <Send className="w-4 h-4" />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
