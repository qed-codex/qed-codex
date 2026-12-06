---
{
  "module": "OAI/Yamabe/Surgery/TorusSurgery/OperationData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/TorusSurgery/OperationData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/TorusSurgery/OperationData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Compact-core surgery

Suppose we have a core (`axis` in local model coordinates via `tube`) inside
a closed manifold. Change the gluing of its tubular neighborhood by a
diffeomorphism `twist` on the punctured neighborhood.


### `TorusSurgery`

 Data for surgery: an embedded neighborhood of the core and
the desired new gluing map (extended arbitrarily at the core). 

### `core`

 The locus being operated on. 

### `IsSurgeryMarking`

 Postcondition characterizing the new smooth structure. 

### `Operation`

 Result of surgery bundled with its marking (identifies all points away
from the core). The output venue is a closed smooth manifold. 
