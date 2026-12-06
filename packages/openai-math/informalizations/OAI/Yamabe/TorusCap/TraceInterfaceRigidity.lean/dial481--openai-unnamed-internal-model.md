---
{
  "module": "OAI/Yamabe/TorusCap/TraceInterfaceRigidity.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/TraceInterfaceRigidity.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/TraceInterfaceRigidity.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Rigidity at a flat trace.

First, the gap off the small-mode block implies a small flat
Coulomb trace differs from its reference only in the parallel
modes of a nearby center (see `parallel_of_flat_small`).

Trivial short holonomies then kill transverse soft modes.
Support kills the axial modes. In the transmission version, we
instead use matching of transverse modes and meridional holonomy
on the cap.


### `velocity`

 Evaluate a tangential field's connection component on a vector. 

### `velocity_crit`

 One straight-loop holonomy kills one component of the error, using
parallelism in an appropriate background. The result at basepoint 0
does not require the loop to start at 0. 
