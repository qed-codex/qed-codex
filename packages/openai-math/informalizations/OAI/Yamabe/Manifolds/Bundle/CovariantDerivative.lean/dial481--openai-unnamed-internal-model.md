---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/CovariantDerivative.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/CovariantDerivative.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/CovariantDerivative.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Covariant differential of sections

Given a connection on a vector bundle, we compute the covariant derivative
of a smooth section:

* in any smooth frame (`covariantDerivativeWithin_potentialWithin`), in particular in a normal frame
  (`covariantDerivativeWithin_normal`);
* after base change (`covariantDerivativeWithin_pullWithin`) and after gauge (`covariantDerivativeWithin_gaugeWithin`);
* on multiplying a section by a scalar function (`covariantDerivativeWithin_smul`); see
  Tensor for more product rules.

For these first-order rules we need no regularity hypothesis on the connection.
If the connection and section are sufficiently regular, then so is the covariant
derivative (`SmoothConnectionWithin.covariantDerivativeWithin`).


### `ext_covariantDerivativeWithin`

 Covariant derivative determines a connection at a point. 

### `covariantDerivativeWithin_gaugeWithin`

 Gauge covariance. 

### `SmoothConnectionWithin.covariantDerivativeWithin`

 Regularity of the covariant differential. 
