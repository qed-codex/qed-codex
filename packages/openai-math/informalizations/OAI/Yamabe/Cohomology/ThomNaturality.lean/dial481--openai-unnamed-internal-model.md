---
{
  "module": "OAI/Yamabe/Cohomology/ThomNaturality.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/ThomNaturality.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/ThomNaturality.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Local naturality of the Thom cocycle

`thom_change` allows changing transverse coordinates on two pullbacks,
when the first-order comparison has positive determinant. The cocycles
agree up to a coboundary supported on the common fiber. In particular
this handles comparisons of local generators between manifold charts.

`thom_prod` computes the product convention (first-factor-first).


### `signedCoord_change`

 Signed coordinates of a pullback are independent of ordered basis up to
a coboundary supported in the zero set. 

### `pull_thom_basis`

 Thom representative can be computed after pullback with any ordered basis. 

### `thom_change`

 Local naturality under first-order changes of coordinates. 

### `thom_prod`

 The Thom cocycle of a product agrees at the level of supported
cohomology with the cup product in first-factor-first order. 
