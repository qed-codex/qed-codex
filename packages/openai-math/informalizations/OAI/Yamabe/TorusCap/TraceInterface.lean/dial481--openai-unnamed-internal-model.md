---
{
  "module": "OAI/Yamabe/TorusCap/TraceInterface.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/TraceInterface.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/TraceInterface.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Boundary predicates on absolute (not centered) traces. 

### `Supported`

 Admissible exterior-test trace. Hard modes only positive.
The soft cubic sign controls the Dirac flux. 

### `Transmission`

 Sewing exterior (`u`) to cap (`v`), with contraction across a break.
Intended for nonresonant centers (i.e. no soft spinor) and `h ∈ [0,1]`.
Opposite powers 1 and 2 on z and x ensure exact cancellation of
the soft gauge cubic in the jump of Chern-Simons. 
