---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/SquarefreeProgramSemantics.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/SquarefreeProgramSemantics.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/SquarefreeProgramSemantics.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Semantic contract of the primitive dictionary replacement, including its
use as the storage step of normalized additive insertion. 

### `decode_put_add`

 Reversal changes storage order only. Adding the old coefficient first
makes primitive replacement exactly the semantic additive insertion. 
