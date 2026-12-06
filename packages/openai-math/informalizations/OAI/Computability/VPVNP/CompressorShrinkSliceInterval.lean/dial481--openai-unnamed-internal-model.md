---
{
  "module": "OAI/Computability/VPVNP/CompressorShrinkSliceInterval.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorShrinkSliceInterval.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorShrinkSliceInterval.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Shrinking tables survive writes to the descriptor header

The AB and CD interval lookups use cells between the first slice table and
the ordered-slot workspace. The forward and inverse slot lookups use cells
in the workspace. The two transfers only need agreement on those ranges.


### `SliceReadbacks.transfer_interval`

 Slice-table readbacks require agreement only from the AB base through
the end of the CD tables. Earlier header or resident cells may be written. 

### `OrderedTables.transfer_interval`

 The sorted endpoint and inverse-field tables use addresses inside the
ordered-slot workspace. 
