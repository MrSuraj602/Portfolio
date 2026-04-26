import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
const links = [
  { href: "#about", label: "About" },
  { href: "#timeline", label: "Timeline" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#coding", label: "Coding" },
  { href: "#contact", label: "Contact" }
];
const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <motion.header
    initial={{ y: -40, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "backdrop-blur-xl bg-background/70 border-b border-border" : "bg-transparent"}`}
  ><nav className="container flex items-center justify-between h-16"><a href="#top" className="flex items-center gap-2 group"><span className="w-2 h-2 bg-primary rounded-full animate-pulse-glow" /><span className="font-mono text-sm tracking-tight">
            suraj<span className="text-primary">.dev</span></span></a><ul className="hidden md:flex items-center gap-1">{links.map((l) => <li key={l.href}><a
    href={l.href}
    className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors relative group"
  >{l.label}<span className="absolute left-3 right-3 bottom-1 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" /></a></li>)}</ul><a
    href="#contact"
    className="hidden md:inline-flex items-center gap-2 text-sm font-mono px-4 py-2 border border-border hover:border-primary hover:text-primary transition-all"
  >
          Let's talk →
        </a><button
    onClick={() => setOpen((v) => !v)}
    className="md:hidden p-2 text-foreground"
    aria-label="Toggle menu"
  >{open ? <X size={20} /> : <Menu size={20} />}</button></nav><AnimatePresence>{open && <motion.div
    initial={{ height: 0, opacity: 0 }}
    animate={{ height: "auto", opacity: 1 }}
    exit={{ height: 0, opacity: 0 }}
    transition={{ duration: 0.3 }}
    className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl overflow-hidden"
  ><ul className="container py-4 flex flex-col gap-1">{links.map((l) => <li key={l.href}><a
    href={l.href}
    onClick={() => setOpen(false)}
    className="block py-3 text-base text-muted-foreground hover:text-primary"
  >{l.label}</a></li>)}</ul></motion.div>}</AnimatePresence></motion.header>;
};
export {
  Nav
};
