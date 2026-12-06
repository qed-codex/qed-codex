---
{
  "module": "OAI/Yamabe/Surgery/Hardy/MeasureBounds.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Hardy/MeasureBounds.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Hardy/MeasureBounds.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Measure tools for Hardy transfer

Splitting a measure into two blocks. Uniform distribution in a short cuff
rectangle with two angles and two positive momenta; one momentum (normal to
the seam) will become the path parameter, and we sample the other three
coordinates uniformly. Joining into bridges.


 ## Two-volume decomposition 

### `MeasureDecomposition`

 A measure is pushed from two copies. 

 ## Carrying with mass bounds 

### `Carries`

 Map with measure upper bound. 

 ## Ribbon parameters 

### `Params`

 Angle normal to seam and location in transverse cuff. 

### `order`

 Either order of coordinates. 

### `pairPath`

 Sample both cuffs (then follow their cuff parametrizations). The first
cuff's depth is the path parameter. `b` controls target coordinate order. 

 ## Gluing seams for the propagation inequality 
