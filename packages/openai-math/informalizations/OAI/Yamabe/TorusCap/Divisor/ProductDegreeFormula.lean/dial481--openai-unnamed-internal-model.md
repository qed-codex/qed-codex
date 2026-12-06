---
{
  "module": "OAI/Yamabe/TorusCap/Divisor/ProductDegreeFormula.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Divisor/ProductDegreeFormula.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Divisor/ProductDegreeFormula.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Absolute degree of a product of two equivariant factors

We reduce to the regular case by a simultaneous perturbation of f,s,t.
A generic perturbation makes (f,s), (f,t), and (f,s,t) all transverse. The
last of these has index −2 in the case of interest, so has no solutions
after perturbation. Then the divisors are disjoint.



## Comparing orientations when a residual complex line is changed

Appending a complex-valued residual equation with character action doesn't
introduce any orientation monodromy. We need:

1. Orientability is independent of the choice of character and residual.
   By homotopy, it's enough to consider residual=0. In that case rotating
   the last complex coordinate acts trivially on orientations because this
   is a continuous action of a connected group.
2. We can continuously match orientations for different residuals. Here we
   use the link between pairs differing by compact operators.
3. At transverse zeros, if the two residuals differ infinitesimally by a
   nonzero complex factor, the local signs coincide under this matching.
   This is because we can continuously vary this factor to 1.


### `Line`

 The section for the residual complex line of character `σ`. 

 ## Independence of orientability 

 ## Matching the signs 

### `near_row`

 Two linearizations differing only in the residual line row are near. 

### `cross_rotate`

 Multiplication of the last row by a nonzero complex number gives the
same cross sign, comparing orientations via the link. 

### `match_row`

 Match orientations for two rows, preserving local signs where the rows
differ infinitesimally by multiplication by a nonzero complex number. 


## Divisor law in the transverse case

If (f,s) and (f,t) have transverse, disjoint zeros, then so does (f,s * t)
and the signed counts add.


### `branch_degree`

 On a regular island of (f,s) away from the vanishing of t,
(f,s * t) has the same local count. 

 ## Reduction to the transverse case 

### `Sweep`

 A smooth family of equations. 

### `branch`

 Apply Sard and degree invariance to an equation whose zeros cut out a
sub-island of the master island family `K`. 

### `Law`

 The divisor law, with `k` the island of (f,s * t). 
