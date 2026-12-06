---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/RingProgramSerialization.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/RingProgramSerialization.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/RingProgramSerialization.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `wordBlockCode`

 A scalar word is already its own fixed-width serialization. 

### `word_eq_of_value`

 Semantic equality of canonical base words is exact byte equality. 

### `prepareScalarCache_zero_canonical`

 The actual prepared zero cache is the all-zero canonical word. 

### `sumRun_canonical`

 Every nonempty scalar sum is canonical even if its cached zero was not. 
