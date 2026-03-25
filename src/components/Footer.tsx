import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="py-10 border-t border-border/50">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl font-extrabold gradient-text">CS</span>
          <span className="text-foreground font-extrabold text-xl">.</span>
        </div>

        <p className="text-muted-foreground/60 text-sm text-center">
          © 2025 <span className="text-primary font-semibold">Chinthala Sai</span>. Built with passion & code.
        </p>

        <div className="flex items-center gap-3">
  <a
            href="https://github.com/Saichb"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-lg bg-card/60 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/ch-sai"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-lg bg-card/60 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:chk317879@gmail.com"
            className="w-9 h-9 rounded-lg bg-card/60 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
