# Contributing to SkillCut

Thank you for helping build **SkillCut** — an open-source, skill-driven AI video creation and editing studio! Whether you want to contribute a brand-new visual style Skill, expand an existing effects catalog, add a new 3D engine helper, or improve the CLI, you are very welcome here.

---

## Ways to Contribute

1. **Create a New Style Skill** (`.agents/skills/style-<slug>/`) — e.g., whiteboard explainers, CesiumJS geopolitical map documentaries, Babylon.js physics simulations, isometric tech animations, retro pixel explainers, etc.
2. **Expand an Existing Style Skill** — add new modular effects (`OVL-XX`, `BRO-XX`, `CAM-XX`, `SFX-XX`), new visual variants, or battle-tested QA rules learned from real renders.
3. **Improve the Core Engine & CLI** (`src/`) — audio/SFX generators, FFmpeg compositing helpers, Whisper/ASR integrations, database migrations, or cross-platform (macOS/Linux/Windows) ergonomics.
4. **Docs, Templates & Localization** — examples, troubleshooting guides, and translations.

---

## Core Quality & Copyright Rules (Please Read First)

- **Reproduce the style, never copy content**: Style guides and Skills must teach visual systems (palettes, lighting, camera moves, pacing, rigs, shaders, layout rules) — never copy scripts, characters, or proprietary artwork from reference creators.
- **Never commit copyrighted media or local private data**:
  - Do **NOT** commit `.mp4`, `.mov`, `.wav`, `.mp3`, `.db`, `.vtt`, `.srt`, or third-party YouTube frame captures (`workspace/styles/*/frames/` and `workspace/styles/*/refs/` are gitignored).
  - Do **NOT** commit personal voice clones, personal file paths (`C:\Users\...`), or API keys.
  - Keep `GUIA.md`, `EFFECTS_CATALOG.md`, and `SKILL.md` pure Markdown with objective measured metrics and public reference URLs.
- **Validate with a real 10–20s demo + blind `visual-critic` pass** before opening a PR for a new Style Skill, and include the key failure modes you discovered in the Skill's **Forbidden Mistakes** section.

---

## How to Contribute a New Style Skill (`style-<slug>`)

### 1. Follow the Style Engineering Pipeline
You can let your AI agent run the built-in SkillCut studio pipeline directly:
1. Gather **2–5 public reference videos** illustrating the target visual style (`ref-collector`).
2. Reverse-engineer pacing, frame rate, HEX color palettes, typography, camera choreography, lighting/shaders, audio loudness, and safe zones (`style-guide-builder`).
3. Write `workspace/styles/<slug>/GUIA.md` with **real measured metrics** and a **Visual Critic QA Checklist**.
4. Render a **10–20s local demo** (do not commit the rendered MP4/frames) and run the blind `visual-critic` agent against the demo contact sheet to catch clipping, alignment, lighting, or legibility defects.
5. Convert the validated guide and QA lessons into a permanent Skill (`style-skill-factory`).

### 2. Required Directory Structure

```text
.agents/skills/style-<slug>/
├── SKILL.md                  # Concise instructions (< 150 lines), YAML frontmatter, Forbidden Mistakes
└── references/
    ├── GUIA.md               # Detailed metrics, palettes, camera choreography, QA checklist
    └── EFFECTS_CATALOG.md    # Optional modular catalog of reusable effects (recommended for editing styles)

workspace/styles/<slug>/
├── GUIA.md                   # Source-of-truth guide mirrored into references/
└── EFFECTS_CATALOG.md        # Optional mirror if applicable
```

### 3. `SKILL.md` Frontmatter Standard

Every Skill must begin with valid YAML frontmatter:

```yaml
---
name: style-<slug>
description: >-
  Clear 2-4 sentence description stating what kind of video this skill produces,
  which 3D/rendering engines it uses, supported visual variants, and exact trigger
  phrases for when the agent should activate it.
---
```

Recommended sections inside `SKILL.md`:
1. **Variants** (if the style supports multiple looks/modes).
2. **Engines & Technical Spec** (primary/secondary engines, FPS, rig/layout/audio rules).
3. **Forbidden Mistakes (QA Rules)** — concrete defects discovered during testing so future renders never repeat them.
4. **Pre-Delivery Checklist** — pointing to `visual-critic` and `./references/GUIA.md`.
5. **Evolution Mode** (optional) — how future contributors can expand the Skill incrementally.

---

## How to Expand an Existing Style Skill

Want to add new American-style talking-head effects (or new variants to any existing Skill)?

1. Add new effect entries with sequential IDs (`OVL-05`, `BRO-06`, `CAM-04`, `SFX-06`, etc.) to `workspace/styles/<slug>/EFFECTS_CATALOG.md` (and/or a new Variant in `GUIA.md`).
2. Update the version log table at the bottom of `EFFECTS_CATALOG.md` without deleting existing entries or past QA lessons.
3. Sync the updated files to `.agents/skills/style-<slug>/references/` and update `.agents/skills/style-<slug>/SKILL.md` if new workflow rules apply.
4. Test locally on a short 10–20s demo before submitting your PR.

---

## Contributing to TypeScript Code (`src/`)

1. Fork the repository and create a feature branch:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Install dependencies and verify builds:
   ```bash
   npm install
   npm run typecheck
   npm run build
   ```
3. Keep all database changes backwards-compatible in `src/db/schema.ts` and `src/db/database.ts`.
4. Test CLI changes end-to-end with `npm run studio -- <command>`.

---

## Pull Request Checklist

Before opening a Pull Request, please confirm:

- [ ] `npm run typecheck` and `npm run build` pass with 0 errors.
- [ ] No rendered videos (`.mp4`), audio files (`.wav`/`.mp3`), local SQLite databases (`data/*.db`), or third-party screenshots are staged.
- [ ] No hardcoded personal paths, personal voice slugs, or API keys appear in modified files.
- [ ] New or updated Skills follow the `SKILL.md` frontmatter + `references/GUIA.md` structure.
- [ ] PR description clearly summarizes what was added, which engines/tools it uses, and how it was tested.

---

## Community Ideas & Discussion

Have an idea for a new style, a 3D engine template, or a future Web UI? Open a **GitHub Issue** or **Discussion** with sample reference links and let's build it together!
