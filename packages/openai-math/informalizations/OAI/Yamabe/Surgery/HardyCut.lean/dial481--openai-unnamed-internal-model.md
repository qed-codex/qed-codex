---
{
  "module": "OAI/Yamabe/Surgery/HardyCut.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/HardyCut.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/HardyCut.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Hardy transfer hypotheses after arc-surgery


### `cutMap`

 Composite of block parametrization with a global cut bijection. 

### `HardyCutoff`

 Cutting along a wall and pinching the blocks:
* Off wall, pulls the block symplectic form up to sign (no global sign needed).
* Regular off a null wall at a single height on one side of each block,
  and avoiding also a fixed transverse band.
* Metric upper bound in terms of factorwise cusp metrics.


### `ExceptionalHardyBound`

 Pinching is only moderate (normal lengths O(e^R)) in a rectangle at
the exceptional corner. These bounds provide the two bridges (one from
each sector in this corner). 
