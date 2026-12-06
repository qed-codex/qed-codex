---
{
  "module": "OAI/Algorithms/SubexponentialSAT/Subexp/GlobalBasisColumnBlocks.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/GlobalBasisColumnBlocks.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/Subexp/GlobalBasisColumnBlocks.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Counted block and leftover column generation

The block count and local dimension are runtime unary words.  Each iteration
executes the concrete descriptor emitter, and the final stream follows
ascending block and column order.  No descriptor list is an input.

