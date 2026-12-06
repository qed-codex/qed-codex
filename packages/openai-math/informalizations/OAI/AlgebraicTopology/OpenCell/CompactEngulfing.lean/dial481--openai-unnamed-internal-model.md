---
{
  "module": "OAI/AlgebraicTopology/OpenCell/CompactEngulfing.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/OpenCell/CompactEngulfing.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/OpenCell/CompactEngulfing.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Local-to-ambient compression and Brown engulfing.


### `chart_compress`

 Compress a compact set in a chart while fixing a small ball and everything off the chart. 

### `engulf`

 Relative Brown engulfing: push the compact `L` into the chart `e` while freezing
an arbitrary compact `K` there, if `L` and `e` are both in a larger chart. 
