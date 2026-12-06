---
{
  "module": "OAI/Yamabe/TorusCap/Marking/NeighborhoodLaw.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Marking/NeighborhoodLaw.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Marking/NeighborhoodLaw.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The old slope degree

At the canonical end of the opening, there is just one full gauge orbit.
Marking that orbit gives:
* an active label (and no other among the ones we use);
* a unique marked sector carrying the orbit, up to equivalence;
* **two** points in the marked count, not one. A gauge symmetry
  preserves this marking condition without itself respecting the
  cap frame up to null homotopy.
That gauge has positive orientation action, so the two points add.

These facts determine the absolute degree in every marked sector,
whenever integrality holds. They transport to the surgery equation
by island homotopy.


### `distinct`

 The second point is distinct even modulo the cut. 

### `classify`

 Any marked orbit, allowing also another marked bundle with any old label,
comes from one of the two canonical points by an isomorphism respecting the
marking up to homotopy. Its label must be active. 

### `transport`

 Surgery-compatible transport of the optional count. 

### `Opening.inactive`

 On inactive labels, zero count if defined. 

### `Opening.active`

 At the active label there's a marking with degree two if defined.
Any marking with defined nonzero count is equivalent to it. 
