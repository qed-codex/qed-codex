---
{
  "module": "OAI/Yamabe/Manifolds/SpaceParameters.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/SpaceParameters.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/SpaceParameters.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smoothness to a normed space, in terms of Parametric

A few characterization lemmas that may be used for low-level work with
the parametric component of `Space`. In particular,

* `smoothAt_param_iff`: smoothness of a map on `Param P × E` to a normed `F`
  is exactly continuous-in-parameter spatial smoothness (`Parametric`).
* `smoothWithin_right_iff`: smoothness of a map on `X × E` to `F` in terms of
  local representatives on `band X × (ambient X × E)`.

This file is low level; it doesn't depend on `Space.Basic`.

