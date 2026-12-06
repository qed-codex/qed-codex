---
{
  "module": "OAI/GeometricTopology/Shrinking/NullFamily.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/Shrinking/NullFamily.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/Shrinking/NullFamily.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Local shrinking and collapse maps with control of the other sets in a null family. 


HasNullFibers collections and shrinking. Include an aid to *proving* elements squeezable through
finite filtrations with controlled stratum collapses. Cf. Ancel's squashability
argument. All levels here refer to homeo control, not merely shape or fundamental group.


### `exists_small_neighborhood`

 Choose an open room to squeeze where every touched member is already small (in the original
metric). Nothing to do with staying *away* from a limit point of the collection. 

### `CollapsesExactly`

 Exact collapse kernel. 

### `Shrinkable`

 Shrinking this element and *control all the rest*. We don't need the control collection
to be a full decomposition. 
