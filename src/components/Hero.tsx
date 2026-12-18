import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { easeOut } from "../lib/motion";
import { AgentWindow } from "./AgentWindow";

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easeOut } },
};

export function Hero() {
  const still = usePrefersReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [0, 28]);
  const copyY = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [0, 48]);

  return (
    <header className="band hero" ref={heroRef}>
      <div className="hero-field" aria-hidden="true">
        <motion.div className="hero-grid" style={{ y: gridY }} />
      </div>
      <div className="wrap">
        <motion.div style={{ y: copyY }}>
          <motion.div initial={still ? "show" : "hidden"} animate="show" variants={list}>
            <motion.h1 variants={item}>Andre Afsharnive</motion.h1>
            <motion.div className="role" variants={item}>
              Senior Frontend Engineer, Brooklyn NY
            </motion.div>
            <motion.p variants={item}>
              I build production frontend systems that make complex software feel immediate: streaming chat and live
              agent progress for enterprise AI platforms, voice-driven tools for K-12 classrooms, and data portals
              people actually enjoy using.
            </motion.p>
            <motion.p className="mute" variants={item}>
              15 years across early-stage AI startups, ed-tech and higher education, with deep expertise in React and
              TypeScript and a habit of owning features end to end.
            </motion.p>
            <motion.ul className="facts" variants={item}>
              <li>
                <strong>15</strong>years shipping for the web
              </li>
              <li>
                <strong>2</strong>AI companies, 5+ years
              </li>
              <li>
                <strong>1,000+</strong>client sites delivered
              </li>
            </motion.ul>
            <motion.div className="btns" variants={item}>
              <a className="btn primary" href="#work">
                See selected work
              </a>
              <a className="btn" href="#contact">
                Get in touch
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
        <AgentWindow progress={scrollYProgress} still={still} />
      </div>
    </header>
  );
}
