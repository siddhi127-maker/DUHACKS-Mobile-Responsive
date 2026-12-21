"use client";

import { memo, useEffect, useRef, useState } from "react";
import { startLightsSequence, type LampState } from "@/lib/raceLights";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { FlagBadge } from "./FlagBadge";

interface FinalGridSectionProps {
  replayToken?: number;
}

const ALL_GREEN: LampState[] = ["g", "g", "g", "g", "g"];

export const FinalGridSection = memo(function FinalGridSection({
  replayToken = 0,
}: FinalGridSectionProps) {
  const reducedMotion = useReducedMotion();
  const [lamps, setLamps] = useState<LampState[]>(["", "", "", "", ""]);
  const lightsRef = useRef<HTMLDivElement | null>(null);
  const autoPlayedRef = useRef(false);
  const cancelSeqRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const el = lightsRef.current;
    if (!el) return;

    if (reducedMotion) {
      setLamps(ALL_GREEN);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !autoPlayedRef.current) {
            autoPlayedRef.current = true;
            cancelSeqRef.current?.();
            cancelSeqRef.current = startLightsSequence(5, setLamps, () => false);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelSeqRef.current?.();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (replayToken === 0) return;
    if (reducedMotion) {
      setLamps(ALL_GREEN);
      return;
    }
    cancelSeqRef.current?.();
    cancelSeqRef.current = startLightsSequence(5, setLamps, () => false);
    return () => {
      cancelSeqRef.current?.();
    };
  }, [replayToken, reducedMotion]);

  return (
    <section id="final" className="dk final-grid-section">
      <div className="in final-grid-inner">
        <div id="fin" className="final-grid-card">
          <div className="m final-flag-status">
            <FlagBadge flag="c" />
            <span>Chequered flag · Lap complete</span>
          </div>

          <div
            className="lights final-lights"
            id="fl5"
            ref={lightsRef}
            aria-hidden="true"
          >
            {lamps.map((state, index) => (
              <i key={index} className={state ? `lamp ${state}` : "lamp"} />
            ))}
          </div>

          <h2 className="d final-title">The lights are about to go out.</h2>

          <p className="final-subtitle">
            You’ve completed the lap. Take your grid position and race with us at DUHacks 6.0.
          </p>

          <div className="final-cta-row">
            <a className="btn r final-cta-btn" href="#final">
              Register for DUHacks 6.0
            </a>
            <span className="m final-date-chip">
              13 – 14 MAR 2027 · DDU, NADIAD
            </span>
          </div>
        </div>
      </div>

      <div className="chk final-chk" />
      <footer className="in m final-footer">
        <span>DUHacks 6.0 · GDG on Campus DDU · Dharmsinh Desai University</span>
        <span>13 March 2027 · Nadiad, Gujarat</span>
      </footer>
    </section>
  );
});
