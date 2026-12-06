---
{
  "module": "OAI/Analysis/LocalFlow/IntegralEquation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Analysis/LocalFlow/IntegralEquation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Analysis/LocalFlow/IntegralEquation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The rescaled integral equation has a smooth family of solutions near zero elapsed time. 

### `InitialData`

 An external parameter, a starting time and an initial value. 

### `TimedData`

 Initial data paired with the elapsed time. 

### `rescaledGraph`

 Pair each curve value with the external parameter and rescaled time. 

### `residual`

 A zero of the residual solves the integral equation in rescaled time. 

### `exists_smooth_family`

 At zero elapsed time the derivative of the residual in the curve variable is the identity.
The implicit function theorem therefore produces a smooth family of solutions. 
