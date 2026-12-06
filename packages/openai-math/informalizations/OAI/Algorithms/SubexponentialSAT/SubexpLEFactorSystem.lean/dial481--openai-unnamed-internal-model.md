---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SubexpLEFactorSystem.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpLEFactorSystem.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpLEFactorSystem.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The factor system matching little-endian materialized chunks

Only the local chunk embedding changes. Chunk scopes, occurrence bounds,
and the exact number of satisfying assignments are preserved. Clause tables
include local-label validity, including the shorter final chunk.


### `system`

 The actual label convention used by the bit materializer. 
