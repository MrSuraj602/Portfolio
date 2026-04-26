import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { personal } from "@/data/portfolio";
import portrait from "@/assets/suraj-portrait.jpg";
import { TypeAnimation } from "react-type-animation";
const Hero = () => {
  return (
    
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden noise"
    >
      
      {/* radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--gradient-radial)" }}
      />
      {/* grid */}
      <div className="absolute inset-0 grid-bg opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="container relative grid lg:grid-cols-12 gap-10 items-center">
        
        {/* Left meta column */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="lg:col-span-3 hidden lg:flex flex-col gap-3 font-mono text-xs text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span>AVAILABLE FOR WORK</span>
          </div>
          <div>{personal.location.toUpperCase()}</div>
          <div>PORTFOLIO / 2026</div>
          
        </motion.div>
        {/* Main */}
        
        <div className="lg:col-span-9">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-20"
          >
            <span className="font-mono text-xs sm:text-sm text-primary tracking-widest">01</span>
            <span className="h-px flex-1 bg-border" />
            <span className="font-mono text-xs sm:text-sm text-muted-foreground tracking-widest">INTRODUCTION</span>
          </motion.div>
         
          <h1 className="font-sans font-medium tracking-tight leading-[0.92] text-[14vw] sm:text-[10vw] lg:text-[7.5vw] xl:text-[110px]">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="flex items-center gap-4 md:gap-6 flex-wrap text-gradient"
            >
              <motion.span
                whileHover={{ scale: 1.08, rotate: 3 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="inline-block relative shrink-0"
              >
                <span className="absolute inset-0 rounded-full bg-primary/30 blur-2xl" />
                <img
                  src={portrait}
                  alt="Suraj Rathod portrait"
                  width={1024}
                  height={1024}
                  className="relative w-[0.9em] h-[0.9em] rounded-full object-cover ring-2 ring-primary/60 shadow-[0_0_40px_hsl(var(--primary)/0.4)]"
                />
              </motion.span>
              <span className="text-6xl">{personal.name}</span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="block text-gradient"
            ></motion.span>
       <motion.span
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.45 }}
  className="block font-serif italic text-amber-gradient"
>
  <TypeAnimation
    sequence={[
      "Java Full Stack Developer",
      2000,
      "Java Full Stack Engineer",
      2000,
      "Spring Boot Developer",
      2000,
      "React Developer",
      2000,
      "Problem Solver",
      2000,
    ]}
    wrapper="span"
    cursor={true}
    speed={50}
    repeat={Infinity}
    className="type-animation-cursor inline-block"
    style={{ display: "inline-block" }}
  />
</motion.span>
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 grid md:grid-cols-2 gap-8 max-w-4xl"
          >
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {personal.intro}
            </p>
            <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 md:items-end md:justify-end">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 font-medium hover:bg-primary/90 transition-all hover:gap-3"
              >
                View Projects
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 border border-border px-6 py-3.5 font-medium hover:border-primary hover:text-primary transition-all"
              >
                <Mail size={16} />
                Contact Me
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      {/* bottom marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-0 left-0 right-0 border-t border-border bg-background/40 backdrop-blur-sm overflow-hidden"
      >
        <div className="flex animate-marquee whitespace-nowrap py-3 font-mono text-xs text-muted-foreground">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-12 px-6">
              {[
                "JAVA",
                "SPRING BOOT",
                "REACT",
                "MONGODB",
                "DSA",
                "TAILWIND",
                "REST APIs",
                "JAVASCRIPT",
              ].map((s) => (
                <span key={s} className="flex items-center gap-12">
                  {s}
                  <span className="text-primary">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
export { Hero };
