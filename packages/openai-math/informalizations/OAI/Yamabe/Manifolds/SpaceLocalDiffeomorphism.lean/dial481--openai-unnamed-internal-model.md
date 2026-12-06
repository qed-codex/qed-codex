---
{
  "module": "OAI/Yamabe/Manifolds/SpaceLocalDiffeomorphism.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/SpaceLocalDiffeomorphism.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/SpaceLocalDiffeomorphism.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Pointwise local diffeomorphisms

`LocalInverseAt n f g x` says that near `x`, the maps `f` and `g` are inverse $C^n$.
`LocalDiffeomorphismAt n f x`: `f` has such a local inverse. `LocalInverseWithin n f g s t x`: same,
as germs relative to `s` and `t`, with center `x ∈ s`.

See `OAI.Yamabe.Manifolds.AtlasLocalCharts` for API.


### `LocalInverseAt`

 Inverse smooth germs at a point. 

### `LocalDiffeomorphismAt`

 The germ at `x` is a diffeomorphism. 

### `LocalInverseWithin`

 Inverse smooth germs of maps between sets `s` and `t` (for smoothness
within these sets), centered at `x ∈ s` and `f x ∈ t`. 
