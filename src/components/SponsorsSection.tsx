"use client";

import { memo, useState } from "react";
import { PREVIOUS_YEAR_SPONSORS, SPONSOR_TIERS } from "@/data/sponsers";

const GROUPED_TIERS = SPONSOR_TIERS.map((tier) => ({
  ...tier,
  sponsors: PREVIOUS_YEAR_SPONSORS.filter((s) => s.category === tier.category),
})).filter((tier) => tier.sponsors.length > 0);

export const SponsorsSection = memo(function SponsorsSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="sponsors" className="dk" data-cp="Previous Year Sponsors">
      <div className="in">
        <span className="tag m rv">Track Record · Our Partners</span>
        <h2 className="d rv section-h2 sponsors-h2">Previous Year Sponsors</h2>
        <p className="rv sponsors-sub">
          Fueling speed and empowering builders. Proudly backed by industry-leading organizations from DUHacks.
        </p>

        {GROUPED_TIERS.map((tier) => {
          const isSingleTitle = tier.category === "title" && tier.sponsors.length === 1;
          return (
            <div key={tier.category} className="sponsors-tier-block">
              <div className="rv sponsors-tier-head">
                <span className="m sponsors-tier-badge">{tier.badge}</span>
                <span className="m sponsors-tier-label">{tier.label}</span>
              </div>

              <div
                className={`sg rv sg-${tier.category}${isSingleTitle ? " sg-single" : ""}`}
              >
                {tier.sponsors.map((sponsor) => {
                  const imgFailed = failedImages[sponsor.name];
                  return (
                    <div key={sponsor.name} className="sg-card" title={sponsor.name}>
                      {sponsor.imgSrc && !imgFailed ? (
                        <div className="sg-logo-box">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={sponsor.imgSrc}
                            alt={`${sponsor.name} logo`}
                            className="sg-logo"
                            loading="lazy"
                            decoding="async"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [sponsor.name]: true,
                              }))
                            }
                          />
                        </div>
                      ) : null}
                      <span className="m sg-name">{sponsor.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
});
