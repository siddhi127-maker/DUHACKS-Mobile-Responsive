"use client";

import { useCallback, useEffect, useState } from "react";
import { SECTIONS, type SectionInfo } from "@/data/raceData";
import {
  getBackgroundMusicState,
  pauseBackgroundMusic,
  startBackgroundMusic,
  subscribeBackgroundMusic,
  toggleBackgroundMusic,
  type BackgroundMusicState,
} from "@/lib/raceLights";
import { ChampionshipSection } from "./ChampionshipSection";
import { FaqSection } from "./FaqSection";
import { FinalGridSection } from "./FinalGridSection";
import { GarageTeamSection } from "./GarageTeamSection";
import { HeroSection } from "./HeroSection";
import { IntroLightsOverlay } from "./IntroLightsOverlay";
import { PitLaneNav } from "./PitLaneNav";
import { PodiumSection } from "./PodiumSection";
import { SponsorModal } from "./SponsorModal";
import { SponsorsSection } from "./SponsorsSection";
import { TeamRadio } from "./TeamRadio";
import { TrackOverlay } from "./TrackOverlay";
import { TrackSelectorSection } from "./TrackSelectorSection";
import { WeekendTimelineSection } from "./WeekendTimelineSection";

export function DuHacksExperience() {
  const [introActive, setIntroActive] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionInfo>(SECTIONS[0]);
  const [bgMusic, setBgMusic] = useState<BackgroundMusicState>(() => getBackgroundMusicState());
  const [isSponsorModalOpen, setIsSponsorModalOpen] = useState(false);

  useEffect(() => {
    return subscribeBackgroundMusic(setBgMusic);
  }, []);

  useEffect(() => {
    if (introActive) {
      pauseBackgroundMusic(300);
      return;
    }

    startBackgroundMusic(1400);

    const onFirstInteraction = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("#bgm-toggle")) return;
      const state = getBackgroundMusicState();
      if (!state.playing && !state.muted) {
        startBackgroundMusic(900);
      }
    };

    window.addEventListener("pointerdown", onFirstInteraction, { passive: true });
    window.addEventListener("keydown", onFirstInteraction);
    return () => {
      window.removeEventListener("pointerdown", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
    };
  }, [introActive]);

  const handleIntroVisibility = useCallback((visible: boolean) => {
    setIntroActive(visible);
  }, []);

  const handleOpenSponsorModal = useCallback(() => {
    setIsSponsorModalOpen(true);
  }, []);

  const handleCloseSponsorModal = useCallback(() => {
    setIsSponsorModalOpen(false);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in2");
            if (entry.target.id === "pod") {
              entry.target.classList.add("go");
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll(".rv, #pod").forEach((el) => observer.observe(el));

    const sectionElements = SECTIONS.map((sec) => ({
      sec,
      el: document.getElementById(sec.id),
    }));

    const detectSection = () => {
      const y = window.innerHeight * 0.4;
      let current = SECTIONS[0];
      for (const item of sectionElements) {
        if (item.el && item.el.getBoundingClientRect().top <= y) {
          current = item.sec;
        }
      }
      setActiveSection((prev) => (prev.id === current.id ? prev : current));
    };

    let rafQueued = 0;
    const scheduleDetect = () => {
      if (!rafQueued) {
        rafQueued = window.requestAnimationFrame(() => {
          rafQueued = 0;
          detectSection();
        });
      }
    };

    detectSection();
    const timer = window.setTimeout(detectSection, 900);
    window.addEventListener("scroll", scheduleDetect, { passive: true });
    window.addEventListener("resize", scheduleDetect, { passive: true });

    return () => {
      observer.disconnect();
      if (rafQueued) window.cancelAnimationFrame(rafQueued);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", scheduleDetect);
      window.removeEventListener("resize", scheduleDetect);
    };
  }, []);

  return (
    <>
      <IntroLightsOverlay onVisibilityChange={handleIntroVisibility} />
      <PitLaneNav
        activeSection={activeSection}
        bgMusicPlaying={bgMusic.playing}
        onToggleBgMusic={toggleBackgroundMusic}
        onOpenSponsorModal={handleOpenSponsorModal}
      />
      <TrackOverlay />

      <main>
        <HeroSection onOpenSponsorModal={handleOpenSponsorModal} />
        <div className="chk" />
        <ChampionshipSection />
        <TrackSelectorSection />
        <SponsorsSection />
        <WeekendTimelineSection />
        <PodiumSection />
        <GarageTeamSection />
        <FaqSection />
        <FinalGridSection />
      </main>

      <TeamRadio message={activeSection.radioMessage} introActive={introActive} />
      <SponsorModal isOpen={isSponsorModalOpen} onClose={handleCloseSponsorModal} />
    </>
  );
}
