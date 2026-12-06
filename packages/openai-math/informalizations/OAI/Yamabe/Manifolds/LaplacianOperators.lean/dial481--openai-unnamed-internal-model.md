---
{
  "module": "OAI/Yamabe/Manifolds/LaplacianOperators.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/LaplacianOperators.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/LaplacianOperators.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Laplacian and divergence: definitions

These operators on vector bundles use:

* `covariantDerivativeWithin`, given a connection on the vector bundle;
* the Levi-Civita connection of a Riemannian metric;
* metric trace and musical isomorphisms.

`laplacian` has the sign convention of the *nonpositive* Laplacian.
`covariantDivergence` (one-forms to sections) similarly has sign such that
it is the *negative* formal adjoint of covariant differentiation (in
the metric-compatible case).


### `derivativeOneFormWithin`

 Covariant derivative of a vector-bundle-valued one-form. 

### `hessianWithin`

 Covariant Hessian of a section. `H i j = ∇ᵢ ∇ⱼ`. 

### `covariantDivergenceWithin`

 Covariant divergence of a vector-bundle-valued one-form. 

### `laplacianWithin`

 Connection Laplacian of a section. 

### `divergenceWithin`

 Divergence of a vector field. 

### `gradientWithin`

 Gradient vector field of a scalar. 

### `hessianWithin`

 Hessian of a scalar. 

### `covariantDivergenceWithin`

 Divergence of a scalar one-form. 

### `laplacianWithin`

 Laplacian of a scalar. 
