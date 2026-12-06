---
{
  "module": "OAI/AlgebraicTopology/OpenCell/RadialCompression.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/OpenCell/RadialCompression.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/OpenCell/RadialCompression.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Radial compression with support control. This is one input to Brown engulfing.


### `exists_radial_compress`

 Compress the `R`-ball into the `r`-ball, stationary inside `a` and outside `d`.
This is used twice: first to prepare a compact subset in one chart, then to engulf in a larger
chart. No differentiability claimed. 
