---
{
  "module": "OAI/Yamabe/Manifolds/AtlasDescent.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/AtlasDescent.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/AtlasDescent.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Descending a manifold structure

`ChartDescent` gives conditions for constructing a manifold structure on `X`
from a manifold `Z` and a map `q : Z → X` which is a local homeomorphism
on a covering open set `s`. This includes quotients by a free properly
discontinuous group action.

Outline: local sections of `q` already behave like charts to `Z`.
Compose with the charts there to get a based atlas on `X`.


### `ChartDescent`

 Conditions to descend a manifold structure along a local homeomorphism.
The transition condition asks for *some* smooth germ taking one point of a
fiber to another, commuting with the projection. 
