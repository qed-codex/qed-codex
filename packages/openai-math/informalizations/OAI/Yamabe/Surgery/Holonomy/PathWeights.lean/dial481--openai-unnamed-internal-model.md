---
{
  "module": "OAI/Yamabe/Surgery/Holonomy/PathWeights.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Holonomy/PathWeights.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Holonomy/PathWeights.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The combinatorial data of a flat-system path presentation

`Weights` labels cuffs and seams by group elements, with the block relations.
`jump` gives the left multiplier across a seam, with the correction in one
sector as in the manuscript.


### `slit`

 Should a jump rule be restricted to |base angle| < 1/2? These
are the crossings out of a sector where the drilling arc makes a slit. 

### `ordinary`

 Both exceptional sectors are those whose cuff indices are both 2. 
