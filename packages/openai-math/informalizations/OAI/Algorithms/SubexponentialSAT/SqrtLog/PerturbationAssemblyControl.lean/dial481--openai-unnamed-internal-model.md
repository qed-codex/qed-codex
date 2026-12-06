---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/PerturbationAssemblyControl.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/PerturbationAssemblyControl.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/PerturbationAssemblyControl.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Fixed native staging for the complete per-coordinate perturbation worker.
All dimensions and values are runtime tapes. 

### `loadRow`

 Current source row219, full source count210, scalar width211. 

### `enterHorner`

 Padded stream240 goes to246. The source count is reset from210. The target
zero array192 supplies both seed240 and polynomial-cell width250. 
