"use client";

import Image from "next/image";
import { memo, useEffect, useState } from "react";
import { NAV_LINKS, RACE_STATUS, type SectionInfo } from "@/data/raceData";
import { FlagBadge } from "./FlagBadge";

interface PitLaneNavProps {
  activeSection: SectionInfo;
  bgMusicPlaying: boolean;
  onToggleBgMusic: () => void;
  onOpenSponsorModal: () => void;
}

export const PitLaneNav = memo(function PitLaneNav({
  activeSection,
  bgMusicPlaying,
  onToggleBgMusic,
  onOpenSponsorModal,
}: PitLaneNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const badgePrefix = activeSection.checkpoint
    ? `CP ${String(activeSection.checkpoint).padStart(2, "0")}`
    : "LAP";

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1180) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <>
      <nav>
        <a className="d nav-brand" href="#grid">
          <Image
            src="/gdg-logo.png"
            alt="GDG logo"
            width={170}
            height={96}
            className="nav-gdg-logo"
            priority
          />
          DUHacks <span>6.0</span>
        </a>
        <span id="cur" className="m">
          <b>{badgePrefix}</b>
          <span className="nm"> · {activeSection.title}</span>
        </span>
        <span className="ls m">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </span>
        <span id="st" className="m">
          <FlagBadge flag={RACE_STATUS.reg.flag} />
          <span>Race status · {RACE_STATUS.reg.label}</span>
        </span>
        <button
          type="button"
          id="bgm-toggle"
          className={`bgm-btn m ${bgMusicPlaying ? "on" : ""}`}
          aria-label={bgMusicPlaying ? "Mute background music" : "Play background music"}
          aria-pressed={bgMusicPlaying}
          onClick={onToggleBgMusic}
          title={bgMusicPlaying ? "Pause theme music" : "Play theme music"}
        >
          <span className="bgm-eq" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="bgm-lbl">{bgMusicPlaying ? "MUSIC ON" : "MUSIC OFF"}</span>
        </button>
        <div className="nav-cta-group">
          <button
            type="button"
            className="btn o nav-sponsor-btn"
            onClick={onOpenSponsorModal}
          >
            Sponsor Us
          </button>
          <a className="btn r nav-register-btn" href="#final">
            Register
          </a>
        </div>
        <button
          type="button"
          id="mb"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mn"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            stroke="#F4F2ED"
            strokeWidth="2"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M5 5l14 14M19 5L5 19" />
            ) : (
              <path d="M3 7h18M3 12h18M3 17h18" />
            )}
          </svg>
        </button>
      </nav>

      <div id="mn" className={menuOpen ? "on" : undefined}>
        <div className="mn-status m">
          <span>
            <b>{badgePrefix}</b> · {activeSection.title}
          </span>
          <span className="mn-flag">
            <FlagBadge flag={RACE_STATUS.reg.flag} />
            {RACE_STATUS.reg.label}
          </span>
        </div>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
        <button
          type="button"
          className="mn-sponsor"
          onClick={() => {
            setMenuOpen(false);
            onOpenSponsorModal();
          }}
        >
          Sponsor Us
        </button>
        <a
          href="#final"
          className="mn-register"
          onClick={() => setMenuOpen(false)}
        >
          Register for DUHacks 6.0
        </a>
      </div>
    </>
  );
});
