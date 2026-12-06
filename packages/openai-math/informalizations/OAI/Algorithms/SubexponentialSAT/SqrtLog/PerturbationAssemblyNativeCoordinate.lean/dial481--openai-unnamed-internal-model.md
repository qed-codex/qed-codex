---
{
  "module": "OAI/Algorithms/SubexponentialSAT/SqrtLog/PerturbationAssemblyNativeCoordinate.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/PerturbationAssemblyNativeCoordinate.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Algorithms/SubexponentialSAT/SqrtLog/PerturbationAssemblyNativeCoordinate.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `native_coordinate_run`

 This is the complete native coordinate worker: frame decode, physical mask
construction, padding, native polynomial Horner, sparse emission, and cleanup.
There is no shifted-row, padded-input, mask, or coefficient-emission oracle. 
