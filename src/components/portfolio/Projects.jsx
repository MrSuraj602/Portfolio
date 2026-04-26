import { motion } from "framer-motion";
import { useState } from "react";
import { Github, ExternalLink, Play } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { projects } from "@/data/portfolio";
import { VideoModal } from "./VideoModal";
const ProjectCard = ({ project, index, onWatch }) => {
  return <motion.article
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, delay: index * 0.05 }}
    className="group relative border border-border bg-card hover:bg-surface transition-all duration-500 overflow-hidden"
  >{
    /* hover gradient */
  }<div
    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
    style={{
      background: "radial-gradient(600px circle at var(--mx, 50%) var(--my, 0%), hsl(var(--primary) / 0.08), transparent 40%)"
    }}
  /><div className="relative p-6 md:p-8 flex flex-col gap-6 h-full"><div className="flex items-start justify-between gap-4"><span className="font-mono text-xs text-primary">/ {project.accent}</span><div className="flex gap-2"><a
    href={project.github}
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub"
    className="p-2 border border-border hover:border-primary hover:text-primary transition-colors"
  ><Github size={14} /></a><a
    href={project.demo}
    target="_blank"
    rel="noreferrer"
    aria-label="Live demo"
    className="p-2 border border-border hover:border-primary hover:text-primary transition-colors"
  ><ExternalLink size={14} /></a></div></div><div className="flex-1"><h3 className="text-2xl md:text-3xl font-medium tracking-tight mb-3 group-hover:text-primary transition-colors">{project.title}</h3><p className="text-muted-foreground leading-relaxed">{project.description}</p></div><div className="flex flex-wrap gap-2">{project.stack.map((s) => <span
    key={s}
    className="font-mono text-[11px] px-2.5 py-1 border border-border text-muted-foreground"
  >{s}</span>)}</div><button
    onClick={onWatch}
    className="group/btn inline-flex items-center justify-between gap-3 mt-2 px-4 py-3 bg-primary/10 border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
  ><span className="flex items-center gap-2 font-medium text-sm"><Play size={14} className="fill-current" />
            Watch Demo
          </span><span className="font-mono text-xs opacity-60 group-hover/btn:translate-x-1 transition-transform">
            ▶
          </span></button></div></motion.article>;
};
const Projects = () => {
  const [active, setActive] = useState(null);
  return <section id="projects" className="relative py-24 md:py-32"><div className="container"><SectionHeading
    number="04"
    kicker="SELECTED WORK"
    title='Projects I am <span class="font-serif italic text-amber-gradient">proud_</span> to share.'
  /><div
    className="grid md:grid-cols-2 gap-px bg-border border border-border"
    onMouseMove={(e) => {
      const target = e.target;
      const card = target.closest("article");
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }
    }}
  >{projects.map((p, i) => <ProjectCard key={p.title} project={p} index={i} onWatch={() => setActive(p)} />)}</div></div><VideoModal
    open={!!active}
    onClose={() => setActive(null)}
    videoId={active?.videoId ?? ""}
    title={active?.title ?? ""}
  /></section>;
};
export {
  Projects
};
