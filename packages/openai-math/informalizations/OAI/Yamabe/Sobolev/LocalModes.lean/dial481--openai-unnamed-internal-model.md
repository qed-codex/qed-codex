---
{
  "module": "OAI/Yamabe/Sobolev/LocalModes.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/LocalModes.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/LocalModes.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Extending Sobolev families over compact sets.

Patch local extensions by finite cutoff induction for each finite order
separately, getting local lifts (parameter-local around each parameter,
once restricted to one common neighborhood; with the same compact set B).
Make these lifts consistent across all orders and neighborhoods by replacing
them via a fixed bounded linear splitting of the quotient by functions vanishing
on B in coordinates. The resulting parameterized lift is then SmoothWithin. 
