import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { TypeAnimation } from "react-type-animation";
const stats = [
  { k: "3+", v: "Years writing code" },
  { k: "10+", v: "Projects shipped" },
  { k: "8", v: "Core technologies" },
];
const About = () => {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeading
  number="02"
  kicker="ABOUT"
  title=""
/>
<motion.h2
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-100px" }}
  transition={{ duration: 0.7 }}
  className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight"
>
  A developer who loves{" "}
  <span className="font-serif italic text-amber-gradient">
    <TypeAnimation
      sequence={[
        "solving problems",
        3500,
        "building products",
        3500,
        "writing clean code",
        3500,
        "scaling systems",
        3500,
      ]}
      speed={50}
      deletionSpeed={50}
      wrapper="span"
      cursor={true}
      repeat={Infinity}
      className="type-animation-cursor inline-block "
      style={{ display: "inline-block" }}
    />
  </span>{" "}
  <pre>               </pre>
</motion.h2>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              My journey started with a single line of{" "}
              <span className="text-foreground font-mono text-base">
                printf("hello");
              </span>{" "}
              in C. That small win pulled me into a world of logic, structure
              and creativity that I've been exploring ever since.
            </p>
            <p>
              Today I focus on the{" "}
              <span className="text-foreground">Java ecosystem</span> — building
              robust backends with Spring Boot, modeling data with MySQL, and
              pairing it all with a refined React frontend. I care a lot about
              how things feel, not just whether they work.
            </p>
            <p>
              When I'm not coding, I'm grinding DSA, sketching project ideas, or
              reading about systems that scale gracefully.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 lg:border-l lg:border-border lg:pl-10 space-y-8"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.v}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="flex items-baseline justify-between gap-6 pb-6 border-b border-border last:border-0"
              >
                <span className="text-5xl md:text-6xl font-serif text-amber-gradient">
                  {s.k}
                </span>
                <span className="text-sm text-muted-foreground text-right max-w-[140px]">
                  {s.v}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export { About };
