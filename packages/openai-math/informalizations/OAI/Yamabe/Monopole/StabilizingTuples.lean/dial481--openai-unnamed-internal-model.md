---
{
  "module": "OAI/Yamabe/Monopole/StabilizingTuples.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/StabilizingTuples.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/StabilizingTuples.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Finite probe tuples cut out stabilizers

On a putative standard sphere and with all simple-node charges negative,
consider a high-regularity configuration (not assumed solving) with
trilinear spinor not identically zero.

This file assembles the inputs:
* Saturation setup, using the evaluation API.
* Existence of suitable starting prescriptions by pointwise realization.
* Absence of continuous lines, and positivity somewhere of each simple
  self-dual curvature norm.

Then tuple existence follows from the rank argument. Pointwise control of stabilizers
comes from the tuple via probe covariance, with constancy via the connection.



## Central splitting

An effective gauge element fixing at least two dimensions pointwise
at each simple adjoint node is forced into the center,
the product of the circle and the trilinear flip.


### `adPr`

 Projection of the probe representation to one simple adjoint node. 


## Constant rank and lines

A family of sections whose values span a subspace of dimension one
at every point determines a projective section.



## Stabilizers forced by saturation

The rank, no-line, and curvature inputs here are isolated from
the Sobolev and sphere settings.


### `Starts`

 Enough starting prescriptions to pick out any input component
at any point and input value. 


## Constancy of a central stabilizer, given pointwise circle membership.


 ## Assembly 

### `exists_stab_tuple`

 At any point, a finite tuple of probe values restricts its pointwise
stabilizer to the central circle. If the configuration has charged
spinor not identically zero, even this stabilizer is trivial. 

### `config_stabilizer`

 Any gauge transformation stabilizing the configuration is constant,
central-circle-valued, and trivial unless the charged spinor vanishes. 
