---
{
  "module": "OAI/Computability/VPVNP/PairRefreshResidentFrontExact.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairRefreshResidentFrontExact.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Computability/VPVNP/PairRefreshResidentFrontExact.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Exact traces of the refresh diagonal and grid/port dispatcher

The operand setup depends only on the six inputs and external memory. The
comparison and dispatch loops add fixed runs of private ticks, so arbitrary
caller registers have no effect on the chronological external reads.


### `setupEvents`

 Chronological register-setup events obtained by evaluating the compiled operand expressions
in the supplied external memory. 

### `frontEvents`

 Trace through diagonal setup, outgoing and incoming bit comparisons, route setup, and
selection of the grid and party handler. 
