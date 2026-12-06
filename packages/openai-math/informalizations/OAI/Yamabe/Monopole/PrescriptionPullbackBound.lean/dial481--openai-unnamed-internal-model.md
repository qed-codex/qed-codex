---
{
  "module": "OAI/Yamabe/Monopole/PrescriptionPullbackBound.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/PrescriptionPullbackBound.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/PrescriptionPullbackBound.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Uniform bound for prescriptions

Though a prescription need not be continuous in raw coordinates, it is
bounded over compact sets of fiber values, uniformly near compact sets of
base points. This uses continuity in frames and compactness of the group.


### `bound_near_compact`

 Bounds near compact sets can be proved locally. 

### `bound_fiber`

 A continuous family on a compact fiber has a uniform bound
locally in the parameter. 

### `bound_frames`

 A family continuous in compact-group frames is bounded over a compact
subset of the source fiber, uniformly near any compact base set. 

### `SmoothEquivariantOn.exists_bound`

 A prescription is bounded for bounded fiber inputs, uniformly near any
compact set of base points. 
