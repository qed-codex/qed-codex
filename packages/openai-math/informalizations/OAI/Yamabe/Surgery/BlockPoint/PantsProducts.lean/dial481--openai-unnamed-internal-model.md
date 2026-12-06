---
{
  "module": "OAI/Yamabe/Surgery/BlockPoint/PantsProducts.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockPoint/PantsProducts.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/BlockPoint/PantsProducts.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Each raw block is the product of two extended pairs of pants, together with a label distinguishing
the two copies.



# Raw pants blocks

We describe the two pants-product blocks, before gluing. Use an ambient
open smooth manifold `BlockPoint` for local arguments and extend coordinate
charts past the boundary; restrict to the true closed blocks `BlockPoint.core`
for topological arguments including the quotient relation.

Reference coordinates are:

* `mk` globally on each block
* `firstMap` near a face from the first pair of pants; `secondMap` on
  the second
* `sectorMap` near an intersection of such faces.

The maps are totalized and accompanied by explicit coordinate getters.
Faces and their single-face strata are defined as images; see
`Yamabe.Surgery.BlockPoint.SmoothStructure` for properties.


### `BlockPoint`

 Point in one of the (slightly extended) pants product blocks.
The tag is false for P012 × P345, true for P9ℓk × P867. 

 ### Core 

### `core`

 The (pair of) closed blocks, inside ambient extensions. 

 ### Coordinate maps 

### `CollarProduct`

 Face coordinates (momentum/angle, transverse point), used while
the absolute momentum is below `Klein.width`. 

 ### Faces 
