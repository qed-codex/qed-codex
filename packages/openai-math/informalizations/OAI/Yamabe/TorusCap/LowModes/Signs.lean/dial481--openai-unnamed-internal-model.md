---
{
  "module": "OAI/Yamabe/TorusCap/LowModes/Signs.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/LowModes/Signs.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/LowModes/Signs.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Signs for soft-mode displacement

For the complex transverse and matter coordinates (not the axial slot):
across one closed chamber, the acceptance decision for any soft coordinate
is consistent: moving the reference in the chamber either shifts the Hessian
eigenvalue to the prescribed sign, or preserves both softness and the decision.

For an eigenvalue label (weight or root), divide the Hessian eigenvalue
shift by the constant (4π): it is just the label's evaluation at the
difference of turns. The chamber specifies an interval `[k,k+1]` for the
label's evaluation at each reference. Softness corresponds to endpoints;
we accept at `k` and reject at `k+1`.

