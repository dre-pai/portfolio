import { useMotionValue, type MotionValue } from "motion/react";
import { useEffect, type RefObject } from "react";

type PointerShift = {
  x: MotionValue<number>;
  y: MotionValue<number>;
};

/** Normalized pointer offset from the center of `target`, in the range -0.5 to 0.5. */
export function usePointerShift(target: RefObject<HTMLElement | null>, enabled: boolean): PointerShift {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    if (!enabled) {
      x.set(0);
      y.set(0);
      return;
    }

    const node = target.current;
    if (!node) return;

    const onMove = (event: PointerEvent) => {
      const bounds = node.getBoundingClientRect();
      if (bounds.width === 0 || bounds.height === 0) return;
      x.set((event.clientX - bounds.left) / bounds.width - 0.5);
      y.set((event.clientY - bounds.top) / bounds.height - 0.5);
    };

    const onLeave = () => {
      x.set(0);
      y.set(0);
    };

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", onLeave);
    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, target, x, y]);

  return { x, y };
}
