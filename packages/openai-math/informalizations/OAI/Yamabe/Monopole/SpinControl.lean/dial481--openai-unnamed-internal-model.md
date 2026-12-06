---
{
  "module": "OAI/Yamabe/Monopole/SpinControl.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/SpinControl.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/SpinControl.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `spinDifference`

 Positive-spin projection of the connection difference with Levi-Civita,
in the solder frame. 

### `spinCurvature`

 Positive-spin projection of curvature, in the solder frame. 

### `SpinControl`

 Bounds on positive-spin components sufficient for Weitzenböck estimates:
bounded perturbation of the connection, scalar contribution to curvature
bounded below.

More precisely we allow a decomposition of the positive-spin curvature
as a bounded tensor plus a scalar multiple of the Levi-Civita one, such
that this multiple of the scalar curvature is bounded below.
Taking multiplier 0 or 1 allows a bound on positive-spin curvature, or
the Levi-Civita case with lower scalar curvature bound, respectively.
Intermediate multipliers help with interpolating between connections.


### `ControlAt`

 Equational bounds for the spinor maximum estimate. 
