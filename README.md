# Rimfall
Browser action game (Three.js r128). Original hero and story, inspired by God of War.

## Run locally
Needs Python 3 and Node.js. `python3 build.py`, then `python3 -m http.server -d dist` and open http://localhost:8000

## Deploy
Push to `main`. GitHub Actions checks and publishes it. Settings > Pages > Source must be "GitHub Actions". No secrets or environment variables.

## Layout
- `game/js/` code, loaded in number order (later files override earlier functions; the last two are hero motion and rendering)
- `game/assets/` embedded models and textures, one file each
- `game/sw.js` caching. The page is always fetched fresh; hashed files come from cache until they change
- Three.js loads from cdnjs and jsDelivr

## Assets
Record every new asset here with source link and license. The existing embedded assets have no recorded source or license: check before reuse.

## Status and remaining tasks
- Done: leg IK and combat rework, rendering layer, direct start, short settings menu, split project, deploy workflow
- Not verified: full playtest in a real browser; the live deploy
- To do: rigged hero with feet (Mixamo), real PBR textures and HDRI, enemy animation, LOD and compressed textures, split the older code into named modules

## For a new Claude account
Give it this repository and say: "Read README.md, inspect game/js, continue the remaining tasks, and update this file."
