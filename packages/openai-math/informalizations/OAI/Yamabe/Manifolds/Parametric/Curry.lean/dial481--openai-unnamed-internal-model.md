---
{
  "module": "OAI/Yamabe/Manifolds/Parametric/Curry.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Parametric/Curry.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Parametric/Curry.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Currying a compact parameter of a Parametric family

A compact parameter can be curried, giving Parametric maps valued in continuous
functions. Conversely, when the spatial domain is finite-dimensional this
identifies Parametric families over `P × K` and C(K,F)-valued ones over `P`.

The finite dimension assumption for uncurrying comes from differentiating
in operator norm: continuity of the evaluation on `C(K,F)` would only give
strong operator continuity.

