---
{
  "module": "OAI/Computability/VPVNP/PairSimulationWorkerControl.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairSimulationWorkerControl.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairSimulationWorkerControl.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Single-worker frames at native terminal burst boundaries 

### `WorkerControl`

 Address frame for every successful single worker burst, with the actual
controller writes applied before the next burst. 

### `WorkerControl.inv`

 Invariant on a worker's persistent state word and memory at burst boundaries, established
  at state zero and propagated by returning bursts after controller writes. 
