---
{
  "module": "OAI/Analysis/LocalFlow/Existence.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Analysis/LocalFlow/Existence.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Analysis/LocalFlow/Existence.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smooth local solutions of a time-dependent ODE

The data consist of an external parameter, a starting time and an initial value.
Solving the integral equation on a fixed interval lets us vary all three together
with the elapsed time.


### `LocalSolution`

 A smooth family of solutions on a common time interval for initial data near `z`. 

### `exists_smooth_local_solution`

 A smooth vector field gives a smooth local solution around any initial datum. 
