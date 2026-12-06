---
{
  "module": "OAI/Computability/VPVNP/RAMProcessorGraphRuns.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMProcessorGraphRuns.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/RAMProcessorGraphRuns.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Runs to graph exits and to literal rejecting rows

Some budget and format checks reject inside a routine. A rejection witness
retains the exact stopping control and proves its physical row halts false.


### `RejectRun`

 A deterministic run ending on a rejecting stack instruction. 

### `Rejects`

 A fragment run that reaches an internal rejecting halt. 
