---
{
  "module": "OAI/AlgebraicTopology/PathDescent/Descent.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/PathDescent/Descent.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/PathDescent/Descent.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # A van Kampen theorem via subdivision of the square

For **group-valued** transports, we prove unrestricted descent over an open cover.
We use this to justify that the bar passages contribute *free group* generators,
and to justify some of our fundamental group presentations.


### `glued`

 Apply van Kampen to glue the compatible transports over the open cover. 

### `Transport.ext_of_cover`

 Restriction along an open cover detects equality of path transports. 
