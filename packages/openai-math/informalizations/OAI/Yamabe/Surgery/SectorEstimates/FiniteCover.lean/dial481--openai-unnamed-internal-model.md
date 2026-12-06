---
{
  "module": "OAI/Yamabe/Surgery/SectorEstimates/FiniteCover.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/SectorEstimates/FiniteCover.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/SectorEstimates/FiniteCover.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Selecting finite representatives in rectangular bins


### `select_rectangles`

 Given possibly infinitely many rectangular witnesses (type `α`),
select finitely many that cover them all up to scale factor 2. The height
can vary down to an exponential scale. 

### `eventually_absorb_bins`

 Absorb the loss of summing over bins into a slight exponential loss. 
