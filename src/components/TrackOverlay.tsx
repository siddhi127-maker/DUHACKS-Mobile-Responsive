"use client";

import { useEffect, useRef } from "react";

interface TrackPoint {
  y: number;
  x?: number;
  c?: number;
  n?: string;
  fin?: number;
  l?: number;
  s?: number;
  circleEl?: SVGCircleElement;
  reached?: boolean;
}

export function TrackOverlay() {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const NS = "http://www.w3.org/2000/svg";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let pathEl: SVGPathElement | null = null;
    let carEl: SVGGElement | null = null;
    let finEl: HTMLElement | null = null;
    let cps: TrackPoint[] = [];
    let keyFrames: { s: number; l: number }[] = [];
    let totalLen = 0;
    let pageHeight = 0;
    let lastBuiltWidth = 0;
    let curL = 0;
    let ang = 0;
    let lastDone = false;
    let rafId = 0;
    let scrollRafId = 0;
    let resizeRafId = 0;

    const pad = (n: number) => String(n).padStart(2, "0");

    const getTargetLength = () => {
      const fy = finEl
        ? finEl.getBoundingClientRect().top + window.scrollY + 36
        : pageHeight;
      const maxScroll = Math.max(1, fy - window.innerHeight * 0.5);
      const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      for (let i = 0; i < keyFrames.length - 1; i++) {
        if (p <= keyFrames[i + 1].s) {
          const t =
            (p - keyFrames[i].s) /
            Math.max(0.0001, keyFrames[i + 1].s - keyFrames[i].s);
          const eased = 0.4 * t + 0.6 * (1 - Math.cos(Math.PI * t)) / 2;
          return keyFrames[i].l + (keyFrames[i + 1].l - keyFrames[i].l) * eased;
        }
      }
      return totalLen;
    };

    const loop = (snap?: boolean) => {
      rafId = 0;
      if (!pathEl || !carEl) return;

      const targetL = getTargetLength();
      curL = reducedMotion || snap === true ? targetL : curL + (targetL - curL) * 0.14;

      const p = pathEl.getPointAtLength(curL);
      const q = pathEl.getPointAtLength(Math.min(totalLen, curL + 6));
      const o = pathEl.getPointAtLength(Math.max(0, curL - 6));
      const dx = q.x - o.x;
      const dy = q.y - o.y;
      const at = (Math.atan2(dx, -dy) * 180) / Math.PI;
      const diff = ((at - ang + 540) % 360) - 180;
      ang += reducedMotion ? diff : diff * 0.18;

      const sc = carEl.dataset.sc || "1.15";
      carEl.setAttribute(
        "transform",
        `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(${sc})`
      );

      for (let i = 0; i < cps.length; i++) {
        const c = cps[i];
        if (c.circleEl && c.l != null) {
          const reached = curL >= c.l - 3;
          if (c.reached !== reached) {
            c.reached = reached;
            c.circleEl.setAttribute("fill", reached ? "#00D26A" : "#fff");
          }
        }
      }

      if (finEl) {
        const done = curL >= totalLen - 4;
        if (done !== lastDone) {
          lastDone = done;
          finEl.classList.toggle("done", done);
        }
      }

      if (Math.abs(targetL - curL) > 0.5 || Math.abs(diff) > 0.5) {
        rafId = window.requestAnimationFrame(() => loop(false));
      }
    };

    const build = () => {
      finEl = document.getElementById("fin");
      if (!finEl) return;

      const vw = window.innerWidth;
      lastBuiltWidth = vw;
      const W = vw <= 480 ? 36 : vw <= 820 ? 46 : 110;
      const a = W * 0.28;
      const b = W * 0.64;
      const tw = W > 60 ? 16 : W > 40 ? 9 : 7;

      const fy = finEl.getBoundingClientRect().top + window.scrollY + 36;
      const trackHeight = Math.ceil(fy + 40);
      pageHeight = trackHeight;

      const vh = window.innerHeight;
      const h = Math.max(1, fy - vh * 0.5);

      const ys: TrackPoint[] = [{ y: 30 }];
      const secs = Array.from(document.querySelectorAll<HTMLElement>("[data-cp]"));

      secs.forEach((s, i) => {
        const y = s.getBoundingClientRect().top + window.scrollY + 60;
        const nx = secs[i + 1]
          ? secs[i + 1].getBoundingClientRect().top + window.scrollY
          : fy;
        ys.push({ y, c: 1, n: pad(i + 1) });
        if (nx - y > 900) {
          ys.push({ y: (y + nx) / 2 });
        }
      });

      ys.push({ y: fy, c: 1, n: "FIN", fin: 1 });

      let d = `M${a} 30`;
      let px = a;
      let py = 30;

      ys.forEach((p, i) => {
        if (!i) return;
        const x = p.fin ? W / 2 : i % 2 ? b : a;
        const k = (p.y - py) / 2;
        p.x = x;
        d += `C${px} ${py + k} ${x} ${p.y - k} ${x} ${p.y}`;
        px = x;
        py = p.y;
      });

      svg.setAttribute("width", String(W));
      svg.setAttribute("height", String(trackHeight));
      svg.setAttribute("viewBox", `0 0 ${W} ${trackHeight}`);

      const carMarkup =
        `<g id="car"><g id="cr">` +
        `<rect x="-12" y="-25" width="24" height="4" rx="1" fill="#F4F2ED" stroke="#111"/>` +
        `<rect x="-14" y="-26" width="3" height="8" fill="#E10600"/>` +
        `<rect x="11" y="-26" width="3" height="8" fill="#E10600"/>` +
        `<rect x="-14" y="-15" width="5" height="10" rx="1.6" fill="#111"/>` +
        `<rect x="9" y="-15" width="5" height="10" rx="1.6" fill="#111"/>` +
        `<rect x="-15" y="9" width="6" height="12" rx="2" fill="#111"/>` +
        `<rect x="9" y="9" width="6" height="12" rx="2" fill="#111"/>` +
        `<path d="M-8-9H8M-8 15H8" stroke="#111" stroke-width="2"/>` +
        `<path d="M-1.8-23L1.8-23L3-9L7-3L7 13L3.4 18L-3.4 18L-7 13L-7-3L-3-9Z" fill="#E10600" stroke="#111" stroke-width="1.2"/>` +
        `<rect x="-9" y="22" width="18" height="4" rx="1" fill="#111"/>` +
        `<rect x="-1" y="2" width="2" height="14" fill="#F4F2ED"/>` +
        `<rect x="-2.2" y="-8" width="4.4" height="8" rx="2" fill="#111"/>` +
        `<circle cy="-4" r="2.2" fill="#00D26A"/>` +
        `</g></g>`;

      svg.innerHTML =
        `<defs><pattern id="ck" width="8" height="8" patternUnits="userSpaceOnUse">` +
        `<rect width="8" height="8" fill="#fff"/>` +
        `<rect width="4" height="4" fill="#111"/>` +
        `<rect x="4" y="4" width="4" height="4" fill="#111"/>` +
        `</pattern></defs>` +
        `<path d="${d}" fill="none" stroke="#E10600" stroke-width="${tw + 7}" stroke-dasharray="8 8"/>` +
        `<path d="${d}" fill="none" stroke="#fff" stroke-width="${tw + 7}" stroke-dasharray="8 8" stroke-dashoffset="8"/>` +
        `<path id="pp" d="${d}" fill="none" stroke="#2b2b2b" stroke-width="${tw}"/>` +
        `<path d="${d}" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="6 9" opacity=".7"/>` +
        `<rect x="0" y="${fy - 9}" width="${W}" height="18" fill="url(#ck)" stroke="#111"/>` +
        carMarkup;

      pathEl = svg.querySelector<SVGPathElement>("#pp");
      carEl = svg.querySelector<SVGGElement>("#car");
      if (!pathEl || !carEl) return;

      totalLen = pathEl.getTotalLength();

      const radius = vw <= 480 ? 9 : 11;
      const fontSize = vw <= 480 ? 8.5 : 10;
      cps = ys.filter((p) => p.c);
      cps.forEach((p) => {
        const g = document.createElementNS(NS, "g");
        g.innerHTML =
          `<circle cx="${p.x}" cy="${p.y}" r="${p.fin ? 0 : radius}" fill="#fff" stroke="#111" stroke-width="2.5"/>` +
          `<text x="${p.x}" y="${p.y + (vw <= 480 ? 3 : 4)}" text-anchor="middle" font-family="var(--font-mono), JetBrains Mono, monospace" font-size="${fontSize}" font-weight="700" fill="#111">${p.fin ? "" : p.n}</text>`;
        svg.insertBefore(g, carEl);
        p.circleEl = g.firstElementChild as SVGCircleElement | undefined;
        p.reached = false;
      });

      const step = vw <= 820 ? 8 : 4;
      let ci = 0;
      for (let l = 0; l <= totalLen && ci < cps.length; l += step) {
        if (pathEl.getPointAtLength(l).y >= cps[ci].y - 0.5) {
          cps[ci].l = l;
          ci++;
        }
      }
      cps.forEach((p) => {
        if (p.l == null) p.l = totalLen;
      });

      keyFrames = [{ s: 0, l: 0 }];
      cps.forEach((p) => {
        let s = p.fin ? (fy - vh * 0.65) / h : (p.y - 60 - vh * 0.3) / h;
        s = Math.max(keyFrames[keyFrames.length - 1].s + 0.002, Math.min(0.999, s));
        p.s = s;
        keyFrames.push({ s, l: p.l ?? totalLen });
      });
      keyFrames.push({ s: 1, l: totalLen });

      carEl.dataset.sc = vw <= 480 ? "0.7" : vw <= 820 ? "0.85" : "1.15";
      lastDone = false;
      loop(true);
    };

    const onScroll = () => {
      if (!scrollRafId) {
        scrollRafId = window.requestAnimationFrame(() => {
          scrollRafId = 0;
          if (!rafId) {
            rafId = window.requestAnimationFrame(() => loop(false));
          }
        });
      }
    };

    const onResize = () => {
      if (resizeRafId) return;
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = 0;
        const curWidth = window.innerWidth;
        if (Math.abs(curWidth - lastBuiltWidth) > 2) {
          build();
          onScroll();
        }
      });
    };

    build();
    const timer = window.setTimeout(build, 900);

    let resizeTimer: number | undefined;
    let lastMainH = 0;
    const mainEl = document.querySelector("main");
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const h = Math.round(entry.contentRect.height);
        if (Math.abs(h - lastMainH) > 60) {
          lastMainH = h;
          if (resizeTimer) window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(() => {
            build();
            onScroll();
          }, 300);
        }
      }
    });
    if (mainEl) {
      lastMainH = Math.round(mainEl.getBoundingClientRect().height);
      resizeObserver.observe(mainEl);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.clearTimeout(timer);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (scrollRafId) window.cancelAnimationFrame(scrollRafId);
      if (resizeRafId) window.cancelAnimationFrame(resizeRafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <svg ref={svgRef} id="trk" aria-hidden="true" />;
}
