---
{
  "module": "OAI/Yamabe/TorusCap/FourierFiber.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/FourierFiber.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/FourierFiber.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Boundary fields including the normal component

The fiber `BoundaryFiber` is the trace model for the augmented Dirac operator.
It splits orthogonally into the normal connection component and the
physical trace model `TangentialFiber` (connection's three tangential components and
spinor). We use an opaque wrapper, as for `TangentialFiber`.


### `BoundaryFiber`

 Normal connection component and physical boundary field. 

### `reflect`

 Negate the normal component only. 
