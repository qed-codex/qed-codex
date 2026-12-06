---
{
  "module": "OAI/Yamabe/Degree/EquationEmbedding.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/EquationEmbedding.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/EquationEmbedding.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Gauge problem inclusions

 Invariance under an embedding
* `Yamabe.Degree.EquationEmbedding.result`: invariance of gauge signs and absolute degrees for
  acyclic extensions.


### `EquationEmbedding`

 Criterion that `(ρ,i,j)` embed a gauge problem into another, with
no extra infinitesimal solutions or obstruction directions. The extra row
`r` fixes the extra gauge. Used for all configuration points; condition
`shield` lets us compare determinant signs even in absence of solutions.

In the theorem, assume `Lie H` hilbertizable as well. 

### `EquationEmbedding.Result`

 Conclusion of the embedding comparison theorem. 
