import { motion } from "motion/react";
import { work, type WorkItem } from "../data/portfolio";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { easeOut } from "../lib/motion";
import { SectionTitle } from "./SectionTitle";

export function Work() {
  const still = usePrefersReducedMotion();

  return (
    <section className="band work" id="work">
      <div className="wrap">
        <SectionTitle>Selected work</SectionTitle>
        <div className="cards">
          {work.map((item) => (
            <WorkCard key={item.title} item={item} still={still} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkCard({ item, still }: { item: WorkItem; still: boolean }) {
  return (
    <motion.article
      className="card"
      initial={still ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: easeOut }}
    >
      <div className="meta">{item.meta}</div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <div className="tags">
        {item.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </motion.article>
  );
}
