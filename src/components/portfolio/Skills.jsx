import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skills } from "@/data/portfolio";
import {
  Coffee,
  Boxes,
  Leaf,
  Database,
  Atom,
  FileCode,
  Code2,
  Wind,
  Brain
} from "lucide-react";
const iconFor = (name) => {
  if (name.startsWith("Java")) return Coffee;
  if (name.includes("Data Structures")) return Brain;
  if (name === "Spring Boot") return Leaf;
  if (name === "MongoDB") return Database;
  if (name === "React") return Atom;
  if (name === "JavaScript") return FileCode;
  if (name === "HTML") return Code2;
  if (name.includes("Tailwind")) return Wind;
  return Boxes;
};
const groupMeta = {
  Core: { label: "Foundations", tag: "01" },
  Backend: { label: "Server side", tag: "02" },
  Frontend: { label: "Client side", tag: "03" }
};
const groups = ["Core", "Backend", "Frontend"];
const Skills = () => {
  return <section id="skills" className="relative py-24 overflow-hidden md:py-32 bg-surface/30">{
    /* ambient backdrop */
  }<div className="pointer-events-none absolute inset-0 grid-bg opacity-[0.04]" /><div className="absolute rounded-full pointer-events-none -top-32 -right-32 w-96 h-96 bg-primary/10 blur-3xl" /><div className="absolute rounded-full pointer-events-none -bottom-32 -left-32 w-96 h-96 bg-primary/5 blur-3xl" /><div className="container relative"><SectionHeading
    number="05"
    kicker="TOOLBOX"
    title='Stack &amp; <span class="font-serif italic text-amber-gradient">skills</span>.'
  />{
    /* Bento grid */
  }<div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-5">{
    /* Marquee-ish stat cell */
  }<motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6 }}
    className="relative p-6 overflow-hidden border md:col-span-2 border-border bg-card/60 backdrop-blur-sm group"
  ><div className="absolute inset-0 transition-opacity duration-500 opacity-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent group-hover:opacity-100" /><div className="relative"><span className="font-mono text-xs tracking-widest text-primary">/ NOW</span><p className="mt-4 text-4xl font-medium leading-none md:text-5xl"><span className="font-serif italic text-amber-gradient">8+</span></p><p className="mt-2 text-sm text-muted-foreground">
                Tools I reach for daily — from Java backends to React UI.
              </p></div><div className="absolute -right-6 -bottom-6 text-[120px] font-serif italic text-primary/5 leading-none select-none">
              ~
            </div></motion.div>{
    /* Skill chip cells per group */
  }{groups.map((group, gi) => {
    const meta = groupMeta[group];
    const groupSkills = skills.filter((s) => s.group === group);
    const span = gi === 0 ? "md:col-span-4" : gi === 1 ? "md:col-span-3" : "md:col-span-3";
    return <motion.div
      key={group}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: 0.1 + gi * 0.08 }}
      className={`${span} relative border border-border bg-card/40 backdrop-blur-sm p-6 group hover:border-primary/40 transition-colors duration-300`}
    ><div className="flex items-center justify-between mb-5"><div className="flex items-center gap-3"><span className="font-mono text-[10px] text-primary tracking-widest">
                      /{meta.tag}</span><h3 className="font-mono text-xs tracking-widest uppercase text-muted-foreground">{group} — {meta.label}</h3></div><span className="font-mono text-xs text-muted-foreground">{groupSkills.length.toString().padStart(2, "0")}</span></div><div className="flex flex-wrap gap-2">{groupSkills.map((s, i) => {
      const Icon = iconFor(s.name);
      return <motion.div
        key={s.name}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{
          duration: 0.4,
          delay: 0.2 + i * 0.05,
          ease: [0.22, 1, 0.36, 1]
        }}
        whileHover={{ y: -3 }}
        className="relative flex items-center gap-2 px-3 py-2 transition-all duration-300 border cursor-default group/chip border-border bg-background/40 hover:border-primary/60 hover:bg-primary/5"
      ><Icon
        size={14}
        className="transition-colors text-muted-foreground group-hover/chip:text-primary"
      /><span className="text-sm font-medium">{s.name}</span><span className="font-mono text-[10px] text-muted-foreground/60 ml-1">{s.level}</span>{
        /* tiny capacity bar */
      }<span className="absolute bottom-0 left-0 right-0 h-px overflow-hidden bg-border"><motion.span
        initial={{ width: 0 }}
        whileInView={{ width: `${s.level}%` }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{
          duration: 1,
          delay: 0.4 + i * 0.06,
          ease: [0.22, 1, 0.36, 1]
        }}
        className="block h-full bg-primary shadow-[0_0_6px_hsl(var(--primary))]"
      /></span></motion.div>;
    })}</div></motion.div>;
  })}{
    /* Caption strip */
  }<motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, delay: 0.3 }}
    className="relative flex flex-col justify-between p-6 border md:col-span-2 border-border bg-card/40 backdrop-blur-sm"
  ><p className="font-serif text-2xl italic leading-snug">
              "Pick the right tool —<br /><span className="text-amber-gradient">then sharpen it.</span>"
            </p><div className="mt-6 flex items-center gap-2 font-mono text-[10px] text-muted-foreground tracking-widest"><span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" />
              ALWAYS LEARNING
            </div></motion.div></div></div></section>;
};
export {
  Skills
};
