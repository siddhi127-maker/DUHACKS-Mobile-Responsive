"use client";

import { memo, useEffect, useRef, useState } from "react";
import { TIMELINE_STAGES } from "@/data/raceData";

interface StageDetail {
  description: string;
  pace: string;
  tyre: string;
  drs: string;
}

const DEFAULT_STAGE_DETAIL: StageDetail = {
  description: "Circuit event milestone and team telemetry checkpoint.",
  pace: "ON TRACK",
  tyre: "MED (C3)",
  drs: "ACTIVE",
};

const STAGE_DETAILS: Record<string, StageDetail> = {
  Registration: {
    description:
      "Driver paddock check-in, team badge issuance & workstation telemetry allocation.",
    pace: "FORMATION",
    tyre: "MED (C3)",
    drs: "OFF",
  },
  "Opening ceremony": {
    description:
      "Pre-race briefing, track directives by GDG leads & circuit green flag announcement.",
    pace: "GRID WALK",
    tyre: "MED (C3)",
    drs: "STANDBY",
  },
  "Race start": {
    description:
      "Grid formation complete, 5 red lights extinguish & official 36hr hackathon launch.",
    pace: "LIGHTS OUT",
    tyre: "SOFT (C4)",
    drs: "ENABLED",
  },
  "Hacking begins": {
    description:
      "Pit wall engines full throttle, code repositories push live & first sprint begins.",
    pace: "MAX SPEED",
    tyre: "SOFT (C4)",
    drs: "ACTIVE",
  },
  "Pit stop & mentoring": {
    description:
      "Mid-race technical pit stop, expert mentor consultations & telemetry optimization.",
    pace: "BOX BOX",
    tyre: "HARD (C2)",
    drs: "STANDBY",
  },
  "Submission deadline": {
    description:
      "Pit lane entry closes, final project commits push to Devfolio & code freeze enforced.",
    pace: "IN LAP",
    tyre: "HARD (C2)",
    drs: "DISABLED",
  },
  "Judging rounds": {
    description:
      "Telemetry review, technical speed runs & jury evaluation across all sector tracks.",
    pace: "SCRUTINY",
    tyre: "INTERMEDIATE",
    drs: "STEWARDS",
  },
  "Grand finale": {
    description:
      "Top finalists take the main stage for sprint demonstrations and live Q&A with race stewards.",
    pace: "FAST LAP",
    tyre: "SOFT (C4)",
    drs: "UNRESTRICTED",
  },
  "Podium ceremony": {
    description:
      "Chequered flag drops, trophy presentation, ₹1,00,000+ prize pool awards & victory lap.",
    pace: "VICTORY",
    tyre: "PODIUM",
    drs: "CHEQUERED",
  },
};

interface ConnectorPoint {
  x: number;
  y: number;
}

export const WeekendTimelineSection = memo(function WeekendTimelineSection() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const [svgData, setSvgData] = useState<{
    width: number;
    height: number;
    pathD: string;
    points: ConnectorPoint[];
  }>({ width: 0, height: 0, pathD: "", points: [] });

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;

    let rafId = 0;

    const computePath = () => {
      rafId = 0;
      const boardRect = board.getBoundingClientRect();
      if (boardRect.width === 0 || boardRect.height === 0) return;

      const isMobile = window.innerWidth <= 820;
      const points: ConnectorPoint[] = [];

      TIMELINE_STAGES.forEach((_, idx) => {
        const card = cardRefs.current[idx];
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const isLeft = idx % 2 === 0;

        if (isMobile) {
          // Left pit-lane rail: visible node beside each card instead of hidden behind it
          points.push({
            x: 10,
            y: rect.top - boardRect.top + rect.height / 2,
          });
        } else {
          points.push({
            x: isLeft
              ? rect.right - boardRect.left
              : rect.left - boardRect.left,
            y: rect.top - boardRect.top + rect.height / 2,
          });
        }
      });

      if (points.length < 2) return;

      let pathD = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i];
        const b = points[i + 1];
        if (isMobile) {
          pathD += ` L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
        } else {
          const midX = (a.x + b.x) / 2;
          pathD += ` C ${midX.toFixed(1)} ${a.y.toFixed(1)}, ${midX.toFixed(1)} ${b.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
        }
      }

      setSvgData((prev) => {
        if (
          prev.width === boardRect.width &&
          prev.height === boardRect.height &&
          prev.pathD === pathD
        ) {
          return prev;
        }
        return {
          width: boardRect.width,
          height: boardRect.height,
          pathD,
          points,
        };
      });
    };

    const scheduleCompute = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computePath);
      }
    };

    computePath();
    const ro = new ResizeObserver(scheduleCompute);
    ro.observe(board);
    window.addEventListener("resize", scheduleCompute, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", scheduleCompute);
    };
  }, []);

  const activeStage = TIMELINE_STAGES[activeStageIdx] ?? TIMELINE_STAGES[0];

  return (
    <section
      id="weekend"
      className="timeline-section dk"
      data-cp="Race Weekend"
    >
      <div className="in">
        <div className="timeline-header">
          <div className="timeline-header-row">
            <div>
              <span className="tag m rv">Checkpoint 04 — Race weekend</span>
              <h2 className="d rv timeline-h2">Nine stages. One lap.</h2>
            </div>
            <div className="timeline-hud-badge m">
              <span className="timeline-hud-live">
                <span className="timeline-hud-dot" />
                CIRCUIT MAP
              </span>
              <span className="timeline-hud-sep">·</span>
              <span className="timeline-hud-active">
                STAGE {String(activeStageIdx + 1).padStart(2, "0")} / 09 ·{" "}
                {activeStage.name.toUpperCase()}
              </span>
            </div>
          </div>
          <div className="m timeline-subline">
            13 – 14 March 2027 · Dharmsinh Desai University · 36-Hour Endurance
            Schedule
          </div>
        </div>

        <div className="zz-board" ref={boardRef}>
          {svgData.pathD ? (
            <svg
              className="zz-track-svg"
              width={svgData.width}
              height={svgData.height}
              viewBox={`0 0 ${svgData.width} ${svgData.height}`}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="zzTrackGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#E10600" />
                  <stop offset="55%" stopColor="#E10600" />
                  <stop offset="100%" stopColor="#00D26A" />
                </linearGradient>
              </defs>
              <path
                d={svgData.pathD}
                fill="none"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d={svgData.pathD}
                fill="none"
                stroke="url(#zzTrackGrad)"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
              {svgData.points.map((pt, idx) => {
                const isActive = idx === activeStageIdx;
                const isLast = idx === TIMELINE_STAGES.length - 1;
                return (
                  <circle
                    key={idx}
                    cx={pt.x}
                    cy={pt.y}
                    r={isActive ? 6 : 4.5}
                    fill={isActive || isLast ? "#00D26A" : "#E10600"}
                    stroke="#0d0d12"
                    strokeWidth="2"
                  />
                );
              })}
            </svg>
          ) : null}

          <div className="zz-grid">
            {TIMELINE_STAGES.map((stage, index) => {
              const isLeft = index % 2 === 0;
              const isActive = index === activeStageIdx;
              const isExpanded = expandedIdx === index;
              const isLast = index === TIMELINE_STAGES.length - 1;
              const details = STAGE_DETAILS[stage.name] ?? DEFAULT_STAGE_DETAIL;
              const drsGreen =
                details.drs === "ACTIVE" ||
                details.drs === "ENABLED" ||
                details.drs === "CHEQUERED";

              const handleToggleStage = () => {
                setActiveStageIdx(index);
                setExpandedIdx((prev) => (prev === index ? null : index));
              };

              return (
                <div
                  key={stage.name}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  role="button"
                  aria-expanded={isExpanded}
                  aria-pressed={isActive}
                  className={`zz-box ${isLeft ? "zz-left" : "zz-right"} ${isActive ? "active" : ""} ${isExpanded ? "is-open" : ""} ${isLast ? "zz-finish" : ""}`}
                  style={{ "--zz-row": index + 1 } as React.CSSProperties}
                  onMouseEnter={() => setActiveStageIdx(index)}
                  onFocus={() => setActiveStageIdx(index)}
                  onClick={handleToggleStage}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleToggleStage();
                    }
                  }}
                  tabIndex={0}
                >
                  <div className="zz-box-top">
                    <div className="zz-box-id">
                      <span className="zz-num">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="zz-meta">
                        <span className="m zz-stage-tag">
                          {stage.stage} · {stage.date}
                        </span>
                        <h3 className="d zz-title">{stage.name}</h3>
                      </div>
                    </div>

                    <div className="zz-time-pill m">
                      <span className="zz-time-label">PIT TIME</span>
                      <span className="zz-time-val">{stage.time}</span>
                    </div>
                  </div>

                  <p className="zz-desc">{details.description}</p>

                  <div className="zz-foot m">
                    <div className="zz-telemetry-pills">
                      <span>
                        PACE <b>{details.pace}</b>
                      </span>
                      <span>
                        TYRE <b>{details.tyre}</b>
                      </span>
                      <span>
                        DRS{" "}
                        <b className={drsGreen ? "zz-drs-on" : undefined}>
                          {details.drs}
                        </b>
                      </span>
                    </div>

                    {isLast ? (
                      <div className="zz-finish-badge">
                        <span>PODIUM</span>
                        <span
                          className="chk zz-chk"
                          aria-label="Finish line chequered flag"
                        />
                      </div>
                    ) : (
                      <span className="zz-sector">S{(index % 3) + 1}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
});
