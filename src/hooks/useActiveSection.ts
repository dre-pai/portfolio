import { useEffect, useState } from "react";
import { NAV, type SectionId } from "../data/portfolio";

const SECTION_IDS: readonly SectionId[] = NAV.map((item) => item.id);

function isSectionId(id: string): id is SectionId {
  return SECTION_IDS.some((sectionId) => sectionId === id);
}

export function useActiveSection(): SectionId | "" {
  const [current, setCurrent] = useState<SectionId | "">("");

  useEffect(() => {
    const nodes = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (node): node is HTMLElement => node !== null,
    );
    const ratios = new Map<SectionId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!isSectionId(entry.target.id)) continue;
          ratios.set(entry.target.id, entry.intersectionRatio);
        }

        let bestId: SectionId | "" = "";
        let bestRatio = 0;
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        setCurrent(bestRatio > 0 ? bestId : "");
      },
      {
        rootMargin: "-15% 0px -50% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.9],
      },
    );

    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return current;
}
