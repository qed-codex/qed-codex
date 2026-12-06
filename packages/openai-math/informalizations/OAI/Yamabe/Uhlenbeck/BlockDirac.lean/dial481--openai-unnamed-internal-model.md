---
{
  "module": "OAI/Yamabe/Uhlenbeck/BlockDirac.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/BlockDirac.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/BlockDirac.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The block Dirac system

On a ball or punctured ball with a smooth moving frame, take an arbitrary
gauge group, connection, and field q. Assuming the equations for self-dual
curvature and div-grad q with appropriate weights on their RHS, we obtain a
closed Dirac system for the weight-one data (a curvature column and the
derivatives of q). Given bounded q, small curvature and frame, this yields
the full hypotheses of the bootstrapping procedure.

First we supply some algebra and notation for tuples; then the argument.




## Clifford operator on four-tuples


### `symbol`

 Principal symbol of (div,curl+). 

### `cliff_diag`

 Algebra used in differencing the matter Dirac equation. 

 ## Hilbert products in the block symbol 

### `HasInnerProduct`

 Extra inner-product data compatible with a *given* real normed space structure.
Used on Lie algebras so that the Mathlib IPS instance extends the Lie-algebra
module structure definitionally even with the gauge group left generic. 


## DiracFamily for the covariant closure

Abstract gauge group G with Euclidean Lie algebra. The basic unknown `q` is in
a representation on Q. The frame varies smoothly including at the limit.
The weight-one block unknown `w` records frame derivatives of q and the
temporal-spatial curvature components.

To close a Dirac system on `w`, we will only need weight hypotheses on
the self-dual curvature (`SelfDualOrderZero`) and div-grad q (`LaplacianPolynomialGrowth`).


 ### Products of representations and sections 

### `lieIPS`

 On an abstract gauge Lie algebra, supply the compatible inner product via
`HasInnerProduct`. Deliberately not a global instance. 

 ## Data for reduction 

### `X`

 Frame fields on each slice. 

### `δ`

 Gauge covariant derivative in a frame direction, acting on families. 

### `F`

 Curvature in the moving frame (`curvatureComponents` is in fixed coordinates). 

### `b`

 First column of curvature data we use: temporal-spatial components. 

### `bg`

 The background for the Boot theorem and its polynomial calculus. 

### `SelfDualOrderZero`

 Algebraic hypothesis on the curvature: self-dual part has weight zero. 

### `lap₀`

 Formal div-grad (no frame connection correction). 

### `LaplacianPolynomialGrowth`

 Algebraic hypothesis on second derivatives of q. 

### `DiracClosureRelation`

 DiracClosure of the four-component Dirac system on a variable. 

 ### Consequences of regularity and the definition of the block variable 

### `SmoothAtSlice`

 Smoothness needed on a single slice. 

### `grad`

 The weight-one assertion for the coordinate gradient follows from the
definition of the block variable (and the change of frame). 


## Curvature part of the closure

If the self-dual curvature has weight zero, all curvature components have weight
one by reconstruction. Then Bianchi gives closure of the Dirac equation on the
temporal-spatial components.


### `Regular.curvature_coord`

 Return from frame components to coordinate components. 

 ### Bianchi identity 

### `Regular.poly_bracket`

 Frame brackets have weight 0. 

### `Regular.bianchi`

 Bianchi means a cyclic sum of curvature derivatives has weight 1 (rather than 2). 

### `Regular.dsd`

 The derivative of a self-dual component has weight 1. 

 ### Commuting second derivatives 


## Closing the Dirac system

The block variable satisfies a Clifford system of weight one, given our
hypotheses on the self-dual curvature and div-grad.

Also: how a matter Dirac equation controls the div-grad weight.


### `Regular.dw_proj`

 If we have closure on a block projection, the corresponding component of
the block Dirac image has weight one. 

 ### Matter Dirac equation 

### `Regular.trace_cliff`

 Algebraic trick for a constituent of q (or any weight-zero term)
satisfying a Dirac equation. 

### `Regular.trace_proj`

 Checking div-grad in a summand: it commutes with projection. 


## Bootstrapping the closed system

First obtain the missing L² bound on the block variable via a scalar current.


### `curvSmall`

 Curvature threshold for our block representation. 

### `Bounds`

 The additional hypotheses for the estimates, including smallness. 

### `gradQ`

 Four frame derivatives as a single variable. 

 ### Bounds before treating q derivatives 

 ### Initial L² bound by Caccioppoli 

### `SmoothAtSlice.flux_eq`

 Pointwise divergence computation. 

 ### Feeding the bootstrap 
