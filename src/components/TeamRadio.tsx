"use client";

import { memo, useEffect, useRef, useState } from "react";

interface TeamRadioProps {
  message: string;
  introActive: boolean;
}

const WAVEFORM_INDICES = [0, 1, 2, 3, 4, 5, 6, 7, 8];

export const TeamRadio = memo(function TeamRadio({
  message,
  introActive,
}: TeamRadioProps) {
  const [dismissed, setDismissed] = useState(false);
  const [visible, setVisible] = useState(false);
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (dismissed || introActive || !message) {
      return;
    }

    const raf = window.requestAnimationFrame(() => {
      setVisible(true);
    });

    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, 6500);

    return () => {
      window.cancelAnimationFrame(raf);
      if (hideTimerRef.current) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, [message, introActive, dismissed]);

  const isVisible = visible && !dismissed && !introActive && Boolean(message);

  return (
    <div
      id="radio"
      className={isVisible ? "on" : undefined}
      role="status"
      aria-live="polite"
      aria-hidden={!isVisible}
    >
      <div className="wf" aria-hidden="true">
        {WAVEFORM_INDICES.map((index) => (
          <i key={index} />
        ))}
      </div>
      <div className="radio-body">
        <div className="m radio-ch">Team radio · CH 06</div>
        <div id="rm">
          {message ? (
            <>
              <b>ENGINEER:</b> {message}
            </>
          ) : null}
        </div>
      </div>
      <button
        type="button"
        className="sk radio-close"
        id="rx"
        aria-label="Dismiss team radio"
        onClick={() => {
          setDismissed(true);
          setVisible(false);
        }}
      >
        ×
      </button>
    </div>
  );
});
