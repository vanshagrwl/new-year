# Project memory

## Product intent & audience

- Single-page, scroll-driven "New Year 2027" friendship web experience, personally dedicated to the user's best friend Thandi.
- Strictly replicates a reference video/screenshots: no extra intros, portal transitions, filler sections, crowds, or 3D/WebGL.
- Section flow: (1) hero with illustrated 2D best friends + IST countdown, (2) click-to-open rose-pink envelope reveal ("For Thandi"), (3) memory gallery — exactly 8 photos in 2 rows of 4 on desktop, (4) high-contrast cream letter card with scroll-to-finale button, (5) Canvas 2D fireworks finale with Replay Experience button.
- **Countdown-gated unlock system** (implemented): before countdown zero, only the hero renders and all sections below are locked with no scrollable empty space; caption beneath countdown ("Your New Year surprise unlocks when the countdown hits zero.").
- **Unlock sequence**: at 00:00 a Canvas 2D fireworks + floating hearts burst (~1.9s, soft glowing trails, no screen washout) fires, then the scroll path fades in smoothly; pulsing scroll-down indicator cue for the reveal.
- Replay resets to locked hero state, clears active fireworks, scrolls to top.

## Brand personality & voice

- Intimate, heartfelt, celebratory; personal dedication tone ("A Special New Year Wish for Thandi", "Every picture holds a 1000 words.").
- Playful warmth: drifting hearts, blossoms, petals, fireworks.

## Visual design & UX direction

- Deep plum/magenta twilight sky palette: `#120614` → `#260b24` → `#140718`; rose-pink envelope; cherry-blossom branch silhouettes; glowing moon/bokeh; two 2D illustrated friends.
- Strict contrast rules: never a persistent bright yellow/white bloom over text. Letter = warm cream paper `#FFF7F2` with dark plum-ink `#24111C`; overlays = dark frosted glass `rgba(20, 8, 22, 0.84)` with `#FFF5FA` text.
- Hero countdown tiles: DAYS / HOURS / MINUTES / SECONDS in live IST (Asia/Kolkata, UTC+5:30).
- Gallery: Polaroid-framed photo cards, alternating-side scroll-in, subtle hover tilt, click-to-expand lightbox. **Cards are now clean — no month/year labels and no captions inside frames.** Section header ("Captured Moments" / "Every picture holds a 1000 words.") unchanged.
- Top-right compact "Music On/Off" pill toggle.
- Atmosphere via lightweight HTML5 Canvas 2D layers (petals/hearts; fireworks in finale) — no WebGL.
- Smooth scrolling (Lenis) + GSAP ScrollTrigger animations; mobile responsive; zero console errors expected.

## Decisions, constraints & rationale

- Stack per user spec: React + Vite + Tailwind + GSAP ScrollTrigger + Lenis + Canvas 2D.
- All customizable data centralized in `src/config/experienceConfig.js`.
- **Gate target timestamp** set to `2026-12-31T17:00:00+05:30` (5 PM IST) for live testing, with an inline comment showing the production midnight value (`2027-01-01T00:00:00+05:30`).
- Audio fix: initialized muted/paused ("Music Off") until user interaction/toggle; `await audio.play()` with `.catch()` so toggle state strictly reflects real playback (`!audio.paused && !audio.muted`); `loop` + `preload="auto"`; SoundHelix MP3 added as working test source.
- Uses only lucide-react for icons; no extra UI/icon packages installed.
- Photos are placeholder assets awaiting user replacement.
- Build, type check, and lint pass.

## Open questions & assumptions

- User must supply real photos, final letter text, a personal song URL, and swap the test timestamp to the production midnight date.
- User was advised to increase "fabulous" factor via real memories, personal song, and personalized letter text; accepted refinements still unknown.
- Placeholder photo assets assumed acceptable until swapped.