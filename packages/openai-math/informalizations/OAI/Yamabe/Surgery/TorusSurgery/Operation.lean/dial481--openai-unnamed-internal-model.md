---
{
  "module": "OAI/Yamabe/Surgery/TorusSurgery/Operation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/TorusSurgery/Operation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/TorusSurgery/Operation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Each of the two parametrizations is an atlas patch. Postcompose
with local coordinates to get an actual BasedAtlas. 

### `charts`

 The two charts are the marking off the core and the new tube
(reparametrized by the old tube, extended to an arbitrary bijection).
Their overlap transition is twist in tube coordinates. 

### `SurgeryConditions.operate`

 Perform the surgery. 
