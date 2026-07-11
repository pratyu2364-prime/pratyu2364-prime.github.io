# Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy a single-page Astro portfolio at https://pratyu2364-prime.github.io/ with a WebGL black-hole hero, playable-games showcase, Meesho work highlights, skills, and contact/resume.

**Architecture:** Astro static site, hand-scaffolded (no `create astro` wizard). All copy/links live in `src/data/site.ts`; presentational `.astro` components consume it. The black hole is a raw WebGL fragment shader on a full-screen quad (no Three.js); the rest of the page sits over a lightweight canvas starfield. Deploy via GitHub Actions (`withastro/action`) to GitHub Pages.

**Tech Stack:** Astro 5 (static output), vanilla TypeScript/JS, raw WebGL 1.0 GLSL, GitHub Actions + Pages.

## Global Constraints

- Repo name must be exactly `pratyu2364-prime.github.io` (GitHub Pages user site); site URL `https://pratyu2364-prime.github.io`, **no base path**.
- No runtime JS frameworks, no Three.js — shader and starfield are hand-written.
- No phone number anywhere in site markup (spec: contact = email, LinkedIn, LeetCode, both GitHubs, resume PDF).
- All copy/links/cards come from `src/data/site.ts` — components never hard-code content.
- Fallbacks required: `prefers-reduced-motion` → static frame; no WebGL → CSS gradient black hole; hero off-screen → shader loop paused.
- External links: `target="_blank" rel="noopener"`.
- Commit after every task. Working directory: `/home/pratyush/pratyu2364-prime.github.io` (git repo already initialized, spec committed on `main`).
- Verification for visual work = `npm run build` exits 0 + `npm run dev` visual check; this project has no unit-test framework (YAGNI for a static page).

---

### Task 1: Astro scaffold

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `.gitignore`
- Create: `src/pages/index.astro`

**Interfaces:**
- Consumes: nothing.
- Produces: working `npm run build` / `npm run dev`; `src/pages/index.astro` that later tasks rewrite.

- [ ] **Step 1: Check node is available**

Run: `node --version`
Expected: v20.x or newer. If missing, install via `sudo apt install nodejs npm` or nvm, then re-run.

- [ ] **Step 2: Write package.json**

```json
{
  "name": "pratyu2364-prime.github.io",
  "type": "module",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview"
  },
  "dependencies": {
    "astro": "^5.0.0"
  }
}
```

- [ ] **Step 3: Write astro.config.mjs**

```js
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://pratyu2364-prime.github.io',
  output: 'static',
});
```

- [ ] **Step 4: Write tsconfig.json**

```json
{
  "extends": "astro/tsconfigs/strict"
}
```

- [ ] **Step 5: Write .gitignore**

```
node_modules/
dist/
.astro/
```

- [ ] **Step 6: Write placeholder src/pages/index.astro**

```astro
---
---
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Pratyush Upadhyay</title>
  </head>
  <body>
    <h1>Scaffold OK</h1>
  </body>
</html>
```

- [ ] **Step 7: Install and verify build fails-then-passes**

Run: `npm install`
Expected: exit 0, `node_modules/` created.

Run: `npm run build`
Expected: exit 0, `dist/index.html` exists containing "Scaffold OK". Verify: `grep -q "Scaffold OK" dist/index.html && echo PASS`

- [ ] **Step 8: Commit**

```bash
git add package.json package-lock.json astro.config.mjs tsconfig.json .gitignore src/pages/index.astro
git commit -m "feat: scaffold Astro static site"
```

---

### Task 2: Site data file

**Files:**
- Create: `src/data/site.ts`

**Interfaces:**
- Consumes: nothing.
- Produces: named export `site` (typed object). Later tasks import as `import { site } from '../data/site';`. Shape defined below — component tasks rely on these exact property names.

- [ ] **Step 1: Write src/data/site.ts**

```ts
export interface GameEntry {
  title: string;
  blurb: string;
  playUrl: string;
  sourceUrl: string;
  image: string | null; // path under /src/assets copied to public, or null for gradient placeholder
  tech: string;
}

export interface WorkHighlight {
  title: string;
  detail: string;
}

export interface LinkEntry {
  label: string;
  url: string;
}

export const site = {
  name: 'Pratyush Upadhyay',
  tagline: 'Backend Engineer · Distributed Systems · Agentic Tooling',
  intro:
    'Backend engineer with 2 years building distributed systems in production at Meesho. I use agentic developer tooling — Claude Code skills, MCP integrations, autonomous CI agents — to raise engineering throughput.',
  education: 'IIIT Bangalore — Integrated M.Tech, Computer Science (2019–2024)',
  games: [
    {
      title: 'My GTA',
      blurb: 'Open-world browser game experiment in vanilla JavaScript — drive around a city sandbox, all in your browser.',
      playUrl: 'https://pratyu2364-prime.github.io/my_gta/',
      sourceUrl: 'https://github.com/pratyu2364-prime/my_gta',
      image: '/screenshots/my_gta.png',
      tech: 'JavaScript · Canvas',
    },
    {
      title: 'Pixel Dweller',
      blurb: 'Cozy 2D life-sim — tend a little world at your own pace. Built in Godot, exported for the web.',
      playUrl: 'https://pratyu2364-prime.github.io/pixel-dweller/',
      sourceUrl: 'https://github.com/pratyu2364-prime/pixel-dweller',
      image: '/screenshots/pixel-dweller.png',
      tech: 'Godot · GDScript',
    },
  ] satisfies GameEntry[],
  work: {
    company: 'Meesho',
    roles: [
      { title: 'Software Development Engineer — Backend', period: 'Jul 2024 – Present' },
      { title: 'SDE Intern', period: 'Jan 2024 – Jun 2024' },
    ],
    highlights: [
      {
        title: 'Zero-downtime Elasticsearch migration',
        detail:
          'Led migration of supplier-search off managed Elastic.co to a self-hosted stack — dual-write, snapshot/restore + reindexing, Kafka offset replay. ~49% cost cut ($5,087 → $2,600/mo).',
      },
      {
        title: 'Autonomous coverage agent',
        detail:
          'Authored Claude Code skills and agentic tooling adopted org-wide, including an autonomous coverage agent (parallel sub-agents driving CI via MCP) and an assertion auditor that surfaced a platform-level test-validation bug.',
      },
      {
        title: 'Concurrency-safe report framework',
        detail:
          'Architected async report generation with version-based optimistic locking, idempotent job orchestration, and conflict-aware retries for reliable downloads under concurrent access.',
      },
      {
        title: 'Config-driven ingestion framework',
        detail:
          'Generic cron ingestion: Presto sources → normalized Kafka events → idempotent MongoDB upserts. New data sources onboard with minimal code.',
      },
    ] satisfies WorkHighlight[],
  },
  projects: [
    {
      title: 'job-hunt',
      detail:
        'AI-optimal, single-user job-search tool driven by Claude Code: find jobs, track them, and tailor resumes and applications from the terminal.',
      sourceUrl: 'https://github.com/pratyu2364-prime/job-hunt',
      tech: 'Python · Claude Code',
    },
  ],
  skills: [
    { group: 'Languages', items: ['Golang', 'Java', 'C++'] },
    { group: 'Backend', items: ['REST APIs', 'Microservices', 'Event-Driven Systems', 'Concurrency', 'Async Processing'] },
    { group: 'Messaging', items: ['Apache Kafka'] },
    { group: 'Datastores', items: ['MySQL', 'MongoDB', 'Elasticsearch', 'Redis'] },
    { group: 'AI & Agentic', items: ['Claude Code Skills', 'MCP Servers', 'Agentic Workflows', 'Autonomous Test & Coverage Agents'] },
    { group: 'Systems & Reliability', items: ['Autoscaling', 'Production Debugging', 'Incident RCA', 'Performance Optimization'] },
  ],
  contact: {
    email: 'pratyush.upadhyay2013@gmail.com',
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/pratyush-upadhyay-56a032179/' },
      { label: 'GitHub', url: 'https://github.com/pratyu2364' },
      { label: 'GitHub Prime', url: 'https://github.com/pratyu2364-prime' },
      { label: 'LeetCode', url: 'https://leetcode.com/user0468p/' },
    ] satisfies LinkEntry[],
    resume: '/resume.pdf',
  },
};
```

- [ ] **Step 2: Verify it typechecks via build**

Run: `npm run build`
Expected: exit 0 (unused module is still type-checked by Astro's TS integration only when imported — so also verify directly): `npx tsc --noEmit -p tsconfig.json || npx astro check` — either passing is fine; if `astro check` prompts to install `@astrojs/check`, accept.

- [ ] **Step 3: Commit**

```bash
git add src/data/site.ts
git commit -m "feat: add site content data file"
```

---

### Task 3: Theme, layout, starfield

**Files:**
- Create: `src/styles/global.css`
- Create: `src/components/Starfield.astro`
- Create: `src/layouts/Layout.astro`
- Modify: `src/pages/index.astro` (use layout)

**Interfaces:**
- Consumes: `site.name` from Task 2.
- Produces: `Layout.astro` with props `{ title: string; description: string }` and a default `<slot />`; global CSS custom properties `--bg --text --muted --accent --accent-soft --card` and classes `.section .section-title .card .chip .btn .btn-primary` used by all later section tasks.

- [ ] **Step 1: Write src/styles/global.css**

```css
:root {
  --bg: #060810;
  --text: #e8ecf4;
  --muted: #8b93a7;
  --accent: #ff9a3c;
  --accent-soft: #ffd9a0;
  --card: rgba(20, 26, 44, 0.72);
  --border: rgba(139, 147, 167, 0.22);
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  overflow-x: hidden;
}

h1, h2, h3 { line-height: 1.2; letter-spacing: 0.02em; }

a { color: var(--accent-soft); }

.section {
  position: relative;
  max-width: 1080px;
  margin: 0 auto;
  padding: 5rem 1.5rem;
}

.section-title {
  font-size: 1.9rem;
  margin: 0 0 0.4rem;
}

.section-sub {
  color: var(--muted);
  margin: 0 0 2.2rem;
  font-size: 0.95rem;
  text-transform: uppercase;
  letter-spacing: 0.18em;
}

.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 1.4rem;
  backdrop-filter: blur(4px);
}

.chip {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  margin: 0.2rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  font-size: 0.85rem;
  color: var(--text);
  background: rgba(255, 154, 60, 0.07);
}

.btn {
  display: inline-block;
  padding: 0.55rem 1.3rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  color: var(--text);
  text-decoration: none;
  font-weight: 600;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.btn:hover { transform: translateY(-2px); box-shadow: 0 6px 24px rgba(255, 154, 60, 0.25); }

.btn-primary {
  background: linear-gradient(135deg, var(--accent), #ff6a2b);
  border: none;
  color: #14060b;
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .btn { transition: none; }
}
```

- [ ] **Step 2: Write src/components/Starfield.astro**

```astro
---
---
<canvas id="starfield" aria-hidden="true"></canvas>

<style>
  #starfield {
    position: fixed;
    inset: 0;
    z-index: -1;
    width: 100%;
    height: 100%;
  }
</style>

<script>
  const canvas = document.getElementById('starfield') as HTMLCanvasElement;
  const ctx = canvas.getContext('2d')!;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  interface Star { x: number; y: number; r: number; p: number; s: number }
  let stars: Star[] = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.floor((canvas.width * canvas.height) / 6000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.3 + 0.2,
      p: Math.random() * Math.PI * 2,
      s: Math.random() * 0.05 + 0.01,
    }));
  }

  function draw(t: number) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const st of stars) {
      const tw = reduced ? 0.8 : 0.55 + 0.45 * Math.sin(t / 900 + st.p);
      ctx.globalAlpha = tw;
      ctx.fillStyle = '#dfe6ff';
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fill();
      if (!reduced) {
        st.x -= st.s;
        if (st.x < 0) st.x = canvas.width;
      }
    }
    ctx.globalAlpha = 1;
    if (!reduced) requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(draw);
</script>
```

- [ ] **Step 3: Write src/layouts/Layout.astro**

```astro
---
import Starfield from '../components/Starfield.astro';
import '../styles/global.css';

interface Props {
  title: string;
  description: string;
}

const { title, description } = Astro.props;
---
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content={description} />
    <link
      rel="icon"
      href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🕳️</text></svg>"
    />
    <title>{title}</title>
  </head>
  <body>
    <Starfield />
    <slot />
  </body>
</html>
```

- [ ] **Step 4: Rewrite src/pages/index.astro to use layout**

```astro
---
import Layout from '../layouts/Layout.astro';
import { site } from '../data/site';
---
<Layout title={site.name} description={site.intro}>
  <main>
    <h1 style="padding:4rem 1.5rem">{site.name}</h1>
  </main>
</Layout>
```

- [ ] **Step 5: Verify build + visual**

Run: `npm run build`
Expected: exit 0.

Run: `npm run dev` (background), open http://localhost:4321 — dark page, twinkling drifting stars, name rendered. Kill dev server after.

- [ ] **Step 6: Commit**

```bash
git add src/styles/global.css src/components/Starfield.astro src/layouts/Layout.astro src/pages/index.astro
git commit -m "feat: dark astronomy theme, layout, canvas starfield"
```

---

### Task 4: Black hole shader + hero section

**Files:**
- Create: `src/components/BlackHole.astro`
- Create: `src/components/Hero.astro`
- Modify: `src/pages/index.astro` (render Hero)

**Interfaces:**
- Consumes: `site.name`, `site.tagline`, `site.intro`, `site.contact.resume` from Task 2; `.btn .btn-primary` from Task 3.
- Produces: `<Hero />` (no props — reads `site` itself). `BlackHole.astro` (no props) renders a full-viewport-height shader canvas with CSS fallback element `#bh-fallback`.

- [ ] **Step 1: Write src/components/BlackHole.astro**

```astro
---
---
<div id="bh-wrap" aria-hidden="true">
  <canvas id="bh-canvas"></canvas>
  <div id="bh-fallback"></div>
</div>

<style>
  #bh-wrap {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }
  #bh-canvas {
    width: 100%;
    height: 100%;
    display: block;
  }
  #bh-fallback {
    display: none;
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 50% 50%, transparent 0 9%, rgba(255, 154, 60, 0.9) 10.5%, rgba(255, 106, 43, 0.35) 16%, transparent 30%),
      radial-gradient(ellipse 60% 18% at 50% 50%, rgba(255, 200, 140, 0.5), transparent 70%),
      #060810;
  }
  #bh-wrap.fallback #bh-canvas { display: none; }
  #bh-wrap.fallback #bh-fallback { display: block; }
</style>

<script>
  const wrap = document.getElementById('bh-wrap')!;
  const canvas = document.getElementById('bh-canvas') as HTMLCanvasElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

  const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  uv.x += u_mouse.x * 0.05;
  uv.y += u_mouse.y * 0.03;

  float r = length(uv);
  float rs = 0.14;
  vec3 col = vec3(0.0);

  // lensed background stars
  vec2 bend = uv * (1.0 - rs * rs / (r * r + 1e-4));
  vec2 sp = floor(bend * 240.0);
  float st = pow(hash(sp), 40.0);
  st *= smoothstep(rs * 1.15, rs * 1.6, r);
  col += vec3(st) * (0.6 + 0.4 * sin(u_time + hash(sp) * 6.28));

  // accretion disk (squashed polar space = disk seen edge-on-ish)
  float ang = atan(uv.y * 3.2, uv.x);
  float rd = length(vec2(uv.x, uv.y * 3.2));
  float disk = smoothstep(rs * 1.1, rs * 1.35, rd) * smoothstep(rs * 3.2, rs * 1.9, rd);
  float swirl = noise(vec2(rd * 14.0 - u_time * 0.9, ang * 3.0 + u_time * 0.35));
  disk *= 0.55 + 0.45 * swirl;
  float doppler = 0.65 + 0.35 * sin(ang - 0.4);
  vec3 diskCol = mix(vec3(1.0, 0.45, 0.12), vec3(1.0, 0.9, 0.7), smoothstep(rs * 2.6, rs * 1.2, rd));
  col += diskCol * disk * doppler * 1.6;

  // photon ring
  float ring = exp(-pow((r - rs * 1.18) * 60.0, 2.0));
  col += vec3(1.0, 0.85, 0.6) * ring * 1.2;

  // event horizon
  col *= smoothstep(rs * 0.98, rs * 1.06, r);

  // ambient glow
  col += vec3(1.0, 0.5, 0.15) * 0.06 / (1.0 + 30.0 * abs(r - rs * 1.3));

  gl_FragColor = vec4(pow(col, vec3(0.85)), 1.0);
}
`;

  function initGL(): (() => void) | null {
    const gl = canvas.getContext('webgl', { antialias: false });
    if (!gl) return null;

    function compile(type: number, src: string) {
      const sh = gl!.createShader(type)!;
      gl!.shaderSource(sh, src);
      gl!.compileShader(sh);
      if (!gl!.getShaderParameter(sh, gl!.COMPILE_STATUS)) {
        console.error(gl!.getShaderInfoLog(sh));
        return null;
      }
      return sh;
    }

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return null;

    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');

    let mx = 0;
    let my = 0;
    window.addEventListener('pointermove', (e) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    });

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      gl!.viewport(0, 0, canvas.width, canvas.height);
    }
    window.addEventListener('resize', resize);
    resize();

    let raf = 0;
    let visible = true;
    const start = performance.now();

    function frame() {
      gl!.uniform2f(uRes, canvas.width, canvas.height);
      gl!.uniform1f(uTime, (performance.now() - start) / 1000);
      gl!.uniform2f(uMouse, mx, my);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      if (!reduced && visible) raf = requestAnimationFrame(frame);
    }

    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !reduced) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(frame);
      }
    }).observe(canvas);

    return frame;
  }

  const frame = initGL();
  if (frame) {
    frame(); // renders at least one frame (also the only frame when reduced motion)
  } else {
    wrap.classList.add('fallback');
  }
</script>
```

- [ ] **Step 2: Write src/components/Hero.astro**

```astro
---
import BlackHole from './BlackHole.astro';
import { site } from '../data/site';
---
<header class="hero">
  <BlackHole />
  <div class="hero-content">
    <h1>{site.name}</h1>
    <p class="tagline">{site.tagline}</p>
    <p class="intro">{site.intro}</p>
    <nav class="cta">
      <a class="btn btn-primary" href="#games">Play My Games</a>
      <a class="btn" href="#work">Work</a>
      <a class="btn" href={site.contact.resume} download>Resume</a>
    </nav>
  </div>
  <a class="scroll-hint" href="#games" aria-label="Scroll down">▾</a>
</header>

<style>
  .hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: flex-end;
    justify-content: center;
  }
  .hero-content {
    position: relative;
    text-align: center;
    padding: 0 1.5rem 14vh;
    max-width: 720px;
  }
  h1 {
    font-size: clamp(2.2rem, 6vw, 3.6rem);
    margin: 0 0 0.4rem;
    text-shadow: 0 0 30px rgba(255, 154, 60, 0.35);
  }
  .tagline {
    color: var(--accent-soft);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    font-size: 0.9rem;
    margin: 0 0 1rem;
  }
  .intro { color: var(--muted); margin: 0 0 1.8rem; }
  .cta { display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap; }
  .scroll-hint {
    position: absolute;
    bottom: 2vh;
    left: 50%;
    transform: translateX(-50%);
    color: var(--muted);
    text-decoration: none;
    font-size: 1.4rem;
  }
</style>
```

- [ ] **Step 3: Rewrite src/pages/index.astro**

```astro
---
import Layout from '../layouts/Layout.astro';
import Hero from '../components/Hero.astro';
import { site } from '../data/site';
---
<Layout title={`${site.name} — Backend Engineer`} description={site.intro}>
  <Hero />
  <main>
    <!-- sections added in later tasks -->
  </main>
</Layout>
```

- [ ] **Step 4: Verify build + visual**

Run: `npm run build`
Expected: exit 0.

Run: `npm run dev`, open http://localhost:4321.
Expected: black hole with orange accretion disk + photon ring rotating slowly in hero; mouse move tilts view; name/tagline/CTAs over it. Kill dev server.

- [ ] **Step 5: Verify fallback**

In browser devtools console on the dev page, run `document.getElementById('bh-wrap').classList.add('fallback')` — CSS gradient black hole appears. (Full no-WebGL path is exercised automatically when `getContext('webgl')` returns null.)

- [ ] **Step 6: Commit**

```bash
git add src/components/BlackHole.astro src/components/Hero.astro src/pages/index.astro
git commit -m "feat: WebGL gravitational-lensing black hole hero with fallbacks"
```

---

### Task 5: Games section + screenshots

**Files:**
- Create: `src/components/GameCard.astro`
- Create: `src/components/Section.astro`
- Create: `public/screenshots/my_gta.png` (captured)
- Create: `public/screenshots/pixel-dweller.png` (captured)
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `GameEntry` shape + `site.games` from Task 2; `.card .btn` from Task 3.
- Produces: `<Section id title sub>` wrapper with slot (used by Tasks 6–7); `<GameCard game={GameEntry} />`.

- [ ] **Step 1: Capture game screenshots**

```bash
npx playwright install chromium
npx playwright screenshot --viewport-size=1280,720 --wait-for-timeout=20000 "https://pratyu2364-prime.github.io/my_gta/" public/screenshots/my_gta.png
npx playwright screenshot --viewport-size=1280,720 --wait-for-timeout=30000 "https://pratyu2364-prime.github.io/pixel-dweller/" public/screenshots/pixel-dweller.png
```

Then LOOK at both PNGs (Read tool). If a capture shows only a loading screen/black frame, delete that PNG and set that game's `image: null` in `src/data/site.ts` — the card renders a themed gradient placeholder instead. Do not ship a loading-screen screenshot.

- [ ] **Step 2: Write src/components/Section.astro**

```astro
---
interface Props {
  id: string;
  title: string;
  sub: string;
}
const { id, title, sub } = Astro.props;
---
<section class="section" id={id}>
  <p class="section-sub">{sub}</p>
  <h2 class="section-title">{title}</h2>
  <slot />
</section>
```

- [ ] **Step 3: Write src/components/GameCard.astro**

```astro
---
import type { GameEntry } from '../data/site';

interface Props {
  game: GameEntry;
}
const { game } = Astro.props;
---
<article class="card game-card">
  {game.image
    ? <img src={game.image} alt={`${game.title} screenshot`} loading="lazy" />
    : <div class="placeholder" aria-hidden="true">{game.title}</div>}
  <div class="body">
    <h3>{game.title}</h3>
    <p class="tech">{game.tech}</p>
    <p>{game.blurb}</p>
    <div class="actions">
      <a class="btn btn-primary" href={game.playUrl} target="_blank" rel="noopener">Play</a>
      <a class="btn" href={game.sourceUrl} target="_blank" rel="noopener">Source</a>
    </div>
  </div>
</article>

<style>
  .game-card { padding: 0; overflow: hidden; display: flex; flex-direction: column; }
  img, .placeholder { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; }
  .placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.6rem;
    font-weight: 700;
    color: var(--accent-soft);
    background: radial-gradient(circle at 30% 40%, rgba(255, 154, 60, 0.35), transparent 60%), linear-gradient(160deg, #10142a, #060810);
  }
  .body { padding: 1.2rem 1.4rem 1.5rem; }
  h3 { margin: 0 0 0.1rem; }
  .tech { color: var(--accent); font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; margin: 0 0 0.6rem; }
  .actions { display: flex; gap: 0.7rem; margin-top: 0.9rem; }
</style>
```

- [ ] **Step 4: Add games section to src/pages/index.astro**

Replace the `<main>` element with:

```astro
  <main>
    <Section id="games" title="Games I've Built" sub="Event Horizon Arcade">
      <div class="games-grid">
        {site.games.map((game) => <GameCard game={game} />)}
      </div>
    </Section>
  </main>

  <style>
    .games-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.6rem;
    }
  </style>
```

and add to frontmatter imports:

```astro
import Section from '../components/Section.astro';
import GameCard from '../components/GameCard.astro';
```

- [ ] **Step 5: Verify build + visual**

Run: `npm run build`
Expected: exit 0; `dist/screenshots/` contains kept PNGs.
Dev-server check: two game cards render with images (or placeholder), Play/Source open in new tabs.

- [ ] **Step 6: Commit**

```bash
git add src/components/Section.astro src/components/GameCard.astro src/pages/index.astro public/screenshots src/data/site.ts
git commit -m "feat: games showcase with playable links and screenshots"
```

---

### Task 6: Work + projects sections

**Files:**
- Create: `src/components/WorkCard.astro`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `site.work`, `site.projects`, `WorkHighlight` from Task 2; `Section` from Task 5.
- Produces: `<WorkCard title detail />`; work + projects markup in page.

- [ ] **Step 1: Write src/components/WorkCard.astro**

```astro
---
interface Props {
  title: string;
  detail: string;
}
const { title, detail } = Astro.props;
---
<article class="card">
  <h3>{title}</h3>
  <p>{detail}</p>
</article>

<style>
  h3 { margin: 0 0 0.5rem; color: var(--accent-soft); font-size: 1.05rem; }
  p { margin: 0; color: var(--text); font-size: 0.95rem; }
</style>
```

- [ ] **Step 2: Add work + projects sections inside `<main>` after games section**

```astro
    <Section id="work" title={site.work.company} sub="Gravitational Field · Experience">
      <div class="roles">
        {site.work.roles.map((role) => (
          <p class="role"><strong>{role.title}</strong> <span>{role.period}</span></p>
        ))}
      </div>
      <div class="work-grid">
        {site.work.highlights.map((h) => <WorkCard title={h.title} detail={h.detail} />)}
      </div>
      <p class="edu">{site.education}</p>
    </Section>

    <Section id="projects" title="Projects" sub="Deep Space Probes">
      <div class="work-grid">
        {site.projects.map((p) => (
          <article class="card">
            <h3 class="proj-title">{p.title}</h3>
            <p class="proj-tech">{p.tech}</p>
            <p>{p.detail}</p>
            <a class="btn" href={p.sourceUrl} target="_blank" rel="noopener">Source</a>
          </article>
        ))}
      </div>
    </Section>
```

Add import `import WorkCard from '../components/WorkCard.astro';` and extend the page `<style>` with:

```css
    .roles { margin-bottom: 1.6rem; }
    .role { margin: 0.2rem 0; }
    .role span { color: var(--muted); margin-left: 0.6rem; font-size: 0.9rem; }
    .work-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.4rem;
    }
    .edu { color: var(--muted); margin-top: 1.8rem; font-size: 0.95rem; }
    .proj-title { margin: 0 0 0.1rem; color: var(--accent-soft); }
    .proj-tech { color: var(--accent); font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; margin: 0 0 0.6rem; }
```

- [ ] **Step 3: Verify build + visual**

Run: `npm run build` — exit 0. Dev check: 4 work highlight cards, roles + education line, job-hunt project card with Source link.

- [ ] **Step 4: Commit**

```bash
git add src/components/WorkCard.astro src/pages/index.astro
git commit -m "feat: work experience and projects sections"
```

---

### Task 7: Skills + contact + resume

**Files:**
- Create: `public/resume.pdf` (copied)
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: `site.skills`, `site.contact` from Task 2; `Section` from Task 5.
- Produces: complete page content; `/resume.pdf` served.

- [ ] **Step 1: Copy resume**

```bash
cp "/mnt/c/Users/Pratyush Upadhyay/Downloads/RESUME_UPDATED.pdf" public/resume.pdf
```

- [ ] **Step 2: Add skills + contact sections inside `<main>` after projects section**

```astro
    <Section id="skills" title="Skills" sub="Orbital Mechanics">
      <div class="skills">
        {site.skills.map((sg) => (
          <div class="skill-group">
            <h3>{sg.group}</h3>
            <div>{sg.items.map((item) => <span class="chip">{item}</span>)}</div>
          </div>
        ))}
      </div>
    </Section>

    <Section id="contact" title="Get In Touch" sub="Transmission · Contact">
      <p class="contact-line">
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
      </p>
      <div class="contact-links">
        {site.contact.links.map((l) => (
          <a class="btn" href={l.url} target="_blank" rel="noopener">{l.label}</a>
        ))}
        <a class="btn btn-primary" href={site.contact.resume} download>Download Resume</a>
      </div>
      <footer class="footer">© {new Date().getFullYear()} {site.name} · built with Astro, one black hole, and zero phone numbers</footer>
    </Section>
```

Extend page `<style>` with:

```css
    .skills { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.4rem; }
    .skill-group h3 { margin: 0 0 0.5rem; font-size: 1rem; color: var(--accent-soft); }
    .contact-line { font-size: 1.2rem; margin: 0 0 1.4rem; }
    .contact-links { display: flex; gap: 0.8rem; flex-wrap: wrap; }
    .footer { margin-top: 4rem; color: var(--muted); font-size: 0.85rem; }
```

- [ ] **Step 3: Verify full page**

Run: `npm run build` — exit 0. Verify no phone number: `grep -ri "6351895265" dist/ && echo FAIL || echo PASS` → PASS (note: the resume PDF itself contains it — that's expected, user chose to publish resume).
Dev check: full scroll — hero → games → work → projects → skills → contact; resume downloads; mailto works.

- [ ] **Step 4: Commit**

```bash
git add public/resume.pdf src/pages/index.astro
git commit -m "feat: skills and contact sections with resume download"
```

---

### Task 8: Deploy to GitHub Pages

**Files:**
- Create: `.github/workflows/deploy.yml`
- Create: `README.md`

**Interfaces:**
- Consumes: everything.
- Produces: live site at https://pratyu2364-prime.github.io/.

- [ ] **Step 1: Write .github/workflows/deploy.yml**

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: withastro/action@v3
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 2: Write README.md**

```markdown
# pratyu2364-prime.github.io

Personal portfolio — black-hole themed. Astro static site, raw WebGL lensing shader, deployed to GitHub Pages via Actions.

- Live: https://pratyu2364-prime.github.io/
- Content lives in `src/data/site.ts` — edit there, push to `main`, Actions deploys.

## Dev

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # static output in dist/
```
```

- [ ] **Step 3: Create GitHub repo and push**

```bash
git add .github/workflows/deploy.yml README.md
git commit -m "feat: GitHub Actions deploy workflow"
gh repo create pratyu2364-prime.github.io --public --source . --push
```

Expected: repo created, main pushed.

- [ ] **Step 4: Set Pages source to GitHub Actions**

```bash
gh api -X POST repos/pratyu2364-prime/pratyu2364-prime.github.io/pages -f build_type=workflow 2>/dev/null || gh api -X PUT repos/pratyu2364-prime/pratyu2364-prime.github.io/pages -f build_type=workflow
```

Expected: HTTP 201 (POST) or 204 (PUT). If workflow already ran and failed before this, re-run: `gh run rerun --repo pratyu2364-prime/pratyu2364-prime.github.io $(gh run list --repo pratyu2364-prime/pratyu2364-prime.github.io --limit 1 --json databaseId --jq '.[0].databaseId')`

- [ ] **Step 5: Watch deploy, verify live**

```bash
gh run watch --repo pratyu2364-prime/pratyu2364-prime.github.io $(gh run list --repo pratyu2364-prime/pratyu2364-prime.github.io --limit 1 --json databaseId --jq '.[0].databaseId') --exit-status
curl -sI https://pratyu2364-prime.github.io/ | head -1
curl -s https://pratyu2364-prime.github.io/ | grep -o "Pratyush Upadhyay" | head -1
curl -sI https://pratyu2364-prime.github.io/resume.pdf | head -1
```

Expected: run succeeds; `HTTP/2 200`; name found; resume 200.

- [ ] **Step 6: Final commit check**

Run: `git status` — clean tree, everything pushed.

---

## Self-Review Notes

- Spec coverage: hero/games/work/projects/skills/contact (Tasks 4–7), shader + starfield + fallbacks (Tasks 3–4), data-driven content (Task 2), Actions→Pages deploy (Task 8), resume in public (Task 7), no-phone check (Task 7 Step 3). Lighthouse/mobile check from spec runs post-deploy — verify manually after Task 8.
- No unit-test framework: static site, verification = build + visual + curl checks (documented in Global Constraints).
