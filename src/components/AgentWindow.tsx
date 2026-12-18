import { motion, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { usePointerShift } from "../hooks/usePointerShift";
import { easeOut } from "../lib/motion";

type AgentWindowProps = {
  progress: MotionValue<number>;
  still: boolean;
};

const POINTER = { stiffness: 80, damping: 16, mass: 0.55 };

export function AgentWindow({ progress, still }: AgentWindowProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const finePointer = useMediaQuery("(pointer: fine)");
  const compact = useMediaQuery("(max-width: 640px)");
  const pointer = usePointerShift(stageRef, !still && finePointer);
  const stillRef = useRef(still);
  const compactRef = useRef(compact);
  stillRef.current = still;
  compactRef.current = compact;

  const pointerX = useSpring(pointer.x, POINTER);
  const pointerY = useSpring(pointer.y, POINTER);

  const figureY = useTransform(progress, [0, 1], still ? [0, 0] : [0, -36]);

  // The red plate is a physical shadow: scroll lifts the window and drops the plate,
  // and the pointer pushes the shadow away from the cursor.
  const plateX = useTransform(() => {
    if (stillRef.current) return 18;
    const scrollBoost = compactRef.current ? 8 : 18;
    return 18 + progress.get() * scrollBoost + pointerX.get() * -22;
  });
  const plateY = useTransform(() => {
    if (stillRef.current) return 18;
    const scrollBoost = compactRef.current ? 8 : 20;
    return 18 + progress.get() * scrollBoost + pointerY.get() * -16;
  });
  const windowX = useTransform(() => (stillRef.current ? 0 : pointerX.get() * 16));
  const windowY = useTransform(() => (stillRef.current ? 0 : pointerY.get() * 12));
  const rotateX = useTransform(() => (stillRef.current ? 0 : pointerY.get() * -9));
  const rotateY = useTransform(() => (stillRef.current ? 0 : pointerX.get() * 11));
  const chipAX = useTransform(() => (stillRef.current ? 0 : pointerX.get() * -36));
  const chipAY = useTransform(() => (stillRef.current ? 0 : progress.get() * -48 + pointerY.get() * -28));
  const chipBX = useTransform(() => (stillRef.current ? 0 : pointerX.get() * 28));
  const chipBY = useTransform(() => (stillRef.current ? 0 : progress.get() * 36 + pointerY.get() * 22));

  return (
    <motion.figure
      style={{ y: figureY }}
      initial={still ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.12, ease: easeOut }}
    >
      <div className="stage" ref={stageRef}>
        <motion.div className="plate" style={{ x: plateX, y: plateY }} aria-hidden="true" />
        <motion.div className="chip chip-a" style={{ x: chipAX, y: chipAY }} aria-hidden="true">
          Streaming chat
        </motion.div>
        <motion.div className="chip chip-b" style={{ x: chipBX, y: chipBY }} aria-hidden="true">
          Live progress
        </motion.div>
        <motion.div
          className="app"
          style={{ x: windowX, y: windowY, rotateX, rotateY }}
          aria-label="Illustration of a streaming AI chat interface with a live agent progress feed"
          role="img"
        >
          <div className="bar">
            <i />
            <i />
            <i />
            <span>craft / pipelines / new run</span>
          </div>
          <div className="panes">
            <div className="chat">
              <div className="msg u">Join last quarter's wafer yield data with the test logs and flag lots under 92%.</div>
              <div className="msg a">
                Building a pipeline for that. I found 3 sources and I'm mapping the lot IDs now, so you can watch each
                step on the right
                <span className="caret" />
              </div>
              <div className="input">
                Ask a follow-up… <b>Stop</b>
              </div>
            </div>
            <div className="feed">
              <h4>Agent progress</h4>
              <div className="step done">
                <span className="dot" />
                <span>Parsed request into 4 tasks</span>
              </div>
              <div className="step done">
                <span className="dot" />
                <span>Connected yield and test sources</span>
              </div>
              <div className="step run">
                <span className="dot" />
                <span>
                  Mapping lot IDs
                  <div className="meter">
                    <div />
                  </div>
                </span>
              </div>
              <div className="step todo">
                <span className="dot" />
                <span>Flag low-yield lots</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <figcaption className="cap">
        An illustration of the kind of interface I build: a streaming chat beside a live progress feed for long-running
        agent tasks.
      </figcaption>
    </motion.figure>
  );
}
