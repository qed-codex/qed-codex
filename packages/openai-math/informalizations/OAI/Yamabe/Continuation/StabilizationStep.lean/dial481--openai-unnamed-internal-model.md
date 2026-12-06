---
{
  "module": "OAI/Yamabe/Continuation/StabilizationStep.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/StabilizationStep.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/StabilizationStep.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Producing states and moves from a stack

Regular strata are oriented manifolds in the degrees needed.
Orientations use the whole configuration space before taking quotient,
to coherently normalize across stabilizations: choose the orientation of
the family normalized by a fixed orientation at the pair of origins,
then on strata use the bridge from gauge-Fredholm orientation to
atlas (`OrientedFamily.atlas`).


### `orientation`

 Orientation of the forcing family. 

### `state`

 Position at a stage with oriented parameter space. 

### `extended`

 Product orientation on extended stage (written with transport). 

### `move`

 Extension of stage gives a stabilization. 
