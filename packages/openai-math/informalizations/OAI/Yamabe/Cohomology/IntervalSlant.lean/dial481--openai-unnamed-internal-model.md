---
{
  "module": "OAI/Yamabe/Cohomology/IntervalSlant.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/IntervalSlant.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/IntervalSlant.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Slant product with the unit interval

We integrate the prism homotopy over "infinitesimal" intervals in the unit
interval. For the integral we use an algebraic extension of the functional
`(fun (s,t) ↦ f t - f s) ↦ f 1 - f 0` on germs along the diagonal.

