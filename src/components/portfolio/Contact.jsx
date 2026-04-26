import { motion } from "framer-motion";
import { useState } from "react";
import { Github, Linkedin, Mail, Send, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { personal } from "@/data/portfolio";
import { toast } from "@/hooks/use-toast";
const Contact = () => {
  const [submitting, setSubmitting] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      e.target.reset();
      toast({
        title: "Message sent",
        description: "Thanks for reaching out \u2014 I'll reply soon."
      });
    }, 900);
  };
  return <section id="contact" className="relative py-24 md:py-32"><div className="container"><SectionHeading
    number="06"
    kicker="GET IN TOUCH"
    title='Let&apos;s build <span class="font-serif italic text-amber-gradient">something</span>.'
  /><div className="grid lg:grid-cols-12 gap-10 lg:gap-16">{
    /* Left: socials */
  }<motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    className="lg:col-span-5 space-y-8"
  ><p className="text-lg text-muted-foreground leading-relaxed">
              I'm always open to interesting opportunities, collaborations, or a quick chat about Java, React, or
              just good coffee. The fastest way to reach me is the form — or pick a channel below.
            </p><div className="space-y-px border border-border">{[
    { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
    { icon: Github, label: "GitHub", value: "@suraj", href: personal.github },
    { icon: Linkedin, label: "LinkedIn", value: "in/suraj", href: personal.linkedin }
  ].map(({ icon: Icon, label, value, href }) => <a
    key={label}
    href={href}
    target="_blank"
    rel="noreferrer"
    className="group flex items-center justify-between p-5 hover:bg-surface transition-colors"
  ><div className="flex items-center gap-4"><Icon size={18} className="text-primary" /><div><div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{label}</div><div className="text-base">{value}</div></div></div><ArrowUpRight
    size={18}
    className="text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
  /></a>)}</div></motion.div>{
    /* Right: form */
  }<motion.form
    onSubmit={onSubmit}
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.1 }}
    className="lg:col-span-7 space-y-5 border border-border bg-card p-6 md:p-8"
  ><div className="grid sm:grid-cols-2 gap-5"><FormField label="Name" name="name" placeholder="Your name" required /><FormField label="Email" name="email" type="email" placeholder="you@example.com" required /></div><FormField label="Subject" name="subject" placeholder="What's this about?" /><div><label className="block font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-2">
                Message
              </label><textarea
    name="message"
    required
    rows={5}
    placeholder="Tell me about your idea…"
    className="w-full bg-background border border-border px-4 py-3 text-base focus:outline-none focus:border-primary transition-colors resize-none"
  /></div><button
    type="submit"
    disabled={submitting}
    className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 font-medium hover:bg-primary/90 transition-all disabled:opacity-60"
  >{submitting ? "Sending\u2026" : "Send Message"}<Send size={16} className="transition-transform group-hover:translate-x-0.5" /></button></motion.form></div></div></section>;
};
const FormField = ({
  label,
  name,
  type = "text",
  placeholder,
  required
}) => <div><label className="block font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-2">{label}</label><input
  type={type}
  name={name}
  placeholder={placeholder}
  required={required}
  className="w-full bg-background border border-border px-4 py-3 text-base focus:outline-none focus:border-primary transition-colors"
/></div>;
export {
  Contact
};
