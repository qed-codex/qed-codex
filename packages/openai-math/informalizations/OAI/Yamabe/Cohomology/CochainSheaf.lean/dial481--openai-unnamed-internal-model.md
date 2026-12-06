---
{
  "module": "OAI/Yamabe/Cohomology/CochainSheaf.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/CochainSheaf.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Cohomology/CochainSheaf.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The Alexander–Spanier complex of sheaves

Basic gluing on a metrizable space, on an arbitrary union of opens:
`A.patch` assumes everything represented by global cochains.
Sections over opens also form a flabby sheaf `A.presheaf`.


### `patch`

 Patch agreement of cochains over opens. No covering hypothesis needed. 

### `patch_is`

 Patch clutches of cochains over opens, preserving a homogeneous degree. 
