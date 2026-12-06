---
{
  "module": "OAI/Yamabe/Manifolds/Boundary.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Boundary.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Boundary.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Manifolds with boundary

`[RegularModel X n] [Unparameterized X] [HasBoundaryCharts X n]` means an ordinary C^n manifold
with (possibly empty) boundary. Compare `[Full X]`.


### `HasBoundaryCharts`

 HasBoundaryCharts-space charts exist, e.g. no codimension-two corners. 
