---
{
  "module": "OAI/Yamabe/Continuation/ShiftedLaplacian.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/ShiftedLaplacian.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/ShiftedLaplacian.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The shifted Laplacian on Sobolev spaces

It depends smoothly on auxiliary parameters; moreover modulo compact operators it
depends only on the metric. This is general to any vector bundle, no need to assume an
invariant inner product.


### `D`

 Shifted negative Laplacian. 

### `op`

 Its linearization (really, the operator itself). 

 ## Mixed regularity 

### `mix_covD_sub`

 Two covariant derivatives have equal principal symbols. 

### `mix_codiv_sub`

 So do codivergences, with fixed metric. 

 ## The operator 

### `smoothAt_op`

 Smooth dependence. 

### `op_val`

 Since the operator is homogeneous, the linearization recovers it. 

### `compact_op_sub`

 Compact difference, even if we vary the shift. 
