---
{
  "module": "OAI/Yamabe/Boundary/TransmissionAlgebra.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/TransmissionAlgebra.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/TransmissionAlgebra.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Relative index lemma

Suppose `(D,J)` Fredholm, with `J` a boundary condition.
If `P` maps into the domain of `D`, with `DP` compact and `JP`
Fredholm, and if `C` is a replacement boundary condition with
`CP` Fredholm, then `(D,C)` is Fredholm too, with
```
index (D,C) = index (D,J) + index (CP) - index (JP).
```

Indeed, stabilize by the domain of `P`:
`M (x,i) = (Dx, Jx, Cx + CPi)`. This is triangular with diagonal
blocks `(D,J)`, `CP`. But after precomposing with the involution
`(x,i) ↦ (x + Pi, -i)`, it's a compact perturbation of
`(x,i) ↦ (Dx, Jx + JPi, Cx)`. Reordering outputs, this last one
is triangular with diagonal blocks `(D,C)`, `JP`. Use triangular
Fredholm indices to conclude.


### `pert`

 Compact perturbation. 

### `relative`

 Relative index lemma, changing condition J to C along a suitable
Poisson operator P. 


# Transmission of index across a cut

Compared with a closed-manifold operator D, the operator on a
cut manifold has bigger target and domain: one also allows
*jump jets* across the cut, to order one less than the bulk Sobolev
order. The jump of order i of Df only depends on jumps of f
through i + r where r is operator order. Its top dependence is
the principal normal coefficient.

Assuming this coefficient invertible, impose vanishing through
order r - 1 as boundary condition. This recovers the index of D:
on jump data, the operator is triangular with invertible diagonal,
so closed and cut problems are quasi-isomorphic.


### `Cut`

 Restriction and jump maps at Sobolev order m.
`X` is the closed-manifold data; `X'` the cut-manifold data. 

### `DetectsLowerJumps`

 The package of the first r jumps in some boundary data space. 

### `TriangularJumps`

 A differential operator compatible with restriction. `order`-r triangular
dependence on jumps, top term given by the principal normal coefficient a,
which in our applications is constant. 

### `recover`

 If the residual has no jumps, and field has no jumps through order r-1,
then field has no jumps. 

### `correct`

 Lift arbitrary jumps of the residual and low jumps of field. 


# Changing boundary conditions via Poisson lifts

Package application of the relative index lemma to two sides of a cut.


### `wave`

 The Laplacian traces to full jumps transformation:
`(x,y) ↦ (x−y, Lx+Ly)` with L invertible, here the positive
elliptic order-one torus multiplier Λ. 
