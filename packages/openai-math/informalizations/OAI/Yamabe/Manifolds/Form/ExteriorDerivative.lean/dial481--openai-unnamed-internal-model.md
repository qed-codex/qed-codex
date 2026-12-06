---
{
  "module": "OAI/Yamabe/Manifolds/Form/ExteriorDerivative.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Form/ExteriorDerivative.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Form/ExteriorDerivative.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Exterior derivative

`exteriorDerivativeWithin α s` is the exterior derivative within `s` of an ordinary (trivial coefficients)
differential form on a Space with Model. `dr α` takes `s = univ`.

Smoothness of a raw differential form `α : Form X V p` valued in a vector bundle `Q`
is expressed by the VectorBundle predicates `(Q.forms p).SmoothSectionWithin` etc. For trivial coefficients,
one may put `Q := 1`.


### `Bundle.alternatingTensors`

 Bundle of alternating tensors. 

### `Form`

 Unbundled differential form. 

### `Bundle.forms`

 Bundle of differential forms valued in `Q`. 

### `pullFormWithin`

 Pullback of a form, using the derivative within set. 

### `exteriorDerivativeWithin`

 Exterior derivative within a set: alternation of first jets calculated in the
standard coordinate frame at the given point. 
