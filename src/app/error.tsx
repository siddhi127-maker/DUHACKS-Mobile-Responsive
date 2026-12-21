"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log telemetry error
    console.error("Race control error telemetry:", error);
  }, [error]);

  return (
    <div className="error-track-page">
      <div className="kerb-strip" aria-hidden="true" />

      <main className="error-track-container">
        <div className="error-telemetry-badge" style={{ borderColor: "rgba(225, 6, 0, 0.4)", color: "var(--r)" }}>
          <span className="error-pulse-dot" style={{ background: "var(--r)" }} />
          <span className="m">RACE CONTROL // RED FLAG // MECHANICAL FAILURE</span>
        </div>

        <div className="error-hero-number d" style={{ color: "var(--r)" }}>
          <span>5</span>
          <span className="error-apex-zero" style={{ borderColor: "var(--r)" }}>0</span>
          <span>0</span>
        </div>

        <h1 className="error-main-title d">
          You&rsquo;re on an Unknown Track
        </h1>

        <p className="error-subtitle m">
          [CRITICAL TELEMETRY FAULT] &bull; ENGINE ANOMALY DETECTED
        </p>

        <div className="error-radio-box">
          <div className="error-radio-top">
            <span className="m radio-callsign">&#128225; PIT WALL &rarr; DRIVER RADIO</span>
            <span className="m radio-freq">SAFETY PROTOCOL // ERS SHUTDOWN</span>
          </div>
          <p className="error-radio-msg">
            &ldquo;We have lost sensor data on this track segment. Stop the car safely off the racing line or attempt an ECU reboot to re-enter the session.&rdquo;
          </p>
        </div>

        <div className="error-telemetry-grid">
          <div className="error-stat-card">
            <span className="m stat-label">DIAGNOSTIC STATUS</span>
            <span className="stat-value" style={{ color: "var(--r)" }}>TELEMETRY LOSS</span>
          </div>
          <div className="error-stat-card">
            <span className="m stat-label">ERROR DIGEST</span>
            <span className="stat-value" style={{ fontSize: "12px", fontFamily: "var(--font-mono)" }}>
              {error.digest ? `ID: ${error.digest.slice(0, 12)}` : "SYSTEM_FAULT"}
            </span>
          </div>
          <div className="error-stat-card">
            <span className="m stat-label">SAFETY FLAG</span>
            <span className="stat-value" style={{ color: "var(--r)" }}>DOUBLE RED</span>
          </div>
          <div className="error-stat-card">
            <span className="m stat-label">RECOMMENDED ACTION</span>
            <span className="stat-value" style={{ color: "var(--g)" }}>REBOOT ECU</span>
          </div>
        </div>

        <div className="error-actions">
          <button
            type="button"
            className="btn r"
            onClick={() => {
              reset();
            }}
          >
            &#8635; Reboot System &amp; Retry Lap
          </button>
          <Link
            href="/"
            className="btn o error-btn-outline"
          >
            &larr; Return to Pit Lane
          </Link>
        </div>
      </main>

      <div className="chk" aria-hidden="true" style={{ marginTop: "auto" }} />
    </div>
  );
}
