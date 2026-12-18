import { useEffect, useId, useState } from "react";
import { NAME, NAME_PRONUNCIATION, NAME_SPOKEN } from "../data/portfolio";

type PronunciationProps = {
  familyName: string;
};

export function Pronunciation({ familyName }: PronunciationProps) {
  const spellingId = useId();
  const [open, setOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const canSpeak = "speechSynthesis" in window;

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  function toggleSpeech() {
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(NAME_SPOKEN);
    utterance.lang = "en-US";
    utterance.rate = 0.82;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(utterance);
  }

  return (
    <>
      <span className="name-end">
        {familyName}
        <span className="pronounce">
          <button
            className="icon"
            type="button"
            aria-expanded={open}
            aria-controls={spellingId}
            data-tip={open ? "Hide pronunciation" : "Pronunciation"}
            aria-label={open ? "Hide pronunciation" : `Show pronunciation of ${NAME}`}
            onClick={() => setOpen((shown) => !shown)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              <path d="M8 9h8" />
              <path d="M8 13h6" />
            </svg>
          </button>
          {canSpeak ? (
            <button
              className="icon"
              type="button"
              aria-pressed={speaking}
              data-tip={speaking ? "Stop" : "Hear it"}
              aria-label={speaking ? "Stop pronunciation" : `Hear pronunciation of ${NAME}`}
              onClick={toggleSpeech}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H3v6h3l5 4V5z" />
                {speaking ? (
                  <path d="m16 9 5 6M21 9l-5 6" />
                ) : (
                  <>
                    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                    <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                  </>
                )}
              </svg>
            </button>
          ) : null}
        </span>
      </span>{" "}
      <span id={spellingId} className="say" hidden={!open}>
        {NAME_PRONUNCIATION}
      </span>
    </>
  );
}
