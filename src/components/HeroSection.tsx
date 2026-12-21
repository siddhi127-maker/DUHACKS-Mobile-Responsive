"use client";

import { memo, useEffect, useLayoutEffect, useRef } from "react";
import { useCountdown } from "@/lib/useCountdown";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const COUNTDOWN_LABELS = ["Days", "Hrs", "Min", "Sec"];

interface WheelConfig {
  id: string;
  cx: number;
  cy: number;
  scale: number;
}

const WHEELS: WheelConfig[] = [
  { id: "rear", cx: 175, cy: 273, scale: 1 },
  { id: "front", cx: 625, cy: 275, scale: 0.955 },
];

const RIM_SPOKE_ANGLES = Array.from({ length: 10 }, (_, idx) => idx * 36);

const F1Wheel = memo(function F1Wheel({ cx, cy, scale }: WheelConfig) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {/* Rubber tire carcass */}
      <circle r="45" fill="url(#f1-tire-grad)" />
      <circle r="44.2" fill="none" stroke="#2c2c32" strokeWidth="1.2" />
      <circle r="28" fill="#09090b" />

      {/* Stationary ventilated brake disc & caliper */}
      <circle r="21" fill="#232329" stroke="#3e3e46" strokeWidth="1.2" />
      <circle r="15.5" fill="none" stroke="#141418" strokeWidth="1.5" strokeDasharray="2 3" />
      <path
        d="M-19 -11 C-24 -4 -24 4 -19 11 L-12 9 C-16 3 -16 -3 -12 -9 Z"
        fill="#E10600"
        stroke="#7a0200"
        strokeWidth="0.8"
      />

      {/* Spinning aero rim, spokes & Pirelli-style compound sidewall arcs */}
      <g className="wheel-rim">
        <circle r="43" fill="transparent" />
        <circle
          r="39"
          fill="none"
          stroke="#27272c"
          strokeWidth="1"
          strokeDasharray="18 22"
        />
        <circle
          r="34"
          fill="none"
          stroke="#E10600"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="44 16 10 16 44 16 10 16"
          opacity="0.92"
        />
        <circle r="25.5" fill="#131317" fillOpacity="0.72" stroke="#52525b" strokeWidth="1.8" />
        {RIM_SPOKE_ANGLES.map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path
              d="M-1.8 -8 L-3.2 -24.5 L0.8 -24.5 L2.2 -8 Z"
              fill="url(#f1-rim-spoke)"
            />
          </g>
        ))}
        <circle r="10.5" fill="#18181d" stroke="#3f3f46" strokeWidth="1" />
        <circle r="6.5" fill="#27272f" stroke="#E10600" strokeWidth="2" />
        <circle r="2.6" fill="#d4d4d8" />
      </g>
    </g>
  );
});

const HeroCarSvg = memo(function HeroCarSvg() {
  return (
    <svg
      viewBox="0 175 800 150"
      role="img"
      aria-label="DUHacks 6.0 Formula 1 car accelerating across the grid"
    >
      <defs>
        <linearGradient id="f1-ground-shadow" x1="0" y1="314" x2="0" y2="324" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </linearGradient>

        {/* Aero wake trails */}
        <linearGradient id="f1-wake-grey" x1="0" y1="0" x2="340" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#858585" stopOpacity="0" />
          <stop offset="65%" stopColor="#858585" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#858585" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="f1-wake-red" x1="0" y1="0" x2="290" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E10600" stopOpacity="0" />
          <stop offset="70%" stopColor="#E10600" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#E10600" stopOpacity="0" />
        </linearGradient>

        {/* Metallic Scuderia red & sculpted bodywork */}
        <linearGradient id="f1-body-grad" x1="0" y1="196" x2="0" y2="306" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff3b2f" />
          <stop offset="28%" stopColor="#E10600" />
          <stop offset="74%" stopColor="#990400" />
          <stop offset="100%" stopColor="#4a0000" />
        </linearGradient>
        <linearGradient id="f1-sidepod-grad" x1="250" y1="238" x2="495" y2="302" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#800300" />
          <stop offset="35%" stopColor="#d10600" />
          <stop offset="70%" stopColor="#ff2e22" />
          <stop offset="100%" stopColor="#b00500" />
        </linearGradient>
        <linearGradient id="f1-undercut-grad" x1="0" y1="274" x2="0" y2="306" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b0000" />
          <stop offset="60%" stopColor="#140406" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
        <linearGradient id="f1-nose-highlight" x1="470" y1="224" x2="746" y2="294" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#ffd4d1" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
        </linearGradient>

        {/* Carbon fiber & metallic trim */}
        <linearGradient id="f1-carbon-grad" x1="0" y1="192" x2="0" y2="314" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2c2c32" />
          <stop offset="45%" stopColor="#17171b" />
          <stop offset="100%" stopColor="#0b0b0d" />
        </linearGradient>
        <pattern id="f1-carbon-weave" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#151519" />
          <path d="M0 3L3 0L6 3L3 6Z" fill="#1f1f25" opacity="0.7" />
        </pattern>

        {/* Driver helmet & iridescent visor */}
        <radialGradient id="f1-helmet-grad" cx="40%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#e8e5de" />
          <stop offset="100%" stopColor="#9c9991" />
        </radialGradient>
        <linearGradient id="f1-visor-grad" x1="410" y1="212" x2="425" y2="222" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16161a" />
          <stop offset="45%" stopColor="#ff6a1a" />
          <stop offset="75%" stopColor="#ffd166" />
          <stop offset="100%" stopColor="#111114" />
        </linearGradient>

        {/* Tires & spokes */}
        <radialGradient id="f1-tire-grad" cx="50%" cy="46%" r="52%">
          <stop offset="56%" stopColor="#0a0a0c" />
          <stop offset="76%" stopColor="#1b1b20" />
          <stop offset="92%" stopColor="#25252b" />
          <stop offset="100%" stopColor="#0f0f12" />
        </radialGradient>
        <linearGradient id="f1-rim-spoke" x1="0" y1="-25" x2="0" y2="-8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a1a1aa" />
          <stop offset="55%" stopColor="#52525b" />
          <stop offset="100%" stopColor="#27272a" />
        </linearGradient>
      </defs>

      {/* Aerodynamic slipstream lines */}
      <g>
        <path d="M0 198 H330" stroke="url(#f1-wake-grey)" strokeWidth="1.4" />
        <path d="M18 214 H280" stroke="url(#f1-wake-red)" strokeWidth="1.8" />
        <path d="M0 242 H240" stroke="url(#f1-wake-grey)" strokeWidth="1" />
        <path d="M24 274 H195" stroke="url(#f1-wake-red)" strokeWidth="1.2" />
        <path d="M0 300 H260" stroke="url(#f1-wake-grey)" strokeWidth="1.5" />
      </g>

      {/* Ground-effect Formula 1 car */}
      <g>
        <path d="M68 315 L756 315 L744 322 L60 322 Z" fill="url(#f1-ground-shadow)" />
        <ellipse cx="175" cy="318" rx="44" ry="4" fill="#000" opacity="0.85" />
        <ellipse cx="625" cy="318" rx="42" ry="4" fill="#000" opacity="0.85" />

        {/* Rear Venturi diffuser & crash structure */}
        <path
          d="M78 286 L138 278 L145 312 L72 312 C69 304 71 293 78 286 Z"
          fill="url(#f1-carbon-weave)"
          stroke="#2b2b32"
          strokeWidth="0.9"
        />
        <path d="M90 293 V312 M106 289 V312 M122 285 V312" stroke="#2f2f36" strokeWidth="1" />
        <path d="M56 274 L136 266 L136 286 L60 286 Z" fill="#141418" />
        <rect x="52" y="272" width="11" height="16" rx="3" fill="#E10600" opacity="0.35" />
        <rect x="55" y="274" width="4.5" height="12" rx="1.2" fill="#ff2a1f" />

        {/* Rear suspension wishbones & pushrod */}
        <g stroke="#2a2a30" strokeWidth="2.4" strokeLinecap="round">
          <path d="M138 263 L175 268" />
          <path d="M210 264 L175 268" />
          <path d="M136 288 L175 280" />
          <path d="M214 287 L175 280" />
          <path d="M196 256 L175 273" stroke="#3c3c44" strokeWidth="2" />
        </g>

        {/* Carbon-fiber ground-effect floor & venturi edge */}
        <path
          d="M134 298 L530 296 L548 308 L548 313 L132 313 Z"
          fill="url(#f1-carbon-weave)"
          stroke="#292930"
          strokeWidth="0.9"
        />
        <path
          d="M228 304 L468 303 L478 309 L224 310 Z"
          fill="#222228"
          stroke="#3a3a44"
          strokeWidth="0.7"
        />
        <path d="M236 308.5 L466 307.8" stroke="#00D26A" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />

        {/* Venturi tunnel inlet & bargeboard fences ahead of sidepod */}
        <path
          d="M494 272 L536 278 L544 310 L488 310 Z"
          fill="url(#f1-carbon-grad)"
          stroke="#32323a"
          strokeWidth="0.9"
        />
        <path d="M510 278 L514 309 M524 280 L528 309" stroke="#2d2d35" strokeWidth="1.2" />

        {/* Rear wing swan-neck pylon, mainplane & DRS flap */}
        <path d="M108 206 C116 226 126 246 134 266 L146 266 C137 244 127 224 119 204 Z" fill="#17171c" />
        <path
          d="M62 222 C86 225 108 221 128 212 L132 220 C110 230 86 234 60 230 Z"
          fill="url(#f1-carbon-grad)"
        />
        <path
          d="M52 200 C78 203 102 201 124 194 L127 203 C104 211 78 213 50 208 Z"
          fill="#E10600"
        />
        <rect x="106" y="194" width="17" height="8" rx="1.5" fill="#111114" />

        {/* Sculpted Rear Wing Endplate */}
        <path
          d="M48 197 C72 196 98 195 120 193 C124 206 122 226 115 242 C107 258 91 266 70 266 L52 266 C47 248 46 218 48 197 Z"
          fill="url(#f1-carbon-grad)"
          stroke="#52525b"
          strokeWidth="1.1"
        />
        <path d="M53 203 C75 202 98 201 116 199" stroke="#E10600" strokeWidth="2.4" fill="none" />
        <path d="M55 248 H94 M56 254 H86" stroke="#3f3f46" strokeWidth="1.4" />

        {/* Monocoque, Engine Cover, Shark Fin & Nose Cone */}
        <path
          d="M132 266 C172 256 202 246 226 234 C264 214 304 200 342 198 L374 199 C394 201 410 218 426 224 L484 224 C554 234 646 260 744 291 C749 293 749 298 742 300 L608 292 L530 298 L134 298 Z"
          fill="url(#f1-body-grad)"
        />

        {/* Carbon-black Shark Fin & Overhead Airbox */}
        <path
          d="M196 250 C238 228 286 202 342 198 L342 226 C292 230 242 248 196 262 Z"
          fill="url(#f1-carbon-grad)"
        />
        <path
          d="M214 242 C252 224 294 205 342 200"
          stroke="#E10600"
          strokeWidth="2"
          fill="none"
        />
        <path d="M353 185 H363 V198 H353 Z" fill="#18181d" />
        <rect x="344" y="182" width="26" height="4" rx="1.5" fill="#232329" />
        <circle cx="346" cy="184" r="1.4" fill="#ffd166" />
        <circle cx="368" cy="184" r="1.4" fill="#E10600" />
        <path d="M348 203 L370 204 L366 218 L346 217 Z" fill="#09090b" stroke="#36363f" strokeWidth="0.9" />

        {/* Cockpit tub, Driver Helmet & Halo */}
        <path d="M374 214 L434 222 L434 234 L372 232 Z" fill="#0c0c0f" />
        <path d="M376 213 C386 211 394 213 398 218 L398 227 L375 226 Z" fill="#1c1c21" />
        <g>
          <path
            d="M396 225 C395 215 400 208 409 208 C417 208 422 213 422 221 L421 226 L396 226 Z"
            fill="url(#f1-helmet-grad)"
          />
          <path d="M395 212 L401 208 L413 209" stroke="#E10600" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path
            d="M409 213 L421.8 214.8 C422.4 217.6 422 220.4 420.6 221.8 L408 220.5 Z"
            fill="url(#f1-visor-grad)"
          />
          <path d="M412 215 L419 216" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="0.9" strokeLinecap="round" />
        </g>
        <path
          d="M376 225 C382 210 398 200 422 201 C444 202 464 212 478 225 L470 227 C457 216 440 208 421 207 C401 206 388 214 383 227 Z"
          fill="url(#f1-carbon-grad)"
          stroke="#3a3a42"
          strokeWidth="0.8"
        />
        <path
          d="M385 212 C398 202 422 200 444 205"
          stroke="#71717a"
          strokeOpacity="0.55"
          strokeWidth="1"
          fill="none"
        />
        <path d="M454 224 L470 220 L472 226 L456 229 Z" fill="#18181d" stroke="#3f3f46" strokeWidth="0.7" />

        {/* Sculpted Sidepod with downwash undercut */}
        <path
          d="M224 274 C264 252 332 238 410 237 C450 237 482 239 500 242 C498 256 496 270 492 282 C432 292 316 296 224 294 Z"
          fill="url(#f1-sidepod-grad)"
        />
        <path
          d="M490 242 C498 242 503 245 502 254 C501 264 497 272 490 274 L483 272 C487 262 488 251 486 243 Z"
          fill="#09090b"
          stroke="#3a3a42"
          strokeWidth="0.9"
        />
        <path
          d="M226 286 C305 289 415 288 492 273 L494 297 L222 299 Z"
          fill="url(#f1-undercut-grad)"
        />
        <path
          d="M306 246 L313 240 M318 245 L325 239 M330 244 L337 238 M342 244 L349 238 M354 244 L361 238"
          stroke="#2a0202"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Livery pin-stripes, nose highlight & race number */}
        <path
          d="M482 225 C552 235 644 261 741 292"
          stroke="url(#f1-nose-highlight)"
          strokeWidth="1.6"
          fill="none"
        />
        <path
          d="M238 272 C320 264 416 254 484 252"
          stroke="#F4F2ED"
          strokeOpacity="0.85"
          strokeWidth="1.6"
          fill="none"
        />
        <path d="M518 265 L736 295" stroke="#111114" strokeOpacity="0.55" strokeWidth="2.2" fill="none" />
        <text
          x="278"
          y="272"
          transform="skewX(-14) translate(66 0)"
          fontFamily="var(--font-display), Big Shoulders Display, sans-serif"
          fontWeight="900"
          fontSize="30"
          letterSpacing="1"
          fill="#F4F2ED"
        >
          06
        </text>

        {/* Front suspension wishbones */}
        <g stroke="#2a2a30" strokeWidth="2.2" strokeLinecap="round">
          <path d="M572 256 L625 268" />
          <path d="M652 265 L625 268" />
          <path d="M570 286 L625 282" />
          <path d="M655 285 L625 282" />
          <path d="M588 252 L625 275" stroke="#3c3c44" strokeWidth="1.9" />
        </g>

        {/* Multi-element Front Wing & curved endplate */}
        <path d="M666 307 L764 303 L762 311 L666 313 Z" fill="url(#f1-carbon-grad)" />
        <path d="M672 300 L758 296 L756 302 L672 305 Z" fill="#1e1e24" />
        <path d="M676 293 L749 290 L747 295 L676 298 Z" fill="#E10600" />
        <path d="M680 287 L732 285 L730 289 L680 292 Z" fill="#23232a" />
        <path
          d="M679 281 C705 280 735 287 758 303 L760 312 L677 313 C674 302 675 289 679 281 Z"
          fill="url(#f1-carbon-grad)"
          stroke="#52525b"
          strokeWidth="1"
        />
        <path
          d="M681 283 C705 283 732 289 754 303"
          stroke="#E10600"
          strokeWidth="2"
          fill="none"
        />

        {/* 18-inch wheels with spinning aero rims */}
        {WHEELS.map((wheel) => (
          <F1Wheel key={wheel.id} {...wheel} />
        ))}
      </g>
    </svg>
  );
});

const HeroCountdown = memo(function HeroCountdown() {
  const countdown = useCountdown();

  return (
    <div className="cd" id="cd" aria-label="Countdown to lights out">
      {countdown.map((val, idx) => (
        <div key={COUNTDOWN_LABELS[idx]}>
          <b>{val}</b>
          <span className="m">{COUNTDOWN_LABELS[idx]}</span>
        </div>
      ))}
    </div>
  );
});

interface HeroSectionProps {
  onOpenSponsorModal: () => void;
}

export const HeroSection = memo(function HeroSection({
  onOpenSponsorModal,
}: HeroSectionProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const titleBrandRef = useRef<HTMLSpanElement | null>(null);
  const titleVerRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLDivElement | null>(null);
  const speedRef = useRef<HTMLSpanElement | null>(null);
  const gearRef = useRef<HTMLSpanElement | null>(null);
  const throttleRef = useRef<HTMLSpanElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const title = titleRef.current;
    const titleBrand = titleBrandRef.current;
    const titleVer = titleVerRef.current;
    const timer = timerRef.current;
    if (!track || !stage || !title || !titleBrand || !titleVer || !timer) return;

    const content = stage.querySelector<HTMLElement>(".hero-content-stage");
    const syncFlowLayout = () => {
      if (!content) return;
      const style = getComputedStyle(content);
      const children = Array.from(content.children) as HTMLElement[];
      const needed = Math.max(...children.map((child) => child.offsetHeight))
        + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      const compact = window.innerWidth <= 820 || window.innerHeight <= 700;
      // Stay in flow until a resize if longer content required it; avoids oscillation.
      if (compact || needed > window.innerHeight - 64) track.dataset.contentFlow = "true";
    };
    const resetFlowLayout = () => {
      delete track.dataset.contentFlow;
      syncFlowLayout();
    };
    resetFlowLayout();
    const contentObserver = new ResizeObserver(syncFlowLayout);
    if (content) {
      contentObserver.observe(content);
      Array.from(content.children).forEach((child) => contentObserver.observe(child));
    }
    window.addEventListener("resize", resetFlowLayout, { passive: true });
    const cleanupFlow = () => {
      contentObserver.disconnect();
      window.removeEventListener("resize", resetFlowLayout);
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      stage.style.setProperty("--content-opacity", "1");
      stage.style.setProperty("--content-y", "0px");
      stage.style.setProperty("--content-pointer", "auto");
      stage.style.setProperty("--brand-x", "0px");
      stage.style.setProperty("--brand-y", "0px");
      stage.style.setProperty("--ver-x", "0px");
      stage.style.setProperty("--ver-y", "0px");
      stage.style.setProperty("--title-scale", "1");
      stage.style.setProperty("--timer-x", "0px");
      stage.style.setProperty("--timer-y", "0px");
      stage.style.setProperty("--timer-scale", "1");
      stage.style.setProperty("--extra-p", "1");
      stage.style.setProperty("--cue-opacity", "0");
      cueRef.current?.setAttribute("data-hidden", "true");
      return cleanupFlow;
    }

    let targetP = 0;
    let currentP = 0;
    let rafId = 0;
    let resizeRafId = 0;
    let startBrandDx = 0;
    let startBrandDy = 0;
    let startVerDx = 0;
    let startVerDy = 0;
    let startTitleScale = 1.14;
    let startTimerDx = 0;
    let startTimerDy = 0;
    let startTimerScale = 0.66;
    let trackTop = 0;
    let maxScroll = 1;
    let lastWinW = window.innerWidth;
    let lastWinH = window.innerHeight;
    let lastCueHidden = false;

    const CAR_FINISH_P = 0.8;
    const SLIDE_START = 0.02;
    const SLIDE_END = 0.58;
    const EXTRA_REVEAL_START = 0.14;
    const EXTRA_REVEAL_END = 0.58;
    const CONTENT_REVEAL_START = 0.3;
    const CONTENT_REVEAL_END = 0.72;

    const measureHeroOffsets = () => {
      stage.style.setProperty("--brand-x", "0px");
      stage.style.setProperty("--brand-y", "0px");
      stage.style.setProperty("--ver-x", "0px");
      stage.style.setProperty("--ver-y", "0px");
      stage.style.setProperty("--title-scale", "1");
      stage.style.setProperty("--timer-x", "0px");
      stage.style.setProperty("--timer-y", "0px");
      stage.style.setProperty("--timer-scale", "1");
      stage.style.setProperty("--extra-p", "0");

      const trackRect = track.getBoundingClientRect();
      trackTop = trackRect.top + window.scrollY;
      maxScroll = Math.max(1, track.offsetHeight - (window.innerHeight - 64));

      const stageRect = stage.getBoundingClientRect();
      const brandRect = titleBrand.getBoundingClientRect();
      const verRect = titleVer.getBoundingClientRect();
      const timerRect = timer.getBoundingClientRect();
      const vw = window.innerWidth;
      const isMobile = vw <= 820;
      const isSmallMobile = vw <= 480;

      const fontSize = parseFloat(window.getComputedStyle(title).fontSize) || 60;
      const wordGap = fontSize * 0.2;
      const inlineTitleW = brandRect.width + wordGap + verRect.width;
      const inlineTitleH = Math.max(brandRect.height, verRect.height);

      const gutterOffset = isSmallMobile ? 18 : isMobile ? 23 : 0;
      const maxInlineW = Math.max(200, stageRect.width - gutterOffset - 24);
      const baseTitleScale = isSmallMobile ? 1.02 : isMobile ? 1.04 : 1.14;
      startTitleScale = Math.min(baseTitleScale, maxInlineW / Math.max(1, inlineTitleW));
      startTimerScale = isSmallMobile ? 0.88 : isMobile ? 0.8 : 0.66;

      const stageCenterX = stageRect.left + stageRect.width / 2 + gutterOffset * 0.35;
      const topBound = stageRect.top + (isSmallMobile ? 58 : isMobile ? 64 : 74);
      const bottomBound = stageRect.bottom - (isSmallMobile ? 175 : isMobile ? 205 : 275);
      const availMidY = (topBound + bottomBound) / 2;

      const gap = isSmallMobile ? 10 : isMobile ? 14 : 22;
      const scaledTitleH = inlineTitleH * startTitleScale;
      const scaledTimerH = timerRect.height * startTimerScale;
      const totalStackH = scaledTitleH + gap + scaledTimerH;
      const stackTop = Math.max(topBound, availMidY - totalStackH / 2);

      const targetTitleCenterY = stackTop + scaledTitleH / 2;
      const targetTimerCenterY = stackTop + scaledTitleH + gap + scaledTimerH / 2;

      const cueEl = cueRef.current;
      if (cueEl) {
        const cueHeight = cueEl.offsetHeight || 58;
        const cueGap = isSmallMobile ? 14 : isMobile ? 18 : 24;
        const timerBottomInStage = targetTimerCenterY + scaledTimerH / 2 - stageRect.top;
        const maxCueTop =
          stageRect.height - (isSmallMobile ? 108 : isMobile ? 125 : 175) - cueHeight;
        const cueTop = Math.max(
          timerBottomInStage + 12,
          Math.min(maxCueTop, timerBottomInStage + cueGap)
        );
        cueEl.style.top = `${Math.round(cueTop)}px`;
        cueEl.style.bottom = "auto";
      }

      const scaledInlineW = inlineTitleW * startTitleScale;
      const scaledBrandW = brandRect.width * startTitleScale;
      const scaledVerW = verRect.width * startTitleScale;
      const inlineLeft = stageCenterX - scaledInlineW / 2;

      startBrandDx = inlineLeft + scaledBrandW / 2 - (brandRect.left + brandRect.width / 2);
      startBrandDy = targetTitleCenterY - (brandRect.top + brandRect.height / 2);

      startVerDx =
        inlineLeft + scaledInlineW - scaledVerW / 2 - (verRect.left + verRect.width / 2);
      startVerDy = targetTitleCenterY - (verRect.top + verRect.height / 2);

      startTimerDx = stageCenterX - (timerRect.left + timerRect.width / 2);
      startTimerDy = targetTimerCenterY - (timerRect.top + timerRect.height / 2);
    };

    const render = (p: number) => {
      if (track.dataset.contentFlow === "true") {
        // Keep the launch animation without pinning or obscuring mobile copy.
        const car = stage.querySelector<HTMLElement>(".hero-car-wrapper");
        const carTop = car ? car.getBoundingClientRect().top + window.scrollY : trackTop;
        const launchStart = Math.max(trackTop, carTop - window.innerHeight * 0.75);
        const progress = Math.min(1, Math.max(0, (window.scrollY - launchStart) / (window.innerHeight * 0.65)));
        stage.style.setProperty("--car-x", `${progress * window.innerWidth}px`);
        stage.style.setProperty("--wheel-rot", `${progress * 2520}deg`);
        if (speedRef.current) speedRef.current.textContent = String(Math.round(progress * 342)).padStart(3, "0");
        if (gearRef.current) gearRef.current.textContent = progress === 0 ? "N" : String(Math.min(7, Math.ceil(progress * 7)));
        if (throttleRef.current) throttleRef.current.textContent = `${Math.round(progress * 100)}%`;
        return;
      }
      const windowW = lastWinW;
      const carStartLeft = windowW <= 480 ? 40 : windowW <= 820 ? 50 : windowW * 0.08;
      const exitDistance = windowW - carStartLeft + 60;

      const carLinearP = Math.min(1, Math.max(0, p / CAR_FINISH_P));
      const carX = carLinearP * exitDistance;
      const wheelDeg = carLinearP * 2520;

      const rawSlide = Math.min(
        1,
        Math.max(0, (p - SLIDE_START) / (SLIDE_END - SLIDE_START))
      );
      const easedSlide = 0.5 - 0.5 * Math.cos(Math.PI * rawSlide);

      const brandX = startBrandDx * (1 - easedSlide);
      const brandY = startBrandDy * (1 - easedSlide);
      const verX = startVerDx * (1 - easedSlide);
      const verY = startVerDy * (1 - easedSlide);
      const titleScale = startTitleScale + (1 - startTitleScale) * easedSlide;

      const timerX = startTimerDx * (1 - easedSlide);
      const timerY = startTimerDy * (1 - easedSlide);
      const timerScale = startTimerScale + (1 - startTimerScale) * easedSlide;

      const rawExtra = Math.min(
        1,
        Math.max(0, (p - EXTRA_REVEAL_START) / (EXTRA_REVEAL_END - EXTRA_REVEAL_START))
      );
      const extraProgress = 0.5 - 0.5 * Math.cos(Math.PI * rawExtra);

      const rawReveal = Math.min(
        1,
        Math.max(0, (p - CONTENT_REVEAL_START) / (CONTENT_REVEAL_END - CONTENT_REVEAL_START))
      );
      const contentOpacity = 0.5 - 0.5 * Math.cos(Math.PI * rawReveal);
      const contentY = (1 - contentOpacity) * 18;
      const pointerEvents = contentOpacity >= 0.1 ? "auto" : "none";

      const cueOpacity = Math.max(0, 1 - p * 7);
      const cueHidden = cueOpacity <= 0.01;
      if (cueHidden !== lastCueHidden) {
        lastCueHidden = cueHidden;
        cueRef.current?.setAttribute("data-hidden", cueHidden ? "true" : "false");
      }

      const speedVal = Math.round(carLinearP * 342);
      const gearVal =
        carLinearP < 0.04
          ? "N"
          : carLinearP < 0.16
          ? "1"
          : carLinearP < 0.3
          ? "2"
          : carLinearP < 0.45
          ? "3"
          : carLinearP < 0.6
          ? "4"
          : carLinearP < 0.75
          ? "5"
          : carLinearP < 0.88
          ? "6"
          : "7";
      const throttleVal = carLinearP <= 0.01 ? 0 : Math.min(100, Math.round(carLinearP * 160));

      stage.style.setProperty("--car-x", `${carX.toFixed(1)}px`);
      stage.style.setProperty("--wheel-rot", `${wheelDeg.toFixed(1)}deg`);
      stage.style.setProperty("--brand-x", `${brandX.toFixed(2)}px`);
      stage.style.setProperty("--brand-y", `${brandY.toFixed(2)}px`);
      stage.style.setProperty("--ver-x", `${verX.toFixed(2)}px`);
      stage.style.setProperty("--ver-y", `${verY.toFixed(2)}px`);
      stage.style.setProperty("--title-scale", `${titleScale.toFixed(4)}`);
      stage.style.setProperty("--timer-x", `${timerX.toFixed(2)}px`);
      stage.style.setProperty("--timer-y", `${timerY.toFixed(2)}px`);
      stage.style.setProperty("--timer-scale", `${timerScale.toFixed(4)}`);
      stage.style.setProperty("--extra-p", `${extraProgress.toFixed(4)}`);
      stage.style.setProperty("--content-opacity", `${contentOpacity.toFixed(4)}`);
      stage.style.setProperty("--content-y", `${contentY.toFixed(2)}px`);
      stage.style.setProperty("--content-pointer", pointerEvents);
      stage.style.setProperty("--cue-opacity", `${cueOpacity.toFixed(3)}`);

      if (speedRef.current) speedRef.current.textContent = String(speedVal).padStart(3, "0");
      if (gearRef.current) gearRef.current.textContent = gearVal;
      if (throttleRef.current) throttleRef.current.textContent = `${throttleVal}%`;
    };

    const computeProgress = () => {
      const scrolled = Math.max(0, 64 - (trackTop - window.scrollY));
      return Math.min(1, Math.max(0, scrolled / maxScroll));
    };

    const updateSmooth = () => {
      rafId = 0;
      const diff = targetP - currentP;
      if (Math.abs(diff) > 0.0004) {
        currentP += diff * 0.08;
        render(currentP);
        rafId = window.requestAnimationFrame(updateSmooth);
      } else {
        currentP = targetP;
        render(currentP);
      }
    };

    const onScroll = () => {
      targetP = computeProgress();
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateSmooth);
      }
    };

    const onResize = () => {
      if (resizeRafId) return;
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = 0;
        const w = window.innerWidth;
        const h = window.innerHeight;
        // Ignore minor mobile URL-bar height shifts during vertical scroll
        if (Math.abs(w - lastWinW) < 2 && Math.abs(h - lastWinH) < 120) {
          return;
        }
        lastWinW = w;
        lastWinH = h;
        measureHeroOffsets();
        targetP = computeProgress();
        currentP = targetP;
        render(currentP);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) {
        lastWinW = window.innerWidth;
        lastWinH = window.innerHeight;
        measureHeroOffsets();
        targetP = computeProgress();
        currentP = targetP;
        render(currentP);
      }
    });

    measureHeroOffsets();
    targetP = computeProgress();
    currentP = targetP;
    render(currentP);

    return () => {
      cancelled = true;
      cleanupFlow();
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeRafId) window.cancelAnimationFrame(resizeRafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section id="grid" className="hero" ref={trackRef} data-cp="The Grid">
      <div className="hero-sticky-stage" ref={stageRef}>
        <div className="hero-bg-grid" aria-hidden="true" />
        <span className="hero-watermark" aria-hidden="true">
          06
        </span>

        {/* Top telemetry HUD banner */}
        <div className="hero-hud">
          <div className="hero-hud-cluster hero-hud-identity">
            <span className="m hero-hud-car">
              <span className="hero-hud-dot" />
              CAR #06
            </span>
            <span className="m hero-hud-sep">·</span>
            <span className="m hero-hud-org">GDG ON CAMPUS DDU</span>
          </div>

          <div className="hero-hud-cluster hero-hud-telemetry">
            <div className="hero-hud-item">
              <span className="m">SPD</span>
              <span className="hero-hud-val" ref={speedRef}>
                000
              </span>
              <span className="m hero-hud-unit">KM/H</span>
            </div>
            <span className="m hero-hud-div">|</span>
            <div className="hero-hud-item">
              <span className="m">GEAR</span>
              <span className="hero-hud-val hero-hud-gear" ref={gearRef}>
                N
              </span>
            </div>
            <span className="m hero-hud-div">|</span>
            <div className="hero-hud-item">
              <span className="m">THR</span>
              <span className="hero-hud-val" ref={throttleRef}>
                0%
              </span>
            </div>
          </div>
        </div>

        {/* Scroll launch hint pill */}
        <div className="hero-launch-cue" ref={cueRef}>
          <div className="hero-launch-pill m">
            <span className="hero-launch-pulse" />
            <span>Scroll Down to Launch Car</span>
          </div>
          <div className="hero-launch-arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 10l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Full-width racing tarmac and kerb across stage bottom */}
        <div className="hero-track-stage" aria-hidden="true">
          <div className="hero-track-kerb" />
          <div className="hero-track-asphalt">
            <div className="hero-track-line" />
            <div className="hero-grid-box m">[ GRID 06 · POLE ]</div>
          </div>
        </div>

        {/* Horizontal scroll-driven F1 car */}
        <div className="hero-car-wrapper">
          <HeroCarSvg />
        </div>

        {/* Revealed DUHacks 6.0 content and countdown stage */}
        <div className="hero-content-stage">
          <div className="hero-copy">
            <h1 className="d hero-title" ref={titleRef}>
              <span className="hero-title-word hero-title-brand" ref={titleBrandRef}>
                DUHacks
              </span>{" "}
              <span className="hero-title-word hero-title-ver" ref={titleVerRef}>
                6.0
              </span>
            </h1>
            <div className="hero-copy-rest">
              <div className="d hero-tagline">The race for innovation.</div>
              <p className="hero-summary">
                A 36-hour Formula 1–inspired hackathon by GDG on Campus, DDU — where
                developers, designers, and innovators build at full throttle.
              </p>
              <div className="hero-actions">
                <a className="btn r" href="#final">
                  Register now
                </a>
                <button
                  type="button"
                  className="btn o hero-explore-btn"
                  onClick={onOpenSponsorModal}
                >
                  Want to sponsor us
                </button>
              </div>
              <div className="m hero-venue">
                13 – 14 March 2027 · Dharmsinh Desai University, Nadiad
              </div>
            </div>
          </div>

          <div className="hero-telemetry-card" ref={timerRef}>
            <div className="hero-card-extra hero-card-extra-top">
              <div className="hero-card-head">
                <span className="m hero-card-head-title">LIGHTS OUT COUNTDOWN</span>
                <span className="m hero-card-head-status">
                  <span className="hero-card-head-dot" />
                  GRID OPEN
                </span>
              </div>
            </div>

            <HeroCountdown />

            <div className="grid-row hero-date-row">
              <span className="m hero-row-label">Race Weekend</span>
              <span className="m hero-row-value">13 – 14 MAR 2027</span>
            </div>

            <div className="hero-card-extra hero-card-extra-bottom">
              <div className="grid-row">
                <span className="m hero-row-label">Format</span>
                <span className="m hero-row-value">36H IN-PERSON · DDU</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
