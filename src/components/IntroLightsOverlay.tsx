"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  playStartingEngineSound,
  startLightsSequence,
  unlockBackgroundMusic,
  type EngineSoundHandle,
  type LampState,
} from "@/lib/raceLights";

interface IntroLightsOverlayProps {
  onVisibilityChange: (visible: boolean) => void;
}

export function IntroLightsOverlay({ onVisibilityChange }: IntroLightsOverlayProps) {
  const [mounted, setMounted] = useState(true);
  const [fading, setFading] = useState(false);
  const [lamps, setLamps] = useState<LampState[]>(["", "", "", "", ""]);
  const [soundChecked, setSoundChecked] = useState(true);
  const [audioBlocked, setAudioBlocked] = useState(false);

  const soundRef = useRef(true);
  const sequenceStartedRef = useRef(false);
  const engineAudioRef = useRef<EngineSoundHandle | null>(null);
  const cancelSeqRef = useRef<(() => void) | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  const closeIntro = useCallback(
    (naturalFinish = false) => {
      if (completedRef.current) return;
      completedRef.current = true;
      cancelSeqRef.current?.();
      cancelSeqRef.current = null;
      engineAudioRef.current?.stop(naturalFinish ? 1800 : 0);
      engineAudioRef.current = null;
      setFading(true);
      onVisibilityChange(false);
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
      hideTimerRef.current = window.setTimeout(() => {
        setMounted(false);
      }, 700);
    },
    [onVisibilityChange]
  );

  const beginLightsSequence = useCallback(() => {
    if (sequenceStartedRef.current || completedRef.current) return;
    sequenceStartedRef.current = true;
    cancelSeqRef.current?.();
    cancelSeqRef.current = startLightsSequence(
      5,
      setLamps,
      () => false,
      () => closeIntro(true),
      true
    );
  }, [closeIntro]);

  const triggerEngineAndStart = useCallback(() => {
    if (!soundRef.current) {
      beginLightsSequence();
      return;
    }

    engineAudioRef.current = playStartingEngineSound({
      volume: 0.85,
      onPlaying: () => {
        setAudioBlocked(false);
        beginLightsSequence();
      },
      onBlocked: () => {
        // Never freeze the lights sequence on browser autoplay blocks:
        // start the 5 red -> green -> lights-out sequence immediately.
        setAudioBlocked(true);
        beginLightsSequence();
      },
    });
  }, [beginLightsSequence]);

  useEffect(() => {
    try {
      localStorage.removeItem("duh6seen");
    } catch {
      // ignore storage errors
    }

    sequenceStartedRef.current = false;
    completedRef.current = false;
    onVisibilityChange(true);
    triggerEngineAndStart();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        unlockBackgroundMusic();
        closeIntro(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      cancelSeqRef.current?.();
      cancelSeqRef.current = null;
      if (!completedRef.current) {
        engineAudioRef.current?.stop(0);
        engineAudioRef.current = null;
      }
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };
  }, [closeIntro, onVisibilityChange, triggerEngineAndStart]);

  if (!mounted) return null;

  return (
    <div
      id="intro"
      className={fading ? "off" : undefined}
      role="dialog"
      aria-label="Race start"
      onClick={(e) => {
        if (!audioBlocked || completedRef.current) return;
        const target = e.target as HTMLElement | null;
        if (target?.closest("#skip") || target?.closest("#snd")) return;
        unlockBackgroundMusic();
        if (soundRef.current) {
          engineAudioRef.current = playStartingEngineSound({
            volume: 0.85,
            onPlaying: () => setAudioBlocked(false),
          });
        }
      }}
    >
      <button
        type="button"
        className="sk m"
        id="skip"
        onClick={(e) => {
          e.stopPropagation();
          unlockBackgroundMusic();
          closeIntro(false);
        }}
      >
        Skip intro →
      </button>

      <div className="intro-center">
        <div className="m intro-eyebrow">DUHacks 6.0 · Race start</div>
        <div className="lights" aria-hidden="true">
          {lamps.map((state, index) => (
            <i key={index} className={state ? `lamp ${state}` : "lamp"} />
          ))}
        </div>
        <div className="d intro-heading">
          DUHacks <span>6.0</span>
        </div>

        {audioBlocked && soundChecked ? (
          <button
            type="button"
            className="sk m intro-audio-hint"
            onClick={(e) => {
              e.stopPropagation();
              unlockBackgroundMusic();
              engineAudioRef.current = playStartingEngineSound({
                volume: 0.85,
                onPlaying: () => setAudioBlocked(false),
              });
            }}
          >
            🔊 Tap for engine sound
          </button>
        ) : null}

        <label className="m intro-sound-toggle">
          <input
            type="checkbox"
            id="snd"
            checked={soundChecked}
            onChange={(e) => {
              const enabled = e.target.checked;
              soundRef.current = enabled;
              setSoundChecked(enabled);
              if (enabled) {
                unlockBackgroundMusic();
                engineAudioRef.current = playStartingEngineSound({
                  volume: 0.85,
                  onPlaying: () => {
                    setAudioBlocked(false);
                    beginLightsSequence();
                  },
                  onBlocked: () => {
                    setAudioBlocked(true);
                    beginLightsSequence();
                  },
                });
              } else {
                setAudioBlocked(false);
                engineAudioRef.current?.stop(0);
                engineAudioRef.current = null;
                beginLightsSequence();
              }
            }}
          />{" "}
          Engine sound
        </label>
      </div>
    </div>
  );
}
