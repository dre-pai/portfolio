import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

type SectionTitleProps = {
  children: ReactNode;
  tone?: "ink" | "light";
};

export function SectionTitle({ children, tone = "ink" }: SectionTitleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const still = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 58%"],
  });
  const scaleX = useTransform(scrollYProgress, [0, 1], still ? [1, 1] : [0, 1]);

  return (
    <div className="section-title" ref={ref}>
      <h2>{children}</h2>
      <motion.span
        className={tone === "light" ? "section-rule light" : "section-rule"}
        style={{ scaleX, originX: 0 }}
      />
    </div>
  );
}
