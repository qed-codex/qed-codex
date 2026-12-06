---
{
  "module": "OAI/Computability/VPVNP/RAMTapeSiteLiteral.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeSiteLiteral.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMTapeSiteLiteral.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Loading the validator's fixed initial word

The word scan used by the private instruction set also loads a fixed natural
literal into an arbitrary bank. Its template gives the word width, and the
two reverse stacks are empty again when the subroutine returns.


### `routine`

 Load a fixed natural literal into a word using the operand scanner on the specified ports. 
