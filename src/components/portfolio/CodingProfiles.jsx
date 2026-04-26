import { motion } from "framer-motion";
import { ArrowUpRight, Code, Terminal, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { codingProfiles, codingStats } from "@/data/portfolio";
const platformIcon = (platform) => platform === "LeetCode" ? Code : Terminal;
const ProfileCard = ({ profile, index }) => {
  const Icon = platformIcon(profile.platform);
  return <motion.a
    href={profile.url}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -4 }}
    className="group relative block border border-border bg-card/50 backdrop-blur-sm p-7 md:p-8 overflow-hidden hover:border-primary/50 transition-colors duration-500"
  >{
    /* hover sheen */
  }<div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />{
    /* corner accent */
  }<div className="absolute top-0 right-0 w-20 h-20"><div className="absolute top-3 right-3 font-mono text-[10px] text-muted-foreground tracking-widest">
          /{profile.accent}</div></div><div className="relative">{
    /* Header */
  }<div className="flex items-start justify-between gap-4 mb-6"><div className="flex items-center gap-4"><div className="relative w-12 h-12 grid place-items-center border border-border bg-background/60 group-hover:border-primary/60 group-hover:bg-primary/10 transition-all duration-300"><Icon size={20} className="text-primary" /></div><div><h3 className="text-2xl font-medium tracking-tight">{profile.platform}</h3><p className="font-mono text-xs text-muted-foreground mt-0.5">@{profile.username}</p></div></div><ArrowUpRight
    size={20}
    className="text-muted-foreground group-hover:text-primary group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-300"
  /></div>{
    /* Solved */
  }<div className="flex items-baseline gap-3 mb-6 pb-6 border-b border-border"><span className="font-serif italic text-5xl text-amber-gradient leading-none">{profile.solved}</span><span className="font-mono text-xs text-muted-foreground tracking-widest uppercase">
            problems solved
          </span></div>{
    /* Highlights */
  }<div><p className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase mb-3">
            Focus areas
          </p><div className="flex flex-wrap gap-2">{profile.highlights.map((tag) => <span
    key={tag}
    className="px-2.5 py-1 text-xs font-mono border border-border bg-background/50 text-muted-foreground group-hover:border-primary/30 group-hover:text-foreground transition-colors duration-300"
  >{tag}</span>)}</div></div>{
    /* CTA */
  }<div className="mt-7 inline-flex items-center gap-2 font-mono text-xs text-primary opacity-80 group-hover:opacity-100 transition-opacity"><span className="tracking-widest">VIEW PROFILE</span><span className="h-px w-6 bg-primary group-hover:w-10 transition-all duration-300" /></div></div></motion.a>;
};
const CodingProfiles = () => {
  return <section id="coding" className="relative py-24 md:py-32 overflow-hidden"><div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" /><div className="container relative"><SectionHeading
    number="06"
    kicker="DSA PRACTICE"
    title='Coding <span class="font-serif italic text-amber-gradient">profiles</span>.'
  />{
    /* Stat banner */
  }<motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6 }}
    className="mb-10 md:mb-12 flex flex-col md:flex-row md:items-end gap-4 md:gap-8 pb-8 border-b border-border"
  ><div className="flex items-baseline gap-4"><Sparkles size={20} className="text-primary" /><p className="text-2xl md:text-3xl font-medium tracking-tight">
              Solved{" "}<span className="font-serif italic text-amber-gradient">{codingStats.totalSolved}</span>{" "}
              DSA problems
            </p></div><p className="text-sm text-muted-foreground md:max-w-md md:ml-auto">{codingStats.blurb}</p></motion.div>{
    /* Cards */
  }<div className="grid md:grid-cols-2 gap-5 md:gap-6">{codingProfiles.map((p, i) => <ProfileCard key={p.platform} profile={p} index={i} />)}</div></div></section>;
};
export {
  CodingProfiles
};
