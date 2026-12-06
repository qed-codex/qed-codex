---
{
  "module": "OAI/Yamabe/Surgery/ReferenceDescent.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ReferenceDescent.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ReferenceDescent.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Descend unsigned geometry on blocks

Use core lifts pointwise; to see this works on a neighbourhood of the core,
use germ compatibility through the prescribed seam charts, even at corners.


### `transfer`

 Descend, given compatibilities across faces. 

### `BlockGeometry.UniformBounds.exists_descends`

 Unsigned geometry descends through the map from blocks to their quotient. 
