---
{
  "module": "OAI/Yamabe/Monopole/CalibrationProjection.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/CalibrationProjection.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/CalibrationProjection.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Projections in the calibration formula

Two orthogonal splittings:
* `partB` + `partH`, where H consists of the nodes other than B.
* `DualityComponents.realPart` + `DualityComponents.crossPart`, the first (Kähler form) coordinate
  versus the other two.

Use `GaugeAlgebra.parts`, `DualityComponents.parts` and `DualityComponents.cuts` for the corresponding projection
pair API (add, inner_add, norm_sq_add, norm_left_le, adj_left, ...).


### `OrthogonalSplitting`

 Complementary orthogonal projections. 

### `partB`

 Orthogonal projection to the B node. 

### `partH`

 Orthogonal projection to all nodes except B. 

### `partB`

 Orthogonal projection to the B node. 

### `partH`

 Orthogonal projection to all nodes except B. 

### `realPart`

 Projection to the first coordinate. 

### `crossPart`

 Projection to the second and third coordinates. 

### `up`

 Rescale the second and third coordinates. 
