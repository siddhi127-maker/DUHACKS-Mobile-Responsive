"use client";

import { memo, useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

const PILLARS = [
  { tag: "SPEED", label: "Rapid Prototyping" },
  { tag: "STRATEGY", label: "System Architecture" },
  { tag: "TEAMWORK", label: "Pit Crew Synergy" },
];

const PADDOCK_PHOTOS = [
  { src: "/paddock/paddock-01.jpg", alt: "DUHacks participants coding side-by-side at their laptops" },
  { src: "/paddock/paddock-02.jpg", alt: "DUHacks team collaborating during the build sprint" },
  { src: "/paddock/paddock-03.jpg", alt: "Hardware and robotics prototyping at the DUHacks paddock" },
  { src: "/paddock/paddock-04.jpg", alt: "DUHacks teams working inside the campus lab" },
  { src: "/paddock/paddock-05.jpg", alt: "DUHacks pit lane in full action" },
];

export const ChampionshipSection = memo(function ChampionshipSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % PADDOCK_PHOTOS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + PADDOCK_PHOTOS.length) % PADDOCK_PHOTOS.length);
  }, []);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % PADDOCK_PHOTOS.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [reducedMotion, paused]);

  return (
    <section id="champ" className="dk champ-section" data-cp="The Championship">
      <div className="in">
        <div className="champ-header rv">
          <div>
            <span className="tag m" style={{ marginBottom: "10px" }}>
              Checkpoint 02 — The Championship
            </span>
            <h2 className="d champ-title">
              Not just another hackathon. It’s a different kind of race.
            </h2>
          </div>
          <div className="champ-badge m">
            <span className="champ-badge-dot" />
            <span>GDG ON CAMPUS · DDU</span>
            <span className="champ-sep">·</span>
            <span className="champ-season">SEASON 06</span>
          </div>
        </div>

        <div className="champ-grid">
          <div className="champ-paddock rv">
            <div className="champ-paddock-bar m">
              <span className="champ-paddock-cam">
                <span className="champ-paddock-rec" />
                PADDOCK CAM // SECTOR 00
              </span>
              <span className="champ-circuit">DDU CIRCUIT</span>
            </div>

            <div
              className="ph champ-photo-frame"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              role="region"
              aria-roledescription="carousel"
              aria-label="DUHacks paddock photo slideshow"
            >
              {PADDOCK_PHOTOS.map((photo, idx) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  className={`champ-slide-img${idx === activeSlide ? " is-active" : ""}`}
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              ))}

              <div className="champ-photo-scrim" aria-hidden="true" />

              <div className="champ-slide-hud">
                <span className="m champ-slide-counter">
                  CAM {String(activeSlide + 1).padStart(2, "0")} / {String(PADDOCK_PHOTOS.length).padStart(2, "0")}
                </span>

                <div className="champ-slide-controls">
                  <div className="champ-slide-dots" role="tablist" aria-label="Choose paddock photo">
                    {PADDOCK_PHOTOS.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        role="tab"
                        aria-selected={idx === activeSlide}
                        aria-label={`View photo ${idx + 1}`}
                        className={`champ-slide-dot${idx === activeSlide ? " is-active" : ""}`}
                        onClick={() => setActiveSlide(idx)}
                      />
                    ))}
                  </div>
                  <div className="champ-slide-arrows">
                    <button
                      type="button"
                      className="champ-slide-btn"
                      onClick={prevSlide}
                      aria-label="Previous paddock photo"
                    >
                      &#8249;
                    </button>
                    <button
                      type="button"
                      className="champ-slide-btn"
                      onClick={nextSlide}
                      aria-label="Next paddock photo"
                    >
                      &#8250;
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="champ-paddock-foot m">
              <span>FORMAT: IN-PERSON</span>
              <span>GRID: COLLEGIATE</span>
              <span className="champ-lights-out">LIGHTS OUT: MAR 2027</span>
            </div>
          </div>

          <div className="champ-copy-card rv">
            <p className="champ-desc">
              DUHacks 6.0 is a flagship hackathon organized by GDG on Campus, DDU,
              bringing together developers, designers, and innovators to solve
              real-world challenges through technology. Inspired by Formula 1,
              the event celebrates speed, strategy, teamwork, and innovation. It
              provides a platform for participants to transform ideas into
              impactful solutions, connect with industry experts, and showcase
              their technical potential. Beyond competition, DUHacks fosters
              collaboration, creativity, and meaningful technological
              advancement.
            </p>

            <div className="champ-pillars">
              {PILLARS.map((pillar) => (
                <div key={pillar.tag} className="champ-pillar">
                  <span className="m champ-pillar-tag">{pillar.tag}</span>
                  <span className="champ-pillar-label">{pillar.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
