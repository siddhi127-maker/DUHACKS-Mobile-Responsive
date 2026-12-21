"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import { ProblemStatement, TRACK_CATEGORIES, TrackCategory } from "@/data/tracks";
import { useReducedMotion } from "@/lib/useReducedMotion";

export const TrackSelectorSection = memo(function TrackSelectorSection() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [selectedTurnIndex, setSelectedTurnIndex] = useState(0);
  const [turnPoints, setTurnPoints] = useState<{ x: number; y: number }[]>([]);
  const [pathLength, setPathLength] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const copyTimerRef = useRef<number | null>(null);
  const pointsCacheRef = useRef<
    Record<string, { len: number; pts: { x: number; y: number }[] }>
  >({});

  const category: TrackCategory =
    TRACK_CATEGORIES[activeCategoryIndex] || TRACK_CATEGORIES[0];
  const problemStatements = category.problemStatements;
  const currentPS: ProblemStatement =
    problemStatements[selectedTurnIndex] || problemStatements[0];

  // Observe section visibility to pause off-screen SVG animations & scope keyboard nav
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Measure or load cached coordinates of turns along the SVG path
  useEffect(() => {
    const cached = pointsCacheRef.current[category.id];
    if (cached) {
      setPathLength(cached.len);
      setTurnPoints(cached.pts);
      return;
    }

    const raf = window.requestAnimationFrame(() => {
      const pe = pathRef.current;
      if (!pe) return;

      const len = pe.getTotalLength();
      const pts = category.problemStatements.map((ps) => {
        const fraction = ps.turnFraction ?? 0.1;
        const p = pe.getPointAtLength(fraction * len);
        return { x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 };
      });

      pointsCacheRef.current[category.id] = { len, pts };
      setPathLength(len);
      setTurnPoints(pts);
    });

    return () => window.cancelAnimationFrame(raf);
  }, [category]);

  const nextTurn = useCallback(() => {
    setSelectedTurnIndex((prev) => (prev + 1) % problemStatements.length);
  }, [problemStatements.length]);

  const prevTurn = useCallback(() => {
    setSelectedTurnIndex(
      (prev) => (prev - 1 + problemStatements.length) % problemStatements.length
    );
  }, [problemStatements.length]);

  const selectCategory = (nextIndex: number) => {
    const normalized =
      (nextIndex + TRACK_CATEGORIES.length) % TRACK_CATEGORIES.length;
    setActiveCategoryIndex(normalized);
    setSelectedTurnIndex(0);
  };

  // Keyboard navigation & body scroll lock for modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen) {
        if (e.key === "Escape") {
          setIsModalOpen(false);
        }
        return;
      }

      if (!isInView) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowLeft") {
        prevTurn();
      } else if (e.key === "ArrowRight") {
        nextTurn();
      }
    };

    const prevOverflow = document.body.style.overflow;
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      if (isModalOpen) {
        document.body.style.overflow = prevOverflow;
      }
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isModalOpen, isInView, nextTurn, prevTurn]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyTitle = async () => {
    if (!currentPS) return;
    const textToCopy = `DUHacks 6.0: ${category.name} — Turn ${currentPS.turnNumber}: ${currentPS.title}`;
    try {
      await navigator.clipboard?.writeText(textToCopy);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (insecure context or denied permission)
    }
  };

  const animateActive = !reducedMotion && isInView && !isModalOpen;

  return (
    <section
      id="tracks"
      className="dk"
      ref={sectionRef}
      data-cp="Choose Your Track"
      data-active-anim={animateActive ? "true" : "false"}
    >
      <div className="in">
        <span className="tag m rv">Checkpoint 03 — Choose your track</span>
        <h2 className="d rv section-h2">Pick your circuit</h2>

        {/* Category Tabs: Horizontal snap strip on mobile, clean wrap on desktop */}
        <div className="sel" id="sel" role="tablist" aria-label="Hackathon track categories">
          {TRACK_CATEGORIES.map((cat, index) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={index === activeCategoryIndex}
              className={index === activeCategoryIndex ? "on" : undefined}
              onClick={() => selectCategory(index)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Main Track & Problem Statement Panel */}
        <div
          className="pn"
          id="pn"
          style={{ "--ac": category.accent } as React.CSSProperties}
        >
          <div className="d pn-track-num" aria-hidden="true">
            {category.id}
          </div>

          {/* Left Column: Circuit Map SVG */}
          <div
            className="tv"
            onTouchStart={(e) => {
              const t = e.touches[0];
              touchStartRef.current = { x: t.clientX, y: t.clientY };
            }}
            onTouchEnd={(e) => {
              const t = e.changedTouches[0];
              const dx = t.clientX - touchStartRef.current.x;
              const dy = t.clientY - touchStartRef.current.y;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                if (dx < 0) nextTurn();
                else prevTurn();
              }
            }}
          >
            <svg
              viewBox="0 0 420 220"
              role="img"
              aria-label={`Circuit map for ${category.name}, highlighting Turn ${currentPS.turnNumber}`}
            >
              <path
                ref={pathRef}
                className="dw"
                d={category.path}
                fill="none"
                stroke={category.accent}
                strokeWidth="14"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={
                  pathLength
                    ? ({ "--len": pathLength } as React.CSSProperties)
                    : undefined
                }
              />

              <path
                d={category.path}
                fill="none"
                stroke="#111"
                strokeWidth="3.2"
                strokeDasharray="6 7"
                strokeLinecap="round"
              />

              <g id="tg">
                {turnPoints.map((pt, idx) => {
                  const isSelected = idx === selectedTurnIndex;
                  const ps = problemStatements[idx];
                  return (
                    <g
                      key={idx}
                      className="tg"
                      tabIndex={0}
                      role="button"
                      aria-label={`Select Turn ${idx + 1}: ${ps?.title || ""}`}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedTurnIndex(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedTurnIndex(idx);
                        }
                      }}
                    >
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={28}
                        fill="transparent"
                        style={{ pointerEvents: "all" }}
                      />

                      {isSelected ? (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={21}
                          fill="none"
                          stroke={category.accent}
                          strokeWidth="2"
                          className={animateActive ? "turn-aura-ring" : undefined}
                          style={{ opacity: 0.85 }}
                        />
                      ) : null}

                      <circle
                        className="node-core"
                        cx={pt.x}
                        cy={pt.y}
                        r={isSelected ? 16 : 12}
                        fill="#111"
                        stroke={isSelected ? "#fff" : category.accent}
                        strokeWidth={isSelected ? 3.5 : 2.5}
                      />

                      <text
                        x={pt.x}
                        y={pt.y + (isSelected ? 4 : 3)}
                        textAnchor="middle"
                        fontFamily="var(--font-mono), JetBrains Mono, monospace"
                        fontSize={isSelected ? "11" : "9.5"}
                        fontWeight={isSelected ? "800" : "700"}
                        fill="#fff"
                      >
                        T{idx + 1}
                      </text>
                    </g>
                  );
                })}
              </g>

              {animateActive ? (
                <g className="circuit-beacon">
                  <animateMotion
                    dur="6s"
                    repeatCount="indefinite"
                    path={category.path}
                  />
                  <circle r="8" fill="#fff" opacity="0.25" />
                  <circle r="4.5" fill="#fff" stroke="#111" strokeWidth="1.5" />
                </g>
              ) : null}
            </svg>
          </div>

          {/* Right Column: Problem Statement Detail Card */}
          <div className="pn-card-content">
            <div className="pn-card-body">
              <div className="pn-meta-row">
                <span className="m pn-turn-counter">
                  TURN T{currentPS.turnNumber} / 0{problemStatements.length}
                </span>
                <span
                  className={`m pn-diff-badge diff-${currentPS.difficulty.toLowerCase()}`}
                >
                  {currentPS.difficulty.toUpperCase()}
                </span>
              </div>

              <h3 className="d pn-ps-title">{currentPS.title}</h3>
              <p className="pn-ps-desc">{currentPS.shortDescription}</p>

              <div className="pn-tech-tags">
                {currentPS.tags.map((tag) => (
                  <span key={tag} className="m pn-tag-pill">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="m pn-turn-meta" style={{ color: category.accent }}>
                Category: {category.name} · Turn T{currentPS.turnNumber} Telemetry
              </div>
            </div>

            <div className="pn-actions">
              <button
                type="button"
                className="btn r"
                onClick={() => setIsModalOpen(true)}
              >
                Explore track
              </button>
              <div className="pn-nav-controls">
                <button
                  type="button"
                  className="sk"
                  id="pv"
                  aria-label="Previous problem statement turn"
                  onClick={prevTurn}
                  title="Previous turn"
                >
                  ←
                </button>
                <span className="m pn-turn-nav-label">
                  T{currentPS.turnNumber}
                </span>
                <button
                  type="button"
                  className="sk"
                  id="nx"
                  aria-label="Next problem statement turn"
                  onClick={nextTurn}
                  title="Next turn"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Problem Statement Detail Modal Dialog */}
      {isModalOpen ? (
        <div
          className="ps-modal-backdrop"
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ps-modal-title"
        >
          <div
            className="ps-modal-card"
            style={{ "--modal-accent": category.accent } as React.CSSProperties}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ps-modal-header">
              <div>
                <div className="m ps-modal-strip">
                  <span style={{ color: category.accent }}>
                    {category.name.toUpperCase()}
                  </span>
                  <span className="ps-modal-dot">·</span>
                  <span>TURN T{currentPS.turnNumber}</span>
                  <span
                    className={`m pn-diff-badge diff-${currentPS.difficulty.toLowerCase()}`}
                  >
                    {currentPS.difficulty.toUpperCase()}
                  </span>
                </div>
                <h2 id="ps-modal-title" className="d ps-modal-title">
                  {currentPS.title}
                </h2>
              </div>
              <button
                type="button"
                className="ps-modal-close"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close dialog"
              >
                ✕
              </button>
            </div>

            <div className="ps-modal-body">
              <div className="ps-modal-section">
                <h4 className="m ps-section-heading" style={{ color: category.accent }}>
                  01 // CHALLENGE BRIEF &amp; MISSION
                </h4>
                <p className="ps-section-desc">{currentPS.fullDescription}</p>
              </div>

              <div className="ps-modal-section">
                <h4 className="m ps-section-heading" style={{ color: category.accent }}>
                  02 // REQUIRED DELIVERABLES
                </h4>
                <ul className="ps-deliverables-list">
                  {currentPS.deliverables.map((item, idx) => (
                    <li key={idx} className="ps-deliverable-item">
                      <span className="m ps-check-mark">[✓]</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="ps-modal-section">
                <h4 className="m ps-section-heading" style={{ color: category.accent }}>
                  03 // TELEMETRY EVALUATION MATRIX
                </h4>
                <div className="ps-criteria-grid">
                  {currentPS.evaluationCriteria.map((crit, idx) => (
                    <div key={idx} className="ps-criterion-card">
                      <div
                        className="d ps-criterion-weight"
                        style={{ color: category.accent }}
                      >
                        {crit.weight}
                      </div>
                      <div className="ps-criterion-title">{crit.title}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="ps-modal-section">
                <h4 className="m ps-section-heading" style={{ color: category.accent }}>
                  04 // RECOMMENDED TECH STACK &amp; TOOLS
                </h4>
                <div className="ps-modal-tags">
                  {currentPS.tags.map((tag) => (
                    <span key={tag} className="m pn-tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="ps-modal-footer">
              <button
                type="button"
                className="btn sk ps-copy-btn"
                onClick={handleCopyTitle}
              >
                {copied ? "COPIED TO CLIPBOARD ✓" : "COPY BRIEF TITLE"}
              </button>
              <button
                type="button"
                className="btn r"
                onClick={() => setIsModalOpen(false)}
              >
                CLOSE TELEMETRY BRIEF
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
});
