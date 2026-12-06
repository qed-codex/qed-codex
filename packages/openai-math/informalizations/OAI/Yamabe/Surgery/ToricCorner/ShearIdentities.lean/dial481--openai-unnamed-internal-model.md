---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/ShearIdentities.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ShearIdentities.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ShearIdentities.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The seam core

On the inner part of the pin, before the shear is undone, the field
is simply the pullback of a diagonal pin ramp. Its curl, defect and
log-weight gradient estimates are the coordinate invariant ones.
The angular scale estimates, which remember coordinate directions,
carry across the shear because of the aspect ratio bound.


### `sh`

 Linear shear. 

### `sh_balanced`

 Shearing a diagonal matrix costs a factor of two in balance provided
the shear respects the scales. 

### `cusp_of_core`

 Reuse the core law with zero shear and a thin constant pitch to get
bounds for the cusp. 

### `rayField_bounds`

 Estimates for the field in ray coordinates. Requires a thin pitch
(relative to the transverse momentum) only when the shear is active.
Outside the stretched ramp, both torsion bounds become arbitrarily
small with sufficient thinness; on the ramp, we still have the fixed
bound on P. The size constant does not depend on target torsion. 
