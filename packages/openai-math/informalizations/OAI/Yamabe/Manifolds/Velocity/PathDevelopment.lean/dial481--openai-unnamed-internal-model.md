---
{
  "module": "OAI/Yamabe/Manifolds/Velocity/PathDevelopment.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Velocity/PathDevelopment.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Velocity/PathDevelopment.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


An inverse-function-theorem trick for development of paths with
prescribed velocity. The unknown is the ordinary velocity `z = y'`,
while the datum is the velocity `t ↦ ω(y t) (z t)` in a moving coframe.
The relation between the two is a local diffeomorphism on continuous
functions. In particular it follows that, for prescribed continuous
velocity sufficiently small, there is a solution whose endpoint depends
smoothly on that velocity. We only need existence, not uniqueness here.


### `hasFDerivAt_of_eval`

 Prove a differentiation rule after evaluation at points. 

### `contDiff_comp`

 Smoothness of pointwise composition. 

### `solve`

 Solve a sufficiently small prescribed-velocity problem.
The endpoint depends smoothly on the datum. 
