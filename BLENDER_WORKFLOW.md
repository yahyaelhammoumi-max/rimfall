# Blender (free, blender.org). Use 4.5 LTS. No add-ons needed.
1. File > Import > FBX. Keep the Mixamo bone names.
2. Edit mesh, UVs or materials (Principled BSDF: base color, normal, roughness). Keep the armature.
3. File > Export > glTF 2.0: format GLB, Selected Objects, +Y up, Skinning on, Animation on only for clips.
4. Save as game/assets/hero/body.glb (or a clip name), then raise `?v=1` in js/04.js.
Keep textures at 2048 px or less and the character under 60k triangles.
