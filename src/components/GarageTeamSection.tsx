"use client";

import Image from "next/image";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { CREW_CATEGORIES, GARAGE_CREW, TEAM_COLOR_MAP } from "@/data/raceData";

const CATEGORIES: string[] = (() => {
  const all = new Set<string>(CREW_CATEGORIES);
  GARAGE_CREW.forEach((member) => {
    if (member.category && member.category !== "Core Team") {
      all.add(member.category);
    }
    if (member.secondaryCategory) all.add(member.secondaryCategory);
    member.extraCategories?.forEach((cat) => all.add(cat));
  });
  return Array.from(all);
})();

const SORTED_CREW = [...GARAGE_CREW].sort((a, b) => {
  const orderA = Number(a.orderno ?? a.number);
  const orderB = Number(b.orderno ?? b.number);
  if (!Number.isNaN(orderA) && !Number.isNaN(orderB) && orderA !== orderB) {
    return orderA - orderB;
  }
  return String(a.orderno ?? a.number).localeCompare(
    String(b.orderno ?? b.number)
  );
});

export const GarageTeamSection = memo(function GarageTeamSection() {
  const [selectedCategory, setSelectedCategory] = useState(
    CATEGORIES[0] ?? ""
  );
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [scrollState, setScrollState] = useState({
    hasOverflow: false,
    canPrev: false,
    canNext: false,
  });

  const visibleCrew = SORTED_CREW.filter(
    (member) =>
      member.category === selectedCategory ||
      member.secondaryCategory === selectedCategory ||
      member.extraCategories?.includes(selectedCategory)
  );

  const updateScrollState = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const hasOverflow = maxScroll > 6;
    const canPrev = el.scrollLeft > 4;
    const canNext = el.scrollLeft < maxScroll - 4;
    setScrollState((prev) =>
      prev.hasOverflow === hasOverflow &&
      prev.canPrev === canPrev &&
      prev.canNext === canNext
        ? prev
        : { hasOverflow, canPrev, canNext }
    );
  }, []);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const raf = window.requestAnimationFrame(updateScrollState);
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    el.addEventListener("scroll", updateScrollState, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener("scroll", updateScrollState);
    };
  }, [selectedCategory, visibleCrew.length, updateScrollState]);

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="team" className="dk" data-cp="Meet The Grid">
      <div className="in">
        <span className="tag m rv">Checkpoint 06 — Meet the grid</span>
        <h2 className="d rv section-h2">Inside the garage</h2>

        <div className="fl" id="fl">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={selectedCategory === category ? "on" : undefined}
              onClick={() => {
                setSelectedCategory(category);
                if (carouselRef.current) {
                  carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
                }
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="tm-mobile-bar m">
          <span>
            {visibleCrew.length} {visibleCrew.length === 1 ? "MEMBER" : "MEMBERS"}
            {scrollState.hasOverflow ? " · SCROLL GARAGE" : ""}
          </span>
          {scrollState.hasOverflow ? (
            <div className="tm-mobile-nav">
              <button
                type="button"
                className="sk tm-nav-btn"
                aria-label="Scroll crew left"
                disabled={!scrollState.canPrev}
                onClick={() => scrollCarousel(-1)}
              >
                ←
              </button>
              <button
                type="button"
                className="sk tm-nav-btn"
                aria-label="Scroll crew right"
                disabled={!scrollState.canNext}
                onClick={() => scrollCarousel(1)}
              >
                →
              </button>
            </div>
          ) : null}
        </div>

        <div
          className="tm"
          id="tm"
          ref={carouselRef}
          data-many={visibleCrew.length > 5 ? "true" : "false"}
        >
          {visibleCrew.map((member, index) => {
            const functionalTeam = member.secondaryCategory || member.category;
            const displayCategory =
              selectedCategory === "Organizers"
                ? "Organizers"
                : member.category === "Core Team" && member.secondaryCategory
                  ? member.secondaryCategory
                  : member.category;
            const teamStyle = TEAM_COLOR_MAP[functionalTeam] || {
              color: "#E10600",
              lightCard: false,
            };
            const isLightCard = Boolean(teamStyle.lightCard);

            return (
              <article
                key={
                  member.id || `${member.firstName}-${member.lastName}-${index}`
                }
                className={`gc${isLightCard ? " w" : ""}`}
                style={{ "--tc": teamStyle.color } as React.CSSProperties}
                data-c={`${displayCategory} ${member.secondaryCategory || ""}`.trim()}
              >
                <span className="bay m">
                  Bay {member.number || String(index + 1).padStart(2, "0")} ·{" "}
                  {displayCategory}
                </span>
                <div className="pic">
                  {member.imageUrl ? (
                    <Image
                      src={member.imageUrl}
                      alt={`${member.firstName} ${member.lastName}`}
                      fill
                      sizes="(max-width: 480px) 78vw, (max-width: 820px) 300px, 260px"
                      className="pic-img"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <>
                      <svg viewBox="0 0 100 100" aria-hidden="true">
                        <circle cx="50" cy="34" r="19" />
                        <path d="M6 100C6 68 26 60 50 60s44 8 44 40z" />
                      </svg>
                      <span className="m">[Team photograph · 4:5]</span>
                    </>
                  )}
                </div>
                <b className="n">{member.number}</b>
                <div className="soc">
                  {member.instagram && member.instagram.startsWith("http") ? (
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.firstName} on Instagram`}
                    >
                      IG
                    </a>
                  ) : null}
                  {member.linkedin && member.linkedin.startsWith("http") ? (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.firstName} on LinkedIn`}
                    >
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                    </a>
                  ) : null}
                </div>
                <div className="nm">
                  <span className="m team-tag">{displayCategory}</span>
                  <div className="name-stack">
                    <span
                      className={`fn${member.firstName.length > 9 ? " fn-compact" : ""}`}
                    >
                      {member.firstName}
                    </span>
                    <span className="ln">{member.lastName}</span>
                  </div>
                  {member.position ? (
                    <span className="m pos">{member.position}</span>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
});
