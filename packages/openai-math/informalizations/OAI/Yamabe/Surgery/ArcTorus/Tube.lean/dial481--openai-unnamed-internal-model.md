---
{
  "module": "OAI/Yamabe/Surgery/ArcTorus/Tube.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/Tube.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/Tube.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# An embedded tube about the arc torus

Away from the endpoints, each half of the torus is embedded in an open
face of the glued blocks. The endpoints belong to distinct ordinary corners
with injective sector charts. Shrinking the tube gives an embedding disjoint
from the exceptional corner. The fibers of `blockMap` determine all lifts
of points in this tube to individual blocks.


 ## Block quotient strata 

### `Single`

 Open face pieces, indexed by seam. false: second-factor (target).
true: first-factor (source). 

### `single_fiber`

 A second lift over an open-face point, when distinct, must be on the
paired face. Use the single-face fiber rule and that step or inverse
step has zero normal momentum at normal momentum zero. This file
needs no additional step lemmas: in this argument the second lift
is already assumed to lie in closed blocks. 

 Consequences 

### `q_single`

 Over a point of blockManifold, all single lifts belong to the same face pair;
specifying the side recovers the lift. 

 ## Axis normal forms 

### `classify_axis`

 Represent an axis point either by a single lift on the distinguished
side of X seam b, or by the distinguished sector at a tip. 

 ## Shrink for injectivity and separation 

 ## Tube occupancy for positive u 

 ## Assembly 
