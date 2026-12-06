---
{
  "module": "OAI/Yamabe/Manifolds/Velocity/LogDerivativeODE.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Velocity/LogDerivativeODE.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Velocity/LogDerivativeODE.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Local solution of the logarithmic derivative equation. We retain the
smoothness of the solution operator (mapping small continuous data
on the unit interval to the endpoint of the solution). Formulating
this also for segments of arbitrary length, with data small when
scaled by the segment length, lets us directly apply the lemma in
patches.

