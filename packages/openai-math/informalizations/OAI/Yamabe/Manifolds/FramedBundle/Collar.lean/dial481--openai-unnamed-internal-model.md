---
{
  "module": "OAI/Yamabe/Manifolds/FramedBundle/Collar.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/FramedBundle/Collar.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/FramedBundle/Collar.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Framed bundles

A principal bundle presented with an additional trivialization/framing
on a specified tube (e.g. collar). We also define compatibility data for
a tube gluing diagram: a bundle on the glued space and one on each half,
with identifications covering the inclusions respecting tube framings all
the way up the tube (not just at the seam).

All the bundles and identifications are raw: regularity/compatibility
conditions `FramedBundle.Compatible`, `BundleGluing.Compatible` separately.


### `FramedBundle`

 Raw bundle on X equipped with frame on tube with section Y. 

### `instance [One G] : One (FramedBundle X Y G)`

 Trivial framed bundle. 

### `pull`

 Strict pullback along a map into X compatible with tubes. 

### `push`

 Change structure group. 

### `prod`

 Product bundle. 

### `Compatible`

 Regularity. 

### `BundleGluing`

 Raw gluing diagram of bundles. `u` maps the whole bundle to the left
bundle at corresponding points over A; similarly `v` for B. 

### `instance [One G] : One (BundleGluing A B X Y G)`

 Trivial glued bundle. 

### `restrict`

 Restrict a single framed bundle to a gluing diagram. 

### `push`

 Change structure group. 

### `prod`

 Product bundle. 

### `Compatible`

 Compatibility. 
