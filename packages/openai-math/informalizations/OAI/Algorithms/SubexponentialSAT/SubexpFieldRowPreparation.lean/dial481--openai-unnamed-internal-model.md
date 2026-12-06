---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SubexpFieldRowPreparation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpFieldRowPreparation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SubexpFieldRowPreparation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Preserving preparation of a local field-label row

Copy the enumerator's rank and the factor's unary arity into the checked
unranking routine, produce the fixed-width digit stream, and clear the padded
final quotient. The modulus, rank master, and arity master are preserved.


### `tapes`

 The unranking workspace occupies ports 0--12. Ports 13 and 14 are masters. 

### `command_eval`

 The local row label stream is built without changing either enumeration
master. The padded final quotient is actually cleared, even when its value is zero. 
