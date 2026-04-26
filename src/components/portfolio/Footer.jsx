import { Github, Linkedin, Mail } from "lucide-react";
import { personal } from "@/data/portfolio";
const Footer = () => {
  return <footer className="relative border-t border-border py-10"><div className="container flex flex-col md:flex-row items-center justify-between gap-6"><div className="flex items-center gap-2 font-mono text-sm"><span className="w-2 h-2 bg-primary rounded-full" /><span>suraj<span className="text-primary">.dev</span></span></div><p className="text-xs font-mono text-muted-foreground tracking-widest text-center">
          © {(/* @__PURE__ */ new Date()).getFullYear()} — DESIGNED &amp; BUILT WITH <span className="text-primary">♥</span> &amp; COFFEE
        </p><div className="flex items-center gap-2">{[
    { icon: Github, href: personal.github, label: "GitHub" },
    { icon: Linkedin, href: personal.linkedin, label: "LinkedIn" },
    { icon: Mail, href: `mailto:${personal.email}`, label: "Email" }
  ].map(({ icon: Icon, href, label }) => <a
    key={label}
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={label}
    className="p-2 border border-border hover:border-primary hover:text-primary transition-colors"
  ><Icon size={14} /></a>)}</div></div></footer>;
};
export {
  Footer
};
