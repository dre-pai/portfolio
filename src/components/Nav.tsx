import { motion, useScroll } from "motion/react";
import { NAV } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";

export function Nav() {
  const current = useActiveSection();
  const { scrollYProgress } = useScroll();

  return (
    <nav aria-label="Main">
      <div className="wrap">
        <b>Andre Afsharnive</b>
        <div className="links">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} aria-current={current === item.id ? "true" : undefined}>
              {item.label}
            </a>
          ))}
        </div>
      </div>
      <motion.div className="nav-progress" style={{ scaleX: scrollYProgress, originX: 0 }} aria-hidden="true" />
    </nav>
  );
}
