# SkillCut — Open-Source AI Video Studio & Modular Skills Engine

> 🇺🇸 **English** | [🇵🇹 Ler em Português](./README.pt.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933.svg)](https://nodejs.org/)
[![Skills](https://img.shields.io/badge/Agent%20Skills-28%20Included-blue.svg)](#included-skills-28-built-in)
[![3D Engines](https://img.shields.io/badge/3D%20Engines-7%20Supported-purple.svg)](#multi-engine-3d-architecture)
[![Instagram](https://img.shields.io/badge/Instagram-%40helcionicolau-E4405F.svg?logo=instagram&logoColor=white)](https://www.instagram.com/helcionicolau)

**SkillCut** is a local-first, open-source **AI video creation and editing studio** powered by reusable **Agent Skills** (`.agents/skills/`), **7 combinable 3D/WebGL engines**, **FFmpeg native compositing**, **local voice cloning / Whisper ASR**, and a **local SQLite database** (`data/studio.db`).

Instead of re-prompting your AI agent from scratch on every video, SkillCut lets you:
1. **Reverse-engineer any viral visual style** from 2–5 reference videos into an objective, metric-driven `GUIA.md` and promote it into a permanent, reusable **Style Skill**.
2. **Produce original 3D, illustrated, or procedural videos** (Shorts, Reels, TikTok, YouTube) from scratch — always validating a **10–20s demo** through a **blind Visual Critic QA loop** before final rendering.
3. **Edit real talking-head camera footage** in viral American YouTube/Reels style — automated silence detection, Whisper word timestamps (`video:prep`), rhythmic punch-ins, transparent 2D/3D overlays, full-screen motion-graphics B-rolls, and synchronized SFX composited natively in FFmpeg.

> Compatible with agentic coding environments that support `.agents/skills/` and `AGENTS.md` (such as **Antigravity**, **Claude Code**, **Cursor**, **Codex**, and similar agents).

---

## Table of Contents

- [How SkillCut Works](#how-skillcut-works)
- [Multi-Engine 3D Architecture](#multi-engine-3d-architecture)
- [Included Skills (28 Built-in)](#included-skills-28-built-in)
- [Prerequisites & Installation](#prerequisites--installation)
- [Quick Start: 3 Real Workflows](#quick-start-3-real-workflows)
  - [Workflow 1: Create a Video Using an Existing Style Skill](#workflow-1-create-a-video-using-an-existing-style-skill)
  - [Workflow 2: Edit Your Own Talking-Head Video (American Style)](#workflow-2-edit-your-own-talking-head-video-american-style)
  - [Workflow 3: Learn a New Visual Style & Build a Reusable Skill](#workflow-3-learn-a-new-visual-style--build-a-reusable-skill)
- [How to Expand Existing Skills or Add New Ones](#how-to-expand-existing-skills-or-add-new-ones)
- [Voiceover, Local Voice Cloning & Whisper ASR](#voiceover-local-voice-cloning--whisper-asr)
- [Complete CLI Reference](#complete-cli-reference)
- [Project Structure](#project-structure)
- [Quality Principles (Golden Rules)](#quality-principles-golden-rules)
- [Contributing](#contributing)
- [Author & Contact](#author--contact)
- [License](#license)

---

## How SkillCut Works

SkillCut operates in two interconnected studio modes, backed by a persistent local SQLite database (`data/studio.db`):

```mermaid
flowchart LR
    A[User Idea or Raw Footage] --> B[engine-orchestrator]
    B -->|New Visual Style| C[ref-collector<br/>2-5 References]
    C --> D[style-guide-builder<br/>Metrics + GUIA.md]
    D --> E[10-20s Demo Render]
    E --> F[visual-critic<br/>Blind Frame QA]
    F -->|Fix Loop| E
    F -->|Approved| G[style-skill-factory<br/>.agents/skills/style-slug]

    B -->|Existing Style Skill| H[video-producer<br/>or talking-head video:prep]
    G --> H
    H --> I[Multi-Engine Render<br/>+ FFmpeg Composite]
    I --> J[visual-critic QA]
    J -->|Approved| K[Final MP4 Output]
```

---

## Multi-Engine 3D Architecture

SkillCut is **not locked to a single renderer**. The studio selects or **combines** the best engine(s) for each visual style:

| Engine ID | Technology | Best Used For |
|---|---|---|
| `threejs` | **Three.js** | Versatile 3D scenes, procedural 2D/3D stickman IK, voxel worlds, PBR cutaway documentaries, camera choreography. |
| `react-three-fiber` | **React Three Fiber** | Declarative Three.js (`drei`, `postprocessing`), HTML/CSS motion-graphics overlays, glassmorphism cards, kinetic UI. |
| `ogl` | **OGL** | Ultra-lightweight WebGL for custom GLSL shaders, golden/neon bloom, paper grain, particle warps, and pure motion graphics. |
| `babylonjs` | **Babylon.js** | Advanced PBR, global illumination, integrated physics (Havok), and complex particle simulations. |
| `playcanvas` | **PlayCanvas** | High-performance WebGL/WebGPU scenes, lightmaps, and game-style 3D environments. |
| `aframe` | **A-Frame** | Declarative HTML/ECS built on Three.js for rapid prototyping, expositive scenes, and 360° spaces. |
| `cesiumjs` | **CesiumJS** | Real geospatial 3D globe, terrain, 3D maps, flight/trade routes, and geopolitical documentaries. |

---

## Included Skills (28 Built-in)

All Skills live in `.agents/skills/` and are automatically discovered by compatible AI agents.

### 1. Core Studio Pipeline (6 Skills)
| Skill | Role |
|---|---|
| `engine-orchestrator` | Main studio entry point: routes between learning a new style, producing a video, or inspecting SQLite memory. |
| `ref-collector` | Collects 2–5 reference videos, extracts metadata/keyframes, and registers them in SQLite. |
| `style-guide-builder` | Performs frame-by-frame reverse engineering (pacing, HEX palettes, lighting, safe zones) and writes `GUIA.md`. |
| `style-skill-factory` | Converts a validated `GUIA.md` + QA lessons into a permanent Skill — also includes **Evolution Mode** to expand existing Skills with new references. |
| `video-producer` | Interviews the user (topic, platform, aspect ratio, duration, voice), writes an original script, renders a 10–20s demo first, then produces the final video. |
| `visual-critic` | **Blind QA reviewer**: inspects rendered contact sheets without reading scene code, lists concrete visual/physical bugs, and logs QA lessons to SQLite. |

### 2. Ready-to-Use Style Skills (4 Validated Styles)
| Style Skill | Description & Variants | Primary Engines |
|---|---|---|
| [`style-doc-3d-narrativo`](./.agents/skills/style-doc-3d-narrativo/SKILL.md) | Veritasium / Zack D. Films-style 3D cutaway documentaries & engineering explainers with PBR metallic hero objects, HUD cards, and safe-zone captions. | `threejs` + `react-three-fiber` |
| [`style-deep-primate-psychology`](./.agents/skills/style-deep-primate-psychology/SKILL.md) | Illustrated psychology explainers with **Variant A** (Editorial Cartoon + emotion-coded pastels) and **Variant B** (Minimalist Cream-Paper Pencil/Watercolor Mannequin) + karaoke captions. | `threejs` + `react-three-fiber` + `ogl` |
| [`style-alan-becker-stickman`](./.agents/skills/style-alan-becker-stickman/SKILL.md) | 24fps procedural stickman animation with 2-Bone Analytical IK & curved Bézier spines. **Variant A**: Stickman vs. Code/Math/Physics on `#000000` with Golden Bloom. **Variant B**: 2.5D/3D crisp pixel Voxel world. | `threejs` + `ogl` |
| [`style-talking-head-americano`](./.agents/skills/style-talking-head-americano/SKILL.md) | Viral American YouTube & Reels editing for **real camera footage**: `video:prep` silence removal + Whisper word timestamps, punch-in zooms, transparent 2D/3D overlays (glass cards, 3D orbiting icons, live terminal), full-screen motion B-rolls, and SFX composited in FFmpeg. **Variant A** (Tech Cyber-Neon Dark) & **Variant B** (Editorial Minimalist Dark) + expandable [`EFFECTS_CATALOG.md`](./workspace/styles/talking-head-americano/EFFECTS_CATALOG.md). | `react-three-fiber` + `threejs` + `ogl` + `FFmpeg` |

### 3. Technical & Multimedia Skills (18 Skills)
- **13 Three.js Specialist Skills**: `threejs-fundamentals`, `threejs-geometry`, `threejs-materials`, `threejs-lighting`, `threejs-textures`, `threejs-animation`, `threejs-shaders`, `threejs-postprocessing`, `threejs-loaders`, `threejs-interaction`, `threejs-performance`, `threejs-asset-pipeline`, `threejs-react-three-fiber`.
- **5 Media & Direction Skills**: `shot-director` (cinematography & 22 camera moves), `rea-video` (reverse-engineering videos), `watch` (video/transcript inspection), `voicestudio` (local TTS & voice cloning API), `webapp-testing` (Playwright inspection).

---

## Prerequisites & Installation

### 1. Required Tools
- **Node.js 20+** — [nodejs.org](https://nodejs.org/)
- **FFmpeg** (video/audio processing & compositing)
  - Windows: `winget install Gyan.FFmpeg`
  - macOS: `brew install ffmpeg`
  - Linux (Ubuntu/Debian): `sudo apt install ffmpeg`
- **Chromium / Microsoft Edge / Google Chrome** (used headless via `playwright-core` for rendering 3D/HTML frames).

### 2. Optional Tools (Highly Recommended)
- **yt-dlp** (for downloading short reference clips during Style Engineering):
  - Windows: `winget install yt-dlp.yt-dlp`
  - macOS: `brew install yt-dlp`
  - Linux: `pip install yt-dlp`
- **edge-tts** (free neural voices via Python):
  ```bash
  pip install edge-tts
  ```
- **VoiceStudio** (100% local open-source voice cloning + Faster-Whisper ASR at `http://127.0.0.1:3900`):
  - Download from [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio)

### 3. Clone & Initialize SkillCut

```bash
git clone https://github.com/helciobusiness/skillcut.git
cd skillcut
npm install
npm run build
npm run db:init
npm run studio -- voice:seed
```

Verify everything is ready:
```bash
npm run studio -- status
npm run studio -- engines
```

---

## Quick Start: 3 Real Workflows

Open this repository in your AI agent IDE (**Antigravity**, **Claude Code**, **Cursor**, etc.) — it will automatically read `AGENTS.md` and discover all 28 Skills in `.agents/skills/`.

### Workflow 1: Create a Video Using an Existing Style Skill
Just tell your agent what you want:
> *"Create a 15-second 9:16 vertical demo using `style-alan-becker-stickman` (Variant A) explaining how recursion works, using procedural SFX."*

What happens automatically:
1. `video-producer` activates `style-alan-becker-stickman` and reads its `GUIA.md`.
2. Writes an original beat-by-beat script and registers the project in `data/studio.db`.
3. Builds and renders a **10–20s demo** + contact sheet (`demo-sheet.jpg`).
4. Spawns the **blind `visual-critic` agent** (which inspects frames without reading code) to catch physics/layout/contrast bugs.
5. Fixes every reported issue, logs the QA review in SQLite, and outputs your final MP4.

### Workflow 2: Edit Your Own Talking-Head Video (American Style)
1. Drop your raw camera video (e.g., `my-video.mp4`) into `workspace/inbox/`.
2. *(Optional)* Open **VoiceStudio** locally so Whisper automatically generates exact word-level timestamps.
3. Run preparation (or ask your agent to do it):
   ```bash
   npm run studio -- video:prep --in "workspace/inbox/my-video.mp4" --out-dir "workspace/projects/my-video/prep"
   ```
   This extracts video metadata (`width`, `height`, `fps`, `duration`), detects silence intervals (`silences[]`), outputs normalized `speech_16k.wav` (`-15 LUFS`), and generates `transcript_whisper.json` + `prep_manifest.json`.
4. Ask your agent:
   > *"Edit `workspace/inbox/my-video.mp4` using `style-talking-head-americano` (Variant B: Editorial Minimalist Dark). Start with a 15-second demo of the opening hook."*
5. SkillCut renders **only** the short 2–5s transparent overlays and motion B-rolls, then composites them directly onto your native camera footage in **FFmpeg** (fast even on laptops without dedicated NVIDIA GPUs!), keeping your face/eyes 100% unobstructed.

### Workflow 3: Learn a New Visual Style & Build a Reusable Skill
Found a viral YouTube/Reels style you want to master?
> *"Learn a new video style called `geopolitical-3d-maps` from these 3 reference links: [link1], [link2], [link3]."*

What happens automatically:
1. `ref-collector` registers the style and references in SQLite and downloads short analysis clips.
2. `style-guide-builder` extracts contact sheets, measures real cut cadence, HEX palettes, lighting, and camera moves, picks the best 3D engine(s) (e.g., `cesiumjs` + `threejs`), and writes `workspace/styles/<slug>/GUIA.md`.
3. Produces a short 10–20s proof-of-concept demo and runs blind `visual-critic` QA.
4. `style-skill-factory` packages the validated guide + QA lessons into `.agents/skills/style-<slug>/SKILL.md` so you can reuse that style forever with a single prompt.

---

## How to Expand Existing Skills or Add New Ones

SkillCut is designed to **grow over time** as you and the community discover new visual effects and editing models.

### Expanding an Existing Style Skill (Evolution Mode)
Want to add new talking-head transitions, cards, or B-roll templates to `style-talking-head-americano` (or any other Skill)?
Simply send new reference links to your agent:
> *"Analyze these 2 new reference videos and expand `style-talking-head-americano` with the new effects."*

The studio's **Evolution Mode** (`style-skill-factory` + `style-talking-head-americano`) will:
1. Register the new references in SQLite (`npm run studio -- ref:add ...`).
2. Extract frames and catalog new modular effects (`OVL-XX`, `BRO-XX`, `CAM-XX`, `SFX-XX`) in `EFFECTS_CATALOG.md` (and add new Variants in `GUIA.md` if distinct).
3. Sync `workspace/styles/<slug>/` → `.agents/skills/style-<slug>/references/` and bump the Skill version in SQLite **without ever erasing prior lessons or effects**.

### Creating a New Skill Manually (or via PR)
Every Skill follows a clean, lightweight folder structure:
```text
.agents/skills/style-<your-style>/
├── SKILL.md                  # YAML frontmatter + concise rules + Forbidden Mistakes
└── references/
    ├── GUIA.md               # Measured metrics, HEX palettes, camera choreography, QA checklist
    └── EFFECTS_CATALOG.md    # Optional modular effects library
```
See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for the full Skill authoring template and Pull Request checklist!

---

## Voiceover, Local Voice Cloning & Whisper ASR

SkillCut supports two voice providers out of the box:

1. **Neural Voices (`edge-tts`)**: Seeded with `npm run studio -- voice:seed` (Portuguese PT-PT/PT-BR presets included; you can add any `edge-tts` voice in English, Spanish, French, etc., via `voice:add`).
2. **100% Local Voice Cloning + Whisper (`VoiceStudio`)**:
   - Open the desktop app [VoiceStudio](https://github.com/debpalash/VoiceStudio) (`http://127.0.0.1:3900`).
   - Record or import a clean voice sample inside VoiceStudio.
   - Sync your local cloned voices directly into SkillCut's SQLite database:
     ```bash
     npm run studio -- voice:vs-health
     npm run studio -- voice:vs-sync
     npm run studio -- voice:list
     ```
   - Set your default voice and synthesize audio normalized to `-15 LUFS`:
     ```bash
     npm run studio -- voice:default --slug "<your-voice-slug>"
     npm run studio -- voice:speak --text "Hello world!" --out "test.wav"
     ```

---

## Complete CLI Reference

All database and media preparation operations run via `npm run studio -- <command>`:

| Command | Description |
|---|---|
| `init` / `status` | Initialize `data/studio.db` or show counts of styles, refs, guides, skills, voices, projects, and QA reviews. |
| `backup` | Create a timestamped backup of `data/studio.db` inside `data/backups/`. |
| `engines` | List all 7 supported 3D rendering engines and recommendations. |
| `style:add` / `style:list` / `style:show` | Register, list, or inspect saved video styles and their references. |
| `ref:add` | Register a reference video URL/path and metadata under a style. |
| `guide:add` | Register a new version of a style's `GUIA.md` (`--validated`). |
| `skill:add` | Register or version-bump a permanent Style Skill in SQLite. |
| `project:add` / `project:list` | Track video production projects, platforms, aspect ratios, and engines. |
| `qa:add` | Log blind `visual-critic` issues, fixes, approval status, and lessons learned. |
| `voice:seed` / `voice:list` / `voice:add` / `voice:default` | Manage neural and cloned voice profiles in SQLite. |
| `voice:speak` | Synthesize narration WAV (`-15 LUFS`) + optional subtitles or ambient bed. |
| `voice:vs-health` / `voice:vs-sync` | Check local VoiceStudio server health and sync cloned voices. |
| `video:prep` | Analyze real talking-head footage: `ffprobe`, `silencedetect`, normalized 16kHz WAV, and optional local Whisper JSON transcript. |
| `help` | Print full CLI flags and usage. |

---

## Project Structure

```text
skillcut/
├── AGENTS.md                        # Global studio rules & agent skill routing
├── CONTRIBUTING.md                  # Guide to contributing new Skills, effects & code
├── LICENSE                          # MIT License
├── README.md                        # English documentation
├── README.pt.md                     # Portuguese documentation
├── .agents/skills/                  # 28 modular Agent Skills (6 core + 4 styles + 18 tech)
├── src/
│   ├── cli.ts                       # Studio CLI (`npm run studio -- ...`)
│   ├── db/                          # Local SQLite layer (sql.js) & 7-engine catalog
│   ├── audio/                       # edge-tts + local VoiceStudio integration
│   └── video/                       # Talking-head preparation (`talkingHeadPrep.ts`)
├── workspace/
│   ├── inbox/                       # Drop raw talking-head camera footage here (gitignored)
│   ├── styles/<slug>/               # Style guides (`GUIA.md`) & effects catalogs
│   ├── projects/                    # Local video builds & renders (generated locally)
│   └── voices/                      # Local voice samples & tests (gitignored)
└── data/                            # Local SQLite database & backups (gitignored)
```

---

## Quality Principles (Golden Rules)

1. **Style, never plagiarism**: Every script, character, and visual composition is 100% original.
2. **Demo first (10–20s)**: Never spend compute rendering a full video before validating a short demo.
3. **Blind Visual Critic**: Always inspect rendered contact sheets without reading scene code to catch clipping, alignment, lighting, safe-zone, or readability defects.
4. **CPU-friendly compositing**: For real talking-head footage, render only 2–5s transparent overlays/B-rolls and composite natively in FFmpeg.
5. **Persistent studio memory**: Every style, reference, guide version, Skill version, and QA lesson is tracked in `data/studio.db`.

---

## Contributing

We want **SkillCut** to become a thriving open-source library of video-making Skills built by creators and developers worldwide!
- Want to share a new visual style Skill?
- Want to add cool motion-graphics overlays or transitions to `style-talking-head-americano`?
- Want to improve macOS/Linux support or add a Web UI?

Check out **[CONTRIBUTING.md](./CONTRIBUTING.md)** and open a Pull Request or Issue!

---

## Author & Contact

Created by **Hélcio Nicolau**. Questions, collaborations, feedback, or new video style ideas? Reach out directly:

- **Instagram**: [@helcionicolau](https://www.instagram.com/helcionicolau)
- **GitHub**: [@helciobusiness](https://github.com/helciobusiness)

---

## License

Released under the **[MIT License](./LICENSE)**. Third-party skills bundled under `.agents/skills/` retain their respective original licenses where noted.
