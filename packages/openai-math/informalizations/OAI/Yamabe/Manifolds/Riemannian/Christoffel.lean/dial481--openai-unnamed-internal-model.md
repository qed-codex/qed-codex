---
{
  "module": "OAI/Yamabe/Manifolds/Riemannian/Christoffel.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Riemannian/Christoffel.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Riemannian/Christoffel.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Levi-Civita connection and scalar curvature

We define the LC connection using the Koszul formula in the tangentBundle-centered frame
(which comes from coordinates). This lets us specify it from pointwise data
without choosing an auxiliary smooth connection.

Sign: R(u,v) = [∇_u,∇_v] - ∇_[u,v], scalar is
∑ᵢⱼ g(R(eᵢ,eⱼ) eⱼ, eᵢ) in an orthonormal basis.


### `VectorConnection.gram`

 Induced connection on metrics. 

### `christoffel`

 Christoffel symbols, given the metric derivative h in coordinates.
`2g(Γ(u,v),w) = h(u)(v,w) + h(v)(u,w) - h(w)(u,v)`. 

### `leviCivitaWithin`

 The Levi-Civita connection. 

### `curvatureWithin`

 Riemann curvature tensor. 

### `ricciWithin`

 Ricci curvature (our argument order: `Ric(u,v) = ∑ᵢ g(R(u,eᵢ)eᵢ,v)`). 
