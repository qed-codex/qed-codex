---
{
  "module": "OAI/Computability/VPVNP/CompressorRefreshTraversalRecipeReads.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorRefreshTraversalRecipeReads.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/CompressorRefreshTraversalRecipeReads.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Addresses read by the refresh diagonal, dispatch and motif map recipes

The diagonal reads two widths and two segment offsets at the selected arc. Every motif
read is in an actual incidence column, a segment column, a demand row or the admitted
term row. The bound applies even to map operands whose endpoint has zero width.


### `fields`

 Simultaneous address bound for all selected refresh recipes. The extent conditions
are the sizes of the retained native columns and of the packed refresh allocation. 
