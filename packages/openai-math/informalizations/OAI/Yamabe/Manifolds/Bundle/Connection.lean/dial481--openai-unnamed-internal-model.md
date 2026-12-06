---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/Connection.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/Connection.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/Connection.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Connections in pointwise trivializations

`P : Bundle X G` is a bundle whose frame at x is `P.frame x` (defined in a
neighborhood of x). A connection `A : Connection X G` stores at each x the value
of the connection one-form **in this frame** at x. Thus it has the same
type as a Lie-valued one-form, but a different regularity condition because
of the affine transformation law involving derivatives of transition
functions.


### `Connection`

 Connection one-form, stored pointwise in a family of frames. 

### `VectorConnection`

 Vector-bundle connection (defeq a GL-connection for Banach V). 

### `Connection.pullWithin`

 Pullback of connections; also of one-forms. 

### `Connection.prod`

 Product of connections. 

### `Connection.push`

 Change of structure group. 

### `Bundle.ad`

 The adjoint vector bundle. 

### `Connection.ad`

 The adjoint connection. 

### `gaugeWithin`

 Forward gauge action. If u maps P to Q, transports A on P to a
connection on Q. 

### `potentialWithin`

 Potential (the connection one-form) in the gauge g. 

### `SmoothConnectionWithin`

 Regularity of the connection in local potentials, within at a point.
Use under the standing local hypotheses: x ∈ s, UD s and P good of
regularity at least n+1. 

### `defaultConn`

 A default global smooth connection (if available). 

### `covariantDerivativeWithin`

 Covariant derivative on sections of a vector bundle. 

### `curvatureWithin`

 Curvature as an adjoint-bundle-valued 2-form. 

### `VectorConnection.hom`

 Induced connection on the Hom bundle. 

### `VectorConnection.sum`

 Induced connection on the direct sum. 

### `Bundle.transportWithin`

 Transport along a vector bundle isomorphism φ : P → Q. 
