import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import {
  experience,
  path,
  spanPercent,
  story,
  TIMELINE_TICKS,
  yearPercent,
  type ExperienceItem,
  type PathRole,
  type StoryStat,
} from "../data/portfolio";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { easeOut, range } from "../lib/motion";
import { SectionTitle } from "./SectionTitle";

const STORY_DEPTH = [20, 48, 30, 64];

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  const still = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section className="band" id="experience" ref={ref}>
      <div className="wrap">
        <SectionTitle>Experience</SectionTitle>
        <p className="mute path-lead">
          From hand-built client sites to managing a web team, then university software, and on to AI product companies
          in New York.
        </p>
        <div className="axis">
          <span />
          <div className="ticks">
            {TIMELINE_TICKS.map((year) => (
              <span key={year} style={{ left: yearPercent(year) }}>
                {year}
              </span>
            ))}
          </div>
        </div>
        <div>
          {path.map((role) => (
            <PathRow key={role.role} role={role} />
          ))}
        </div>
        <div className="story">
          {story.map((stat, index) => (
            <StoryCell key={stat.value} stat={stat} index={index} progress={scrollYProgress} still={still} />
          ))}
        </div>
        <div className="roles">
          {experience.map((item) => (
            <ExperienceRow key={item.years + item.role} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PathRow({ role }: { role: PathRole }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 100%", "start 86%"],
  });
  const clipRight = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [100, 0]);
  const clipPath = useTransform(clipRight, (right) => `inset(0 ${right}% 0 0)`);
  const whoX = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [-16, 0]);

  return (
    <div className="row" ref={ref}>
      <motion.div className="who" style={{ x: whoX }}>
        <b>{role.role}</b>
        <span>{role.company}</span>
      </motion.div>
      <div className="track">
        <motion.div
          className={role.variant === "solid" ? undefined : role.variant}
          style={{
            left: yearPercent(role.start),
            width: spanPercent(role.start, role.end),
            clipPath: still ? "inset(0 0% 0 0)" : clipPath,
          }}
        >
          {role.label}
        </motion.div>
      </div>
    </div>
  );
}

function StoryCell({
  stat,
  index,
  progress,
  still,
}: {
  stat: StoryStat;
  index: number;
  progress: MotionValue<number>;
  still: boolean;
}) {
  const distance = STORY_DEPTH[index] ?? 24;
  const y = useTransform(progress, [0, 1], range(still, distance));

  return (
    <motion.div
      style={{ y }}
      initial={still ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.65, delay: index * 0.06, ease: easeOut }}
    >
      <strong className={stat.accent ? "r" : undefined}>{stat.value}</strong>
      <p>{stat.label}</p>
    </motion.div>
  );
}

function ExperienceRow({ item }: { item: ExperienceItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = usePrefersReducedMotion();
  const compact = useMediaQuery("(max-width: 640px)");
  const distance = compact ? 12 : 36;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [distance, -distance]);

  return (
    <motion.div
      className="xp"
      ref={ref}
      initial={still ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: easeOut }}
    >
      <motion.div className="when" style={{ y }}>
        {item.years}
        <small>{item.place}</small>
      </motion.div>
      <div>
        <h3>{item.role}</h3>
        <ul>
          {item.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
