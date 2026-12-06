---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/RingScanContractBridge.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/RingScanContractBridge.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/RingScanContractBridge.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Whole-vector native multiplication after explicitly paid triple expansion. 

### `multiplicationBlocks`

 The required source format groups the triple stream by output coordinate,
then by the two operand indices. Producing it is a separate paid program. 

### `mulRun_contract_native`

 A fixed native instruction table computes the complete bilinear product
from a k-major triple stream. All contraction work is charged. The input
format does not claim that generating the stream or table is free. 
