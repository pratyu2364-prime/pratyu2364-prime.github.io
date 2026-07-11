# Portfolio Site — Design Spec

**Date:** 2026-07-12
**Owner:** Pratyush Upadhyay
**Repo:** `pratyu2364-prime.github.io` (GitHub Pages user site)
**Live URL:** https://pratyu2364-prime.github.io/

## Goal

Single-page personal portfolio: career-facing (backend engineering + agentic tooling) plus a showcase of playable games, wrapped in a black-hole / astronomy visual theme.

## Decisions (user-confirmed)

| Question | Decision |
|---|---|
| Content scope | Full portfolio: games + work experience + projects + skills + contact |
| Hosting | GitHub Pages user site, repo `pratyu2364-prime.github.io` |
| Animation weight | WebGL gravitational-lensing shader hero; starfield elsewhere; fallbacks |
| Career data source | `RESUME_UPDATED.pdf` (read; contents extracted) |
| Projects | `job-hunt` repo + non-repo Meesho work-highlight cards |
| Contact | Email, LinkedIn, LeetCode, both GitHub profiles, resume PDF download. **No phone number.** |
| Framework | Astro (static output), deploy via GitHub Actions |

## Page Structure (single page, scroll order)

1. **Hero** — full-viewport WebGL black hole. Name, title line: "Backend Engineer · Distributed Systems · Agentic Tooling". CTA buttons: Games / Work / Resume.
2. **Games — "Event Horizon Arcade"** — two cards:
   - `my_gta` — JS game. Play: https://pratyu2364-prime.github.io/my_gta/ · Source: https://github.com/pratyu2364-prime/my_gta
   - `pixel-dweller` — GDScript/Godot cozy life-sim. Play: https://pratyu2364-prime.github.io/pixel-dweller/ · Source: https://github.com/pratyu2364-prime/pixel-dweller
   - Each card: screenshot, one-line blurb, Play + Source links.
3. **Work** — Meesho timeline (SDE Intern Jan–Jun 2024; SDE Backend Jul 2024–present) with highlight cards:
   - Elasticsearch zero-downtime migration off Elastic.co (~49% cost cut, $5,087→$2,600/mo; dual-write, snapshot/restore, Kafka offset replay)
   - Autonomous coverage agent + Claude Code skills adopted org-wide (parallel sub-agents driving CI via MCP)
   - Concurrency-safe async report-generation framework (optimistic locking, idempotent orchestration)
   - Config-driven cron ingestion framework (Presto → Kafka → MongoDB idempotent upserts)
4. **Projects** — `job-hunt` repo card (AI-driven job-search tool, Python + Claude Code). Source: https://github.com/pratyu2364-prime/job-hunt
5. **Skills** — grouped chips: Languages (Golang, Java, C++) / Backend (REST, microservices, event-driven, concurrency) / Messaging (Kafka) / Datastores (MySQL, MongoDB, Elasticsearch, Redis) / AI & Agentic (Claude Code skills, MCP, autonomous agents) / Reliability (autoscaling, RCA, perf).
6. **Contact** — email `pratyush.upadhyay2013@gmail.com`, LinkedIn (`linkedin.com/in/pratyush-upadhyay-56a032179`), LeetCode (`leetcode.com/user0468p`), GitHub (`github.com/pratyu2364`), GitHub Prime (`github.com/pratyu2364-prime`), resume PDF download (`/resume.pdf`).

Education line (IIIT Bangalore, iMTech CS, 2019–2024) appears in Work or Hero footer area.

## Black Hole / Astronomy Theme

- **Hero shader:** raw WebGL fragment shader (no Three.js) on a full-screen quad inside an Astro component. Schwarzschild-style gravitational lensing approximation, orange-white accretion disk, photon ring, slow rotation. Mouse-move parallax tilt.
- **Rest of page:** lightweight canvas starfield background — twinkle + slow drift.
- **Section styling:** astronomy-flavored headers (e.g., Event Horizon Arcade, Orbital Mechanics for skills), dark palette: near-black background, starlight-white text, accretion-orange accent.
- **Fallbacks:**
  - `prefers-reduced-motion: reduce` → static rendered frame, no animation loops.
  - WebGL unavailable → CSS radial-gradient black hole image.
  - IntersectionObserver pauses shader loop when hero off-screen (battery).

## Architecture

- **Framework:** Astro, static output (`output: 'static'`), site `https://pratyu2364-prime.github.io`, no base path.
- **Components:** `BlackHole.astro` (shader), `Starfield.astro`, `GameCard.astro`, `WorkCard.astro`, `SkillGroup.astro`, `ContactLinks.astro`, `Section.astro` wrapper.
- **Content/data separation:** all copy, links, cards in `src/data/site.ts` — edits touch data, not markup.
- **Assets:** game screenshots in `src/assets/`; `RESUME_UPDATED.pdf` copied to `public/resume.pdf`.
- **Deploy:** GitHub Actions workflow using official `withastro/action` → GitHub Pages. Push to `main` = deploy.

## Error Handling

- Shader compile failure caught → CSS fallback swapped in.
- Missing screenshots → cards render with themed placeholder gradient.
- External links open in new tab with `rel="noopener"`.

## Testing / Verification

- `npm run build` passes clean.
- Local preview: all sections render, links resolve, resume downloads.
- Force-disable WebGL → CSS fallback shows.
- Emulate `prefers-reduced-motion` → no animation.
- Lighthouse: performance ≥ 90 on desktop, page functional on mobile viewport.

## Out of Scope

- Blog, CMS, analytics, custom domain, contact form, multi-page routing.
- Phone number anywhere on the site.
