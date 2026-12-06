---
{
  "module": "OAI/Algorithms/SubexponentialSAT/Subexp/MatrixProgramSupport.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/MatrixProgramSupport.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/MatrixProgramSupport.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Fixed stack and frame-reading routines used by the encoded matrix checker. 

### `readWord_eval`

 Decode one frame and restore its little-endian order. 

### `emitFrame_eval`

 Consume a raw word and prepend its complete frame, with every encoding
step performed by fixed instructions. 
