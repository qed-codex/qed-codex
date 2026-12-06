---
{
  "module": "OAI/Computability/VPVNP/PaddedQuery.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PaddedQuery.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PaddedQuery.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Projections at every length above the table size

The query interpreter addresses the payload from the right end of its input.
A pinned run of zero bits between its self-delimiting table and the payload
therefore leaves all its queries unchanged. This gives the projection at a
specified source length, as needed for tensor powers along an infinite set of
lengths with small circuits.

