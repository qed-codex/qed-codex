---
{
  "module": "OAI/Yamabe/Surgery/ArcTorus/TubeData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/TubeData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/TubeData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


The arc torus and its tubular coordinates are independent of the geometric scale.


### `branch`

 The ear and cuff chart in A or B. Composes to a chart in blockManifold with
the same transition as `toTubeCoordinates`. The first pair gives local seam coordinates. 

### `tube`

 Tube about the arc torus. See `tube_spec` for the coordinate formula. 

### `coreTorus`

 Arc torus. 

### `TubeConditions`

 Injectivity and compatibility with the local tubular charts. 

### `TubeConditions.tube_toTubeCoordinates`

 Tube formula in both blocks. Valid also on a margin around the
  closed blocks; gives equality of smooth germs. 

### `TubeConditions.preimage`

 All preimages of a tube point at positive `u` come from the formula.
  This will locate a Hardy cut wall precisely, including its seam points. 

### `TubeConditions.wall`

 In particular the cut wall has prescribed depth, and the other
  factor stays out of the 0th band. 

### `TubeConditions.exc_disjoint`

 Separation from the exceptional corner. 

### `TubeConditions.north`

 At t=1/4, expression in sector (2,3) (positive u quadrant if u ≥ 0). 

### `TubeConditions.north_other`

 Likewise in sector (0,5) (quadrant if u ≤ 0). 

### `radius`

 Fixed tube width, chosen small to meet the tube estimates. 
