<div align="center">

# AE九转还魂丹skills · After Effects Tutorial Skills

**AI-ready elixirs distilled from 老胡 (more creators coming soon) — teaching AI agents to properly operate After Effects plugins and build VFX**

[简体中文](README.md) · [English](README.en.md)

[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-blue.svg)](LICENSE)
[![Tutorial count](https://img.shields.io/badge/Tutorials-151%20(Growing)-success.svg)](#included-skills)
[![Reference Images](https://img.shields.io/badge/Reference%20Images-1219-orange.svg)](#included-skills)
[![Source](https://img.shields.io/badge/Source-Bilibili%20AE%E8%83%A1%E8%80%81%E5%B8%88-fb7299.svg)](https://space.bilibili.com/360442264)

</div>

**AE九转还魂丹skills** distills high-signal Adobe After Effects tutorials from **老胡** ([AE胡老师 on Bilibili](https://space.bilibili.com/360442264), with more creators to be added) into AI-ready Skills — so once installed, AI agents know how to properly operate AE plugins and build visual effects.

> **Shared with the original creator’s permission.** [AE胡老师](https://space.bilibili.com/360442264) authorized the non-commercial publication of AI-readable Skills derived from selected tutorials on GitHub. This does not grant rights to redistribute the videos, use them commercially or sublicense third-party assets.

**[v0.7.1](https://github.com/MXINGXXX/aftereffects-tutorial-skills/releases/tag/v0.7.1)** · **151 tutorials** · [Effect finder](skills/ae-skills-index/SKILL.md) · 1,219 images · 147 GLBs · [79 JSX examples](SCRIPTED.md) · 5 extended parameter sheets

[The 30 new guides](#batch-6) include editable examples that need neither Element 3D nor private plug-in panels. Try [sand type](skills/ae-sand-type-dissolve/SKILL.md), [a radial card flip](skills/ae-form-card-turn/SKILL.md) or [type lifting off a page](skills/ae-flying-page-type/SKILL.md).

## Choosing a 3D or particle workflow

49 guides now offer two routes. **A:** edit objects, groups and materials in Element 3D Scene Setup, using Computer Use or OK Use where necessary. **B:** import `assets/model.glb` into Advanced 3D or rebuild it in Blender with the included prompt. Use the separate `assets/parts/` models instead of the assembled model when animating individual pieces.

- [Pinwheel](skills/ae-cartoon-windmill-spin/SKILL.md) · [Illustrated import](skills/ae-cartoon-windmill-spin/images/glb-import.jpg): choose All Files, select the GLB, set Format to 3D Model and leave Import As on Footage. Check the renderer and model layer after adding it to the composition.
- [Underwater compass](skills/ae-compass-underwater-bubbles/SKILL.md) · [Particles off/on](skills/ae-compass-underwater-bubbles/images/particular-check.jpg): the GLB holds the compass. Separate Particular layers emit the bubbles. Use Effect Controls for ordinary parameters without opening Designer.
- [Paper crane](skills/ae-time-freeze-trail/SKILL.md) and [depth occlusion](skills/ae-e3d-particle-interaction/SKILL.md) show how to pass transparent animation or camera-matched depth into the particle stage. Static examples do not include fluid simulations, continuous mesh deformation or full refraction.

## Examples that run without mouse input

**79 Skills include an optional `scripts/build.jsx`, a quick start and a three-frame comparison.** Of these, 36 use built-in AE features and [43 use scriptable plug-in controls](SCRIPTED.md). Try each in a test project. The individual guide explains where the example differs from the original tutorial.

### Built-in AE features only (selected examples from 36)

- **Fire and light**: [cel fire](skills/ae-anime-fire/SKILL.md), [ember reveal](skills/ae-cartoon-fire-transition/SKILL.md), [impact flash](skills/ae-bw-impact-flash/SKILL.md), [radio waves](skills/ae-radio-wave-expand/SKILL.md), [prismatic rays](skills/ae-prismatic-rays/SKILL.md).
- **Type**: [drift](skills/ae-per-character-drift/SKILL.md), [morph](skills/ae-silhouette-type-morph/SKILL.md), [flip](skills/ae-text-flip-anim/SKILL.md), [echo](skills/ae-text-trail/SKILL.md), [ink sweep](skills/ae-ink-displace-type/SKILL.md), [split glare](skills/ae-split-glare-title/SKILL.md).
- **Texture, depth and transitions**: [cutout](skills/ae-cartoon-card-character/SKILL.md), [bar wipe](skills/ae-cartoon-transition/SKILL.md), [film orbit](skills/ae-film-strip-orbit/SKILL.md), [fluted glass](skills/ae-glass-slice-effect/SKILL.md), [spiral shatter](skills/ae-spiral-film-shatter/SKILL.md), [watercolor](skills/ae-watercolor-line-bg/SKILL.md), [Voronoi split](skills/ae-voronoi-split/SKILL.md).
- **Cards and audio**: [tiled title](skills/ae-flip-title-v3/SKILL.md), [atlas flip](skills/ae-card-atlas-flip/SKILL.md), [cursor magnification](skills/ae-cursor-card-magnify/SKILL.md), [radial spectrum](skills/ae-stylized-audio-spectrum/SKILL.md), [spectrum type](skills/ae-spectrum-type-matte/SKILL.md), [sidewalls](skills/ae-spectrum-sidewalls/SKILL.md).

![Native ember reveal at three points in time](skills/ae-cartoon-fire-transition/images/native-preview.jpg)

## Highlights

- **v0.7.1 (2026-12-28)**: [ae-skills-index](skills/ae-skills-index/SKILL.md) groups all 151 tutorials by visual intent in six tables. Four examples show how to combine techniques, such as drawing a light trail and making it pass behind a person.

- **v0.7.0 (2026-12-28)**: 30 new guides, 229 annotated tutorial images and 30 three-frame previews. All 30 JSX examples ran in AE 24.6.2, with 90 frames and 49 expressions checked. Twelve use built-in effects, 14 use Particular (one also uses 3D Stroke), and four use Form.

- **v0.6.0 (2026-12-28)**: revised 67 guides (49 dual-route 3D guides and 26 Particular guides, with eight in common). Added 49 redacted import figures and eight particle comparisons. All 147 original models (49 assemblies and 98 parts, 38.42 MB total, 1.92 MB maximum per file) were imported and rendered in AE 24.6.2. Rechecked 17 Particular builds with 46 instances and 11 separate particle layers in eight hybrid tests. The fireworks check covered main-system behavior and field visibility, not full four-system creation.

- **v0.5.0 (2026-12-28)**: 10 new tutorials; 111 older guides reviewed and 39 revised. Tested 49 builds in AE 24.6.2 using 147 frame samples and 257 expressions. Four examples were also checked with audio input. At that release, the other 72 guides involved Element 3D (49), UI or host limitations (17), missing dependencies (4), or conflicting source images (items 76 and 89).

- **v0.4.1 (2026-12-27)**: Optimized YAML frontmatter across all **111** `SKILL.md` files for better Agent discovery: added structured `tags` arrays, double-quoted all `description` values (fixing unquoted `: ` YAML risks in 4 skills), and front-loaded plugin names + key trigger keywords within the first 80–120 characters to survive list truncation.
- **v0.4.0 (2026-12-24)**: Added **40** advanced E3D / RealFlow fluid / physics / particle / native Skills (281 annotated images, all with exact Bilibili BV links), covering `RealFlow 10`, `BR Projection`, `Cut By Mask`, and stylized Honkai / Arknights / Minecraft VFX pipelines. Total: **111 Skills / 782 images**.
- **v0.3.0 (2026-12-24)**: Added **20** new Skills (137 annotated images, all with exact Bilibili BV links) focused on core native, stylized, 2D motion, and physics/CEP extension workflows (`PhysicDesk`, `Physic3D`, `Newton 4`, `Transformer`). Total: **71 Skills / 501 images**.
- **v0.2.0 (2026-12-24)**: Added **44** new Skills (316 annotated images + 4 parameter sheets); added explicit **`[需插件 / Plugin]` / `[纯 AE 原生 / Native]`** badges across all **51** Skills; normalized **vendor-neutral AE MCP guidance** (no hardcoded MCP tool names; `ok-use → computer use → template/manual` three-tier GUI fallback).
- **v0.1.0 (2026-12-24)**: Initial release with **7** core VFX Skills (48 annotated images + 1 parameter sheet).

---

## Included Skills

*(Individual `SKILL.md` files are written in Simplified Chinese with bilingual Chinese/English AE menu & parameter names.)*

### Batch 1 · v0.1.0 (7 Core VFX Skills)

| # | Skill | Summary | Type | Plugins / Effects | Source | Length | Images |
| :-: | :--- | :--- | :-: | :--- | :-: | :-: | :-: |
| 1 | [`ae-glass-crack-glow`](skills/ae-glass-crack-glow/SKILL.md) | Broken glass with matte-shadow purple crack glow & radial rays | Plugin | Element 3D · Deep Glow · Trapcode Shine | [BV1yk4y1U7no](https://www.bilibili.com/video/BV1yk4y1U7no/) | `05:03` | 7 |
| 2 | [`ae-anime-fire`](skills/ae-anime-fire/SKILL.md) | Cel fire with colored edges | Core native | Optional Deep Glow | [BV1b2K5e8EFm](https://www.bilibili.com/video/BV1b2K5e8EFm/) | `06:39` | 9 |
| 3 | [`ae-pv-tech-transition`](skills/ae-pv-tech-transition/SKILL.md) · [`params`](skills/ae-pv-tech-transition/references/parameter-sheet.md) | Anime PV sci-fi mosaic dissolve transition (+ parameter sheet) | Plugin | Trapcode Form · Particular · Deep Glow | [BV1LhN7e5E4z](https://www.bilibili.com/video/BV1LhN7e5E4z/) | `19:38` | 11 |
| 4 | [`ae-text-string-connect`](skills/ae-text-string-connect/SKILL.md) | 3D puppet-string text rigging (native createPath fallback) | Plugin | Rowbyte Plexus 3.x | [BV1oMZSBVEKE](https://www.bilibili.com/video/BV1oMZSBVEKE/) | `03:39` | 6 |
| 5 | [`ae-time-freeze-trail`](skills/ae-time-freeze-trail/SKILL.md) | Arknights-PV-style time-freeze ghost trail | Plugin | Trapcode Particular · Element 3D (可选) | [BV1sijczvEKC](https://www.bilibili.com/video/BV1sijczvEKC/) | `04:45` | 8 |
| 6 | [`ae-concept-line-motion`](skills/ae-concept-line-motion/SKILL.md) | Abstract 3D ribbon sculpture (zero external assets) | Plugin | Element 3D (2.2.3) | [BV1auyPzZEQJ](https://www.bilibili.com/video/BV1auyPzZEQJ/) | `03:22` | 7 |
| 7 | [`ae-mc-text-converge`](skills/ae-mc-text-converge/SKILL.md) | Minecraft-style glowing pixel-block text convergence | Plugin | Trapcode Form · Deep Glow 2 (可选原生 Glow) | [BV1BhCxzFEPz](https://www.bilibili.com/video/BV1BhCxzFEPz/) | `04:18` | 7 |

### Batch 2 · v0.2.0 (44 Extended Skills)

> Videos whose Bilibili BV IDs were not resolved via public API link to the creator's homepage rather than inventing IDs.

| # | Skill | Category | Summary | Plugins Required | Source | Length | Images |
| :-: | :--- | :-: | :--- | :--- | :-: | :-: | :-: |
| 8 | [`ae-2027-import-model-anim`](skills/ae-2027-import-model-anim/SKILL.md) | `Native / 3D` | Import baked FBX model animations into AE 2027 Advanced 3D | **Native** · AE 原生（需外部 FBX） | [BV1nKsE6EEzr](https://www.bilibili.com/video/BV1nKsE6EEzr/) | `03:56` | 6 |
| 9 | [`ae-cartoon-transition`](skills/ae-cartoon-transition/SKILL.md) | Native / Transition | Radial gradient multi-bar wipe | Card Wipe | [Creator](https://space.bilibili.com/360442264) | `03:58` | 7 |
| 10 | [`ae-glass-slice-effect`](skills/ae-glass-slice-effect/SKILL.md) | Native / Glass | Fluted glass refraction | CC Blobbylize | [BV17pUaztEQY](https://www.bilibili.com/video/BV17pUaztEQY/) | `03:21` | 7 |
| 11 | [`ae-bw-impact-flash`](skills/ae-bw-impact-flash/SKILL.md) | Native / Stylized | B&W impact and streaks | CC Threshold | [Creator](https://space.bilibili.com/360442264) | `04:15` | 7 |
| 12 | [`ae-cartoon-card-character`](skills/ae-cartoon-card-character/SKILL.md) | Native / Stylized | Stepped cutout outline | Simple Choker, Roughen Edges | [Creator](https://space.bilibili.com/360442264) | `02:45` | 7 |
| 13 | [`ae-text-trail`](skills/ae-text-trail/SKILL.md) | Native / Text | Perspective text trails | Echo | [Creator](https://space.bilibili.com/360442264) | `02:20` | 7 |
| 14 | [`ae-spiral-film-shatter`](skills/ae-spiral-film-shatter/SKILL.md) | Native / Shatter | Localized spiral film fracture | CC Cylinder, Shatter | [Creator](https://space.bilibili.com/360442264) | `06:08` | 8 |
| 15 | [`ae-stylized-audio-spectrum`](skills/ae-stylized-audio-spectrum/SKILL.md) | Core native / Audio | Radial perspective spectrum | Optional 3D Stroke | [Creator](https://space.bilibili.com/360442264) | `04:10` | 7 |
| 16 | [`ae-gift-box-fold`](skills/ae-gift-box-fold/SKILL.md) | `Native / 3D Comp` | 6-face hinged 3D gift box fold swapping to real box | **Native+Opt** · 原生折叠 + E3D (可选) | [Creator](https://space.bilibili.com/360442264) | `07:52` | 9 |
| 17 | [`ae-infinite-fireworks`](skills/ae-infinite-fireworks/SKILL.md) | `Particular` | Single-instance 4-system cascading fireworks (Particular V2027) | **Plugin** · Trapcode Particular V2027+ | [BV1cgnz6aEAo](https://www.bilibili.com/video/BV1cgnz6aEAo/) | `05:55` | 8 |
| 18 | [`ae-anime-color-ribbons`](skills/ae-anime-color-ribbons/SKILL.md) | `Particular` | 3D 5-color twisting anime ribbon trail | **Plugin** · Trapcode Particular | [BV1X2yozVEnQ](https://www.bilibili.com/video/BV1X2yozVEnQ/) | `04:27` | 7 |
| 19 | [`ae-cartoon-bouncy-bg`](skills/ae-cartoon-bouncy-bg/SKILL.md) | `Particular` | Bouncy cartoon grid background (bounce expr & Time Sampling) | **Plugin** · Trapcode Particular (附原生替代) | [BV1pvy6z2Epv](https://www.bilibili.com/video/BV1pvy6z2Epv/) | `04:16` | 7 |
| 20 | [`ae-character-space`](skills/ae-character-space/SKILL.md) | `Particular` | Multi-font rising 3D character space (26f trim fix) | **Plugin** · Trapcode Particular | [Creator](https://space.bilibili.com/360442264) | `05:14` | 7 |
| 21 | [`ae-heart-particle-burst`](skills/ae-heart-particle-burst/SKILL.md) | `Particular` | Heart particle disc burst with air drag & delayed turbulence | **Plugin** · Trapcode Particular · Deep Glow | [Creator](https://space.bilibili.com/360442264) | `06:03` | 8 |
| 22 | [`ae-particle-waterfall`](skills/ae-particle-waterfall/SKILL.md) | `Particular` | Dual-Particular montage waterfall (ring layer emitter) | **Plugin** · Trapcode Particular | [Creator](https://space.bilibili.com/360442264) | `08:23` | 9 |
| 23 | [`ae-silky-light-ribbon`](skills/ae-silky-light-ribbon/SKILL.md) | `Particular` | Silky glowing light ribbons passing up/down | **Plugin** · 3D Stroke · Particular · Starglow · Deep Glow | [Creator](https://space.bilibili.com/360442264) | `05:01` | 8 |
| 24 | [`ae-glowing-speed-lines`](skills/ae-glowing-speed-lines/SKILL.md) | `Particular` | Conical speed-line tunnel & shockwave rings | **Plugin** · Trapcode Particular · Deep Glow (可选) | [Creator](https://space.bilibili.com/360442264) | `06:19` | 8 |
| 25 | [`ae-black-sphere-effect`](skills/ae-black-sphere-effect/SKILL.md) | `Particular` | Black sphere accretion disc & vortex ring eye | **Plugin** · Trapcode Particular + AE 原生 | [Creator](https://space.bilibili.com/360442264) | `09:00` | 9 |
| 26 | [`ae-anime-op-light-rays`](skills/ae-anime-op-light-rays/SKILL.md) · [`params`](skills/ae-anime-op-light-rays/references/parameter-sheet.md) | `OP Rays` | Anime OP light rays 3 shots (SAO style, + parameter sheet) | **Plugin** · Particular · Form · Starglow (可选) | [Creator](https://space.bilibili.com/360442264) | `19:21` | 11 |
| 27 | [`ae-anime-text-motion`](skills/ae-anime-text-motion/SKILL.md) | `Form` | Anime 7×6 grid text ripple & dual-mask ink bloom | **Plugin** · Trapcode Form + AE 原生 | [Creator](https://space.bilibili.com/360442264) | `10:11` | 9 |
| 28 | [`ae-flower-sea-anim`](skills/ae-flower-sea-anim/SKILL.md) | `Form` | Swaying flower sea grid (seamless loop + Form Shading) | **Plugin** · Trapcode Form + AE 原生 | [Creator](https://space.bilibili.com/360442264) | `06:33` | 8 |
| 29 | [`ae-cartoon-tears`](skills/ae-cartoon-tears/SKILL.md) | `Form` | Cartoon pixel-block tear mapped by layered matte | **Plugin** · Trapcode Form (附原生替代) | [Creator](https://space.bilibili.com/360442264) | `03:05` | 7 |
| 30 | [`ae-mc-cartoon-map`](skills/ae-mc-cartoon-map/SKILL.md) | `Mir 3D` | Minecraft-style blocky cartoon 3D map (heightmap) | **Plugin** · Trapcode Mir 3 + AE 原生 | [BV16sxx6GEBU](https://www.bilibili.com/video/BV16sxx6GEBU/) | `04:21` | 8 |
| 31 | [`ae-abstract-growth-transition`](skills/ae-abstract-growth-transition/SKILL.md) | `Mir 3D` | Abstract pixel growth transition via Mir & mosaic fade | **Plugin** · Trapcode Mir 3 + AE 原生 | [Creator](https://space.bilibili.com/360442264) | `06:41` | 9 |
| 32 | [`ae-cartoon-lines`](skills/ae-cartoon-lines/SKILL.md) | `EchoSpace` | Strong-perspective dual-eye ring tunnel | **Plugin** · Trapcode EchoSpace (附原生替代) | [Creator](https://space.bilibili.com/360442264) | `02:47` | 7 |
| 33 | [`ae-card-dealing-anim`](skills/ae-card-dealing-anim/SKILL.md) | `Element 3D` | 3D card dealing animation (E3D Animation Engine) | **Plugin** · Element 3D (2.2.3) | [Creator](https://space.bilibili.com/360442264) | `04:15` | 8 |
| 34 | [`ae-text-space`](skills/ae-text-space/SKILL.md) | `Element 3D` | Anamorphic projection text/poster onto stepped 3D OBJ | **Plugin** · Element 3D (2.2.3) | [Creator](https://space.bilibili.com/360442264) | `05:18` | 8 |
| 35 | [`ae-stylized-scene-v1`](skills/ae-stylized-scene-v1/SKILL.md) | `Element 3D` | Stylized B&W 3D books bursting from character silhouette | **Plugin** · Element 3D · 3D Stroke | [Creator](https://space.bilibili.com/360442264) | `06:06` | 8 |
| 36 | [`ae-stylized-scene-v2`](skills/ae-stylized-scene-v2/SKILL.md) | `Element 3D` | Stylized B&W threshold + white-outlined 3D heart grid | **Plugin** · Element 3D + AE 原生 | [Creator](https://space.bilibili.com/360442264) | `03:17` | 7 |
| 37 | [`ae-anime-mirror-character`](skills/ae-anime-mirror-character/SKILL.md) | `Element 3D` | Ornate 3D mirror frames with glass reflection & array | **Plugin** · Element 3D + AE 原生 | [Creator](https://space.bilibili.com/360442264) | `12:00` | 9 |
| 38 | [`ae-umbrella-page-flip`](skills/ae-umbrella-page-flip/SKILL.md) · [`params`](skills/ae-umbrella-page-flip/references/parameter-sheet.md) | `E3D + Particular` | Poetic umbrella page-flip (+ parameter sheet) | **Plugin** · Element 3D · Trapcode Particular | [Creator](https://space.bilibili.com/360442264) | `15:08` | 11 |
| 39 | [`ae-glowing-light-lines`](skills/ae-glowing-light-lines/SKILL.md) · [`params`](skills/ae-glowing-light-lines/references/parameter-sheet.md) | `E3D + Particular` | Golden light trails & pre-rendered E3D flipping pages (+ param sheet) | **Plugin** · Particular · Element 3D · Deep Glow(可选) | [BV1NSytzUEuA](https://www.bilibili.com/video/BV1NSytzUEuA/) | `15:24` | 12 |
| 40 | [`ae-anime-petal-rain`](skills/ae-anime-petal-rain/SKILL.md) | `E3D + Particular` | Anime petal rain (E3D pre-render + Fluid + DG2 CA) | **Plugin** · Element 3D · Particular · Deep Glow 2 | [Creator](https://space.bilibili.com/360442264) | `04:43` | 8 |
| 41 | [`ae-e3d-particle-interaction`](skills/ae-e3d-particle-interaction/SKILL.md) | `E3D + Particular` | True E3D × Particular occlusion via Z-Buffer depth | **Plugin** · Element 3D · Trapcode Particular | [Creator](https://space.bilibili.com/360442264) | `09:39` | 10 |
| 42 | [`ae-split-animation`](skills/ae-split-animation/SKILL.md) | `Stardust` | Wing split trail animation (13-node Stardust graph) | **Plugin** · Superluminal Stardust | [Creator](https://space.bilibili.com/360442264) | `09:16` | 8 |
| 43 | [`ae-energy-flow`](skills/ae-energy-flow/SKILL.md) | `Stardust` | Energy ribbon flow along light paths | **Plugin** · Stardust · Deep Glow | [Creator](https://space.bilibili.com/360442264) | `07:33` | 8 |
| 44 | [`ae-flying-film-strip`](skills/ae-flying-film-strip/SKILL.md) | `Stardust` | 3D flying film strips with Replica array & DOF | **Plugin** · Superluminal Stardust | [Creator](https://space.bilibili.com/360442264) | `11:28` | 8 |
| 45 | [`ae-sword-stream-converge`](skills/ae-sword-stream-converge/SKILL.md) | `Stardust` | Spiral bronze sword stream convergence (OBJ + HDR) | **Plugin** · Superluminal Stardust | [Creator](https://space.bilibili.com/360442264) | `10:31` | 8 |
| 46 | [`ae-watery-anime-eyes`](skills/ae-watery-anime-eyes/SKILL.md) | `Stardust` | 3D liquid anime tears (Volume IOR 1.333) + native Caustics | **Plugin** · Stardust + AE 原生焦散 | [Creator](https://space.bilibili.com/360442264) | `07:47` | 8 |
| 47 | [`ae-fingerprint-transition`](skills/ae-fingerprint-transition/SKILL.md) · [`params`](skills/ae-fingerprint-transition/references/parameter-sheet.md) | `Stardust` | Fingerprint → 3D archive boxes & floor (+ param sheet) | **Plugin** · Element 3D · Stardust + AE 原生 | [BV1VP3x6dEqL](https://www.bilibili.com/video/BV1VP3x6dEqL/) | `22:15` | 11 |
| 48 | [`ae-particle-flow`](skills/ae-particle-flow/SKILL.md) | `Fluxion` | Mask-driven vector field particle flow (Fluxion v1.1) | **Plugin** · Fluxion v1.1+ (GPU) | [Creator](https://space.bilibili.com/360442264) | `05:02` | 6 |
| 49 | [`ae-line-maze`](skills/ae-line-maze/SKILL.md) | `BAO Boa` | Isometric arrow line maze along orthogonal paths | **Plugin** · BAO Boa (附原生替代) | [Creator](https://space.bilibili.com/360442264) | `05:30` | 6 |
| 50 | [`ae-maze-growth-anim`](skills/ae-maze-growth-anim/SKILL.md) | `AutoFill/MazeFX` | Dual-layer circuit maze growth (mazeFX + AutoFill) | **Plugin/Script** · mazeFX · AutoFill v1.1.5 | [Creator](https://space.bilibili.com/360442264) | `07:12` | 8 |
| 51 | [`ae-lyric-morph-motion`](skills/ae-lyric-morph-motion/SKILL.md) | `Scripts` | Lyric typography morph & trails (TextExploder + Super Morphings) | **Script** · TextExploder · Super Morphings 1.0.2 | [Creator](https://space.bilibili.com/360442264) | `04:16` | 6 |


### Batch 3 · v0.3.0 (20 Native / Stylized / 2D / Motion & Physics Skills)

| # | Skill | Category | Summary | Plugins Required | Source | Length | Images |
| :-: | :--- | :-: | :--- | :--- | :-: | :-: | :-: |
| 52 | [`ae-cartoon-fire-transition`](skills/ae-cartoon-fire-transition/SKILL.md) | Core native | Inverted-alpha ember reveal | Optional Deep Glow | [BV1rzUyzNEZV](https://www.bilibili.com/video/BV1rzUyzNEZV/) | `02:33` | 7 |
| 53 | [`ae-stylized-text-collision`](skills/ae-stylized-text-collision/SKILL.md) | `Physics / 3D` | Split-letter 3D rigid-body collision & painterly Video Gogh look | **Ext/Plugin** · Physic3D (AE 2026.3+) · Video Gogh | [BV1uJUkzgE6y](https://www.bilibili.com/video/BV1uJUkzgE6y/) | `06:36` | 8 |
| 54 | [`ae-cartoon-rope-text`](skills/ae-cartoon-rope-text/SKILL.md) | `Physics / Text` | Elastic rope-hung cartoon text physics simulation | **Extension** · PhysicDesk v2.4.440 | [BV1z7UrzQEh7](https://www.bilibili.com/video/BV1z7UrzQEh7/) | `03:22` | 6 |
| 55 | [`ae-rhythm-cube-wave`](skills/ae-rhythm-cube-wave/SKILL.md) | `Element 3D` | Rhythm-game chrome 3D cube grid with noise wave | **Plugin** · Element 3D (2.2.3) | [BV1YzUozXEpP](https://www.bilibili.com/video/BV1YzUozXEpP/) | `02:54` | 7 |
| 56 | [`ae-candy-rubik-anim`](skills/ae-candy-rubik-anim/SKILL.md) | `Element 3D` | Candy-style hollow-edge 3×1×3 Rubik cube animation | **Plugin** · Element 3D (2.2.3) | [BV1ebUrz5Ett](https://www.bilibili.com/video/BV1ebUrz5Ett/) | `03:39` | 7 |
| 57 | [`ae-coiled-text-flow`](skills/ae-coiled-text-flow/SKILL.md) | `Stardust` | Light-path deformed 3D interlaced text ribbons | **Plugin** · Superluminal Stardust | [BV1saUYzgEMY](https://www.bilibili.com/video/BV1saUYzgEMY/) | `06:01` | 7 |
| 58 | [`ae-creative-transition-99`](skills/ae-creative-transition-99/SKILL.md) | `CEP Ext` | Origami pigeon 3D flip transition (Extended preset) | **Extension** · Transformer CEP | [BV1mmmUzHEkZ](https://www.bilibili.com/video/BV1mmmUzHEkZ/) | `01:44` | 6 |
| 59 | [`ae-cartoon-glass-shatter`](skills/ae-cartoon-glass-shatter/SKILL.md) | `Element 3D` | Radial purple-refraction cartoon glass shatter | **Plugin** · Element 3D · Motion Design | [BV1DRCXztEDG](https://www.bilibili.com/video/BV1DRCXztEDG/) | `02:54` | 8 |
| 60 | [`ae-cartoon-water-petals`](skills/ae-cartoon-water-petals/SKILL.md) | `E3D + Native` | Cartoon water surface 3D petal reflection & native Caustics | **Plugin+Native** · Element 3D + AE Caustics | [BV1UNC2zqE6E](https://www.bilibili.com/video/BV1UNC2zqE6E/) | `06:02` | 8 |
| 61 | [`ae-cartoon-pendulum-balls`](skills/ae-cartoon-pendulum-balls/SKILL.md) | `Element 3D` | 4-color starry glass Newton pendulum cradle loop | **Plugin** · Element 3D (2.2) | [BV1NRC2zNEph](https://www.bilibili.com/video/BV1NRC2zNEph/) | `10:34` | 9 |
| 62 | [`ae-cartoon-letter-drop`](skills/ae-cartoon-letter-drop/SKILL.md) | `Physics / Text` | Cartoon question-mark letter line-emitter drop | **Extension** · PhysicDesk v2.4.440 | [BV1KSCWzuERc](https://www.bilibili.com/video/BV1KSCWzuERc/) | `03:10` | 7 |
| 63 | [`ae-creative-text-anim`](skills/ae-creative-text-anim/SKILL.md) | `Physics / Text` | 3D wind-up split text, matte growth & Newton 4 collapse | **Plugin+Native** · Newton 4 + AE Native | [BV1U5CEzoEsa](https://www.bilibili.com/video/BV1U5CEzoEsa/) | `09:32` | 8 |
| 64 | [`ae-text-flip-anim`](skills/ae-text-flip-anim/SKILL.md) | Native / Text | Two-sided type flip and RGB trails | Card Wipe | [BV13bC7zbEV9](https://www.bilibili.com/video/BV13bC7zbEV9/) | `06:55` | 8 |
| 65 | [`ae-cartoon-film-strip`](skills/ae-cartoon-film-strip/SKILL.md) | `BAO Boa` | Twisted pastel-spotted 3D film strip with hard white shadow | **Plugin** · BAO Boa | [BV1roCYzsEi5](https://www.bilibili.com/video/BV1roCYzsEi5/) | `05:39` | 7 |
| 66 | [`ae-radio-wave-expand`](skills/ae-radio-wave-expand/SKILL.md) | Core native | Double rings with luma breakup | Optional Deep Glow | [BV15DCFznErd](https://www.bilibili.com/video/BV15DCFznErd/) | `04:58` | 7 |
| 67 | [`ae-watercolor-ink-flow`](skills/ae-watercolor-ink-flow/SKILL.md) | `Particular` | Multi-system watercolor ink ribbon trail & time-sampling tint | **Plugin** · Trapcode Particular | [BV1qekkzMEgG](https://www.bilibili.com/video/BV1qekkzMEgG/) | `06:19` | 9 |
| 68 | [`ae-block-image-transition`](skills/ae-block-image-transition/SKILL.md) | `Element 3D` | Auto-traced grid extruded Z-array block fly-through transition | **Plugin** · Element 3D | [BV1g71vzmEoG](https://www.bilibili.com/video/BV1g71vzmEoG/) | `03:53` | 7 |
| 69 | [`ae-cartoon-windmill-spin`](skills/ae-cartoon-windmill-spin/SKILL.md) | `E3D + Particular` | Bent 4-blade cartoon pinwheel array & blowing leaf particles | **Plugin** · Element 3D · Particular | [BV1x71QzQE7b](https://www.bilibili.com/video/BV1x71QzQE7b/) | `06:55` | 10 |
| 70 | [`ae-cartoon-star-transition`](skills/ae-cartoon-star-transition/SKILL.md) | `Particular` | 4-point cartoon star sprite gradient transition with white outline | **Plugin** · Trapcode Particular + AE Native | [BV1Voy6zaEwg](https://www.bilibili.com/video/BV1Voy6zaEwg/) | `04:15` | 8 |
| 71 | [`ae-watercolor-line-bg`](skills/ae-watercolor-line-bg/SKILL.md) | Native / Background | Watercolor stripes | Fractal Noise, Brush Strokes | [BV18GyozqEAs](https://www.bilibili.com/video/BV18GyozqEAs/) | `03:35` | 7 |

### Batch 4 · v0.4.0 (40 Advanced E3D / Fluid / Physics / Particle & Native Skills)

| # | Skill | Category | Summary | Plugins Required | Source | Length | Images |
| :-: | :--- | :-: | :--- | :--- | :-: | :-: | :-: |
| 72 | [`ae-magic-card-effect`](skills/ae-magic-card-effect/SKILL.md) | `E3D + Trapcode` | 3D flipping magic card with glowing orbital stroke | **Plugin** · E3D · Trapcode 3D Stroke | [BV1DnStzKEGn](https://www.bilibili.com/video/BV1DnStzKEGn/) | `14:22` | 8 |
| 73 | [`ae-weapon-particle-glow`](skills/ae-weapon-particle-glow/SKILL.md) | `Particular` | Weapon silhouette particle glow & trail | **Plugin** · Trapcode Particular | [BV1aXUQzBE7U](https://www.bilibili.com/video/BV1aXUQzBE7U/) | `09:37` | 8 |
| 74 | [`ae-particle-driven-audio`](skills/ae-particle-driven-audio/SKILL.md) | `Form / Audio` | Audio-driven 3D particle array waveform | **Plugin** · Trapcode Form · Sound Keys (opt) | [BV1VhUXzkEjV](https://www.bilibili.com/video/BV1VhUXzkEjV/) | `10:33` | 8 |
| 75 | [`ae-palm-city-effect`](skills/ae-palm-city-effect/SKILL.md) | `Element 3D` | Floating miniature 3D city held in palm | **Plugin** · Element 3D v2 | [BV1sCUDzdE74](https://www.bilibili.com/video/BV1sCUDzdE74/) | `10:31` | 9 |
| 76 | [`ae-book-open-effect`](skills/ae-book-open-effect/SKILL.md) | `Native / 3D` | Pure native 3D book opening animation | **Source under review** | [BV1fQUUzrEpN](https://www.bilibili.com/video/BV1fQUUzrEpN/) | `14:08` | 7 |
| 77 | [`ae-desk-xmas-tree-converge`](skills/ae-desk-xmas-tree-converge/SKILL.md) | `E3D + Form` | Desk Christmas tree particle convergence | **Plugin** · E3D (2.2.3) · Form · Starglow | [BV15PU6zkELE](https://www.bilibili.com/video/BV15PU6zkELE/) | `08:24` | 9 |
| 78 | [`ae-rhythm-cube-spiral`](skills/ae-rhythm-cube-spiral/SKILL.md) | `Element 3D` | Rhythm-game 3D cube spiral space tunnel | **Plugin** · Element 3D | [BV16QSFz3EM2](https://www.bilibili.com/video/BV16QSFz3EM2/) | `06:01` | 8 |
| 79 | [`ae-mc-igloo-growth`](skills/ae-mc-igloo-growth/SKILL.md) | `Element 3D` | Minecraft igloo block-by-block growth animation | **Plugin** · Element 3D (2.2.3) | [BV1KfSczxEyk](https://www.bilibili.com/video/BV1KfSczxEyk/) | `04:50` | 7 |
| 80 | [`ae-desktop-pc-perspective`](skills/ae-desktop-pc-perspective/SKILL.md) | `Element 3D` | Desktop monitor 3D perspective pop-out effect | **Plugin** · Element 3D | [BV1wNSFzCEgb](https://www.bilibili.com/video/BV1wNSFzCEgb/) | `05:47` | 8 |
| 81 | [`ae-gold-burst-effect`](skills/ae-gold-burst-effect/SKILL.md) | `E3D + Physics` | Gold burst scatter animation (E3D + Physic3D) | **Plugin+Ext** · E3D (2.2.3) · Physic3D | [BV1R7UxziEvh](https://www.bilibili.com/video/BV1R7UxziEvh/) | `09:53` | 8 |
| 82 | [`ae-armor-assemble-anim`](skills/ae-armor-assemble-anim/SKILL.md) | `Element 3D` | Multi-part 3D armor assembly animation | **Plugin** · Element 3D (2.2.3) | [BV1bTUszsE8g](https://www.bilibili.com/video/BV1bTUszsE8g/) | `06:31` | 8 |
| 83 | [`ae-liquid-orbit-effect`](skills/ae-liquid-orbit-effect/SKILL.md) | `RealFlow + E3D` | Arknights-style orbiting liquid simulation | **Plugin** · RealFlow · Element 3D | [BV1SJUHzUE6i](https://www.bilibili.com/video/BV1SJUHzUE6i/) | `04:51` | 7 |
| 84 | [`ae-mc-castle-growth`](skills/ae-mc-castle-growth/SKILL.md) | `Element 3D` | Minecraft castle block growth animation | **Plugin** · Element 3D (2.2.3) | [BV1oPUHzfE2e](https://www.bilibili.com/video/BV1oPUHzfE2e/) | `03:15` | 7 |
| 85 | [`ae-ark-p3-classroom`](skills/ae-ark-p3-classroom/SKILL.md) | `E3D + Particular` | Arknights P3 stylized 3D classroom scene | **Plugin** · E3D · Deep Glow 2 · Particular | [BV1tKUpz7EKM](https://www.bilibili.com/video/BV1tKUpz7EKM/) | `07:17` | 9 |
| 86 | [`ae-glowing-xmas-tree-particles`](skills/ae-glowing-xmas-tree-particles/SKILL.md) | `Particular` | Glowing spiral Christmas tree particles & flares | **Plugin** · Particular · Optical Flares | [BV17fUjzmEuG](https://www.bilibili.com/video/BV17fUjzmEuG/) | `08:56` | 8 |
| 87 | [`ae-film-strip-orbit`](skills/ae-film-strip-orbit/SKILL.md) | Native / Perspective | Orbiting film and depth ordering | CC Cylinder | [BV1JeU7z9Efz](https://www.bilibili.com/video/BV1JeU7z9Efz/) | `02:47` | 8 |
| 88 | [`ae-particle-xmas-tree`](skills/ae-particle-xmas-tree/SKILL.md) | `Form + Particular` | Rippling grid and particle tree | **Plugin** · Trapcode Form, Particular | [BV1HsUizkEu7](https://www.bilibili.com/video/BV1HsUizkEu7/) | `08:54` | 8 |
| 89 | [`ae-wine-pour-effect`](skills/ae-wine-pour-effect/SKILL.md) | `Native / Stylized` | Stylized wine pouring animation (zero plugins) | **Source under review** | [BV1iKmfzFEhf](https://www.bilibili.com/video/BV1iKmfzFEhf/) | `03:20` | 6 |
| 90 | [`ae-tracked-armor-comp`](skills/ae-tracked-armor-comp/SKILL.md) | `E3D / Tracking` | Camera-tracked 3D armor live-action composite | **Plugin** · Element 3D (2.2.3) | [BV1rXmdzcEzS](https://www.bilibili.com/video/BV1rXmdzcEzS/) | `06:17` | 8 |
| 91 | [`ae-wine-glass-splash`](skills/ae-wine-glass-splash/SKILL.md) | `RealFlow + E3D` | Wine glass liquid splash simulation | **Plugin** · RealFlow 10 · Element 3D | [BV1qom9zSECu](https://www.bilibili.com/video/BV1qom9zSECu/) | `05:46` | 8 |
| 92 | [`ae-soul-gem-effect`](skills/ae-soul-gem-effect/SKILL.md) | `Element 3D` | Magical girl faceted soul gem shader & glow | **Plugin** · E3D · Pro Shaders 2 · Deep Glow 2 | [BV17vmRz9Edb](https://www.bilibili.com/video/BV17vmRz9Edb/) | `04:18` | 8 |
| 93 | [`ae-pingpong-effect`](skills/ae-pingpong-effect/SKILL.md) | `Particular + OF` | Ping-pong high-speed glow trail & impact sparks | **Plugin** · Optical Flares · Particular | [BV1HvmmzrE9g](https://www.bilibili.com/video/BV1HvmmzrE9g/) | `02:17` | 8 |
| 94 | [`ae-spiral-water-flow`](skills/ae-spiral-water-flow/SKILL.md) | `RealFlow + E3D` | Spiral water flow simulation & E3D shading | **Plugin** · RealFlow 10 · E3D (2.2.3) | [BV1zEm2zYEg4](https://www.bilibili.com/video/BV1zEm2zYEg4/) | `04:02` | 8 |
| 95 | [`ae-staircase-growth-anim`](skills/ae-staircase-growth-anim/SKILL.md) | `Element 3D` | Honor of Kings-style 3D staircase growth | **Plugin** · Element 3D (2.2.3) | [BV1JYUKzREH3](https://www.bilibili.com/video/BV1JYUKzREH3/) | `07:16` | 8 |
| 96 | [`ae-flying-tickets-anim`](skills/ae-flying-tickets-anim/SKILL.md) | `Particular` | 3D flying & tumbling ticket sprite particles | **Plugin** · Trapcode Particular | [BV1mZUKzqEHg](https://www.bilibili.com/video/BV1mZUKzqEHg/) | `05:43` | 8 |
| 97 | [`ae-chromatic-heart-effect`](skills/ae-chromatic-heart-effect/SKILL.md) | `Element 3D` | Honkai-style holographic chromatic 3D heart | **Plugin** · E3D (2.2.3) · Holographic Foil | [BV1YXCRzqEzK](https://www.bilibili.com/video/BV1YXCRzqEzK/) | `05:57` | 9 |
| 98 | [`ae-time-tunnel-effect`](skills/ae-time-tunnel-effect/SKILL.md) | `Element 3D` | Honkai-style 3D geometric time tunnel | **Plugin** · Element 3D (2.2.3) | [BV1yHCDzGECY](https://www.bilibili.com/video/BV1yHCDzGECY/) | `06:37` | 9 |
| 99 | [`ae-crystal-apple-effect`](skills/ae-crystal-apple-effect/SKILL.md) | `Element 3D` | Honkai-style refractive 3D crystal apple | **Plugin** · Element 3D (2.2.3) | [BV17ECQzPEsx](https://www.bilibili.com/video/BV17ECQzPEsx/) | `06:40` | 8 |
| 100 | [`ae-mc-shatter-effect`](skills/ae-mc-shatter-effect/SKILL.md) | `Physics / 3D` | Minecraft-style 3D rigid-body block shatter | **Extension** · Physic3D | [BV1JsC2zRETx](https://www.bilibili.com/video/BV1JsC2zRETx/) | `06:19` | 7 |
| 101 | [`ae-compass-underwater-bubbles`](skills/ae-compass-underwater-bubbles/SKILL.md) | `E3D + Particular` | Honkai-style 3D compass & underwater bubbles | **Plugin** · Element 3D · Particular | [BV1icyPzPEXy](https://www.bilibili.com/video/BV1icyPzPEXy/) | `07:30` | 9 |
| 102 | [`ae-hanging-film-effect`](skills/ae-hanging-film-effect/SKILL.md) | `Element 3D` | Honkai-style hanging 3D film strip array | **Plugin** · Element 3D | [BV1KByczGEEA](https://www.bilibili.com/video/BV1KByczGEEA/) | `08:52` | 8 |
| 103 | [`ae-film-negative-motion`](skills/ae-film-negative-motion/SKILL.md) | `Stardust` | Honkai-style Stardust film negative motion | **Plugin** · Superluminal Stardust | [BV1ZRycz8Exh](https://www.bilibili.com/video/BV1ZRycz8Exh/) | `09:15` | 7 |
| 104 | [`ae-oneclick-film-space`](skills/ae-oneclick-film-space/SKILL.md) | `Element 3D` | One-click 3D film strip space setup | **Plugin** · Element 3D (2.2.3) | [BV1zbCxzhEjD](https://www.bilibili.com/video/BV1zbCxzhEjD/) | `06:26` | 8 |
| 105 | [`ae-flip-title-v3`](skills/ae-flip-title-v3/SKILL.md) | `Extension / Text` | Wandering Earth 3-style flip title v3 | **Extension** · Cut By Mask | [BV1PcC4zzEwF](https://www.bilibili.com/video/BV1PcC4zzEwF/) | `04:03` | 8 |
| 106 | [`ae-face-morph-effect`](skills/ae-face-morph-effect/SKILL.md) | `Element 3D` | Naruto-style 3D face morph transition | **Plugin** · Element 3D | [BV1A1C7zmEgg](https://www.bilibili.com/video/BV1A1C7zmEgg/) | `05:21` | 9 |
| 107 | [`ae-stylized-cup-op`](skills/ae-stylized-cup-op/SKILL.md) | `Element 3D` | Stylized 3D cup OP motion graphic | **Plugin** · Element 3D (2.2.3) | [BV1eZCizHEW1](https://www.bilibili.com/video/BV1eZCizHEW1/) | `04:50` | 8 |
| 108 | [`ae-coin-drop-op`](skills/ae-coin-drop-op/SKILL.md) | `Physics / 3D` | 3D coin drop rigid-body simulation | **Extension** · Physic3D | [BV1PeCezcEdD](https://www.bilibili.com/video/BV1PeCezcEdD/) | `10:35` | 8 |
| 109 | [`ae-ground-illusion-spiral`](skills/ae-ground-illusion-spiral/SKILL.md) | `Projection / E3D` | Ground illusion spiral projection (BR Projection) | **Plugin** · BR Projection 1.01 · E3D (2.2.2) | [BV1vuCFzEEn5](https://www.bilibili.com/video/BV1vuCFzEEn5/) | `03:56` | 8 |
| 110 | [`ae-ground-growth-anim`](skills/ae-ground-growth-anim/SKILL.md) | `Element 3D` | 3D ground geometry growth & glow animation | **Plugin** · Element 3D · Deep Glow 2 | [BV1FHCczFEuS](https://www.bilibili.com/video/BV1FHCczFEuS/) | `04:56` | 8 |
| 111 | [`ae-magic-sword-circle`](skills/ae-magic-sword-circle/SKILL.md) | `Element 3D` | 3D orbiting magic sword circle array | **Plugin** · Element 3D v2.2+ | [BV12mkSz6Eky](https://www.bilibili.com/video/BV12mkSz6Eky/) | `04:35` | 8 |

---

### Batch 5 · v0.5.0 (10 with native examples)

| # | Skill | Technique | Source pipeline | Tutorial | Length | Images |
| :-: | --- | --- | --- | --- | :-: | :-: |
| 112 | [`ae-per-character-drift`](skills/ae-per-character-drift/SKILL.md) | Staggered 3D type | Native | [BV1gN411a7LU](https://www.bilibili.com/video/BV1gN411a7LU/) | `06:16` | 8 |
| 113 | [`ae-silhouette-type-morph`](skills/ae-silhouette-type-morph/SKILL.md) | Contour and counter morph | Native | [BV1vG4y1q7X2](https://www.bilibili.com/video/BV1vG4y1q7X2/) | `10:40` | 8 |
| 114 | [`ae-spectrum-type-matte`](skills/ae-spectrum-type-matte/SKILL.md) | Spectrum-driven type | Native | [BV1bD4217754](https://www.bilibili.com/video/BV1bD4217754/) | `03:26` | 7 |
| 115 | [`ae-spectrum-sidewalls`](skills/ae-spectrum-sidewalls/SKILL.md) | Audio-reactive runway | Native | [BV1op4y1P7K1](https://www.bilibili.com/video/BV1op4y1P7K1/) | `03:50` | 8 |
| 116 | [`ae-card-atlas-flip`](skills/ae-card-atlas-flip/SKILL.md) | Two-sided card array | Native | [BV1De411m7P4](https://www.bilibili.com/video/BV1De411m7P4/) | `06:20` | 9 |
| 117 | [`ae-voronoi-split`](skills/ae-voronoi-split/SKILL.md) | Polygon split transition | Voronoi Shatter | [BV11v4y147h3](https://www.bilibili.com/video/BV11v4y147h3/) | `04:12` | 7 |
| 118 | [`ae-ink-displace-type`](skills/ae-ink-displace-type/SKILL.md) | Glitch brush reveal | 3D Stroke, Deep Glow | [BV1TC411b7Fq](https://www.bilibili.com/video/BV1TC411b7Fq/) | `12:14` | 9 |
| 119 | [`ae-split-glare-title`](skills/ae-split-glare-title/SKILL.md) | Split fill and luminous outline | Saber | [BV1pN411B7xd](https://www.bilibili.com/video/BV1pN411B7xd/) | `03:34` | 7 |
| 120 | [`ae-cursor-card-magnify`](skills/ae-cursor-card-magnify/SKILL.md) | Recorded pointer controls card size | Trapcode Form | [BV1uq421P782](https://www.bilibili.com/video/BV1uq421P782/) | `08:28` | 9 |
| 121 | [`ae-prismatic-rays`](skills/ae-prismatic-rays/SKILL.md) | Spectrum-colored backlight | Trapcode Shine | [BV1c4421F7AF](https://www.bilibili.com/video/BV1c4421F7AF/) | `03:09` | 10 |

---
<a id="batch-6"></a>

### Batch 6 · v0.7.0 (30 examples without Element 3D)

Dependencies below apply to the example scripts. Each guide includes the source video link and explains how the example differs from the original, including scripted layer copies in place of EchoSpace Repeat and custom sprites in place of preset libraries.

| # | Skill | Technique | Example requires | Images |
| :-: | :--- | :--- | :--- | :-: |
| 122 | [`ae-concentric-ring-type`](skills/ae-concentric-ring-type/SKILL.md) | Stacked rings of type | Built-in | 9 |
| 123 | [`ae-helix-type-orbit`](skills/ae-helix-type-orbit/SKILL.md) | Helical text around a subject | Built-in | 9 |
| 124 | [`ae-random-type-land`](skills/ae-random-type-land/SKILL.md) | Randomized letter landing | Built-in | 8 |
| 125 | [`ae-snow-type-field`](skills/ae-snow-type-field/SKILL.md) | Falling snow reveals type | Particular | 8 |
| 126 | [`ae-sand-type-dissolve`](skills/ae-sand-type-dissolve/SKILL.md) | Sand dispersal from glyph edges | Particular | 9 |
| 127 | [`ae-local-type-shatter`](skills/ae-local-type-shatter/SKILL.md) | Localized letter shatter | Built-in | 8 |
| 128 | [`ae-mechanical-type-wipe`](skills/ae-mechanical-type-wipe/SKILL.md) | Mechanical split-flap titles | Built-in | 8 |
| 129 | [`ae-form-logo-shear`](skills/ae-form-logo-shear/SKILL.md) | Vertical shear in a dotted mark | Form | 9 |
| 130 | [`ae-wallpaper-petal-light`](skills/ae-wallpaper-petal-light/SKILL.md) | Petals and luminous strokes | Particular + 3D Stroke | 9 |
| 131 | [`ae-portrait-carousel-cut`](skills/ae-portrait-carousel-cut/SKILL.md) | Orbiting portraits | Built-in | 8 |
| 132 | [`ae-wave-space-cut`](skills/ae-wave-space-cut/SKILL.md) | Push through rotating screens | Built-in | 8 |
| 133 | [`ae-orbit-contact-sparks`](skills/ae-orbit-contact-sparks/SKILL.md) | Twin orbit trails | Particular | 9 |
| 134 | [`ae-growing-path-chain`](skills/ae-growing-path-chain/SKILL.md) | Growing chain along a path | Built-in | 8 |
| 135 | [`ae-fan-card-spiral`](skills/ae-fan-card-spiral/SKILL.md) | Spiraling card fan | Built-in | 8 |
| 136 | [`ae-form-card-turn`](skills/ae-form-card-turn/SKILL.md) | Radial flip wave | Form | 9 |
| 137 | [`ae-vfx-glass-spray`](skills/ae-vfx-glass-spray/SKILL.md) | Glass shards from a silhouette | Particular | 9 |
| 138 | [`ae-light-streak-wind`](skills/ae-light-streak-wind/SKILL.md) | Five light streaks and flying shapes | Particular | 9 |
| 139 | [`ae-fish-school`](skills/ae-fish-school/SKILL.md) | Fish swimming at different depths | Particular | 9 |
| 140 | [`ae-form-energy-surge`](skills/ae-form-energy-surge/SKILL.md) | Energy displacing light strands | Form | 9 |
| 141 | [`ae-stagger-card-axis`](skills/ae-stagger-card-axis/SKILL.md) | Staggered rotating cards | Built-in | 8 |
| 142 | [`ae-form-orbit-gallery`](skills/ae-form-orbit-gallery/SKILL.md) | Orbiting gallery with magnification | Form | 9 |
| 143 | [`ae-rope-coil-particles`](skills/ae-rope-coil-particles/SKILL.md) | Twisted strands along a coil | Particular | 9 |
| 144 | [`ae-arc-hit-dissolve`](skills/ae-arc-hit-dissolve/SKILL.md) | Arc-triggered dissolve | Particular | 9 |
| 145 | [`ae-blast-vanish-ring`](skills/ae-blast-vanish-ring/SKILL.md) | Expanding ring clears the center | Particular | 9 |
| 146 | [`ae-particle-bounce-splash`](skills/ae-particle-bounce-splash/SKILL.md) | Impact splash on landing | Particular | 9 |
| 147 | [`ae-particle-beam-contact`](skills/ae-particle-beam-contact/SKILL.md) | Twin beam contact rings | Particular | 8 |
| 148 | [`ae-domain-suction`](skills/ae-domain-suction/SKILL.md) | Black hole with a crossing arc | Particular | 9 |
| 149 | [`ae-graphic-op-strokes`](skills/ae-graphic-op-strokes/SKILL.md) | Staggered light pulse on stepped lines | Built-in | 8 |
| 150 | [`ae-flying-page-type`](skills/ae-flying-page-type/SKILL.md) | Letters flying off a printed page | Built-in | 9 |
| 151 | [`ae-burning-type-embers`](skills/ae-burning-type-embers/SKILL.md) | Burning edges and glowing embers | Particular | 9 |

## How to Use

```bash
git clone https://github.com/MXINGXXX/aftereffects-tutorial-skills.git
```

For Adero, Claude Code, Codex, Cursor or another agent, copy `ae-skills-index/` and the desired tutorial folders from `skills/` side by side into the skill library. Keep each folder intact, including `references/`, `images/`, `assets/` and `scripts/` where present. For the full collection, copy all folders under `skills/`. You can also follow the relative links in the [effect finder](skills/ae-skills-index/SKILL.md) directly.

**Example prompt:** “Start with `ae-skills-index`. Use only built-in AE features. Have the letters fly in from the camera one by one, then sweep a colored highlight across their outlines once the last letter settles.”

For a shot with several effects, pick two to four techniques by what the viewer should see. Read the quick start in each guide, confirm the layer order, inputs and timebase, and test each stage separately. Use any compatible bridge or your own implementation to edit properties. If your host can run JSX, try the optional example in a test project and compare the three marked frames before replacing the demo inputs.

## Source Attribution & Agent Collaboration

- **Tutorials**: [AE胡老师 on Bilibili](https://space.bilibili.com/360442264). No original videos, third-party installers or paid assets are distributed.
- **Gemini Helium** prepared the initial four batches, parameter notes and annotated figures.
- **GPT-6.3 Astra** analyzed batch 5, reviewed all 111 older workflows, revised 39 and built the 49 script examples. Checks included reading back effect controls, sampling expressions and verifying rendered frames in After Effects.
- In v0.6.0 **GPT-6.3 Astra** also rebuilt original teaching assets in Blender and verified the native AE model layers and particle controls. It prepared batch 6 in three groups, each followed by AE verification.

---

## AE MCP Compatibility & Plugin Policy

1. **Vendor-neutral AE MCP guidance**: No Skill hardcodes a specific MCP tool name. Automation notes describe generic capabilities (`app.effects` read-only probing, ExtendScript/JSX execution using `matchName`, frame preview checks, and Undo group backups).
2. **Three-tier private-UI fallback**: Steps inside private plugin windows (`Element 3D Scene Setup`, `Stardust` node graph, `Plexus` panel, `Particular Designer`, ScriptUI dialogs) document **`ok-use` → `computer use` (semantic capture/click/re-verify, no hardcoded pixel coords) → `.e3d`/`.aep` templates or manual checklist**.
3. **Explicit plugin badges**: Every Skill states at the top whether it is pure AE native, optional-plugin, or requires specific third-party plugins/scripts, and batch 2+ Skills annotate plugins inline per step.

---

## License & Copyright Notice

- Original structured documentation and notes are licensed under **[CC BY-NC-SA 4.0](LICENSE)**.
- Copyright of original tutorials belongs to **[AE胡老师](https://space.bilibili.com/360442264)** and respective owners. Cropped UI screenshots are used solely for educational annotation and parameter verification.
