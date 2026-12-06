---
{
  "module": "OAI/Yamabe/Cohomology/SupportedHomotopy.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/SupportedHomotopy.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/SupportedHomotopy.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Supported homotopy invariance

Homotopy invariance of pullback, with support control. Allows deforming
stalk-supported cocycles through translations (to move Thom points); also
local perturbations (for nonlinear naturality).


### `ThomCocycle.pull_thom_center`

 Recenter Thom representative at zero. 

### `thom_move`

 Thom points can be moved along a segment. 

### `CohomologousOn.pull_near`

 A relative little-o perturbation near the zero set is harmless on
pullbacks of cocycles supported at zero, up to a boundary supported on
that set. 
