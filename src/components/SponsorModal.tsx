"use client";

import { memo, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xvkakddp";

const TIER_OPTIONS = [
  "Title Partner",
  "Gold Partner",
  "Silver Partner",
  "Bronze Partner",
  "In-Kind / API Partner",
  "Custom Partnership",
] as const;

interface SponsorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormState {
  name: string;
  organization: string;
  email: string;
  phone: string;
  tier: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  organization: "",
  email: "",
  phone: "",
  tier: TIER_OPTIONS[0],
  message: "",
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export const SponsorModal = memo(function SponsorModal({
  isOpen,
  onClose,
}: SponsorModalProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const firstInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleClose = () => {
    if (status === "submitting") return;
    onClose();
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setStatus("idle");
    setErrorMessage("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          organization: form.organization.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          tier: form.tier,
          message: form.message.trim(),
          _subject: `DUHacks 6.0 Sponsorship Inquiry — ${form.organization.trim()}`,
        }),
      });

      if (!response.ok) {
        let serverMessage = "Unable to transmit inquiry. Please try again.";
        try {
          const data = (await response.json()) as {
            error?: string;
            errors?: Array<{ message?: string }>;
          };
          if (data.errors?.length) {
            serverMessage = data.errors
              .map((err) => err.message)
              .filter(Boolean)
              .join(" ");
          } else if (data.error) {
            serverMessage = data.error;
          }
        } catch {
          // Keep default error message if response body is not JSON
        }
        setStatus("error");
        setErrorMessage(serverMessage);
        return;
      }

      setStatus("success");
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error while transmitting telemetry. Please check your connection and retry."
      );
    }
  };

  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      className="ps-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sponsor-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="ps-modal-card sponsor-modal-card">
        <div className="ps-modal-header">
          <div>
            <div className="m ps-modal-strip">
              <span style={{ color: "var(--r)" }}>PADDOCK PARTNERSHIP</span>
              <span className="ps-modal-dot">·</span>
              <span>DUHACKS 6.0</span>
              <span className="m sponsor-modal-badge">2027 SEASON</span>
            </div>
            <h2 id="sponsor-modal-title" className="d ps-modal-title">
              Sponsor DUHacks 6.0
            </h2>
          </div>
          <button
            type="button"
            className="ps-modal-close"
            onClick={handleClose}
            aria-label="Close sponsorship dialog"
          >
            ✕
          </button>
        </div>

        {status === "success" ? (
          <div className="ps-modal-body sponsor-modal-success">
            <div className="sponsor-success-chip m">
              <span className="sponsor-success-dot" />
              TELEMETRY RECEIVED · PIT WALL NOTIFIED
            </div>
            <h3 className="d sponsor-success-title">
              Thank you for fueling DUHacks 6.0
            </h3>
            <p className="ps-section-desc">
              Your sponsorship details have been transmitted to the GDG on Campus
              DDU partnerships team. We will review your inquiry and connect with
              you shortly with our sponsorship prospectus.
            </p>
            <div className="ps-modal-footer sponsor-modal-footer">
              <button
                type="button"
                className="btn sk"
                onClick={handleReset}
              >
                Send another inquiry
              </button>
              <button
                type="button"
                className="btn r"
                onClick={handleClose}
              >
                Back to grid
              </button>
            </div>
          </div>
        ) : (
          <form
            action={FORMSPREE_ENDPOINT}
            method="POST"
            onSubmit={handleSubmit}
            className="sponsor-form"
          >
            <div className="ps-modal-body">
              <p className="ps-section-desc">
                Partner with 500+ student builders, designers, and engineers at
                Dharmsinh Desai University. Share your details below and our
                sponsorship crew will reach out with the prospectus.
              </p>

              {status === "error" && errorMessage ? (
                <div className="sponsor-error-banner m" role="alert">
                  [!] {errorMessage}
                </div>
              ) : null}

              <div className="sponsor-form-grid">
                <label className="sponsor-field">
                  <span className="m sponsor-label">
                    Contact Name <em>*</em>
                  </span>
                  <input
                    ref={firstInputRef}
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Aarav Patel"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="sponsor-input"
                  />
                </label>

                <label className="sponsor-field">
                  <span className="m sponsor-label">
                    Organization / Company <em>*</em>
                  </span>
                  <input
                    type="text"
                    name="organization"
                    required
                    placeholder="e.g. Acme Cloud"
                    value={form.organization}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        organization: e.target.value,
                      }))
                    }
                    className="sponsor-input"
                  />
                </label>

                <label className="sponsor-field">
                  <span className="m sponsor-label">
                    Work Email <em>*</em>
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="partnerships@company.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="sponsor-input"
                  />
                </label>

                <label className="sponsor-field">
                  <span className="m sponsor-label">Phone / WhatsApp</span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    className="sponsor-input"
                  />
                </label>
              </div>

              <label className="sponsor-field">
                <span className="m sponsor-label">Sponsorship Tier Interest</span>
                <select
                  name="tier"
                  value={form.tier}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, tier: e.target.value }))
                  }
                  className="sponsor-input sponsor-select"
                >
                  {TIER_OPTIONS.map((tier) => (
                    <option key={tier} value={tier}>
                      {tier}
                    </option>
                  ))}
                </select>
              </label>

              <label className="sponsor-field">
                <span className="m sponsor-label">
                  Partnership Notes / Info <em>*</em>
                </span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell us about your sponsorship goals, API/track ideas, or questions..."
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="sponsor-input sponsor-textarea"
                />
              </label>
            </div>

            <div className="ps-modal-footer">
              <button
                type="button"
                className="btn sk"
                onClick={handleClose}
                disabled={status === "submitting"}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn r"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "Transmitting..." : "Send Info →"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
});
