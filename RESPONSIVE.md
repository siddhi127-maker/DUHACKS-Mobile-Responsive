# DUHacks responsive update

This copy preserves the original event content, data, images, audio and sections. It is a source-code delivery; the live Vercel site has not been changed.

## What changed

- `src/app/responsive.css`: shared content sizing, safe-area spacing, wrapping, touch targets, focus outlines, adaptive hero, expandable track descriptions, flexible team cards, expandable podium, and scrollable dialogs. Imported after the existing stylesheet in `src/app/layout.tsx`.
- `src/components/HeroSection.tsx`: observes content size and uses normal document flow on compact/short screens or when desktop content becomes too tall. The car still responds to scrolling; desktop pinned animation remains when there is enough room.
- Mobile header keeps branding, music and the menu accessible. Sponsor and registration actions remain in the menu and hero. No event content was removed.
- `next.config.ts`: falls back to localhost origins when a restricted development host cannot enumerate network interfaces.
- `tests/responsive.cjs`: repeatable Chromium layout, dialog and interaction checks, including longer future text. No sponsor inquiry is submitted.

## Run locally

```sh
npm ci
npm run dev
```

For deployment, use the existing Vercel workflow after copying these changes into your repository. Build with `npm run build` and check with `npm run lint`.

## Keep future changes responsive

1. Add content to the existing data files and reuse the current components and `.in` containers.
2. Use `minmax(0, 1fr)` for flexible grid columns; allow flex children to shrink and text to wrap.
3. Use content-driven heights for text cards. Avoid absolute positioning for names, roles and descriptions. Keep fixed dimensions for artwork only.
4. Keep new images constrained to their container; supply appropriate Next Image sizes and descriptive alternative text.
5. Preserve 44px touch targets, visible keyboard focus and the mobile menu equivalents of desktop actions.
6. Let new forms and dialogs scroll vertically. Do not hide overflow to conceal a layout problem.
7. After changes, check portrait and landscape, long text, new team members, all track tabs, expanded FAQs, dialogs, reduced motion and browser zoom. The test below catches many regressions, but it cannot guarantee arbitrary future code or every device/browser.

## Repeat browser checks

Install Playwright for local testing without changing the application's package manifests:

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
npm run build
node tests/responsive.cjs
```

The runner starts and stops a local production server on port 3001. Keep that port free. Optional `PLAYWRIGHT_MODULE` and `CHROMIUM_PATH` variables allow an existing test installation. It writes `tests/responsive-results.json` and two review screenshots outside the project folder.

## Validation scope

Chromium: 280×653, 320×568, 360×800, 390×844, 430×932, 600×800, 768×1024, 820×1180, 844×390, 1024×768, 1280×720, 1440×900, 1920×1080 and 2560×1440. The saved results contain the actual pass/fail outcomes. Tests check page overflow, key element bounds, dialog sizing, sponsor submit reachability, track dialogs, team/track filter switching, long content, reduced motion and viewport rotation. Mobile and desktop screenshots were visually reviewed.

Production build and lint were checked. Next reports a non-fatal font fallback-metrics warning for the existing Big Shoulders font; its actual font loads and the build succeeds. Real iOS Safari, Android hardware, Firefox and virtual-keyboard behavior still merit device testing before release. No finite test can promise 100% compatibility across all screens or unreviewed future changes.
