import { memo } from "react";

const TRACK_BOUNTIES = [
  {
    id: "design",
    title: "Best Design",
    prize: "TBA",
    featured: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: "innovation",
    title: "Best Innovation",
    prize: "TBA",
    featured: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
      </svg>
    ),
  },
  {
    id: "prototype",
    title: "Fastest Prototype",
    prize: "TBA",
    featured: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
      </svg>
    ),
  },
  {
    id: "swag",
    title: "Developer Swag & Credits",
    prize: "TBA",
    featured: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const SPECIAL_CATEGORIES = [
  {
    title: "Best Use of Open Source",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2z" />
      </svg>
    ),
  },
  {
    title: "Best Social Impact",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    title: "Most Creative Solution",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
      </svg>
    ),
  },
  {
    title: "People's Choice",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: "Best Startup Idea",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    ),
  },
];

export const PodiumSection = memo(function PodiumSection() {
  return (
    <section id="podium" className="rwd-section dk" data-cp="Rewards">
      <div className="rwd-bg-grid" aria-hidden="true" />
      <svg
        className="rwd-bg-flag"
        viewBox="0 0 440 220"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="rwdChecker" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform="skewY(-14) rotate(-8)">
            <rect width="44" height="44" fill="rgba(244,242,237,0.02)" />
            <rect width="22" height="22" fill="rgba(244,242,237,0.16)" />
            <rect x="22" y="22" width="22" height="22" fill="rgba(244,242,237,0.16)" />
          </pattern>
          <linearGradient id="rwdFlagFade" x1="0" y1="160" x2="360" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="45%" stopColor="white" stopOpacity="0.45" />
            <stop offset="100%" stopColor="white" stopOpacity="0.9" />
          </linearGradient>
          <mask id="rwdFlagMask">
            <rect width="440" height="220" fill="url(#rwdFlagFade)" />
          </mask>
        </defs>
        <path
          d="M40 165 C155 105, 255 45, 440 0 L440 185 C295 190, 175 205, 65 220 Z"
          fill="url(#rwdChecker)"
          mask="url(#rwdFlagMask)"
        />
      </svg>

      <div className="in rwd-in">
        {/* Top Header */}
        <div className="rwd-header rv">
          <span className="tag m">Checkpoint 05 — Podium &amp; Rewards</span>
          <h2 className="d rwd-title">Climb to P1</h2>
          <div className="rwd-tagline-row">
            <span className="m rwd-tagline">COMPETE. BUILD. WIN.</span>
            <span className="rwd-tagline-line" aria-hidden="true">
              <i />
            </span>
          </div>
          <p className="rwd-lead">
            Stand on the podium and take home exciting prizes, exclusive titles
            and special rewards!
          </p>
        </div>

        {/* Classic Rising Poll-Type Podium (P2 | P1 | P3) */}
        <div className="pod" id="pod">
          <div className="p2">
            <div className="d podium-rank podium-rank-p2">P2</div>
            <div className="podium-meta">
              <b>Second place</b>
              <div className="m">[TBA]</div>
            </div>
          </div>
          <div className="p1">
            <div className="podium-trophy">
              <svg
                width="70"
                height="70"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 20h8" />
              </svg>
            </div>
            <div className="podium-meta">
              <div className="d podium-rank podium-rank-p1">P1</div>
              <b>First place</b>
              <div className="m">[TBA]</div>
            </div>
          </div>
          <div className="p3">
            <div className="d podium-rank podium-rank-p3">P3</div>
            <div className="podium-meta">
              <b>Third place</b>
              <div className="m">[TBA]</div>
            </div>
          </div>
        </div>

        {/* Special Track Bounties Row */}
        <div className="rwd-bounties-row rv">
          <div className="rwd-bounties-intro">
            <div className="rwd-bounties-title-block">
              <span className="m rwd-bounties-eyebrow">TRACK BOUNTIES</span>
              <h3 className="d rwd-bounties-heading">
                Special Track <span>Bounties</span>
              </h3>
            </div>
            <div className="rwd-bounties-cta-block">
              <p>
                Showcase your skills on our themed tracks and win exclusive
                bounties.
              </p>
              <a href="#tracks" className="m rwd-view-tracks-btn">
                VIEW TRACKS →
              </a>
            </div>
          </div>

          <div className="rwd-bounty-cards">
            {TRACK_BOUNTIES.map((item) => (
              <div
                key={item.id}
                className={`rwd-bounty-card${item.featured ? " is-featured" : ""}`}
              >
                <div className="rwd-bounty-icon">{item.icon}</div>
                <div className="m rwd-bounty-name">{item.title}</div>
                <div className="d rwd-bounty-prize">{item.prize}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Special Category Awards Card */}
        <div className="rwd-categories-card rv">
          <div className="rwd-categories-head">
            <span className="m rwd-pill-red">
              <i />
              SPECIAL CATEGORY AWARDS
            </span>
            <span className="m rwd-categories-note">
              MORE CATEGORIES TO BE ANNOUNCED...
            </span>
          </div>

          <div className="rwd-categories-grid">
            {SPECIAL_CATEGORIES.map((cat) => (
              <div key={cat.title} className="rwd-category-item">
                <div className="rwd-category-icon">{cat.icon}</div>
                <div className="m rwd-category-title">{cat.title}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Ticker Bar */}
        <div className="rwd-bottom-bar rv">
          <div className="rwd-bottom-left">
            <span className="rwd-mini-flag" aria-hidden="true" />
            <span className="m">AND MANY MORE EXCITING REWARDS...</span>
          </div>
          <div className="m rwd-bottom-badge">
            {"/// STAY TUNED FOR MORE UPDATES!"}
          </div>
        </div>
      </div>
    </section>
  );
});
