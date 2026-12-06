---
{
  "module": "OAI/Yamabe/TorusCap/Cigar/KernelElimination.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Cigar/KernelElimination.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Cigar/KernelElimination.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Gauge problem inclusions and inert caps

The elimination statements use the following hypotheses.
* `Yamabe.Degree.EquationEmbedding.result`: invariance of gauge signs and absolute degrees for
  acyclic extensions.
* `Yamabe.TorusCap.Cigar.KernelElimination.result`: elimination of a regular decoupled cap.


### `Acyclic`

 A gauge row `r` fixing Dirichlet gauge (`dir`), and augmented
invertibility for an interior linearization. 

### `KernelElimination`

 A regular reference solution, with action preserving it
by extension of allowed boundary gauges. 

### `KernelElimination.LocalDegree`

 Conclusion of inert cap theorem. 

### `KernelElimination.LocalDegree.near`

 Nearby solutions equivalent by Dirichlet gauge. 

### `KernelElimination.LocalDegree.degree`

 Torus cap can be removed from a decoupled product, if orientability can be
  tested with gauges supported on the exterior. 
