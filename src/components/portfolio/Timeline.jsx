import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import SectionHeading from "./SectionHeading";
import { timeline } from "@/data/portfolio";
const Timeline = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const orbY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 80,
    damping: 20,
  });
  const orbTop = useTransform(orbY, (v) => `${v * 100}%`);
  return (
    <section
      id="timeline"
      className="relative py-24 md:py-32 bg-surface/30 overflow-hidden"
    >
      {/* ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, hsl(var(--primary)/0.08), transparent 60%)",
        }}
      />
      <div className="container relative">
        <SectionHeading
          number="03"
          kicker="LEARNING JOURNEY"
          title='From <span class="font-serif italic text-amber-gradient">first line</span> to full-stack.'
        />
        <div ref={ref} className="relative max-w-5xl mx-auto">
          {/* track (dashed) */}
          <div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-1/2"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, hsl(var(--border)) 50%, transparent 50%)",
              backgroundSize: "1px 8px",
            }}
          />
          {/* progress line */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-4 md:left-1/2 top-0 w-[2px] md:-translate-x-1/2 origin-top bg-gradient-to-b from-primary via-primary/80 to-transparent shadow-[0_0_20px_hsl(var(--primary))]"
          />
          {/* traveling orb */}
          <motion.div
            style={{ top: orbTop }}
            className="absolute left-4 md:left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none"
          >
            <div className="relative">
              <div className="absolute inset-0 w-6 h-6 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rounded-full bg-primary/40 blur-xl animate-pulse" />
              <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_30px_hsl(var(--primary)),0_0_60px_hsl(var(--primary)/0.6)]" />
            </div>
          </motion.div>
          <div className="space-y-16 md:space-y-24 pt-4">
            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6 }}
                  className="relative grid md:grid-cols-2 gap-6 md:gap-16 items-center"
                >
                  {/* node on spine */}
                  <div className="absolute left-4 md:left-1/2 top-6 md:top-1/2 md:-translate-y-1/2 -translate-x-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0, rotate: -90 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{
                        delay: 0.15,
                        type: "spring",
                        stiffness: 180,
                        damping: 14,
                      }}
                      className="relative"
                    >
                      <div className="absolute inset-0 w-8 h-8 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rounded-full border border-primary/40" />
                      <div className="w-3 h-3 bg-background border-2 border-primary rounded-full" />
                    </motion.div>
                  </div>
                  {/* CARD */}
                  <motion.div
                    initial={{
                      opacity: 0,
                      x: isLeft ? -60 : 60,
                      rotate: isLeft ? -2 : 2,
                    }}
                    whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className={`pl-12 md:pl-0 ${isLeft ? "md:pr-12 md:text-right md:col-start-1" : "md:pl-12 md:col-start-2"}`}
                  >
                    <div
                      className={`group relative inline-block w-full p-5 md:p-6 bg-card/60 backdrop-blur border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_40px_-10px_hsl(var(--primary)/0.4)]`}
                    >
                      {/* corner decoration */}
                      <span
                        className={`absolute top-0 ${isLeft ? "right-0" : "left-0"} w-4 h-4 border-primary/60 ${isLeft ? "border-t border-r" : "border-t border-l"}`}
                      />
                      <span
                        className={`absolute bottom-0 ${isLeft ? "left-0" : "right-0"} w-4 h-4 border-primary/60 ${isLeft ? "border-b border-l" : "border-b border-r"}`}
                      />
                      <div
                        className={`flex items-center gap-3 mb-3 ${isLeft ? "md:justify-end" : ""}`}
                      >
                        <motion.span
                          initial={{ width: 0 }}
                          whileInView={{ width: "1.5rem" }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4, duration: 0.5 }}
                          className={`h-px bg-primary ${isLeft ? "md:order-2" : ""}`}
                        />
                        <span className="font-mono text-[10px] text-primary tracking-[0.25em]">
                          {item.year} · {item.tag.toUpperCase()}
                        </span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-medium mb-3 tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                  {/* YEAR (opposite side, large editorial number) */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className={`hidden md:flex items-center ${isLeft ? "md:col-start-2 md:justify-start" : "md:col-start-1 md:row-start-1 md:justify-end"}`}
                  >
                    <span className="font-serif text-7xl lg:text-8xl text-amber-gradient leading-none select-none">
                      {item.year}
                    </span>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
export { Timeline };
