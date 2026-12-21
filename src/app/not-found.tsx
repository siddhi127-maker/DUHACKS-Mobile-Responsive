"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="error-track-page">
      {/* Top Kerb / Checkered Hazard Strip */}
      <div className="kerb-strip" aria-hidden="true" />

      <main className="error-track-container">
        {/* Race Control Telemetry Status */}
        <div className="error-telemetry-badge">
          <span className="error-pulse-dot" />
          <span className="m">RACE CONTROL // WARNING // BLACK &amp; WHITE FLAG</span>
        </div>

        {/* Large F1 Error Code */}
        <div className="error-hero-number d">
          <span>4</span>
          <span className="error-apex-zero">0</span>
          <span>4</span>
        </div>

        {/* Main Error Heading */}
        <h1 className="error-main-title d">
          You&rsquo;re on an Unknown Track
        </h1>

        <p className="error-subtitle m">
          [TRACK LIMITS EXCEEDED] &bull; SECTOR NOT FOUND ON RACING CALENDAR
        </p>

        {/* Off-Track Circuit Runoff Graphic */}
        <div className="error-circuit-visual" aria-hidden="true">
          <svg viewBox="0 0 400 120" className="error-track-svg" fill="none">
            {/* Run-off gravel area */}
            <path
              d="M20 60 C80 20, 140 100, 200 60 S320 20, 380 60"
              stroke="#222"
              strokeWidth="24"
              strokeLinecap="round"
            />
            {/* Racing Line (dashed) */}
            <path
              d="M20 60 C80 20, 140 100, 200 60"
              stroke="#555"
              strokeWidth="6"
              strokeDasharray="8 6"
              strokeLinecap="round"
            />
            {/* Off-Track Deviation Line (Red) */}
            <path
              d="M200 60 C240 40, 280 15, 340 20"
              stroke="var(--r)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="6 4"
            />
            {/* Deviation Indicator */}
            <circle cx="340" cy="20" r="10" fill="var(--r)" />
            <circle cx="340" cy="20" r="16" stroke="var(--r)" strokeWidth="2" strokeDasharray="4 4" className="error-beacon-pulse" />
            <text x="340" y="48" fill="var(--r)" fontFamily="var(--font-mono)" fontSize="10" textAnchor="middle" fontWeight="700">
              OFF-TRACK
            </text>
            <text x="80" y="90" fill="#666" fontFamily="var(--font-mono)" fontSize="9">
              TARMAC RACING LINE
            </text>
          </svg>
        </div>

        {/* Team Radio Warning Box */}
        <div className="error-radio-box">
          <div className="error-radio-top">
            <span className="m radio-callsign">&#128225; PIT WALL &rarr; DRIVER RADIO</span>
            <span className="m radio-freq">CHANNEL 06 // 466.850 MHz</span>
          </div>
          <p className="error-radio-msg">
            &ldquo;Box, box, box! You&rsquo;ve run wide past the track limits into the runoff gravel trap. 
            The circuit telemetry coordinates you requested do not exist on the Grand Prix map. Return to the pit lane immediately.&rdquo;
          </p>
        </div>

        {/* Telemetry Dashboard Data */}
        <div className="error-telemetry-grid">
          <div className="error-stat-card">
            <span className="m stat-label">INCIDENT STATUS</span>
            <span className="stat-value" style={{ color: "var(--r)" }}>OFF-TRACK (DNF)</span>
          </div>
          <div className="error-stat-card">
            <span className="m stat-label">SECTOR CODE</span>
            <span className="stat-value">SECTOR 404 // NULL</span>
          </div>
          <div className="error-stat-card">
            <span className="m stat-label">DELTA TIME</span>
            <span className="stat-value" style={{ color: "var(--f1-yellow, #FFB800)" }}>+99.999s</span>
          </div>
          <div className="error-stat-card">
            <span className="m stat-label">RECOVERY ADVICE</span>
            <span className="stat-value" style={{ color: "var(--g)" }}>BOX THIS LAP</span>
          </div>
        </div>

        {/* Navigation Action Buttons */}
        <div className="error-actions">
          <Link
            href="/"
            className="btn r"
          >
            &larr; Return to Pit Lane (Home Grid)
          </Link>
          <Link
            href="/#tracks"
            className="btn o error-btn-outline"
          >
            Explore Valid Circuits
          </Link>
        </div>
      </main>

      {/* Bottom Checkered Strip */}
      <div className="chk" aria-hidden="true" style={{ marginTop: "auto" }} />
    </div>
  );
}
