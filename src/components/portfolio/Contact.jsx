import { motion } from "framer-motion";
import { useState } from "react";
import { Github, Linkedin, Mail, Send, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { personal } from "@/data/portfolio";
import { toast } from "@/hooks/use-toast";
const Contact = () => {
  const [submitting, setSubmitting] = useState(false);
  const apiBase = import.meta.env.VITE_API_BASE || "";

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const payload = {
      name: form.get("name"),
      email: form.get("email"),
      subject: form.get("subject"),
      message: form.get("message"),
    };

    setSubmitting(true);

    try {
      const response = await fetch(`${apiBase}/contact/email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Unable to send your message.");
      }

      const result = await response.text();
      e.target.reset();
      toast({
        title: "Message sent",
        description: result || "Thanks for reaching out — I'll reply soon.",
      });
    } catch (error) {
      toast({
        title: "Message failed",
        description:
          error instanceof Error
            ? error.message
            : "Unable to send the message. Please try again later.",
      });
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeading
          number="06"
          kicker="GET IN TOUCH"
          title='Let&apos;s build <span class="font-serif italic text-amber-gradient">something</span>.'
        />
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: socials */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8 lg:col-span-5"
          >
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm always open to interesting opportunities, collaborations, or a
              quick chat about Java, React, or just good coffee. The fastest way
              to reach me is the form — or pick a channel below.
            </p>
            <div className="space-y-px border border-border">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: personal.email,
                  href: `mailto:${personal.email}`,
                },
                {
                  icon: Github,
                  label: "GitHub",
                  value: "@suraj",
                  href: personal.github,
                },
                {
                  icon: Linkedin,
                  label: "LinkedIn",
                  value: "in/suraj",
                  href: personal.linkedin,
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-5 transition-colors group hover:bg-surface"
                >
                  <div className="flex items-center gap-4">
                    <Icon size={18} className="text-primary" />
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                        {label}
                      </div>
                      <div className="text-base">{value}</div>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                  />
                </a>
              ))}
            </div>
          </motion.div>
          {/* Right: form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="p-6 space-y-5 border lg:col-span-7 border-border bg-card md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                label="Name"
                name="name"
                placeholder="Your name"
                required
              />
              <FormField
                label="Email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>
            <FormField
              label="Subject"
              name="subject"
              placeholder="What's this about?"
            />
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-2">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me about your idea…"
                className="w-full px-4 py-3 text-base transition-colors border resize-none bg-background border-border focus:outline-none focus:border-primary"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 font-medium hover:bg-primary/90 transition-all disabled:opacity-60"
            >
              {submitting ? "Sending\u2026" : "Send Message"}
              <Send
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
const FormField = ({ label, name, type = "text", placeholder, required }) => (
  <div>
    <label className="block font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-2">
      {label}
    </label>
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      required={required}
      className="w-full px-4 py-3 text-base transition-colors border bg-background border-border focus:outline-none focus:border-primary"
    />
  </div>
);
export { Contact };
