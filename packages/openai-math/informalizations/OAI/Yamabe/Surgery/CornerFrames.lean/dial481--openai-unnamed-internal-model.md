---
{
  "module": "OAI/Yamabe/Surgery/CornerFrames.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/CornerFrames.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/CornerFrames.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The exceptional half-turn chart in blockManifold

Uniformize the local petal-fiber description around the exceptional
corner torus by compactness. The four petals (two sectors, developed
twice around) cover the normal plane; their only global overlap as
ambient chart values comes from deck action swapping opposite petals.


### `fiber`

 Fiber calculation. Pick a petal over y that lands in the closed
blocks; using fiber completeness over x we see the same block point
from a petal over x. Now compare literally in the blocks. 
