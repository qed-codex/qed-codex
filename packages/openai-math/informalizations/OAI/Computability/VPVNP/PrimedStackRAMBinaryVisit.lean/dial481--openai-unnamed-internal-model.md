---
{
  "module": "OAI/Computability/VPVNP/PrimedStackRAMBinaryVisit.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PrimedStackRAMBinaryVisit.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PrimedStackRAMBinaryVisit.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Internal visits of the primed counter

The range guards precede the counter update. An accepted internal choice
adds the dense binary production once and pushes the ordered children on
the external stack. All marks and all assembled input bits remain available.

