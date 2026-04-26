import { motion } from "framer-motion";
const SectionHeading = ({
  number,
  title,
  kicker
}) => {
  return <div className="mb-14 md:mb-20"><motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.5 }}
    className="flex items-center gap-4 mb-4"
  ><span className="font-mono text-xs text-primary tracking-widest">{number}</span><span className="h-px flex-1 bg-border" />{kicker && <span className="font-mono text-xs text-muted-foreground tracking-widest">{kicker}</span>}</motion.div><motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay: 0.1 }}
    className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight"
    dangerouslySetInnerHTML={{ __html: title }}
  /></div>;
};
var stdin_default = SectionHeading;
export {
  stdin_default as default
};
