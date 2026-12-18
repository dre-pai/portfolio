import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { skills, type SkillGroup } from "../data/portfolio";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { easeOut, range } from "../lib/motion";
import { SectionTitle } from "./SectionTitle";

const GROUP_DEPTH = [16, 40, 24, 48, 20, 36, 28, 44, 18];

const chip = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: easeOut } },
};

export function Skills() {
  const ref = useRef<HTMLElement>(null);
  const still = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section className="band work" id="skills" ref={ref}>
      <div className="wrap">
        <SectionTitle>Skills</SectionTitle>
        <div className="skills">
          {skills.map((group, index) => (
            <SkillColumn
              key={group.title}
              group={group}
              index={index}
              progress={scrollYProgress}
              still={still}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillColumn({
  group,
  index,
  progress,
  still,
}: {
  group: SkillGroup;
  index: number;
  progress: MotionValue<number>;
  still: boolean;
}) {
  const distance = GROUP_DEPTH[index] ?? 20;
  const y = useTransform(progress, [0, 1], range(still, distance));
  const emphasized = new Set(group.emphasis);

  return (
    <motion.div style={{ y }}>
      <h3>{group.title}</h3>
      <motion.ul
        initial={still ? "show" : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.035 } },
        }}
      >
        {group.items.map((item) => (
          <motion.li key={item} className={emphasized.has(item) ? "k" : undefined} variants={still ? undefined : chip}>
            {item}
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}
