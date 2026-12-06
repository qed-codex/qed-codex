---
{
  "module": "OAI/Yamabe/Surgery/Drilling/AssemblyPatch.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/AssemblyPatch.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/AssemblyPatch.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Basic patching

Validity of the drilled family.



## Exceptional-corner patching

The old manifold has a path of fully calibrated geometries, with a cap
chart on which the metric stays fixed (initial flat disk and short torus).
Here we modify this path:
* After t = 1/4, **activate** ordinary equations inside a disk,
  smoothly varying the activation coefficient from 0 to 1.
* After t = 1/2, **taper** that disk up to an extended unit cigar;
  this gives the surgery locus in the final geometry.

This section: raw constructions and hypotheses.
We work in cap coordinates on radius 10 (with the surgery at radius 1),
activation inside radius 8, tapering inside radius 6.


### `PatchData`

 The reference path, cap chart and scale parameter. 

### `Valid`

 For patching, only the metric has to match in cap coordinates;
later holonomy estimates use the more detailed calibrated chart. 

### `out`

 Drilled path: retain twisted almost Kähler in the raw data (used only where σ>0,
hence where the metric still agrees with the reference). 


## Smoothness of metric patch and tangent transports

Still at the level of `DrillingDomain`, for general local models.



## Validity of the patch

