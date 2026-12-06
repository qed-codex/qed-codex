---
{
  "module": "OAI/Yamabe/Manifolds/Parametric/SpatialDerivatives.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Parametric/SpatialDerivatives.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Parametric/SpatialDerivatives.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smooth dependence on a vector variable; continuous dependence on parameters

`Parametric n f p x` says that, near `(p,x)`, all *spatial* derivatives up to
order `n` exist and are jointly continuous in space and the parameter.
This is a building block for defining smooth spaces in the project.


### `Parametric`

 Parameter-continuous, spatially smooth near the given point. 
