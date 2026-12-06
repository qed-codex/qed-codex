---
{
  "module": "OAI/Computability/VPVNP/LiveHeaderScanProtected.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/LiveHeaderScanProtected.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/LiveHeaderScanProtected.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Processor-site preservation during arbitrary scheduled scans

Even a malformed count or offset cannot redirect a write into the processor
sites. The public cursor guard bounds the destination within its allocated
buffer on every successful copy call.


### `call_preserves_below`

 Any successful scheduled scan preserves every address below the scratch base,
even with arbitrary descriptor words, branch input and initial cursor. 
