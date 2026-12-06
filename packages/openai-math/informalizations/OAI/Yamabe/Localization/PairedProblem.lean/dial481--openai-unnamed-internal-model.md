---
{
  "module": "OAI/Yamabe/Localization/PairedProblem.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/PairedProblem.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/PairedProblem.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


The exterior and cap boundary conditions are combined in a single transmission problem.


### `PairedProblem`

 Fixed data in a family of guarded tests. A cap is always included,
even for Solo (insert a dummy solution). 

### `Solves`

 Paired Sobolev solutions of transmission (`tx = true`) or supported
(`tx = false`) test, in **closed** guards. 

### `SmoothPair`

 Smooth in the given gauge. 

### `StrictBounds`

 Desired improvement of closed guards, freeness and proximity. 
