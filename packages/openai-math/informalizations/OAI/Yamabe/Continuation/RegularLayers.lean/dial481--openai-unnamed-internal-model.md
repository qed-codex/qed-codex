---
{
  "module": "OAI/Yamabe/Continuation/RegularLayers.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/RegularLayers.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/RegularLayers.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `RegularEquation`

 Analytic assumptions on one layer.

* Each unperturbed problem is sound as a Fredholm problem modulo gauge,
  with formal dimension d; orientable at time zero if d+1 ≥ 0.
* Problems and probes smooth and equivariant; probes have compact derivative.
* Free action on invariant open U.
* Enough probes: they span the target pointwise on U, allowing
  scalar multiplier fields from a Banach space in which smooth
  multipliers (or others taking probes to probes) are dense.


### `count`

 When d=0 and the unperturbed time-zero problem has
solutions in U compact modulo gauge, this is the absolute count
according to the Fredholm degree. 
