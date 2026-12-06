---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/PackingHeadProgramPrefix.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/PackingHeadProgramPrefix.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/PackingHeadProgramPrefix.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A fixed counted loop over the existing flattened head prefix. Every
iteration copies the candidate and counts its true bitwise intersections with
one prefix word. No per-coordinate metadata or selected-pair stream is supplied. 

### `command_eval`

 Existing candidate bytes and flattened prefix bytes are the real inputs.
The unary prefix length is consumed; the candidate is preserved. 
