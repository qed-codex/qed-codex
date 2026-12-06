---
{
  "module": "OAI/Computability/VPVNP/PairSimulationLeafBootHandoff.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairSimulationLeafBootHandoff.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairSimulationLeafBootHandoff.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Passing the decoded leaf and its private-arena pointers to the verifier

The routing scan may reuse its cache-address temporary. After a cursor-zero
success the parent reloads the frame's cache pointer and computes the node
argument base from the preserved node word, the arena stride, and the arena
start. All seven instructions are private and deterministic.


### `instruction`

 Seven native operand transfers from a successful route to the leaf initializer. 

### `Written`

 Registers overwritten during the successful route handoff. 
