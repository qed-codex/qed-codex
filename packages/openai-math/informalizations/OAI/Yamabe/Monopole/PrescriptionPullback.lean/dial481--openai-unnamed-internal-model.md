---
{
  "module": "OAI/Yamabe/Monopole/PrescriptionPullback.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/PrescriptionPullback.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/PrescriptionPullback.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Prescriptions

Naturality under rotation, smoothness after combining, pullback, and operations.
The results here don't require validity of any of the bundles.


### `GaugeEquivariant.rotate_apply`

 Rotating a gauge-equivariant map: the formula works with *any* lift to the
combined group, so the chosen splitting is immaterial. 

### `nf_comb`

 The map in frames is given by the rotation action. 

### `smooth_comb`

 Smoothness in *any* combined bundle lifting the rotation bundle.
This gives all the consequences of nonlinear-map smoothness
(e.g. fiberwise derivative, evaluation on sections). 

### `const`

 Constant prescription from any combined-equivariant smooth function. 
