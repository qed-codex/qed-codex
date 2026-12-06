---
{
  "module": "OAI/Computability/VPVNP/StructuredStackRuns.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/StructuredStackRuns.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/StructuredStackRuns.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Exact deterministic runs of stack routines

Sequencing adds the costs of its components. A dispatch on the top symbol
consumes one instruction in addition to the run of the selected branch.

