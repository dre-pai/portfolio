import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { EMAIL } from "../data/portfolio";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { SectionTitle } from "./SectionTitle";

type CopyStatus = "" | "Copied" | "Copy failed";

function formValue(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const still = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [32, -24]);
  const formY = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [72, -48]);
  const markY = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [90, -110]);
  const markX = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [40, -30]);

  const [status, setStatus] = useState<CopyStatus>("");

  useEffect(() => {
    if (!status) return;
    const timeout = window.setTimeout(() => setStatus(""), 2000);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
  }

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = formValue(data.get("name"));
    const email = formValue(data.get("email"));
    const message = formValue(data.get("message"));
    const body = `${message}\n\n${name}\n${email}`;
    const link = document.createElement("a");
    link.target = "_top";
    link.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Portfolio contact from ${name}`)}&body=${encodeURIComponent(body)}`;
    link.click();
  }

  return (
    <section className="band contact" id="contact" ref={ref}>
      <motion.p className="watermark" style={{ x: markX, y: markY }} aria-hidden="true">
        NYC
      </motion.p>
      <div className="wrap">
        <motion.div style={{ y: copyY }}>
          <SectionTitle tone="light">Let's build something people feel</SectionTitle>
          <p>
            I'm looking for a senior frontend role at an AI product company in New York. If you're building interfaces
            for agents, LLMs or complex data, I'd love to talk.
          </p>
          <p className="mail">
            <a href={`mailto:${EMAIL}`} target="_top">
              {EMAIL}
            </a>
            <button className="icon" type="button" aria-label="Copy email address" title="Copy email" onClick={copyEmail}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="12" height="12" rx="2" />
                <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
              </svg>
            </button>
            <span role="status">{status}</span>
          </p>
        </motion.div>
        <motion.form style={{ y: formY }} onSubmit={submitContact}>
          <label>
            Name
            <input name="name" required autoComplete="name" />
          </label>
          <label>
            Your email
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            Message
            <textarea name="message" required />
          </label>
          <button className="btn" type="submit">
            Send message
          </button>
        </motion.form>
      </div>
    </section>
  );
}
