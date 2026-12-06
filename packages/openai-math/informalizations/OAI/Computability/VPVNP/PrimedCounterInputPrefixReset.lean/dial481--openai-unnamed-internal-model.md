---
{
  "module": "OAI/Computability/VPVNP/PrimedCounterInputPrefixReset.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PrimedCounterInputPrefixReset.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PrimedCounterInputPrefixReset.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Private register reset before the embedded input body

The standalone assembler prologue sets registers 4, 5 and 30 before entering
the input body. The combined pair program instead uses fresh input registers.
Parameter loading and cursor decoding overwrite these three registers before
dispatch, and have identical events and post-registers at either entry.

