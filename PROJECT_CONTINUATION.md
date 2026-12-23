# Rimfall: continuation file

> Read this document completely before modifying anything. Inspect the repository, understand the current architecture, check the latest Git commit and continue from the current development state. Do not restart or recreate completed work.

See also ASSET_LIBRARY.md, BLENDER_WORKFLOW.md, DEVELOPMENT_SETUP.md.
**Next Claude:** read this, inspect the repo, continue from "Latest progress". Improve, don't restart. Update this file with every change, in the same delivery.

## Overview
Original Norse-flavored browser action-adventure (hero Torvald Ashmane), inspired by God of War. Playable prototype. Goals: lifelike full-body movement, heavy combat, far better graphics, $0 budget.
Play: https://yahyaelhammoumi-max.github.io/rimfall/ · Repo: github.com/yahyaelhammoumi-max/rimfall

## Architecture
Plain JavaScript, Three.js r128 (cdnjs + jsDelivr), WebGL, WebAudio. No physics library: distance/radius collision.
- `game/index.html` markup, CSS, loader, script order
- `game/js/00.js` embedded-model setup; `01.js` world, combat, enemies, camera, menus, `frame()`; `02.js` hero leg IK, gait, attacks, dodge, impact, settings; `03.js` surface noise, color grade, light shafts, embers
- Later files override earlier functions (`animHero`, `attack`, `damage`)
- Visible hero is the skinned mesh driven by `animHero` (11 bones, no feet); the older GLB rig is hidden
- `game/sw.js` caching; `build.py` checks scripts and hashes them; `.github/workflows/deploy.yml` publishes

## Working, don't break
Combo/heavy/finisher, dodge, block/parry, weapons, skills, boss fight, lock-on, map, settings, Play starting straight in the fight, auto-deploy.

## Run, test, deploy
`python3 build.py && python3 -m http.server -d dist`. Deploy: the user uploads an update zip (paths relative to the repo root, no .github files) to the repo on github.com; the workflow unpacks, checks and publishes it. Claude cannot push.

## Problems
No full real-browser playtest by Claude. No feet bones. Simple enemy animation. No real PBR textures or HDRI. No LOD or texture compression. Offline caching untested.

## Assets
- Old notes: the hidden GLB character is CC0 (user supplied)
- Source and license of the visible hero mesh, its texture and the axe: not recorded
- Candidates (not yet added): mixamo.com (don't commit raw files publicly), ambientcg.com and polyhaven.com (CC0)

## Latest progress (2026-12-22)
Startup fix: old title screen markup removed, menu CSS moved to head, single loader added. Needs the user's confirmation on the live site. Next: confirm, then gameplay feedback, then Mixamo hero.

## Update: Mixamo hero (supersedes earlier hero notes)
`game/js/04.js` shows a skinned Mixamo character with captured clips and the original Stormbrand greatsword. The old hero stays as a fallback while loading.
Tested: model and clips render in an isolated harness. Not tested in the full game.
Open: no walk or idle clip (idle = first frame of the downward attack); tune attack timing and sword grip; user to choose between the two uploaded characters (`character.fbx` in use, `character__1_.fbx` is an armored woman with her own sword).
Next: get idle/walk/hurt/death clips, then environment textures and HDRI.

## Visual cleanup + Demon boss (2026-12-23, latest)
- `game/js/05.js`: hides auras, snow, bloom, rage light; boss is now the Mixamo Demon (`assets/villain/demon.glb`, from the user's Sword_And_Shield_Run.fbx: FBX2glTF, 1024px textures). Hero clips are retargeted onto it. Also removed: embers, light shafts, sword lightning and glow.
- Tested: build passes; Demon poses render in an isolated harness. NOT tested in the full game.
- Missing clips: real idle, walk, dodge, hit, death, unarmed attacks (currently frozen frame/procedural). No new entrance. `character__1_.fbx` and `moon_lab_4k.hdr` unused.

## Asset swap (2026-12-23, latest)
- Hero: armored woman (character__1_.fbx) in hero/body.glb; old clips retargeted (rotations only). Arena: `assets/hall.glb` (main-hall.zip, scale 2). Boss greatsword from the Crimson Fiend pack. Code: `js/06.js`.
- BLOCKED: Jack of Blades (jack-of-blades.zip) is the intended boss but has only 2 joints. User must auto-rig him on mixamo.com; then replace villain/demon.glb. Demon stays until then.
- Not tested in the full game: sword grip, collisions, camera, performance. Jack of Blades is a Fable character (Microsoft): licence risk for a public repo.

## Crash fix (2026-12-24)
- hall.glb meshes were SkinnedMesh without skin data (error every frame). Stripped skins, 512px textures, simplified. Headless tab still crashes after pressing Play; unconfirmed whether that is only the test renderer.

## Villain swap (2026-12-24)
- Boss: villain/maria.glb (Maria_WProp, own sword hidden, holds Crimson greatsword), all clips retargeted. Hero reverted to the 796cb4c male body because Maria cannot be both. Jack still needs rigging.

## Cache fix (2026-12-24)
- User saw the old hall error because sw.js was cache-first and hall.glb had no version. sw.js is now network-first; hall URL is ?v=2. Awaiting user confirmation.
