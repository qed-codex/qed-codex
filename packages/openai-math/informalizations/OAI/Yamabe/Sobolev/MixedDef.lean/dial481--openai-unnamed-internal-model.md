---
{
  "module": "OAI/Yamabe/Sobolev/MixedDef.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/MixedDef.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/MixedDef.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Mixed local Sobolev plots

`MixedRegularityWithin n m f s p x` describes `f : P → X → Y` near `(p, x)` as an `n`-times
smooth family in the parameter `P`, taking values in Sobolev maps of order
`m` in the space variable `X`. The set `s` restricts the parameter variable
(as with `SmoothWithin`, including the point itself even if `p ∉ s`). The target can
be an arbitrary Manifolds space `Y`.

The intended applications have `X` a Manifolds manifold of dimension at
most 4 (possibly with boundary), and `m ≥ 16`.


### `MixedGerm`

 Single-point criterion at `p ∈ s`: locally factor through finite-dimensional
mixed fields `g` together with an auxiliary parameter `h`.

The auxiliary parameter, which may itself be infinite-dimensional,
lets us postcompose with arbitrary smooth maps without penalizing
parameter differentiability. 
