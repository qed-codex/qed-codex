---
{
  "module": "OAI/Yamabe/Manifolds/Lie/Structure.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Lie/Structure.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Lie/Structure.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Exponential coordinates for smooth groups


### `LieData`

 Data needed to construct a Lie group: smooth group, single leaf, with
a smooth exponential from the chosen Banach space `Lie`, respecting scalar
addition along lines, and a smooth (local at the identity) inverse. 

### `LieData.ValidChartDomain`

 Technical data: `{x | mark x = x}` indicates a chosen log domain (for
the `Model` class), respecting products definitionally. 

### `LieGroup`

 Lie group structure (real, possibly infinite dimensional).
Construct with `LieGroup.of` from data in `LieData`. 

### `Lie`

 Lie algebra; also the tangent model space. 

### `exp`

 Lie exponential. 

### `log`

 Lie logarithm (used locally near `1`). 

### `SmoothGroupHom.dLie`

 Differential of a smooth homomorphism. 
