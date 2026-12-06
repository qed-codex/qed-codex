---
{
  "module": "OAI/Yamabe/Uhlenbeck/PolynomialBootstrap.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/PolynomialBootstrap.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/PolynomialBootstrap.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Weighted expressions

 The constructor rules are the primary
means of proving `PolynomialOrder`. They express that a family of fields (in a given
representation) is a controlled polynomial in covariant derivatives of
the basic curvature-like variable w; coefficients depend on space, family
index and a bounded variable q. Such fields form a filtered algebra under
tensor operations; covariant derivative has filtration shift +1.
The bootstrap uses a stronger zero-shift rule specific to applying a Dirac
operator to a pure jet of w.


### `BootstrapData`

 Background data for one use of the bootstrap. 

### `dom`

 Full spatial domain (open set). 

### `EventuallySmooth`

 Geometric smoothness on the domain in the tail of the family. 

### `FieldBounded`

 Interior uniform boundedness of q. 

### `Coeff`

 Coefficient regularity on the cloud and equivariance in q. 

### `covariantJetFamily`

 Pure jet of w in coordinate basis. 

### `PolynomialOrder`

 A field belongs to filtration level n. 

### `PolynomialGradient`

 Weight-one control of the first covariant derivative of q. 


## Algebraic operations on weighted fields


### `SmoothCoefficient`

 A cloud coefficient that only depends on the base point, not on q. 


## Covariant derivative raises weight by at most one

The grad q hypothesis is just that a particular field of weight zero
differentiates into weight ≤ 1. The chain rule then handles all fields
of the form F(...,q) built from any coefficient F; its Jacobian is itself
a coefficient for the natural Hom representation. All other cases use
standard product rules. We have to check intrinsic smoothness separately,
which does not require grad q.



## Commutators

The commutator gains a weight under the curvature bound. This requires
that derivatives of the vector fields are themselves weight zero, not
just weight one; ensured here by using coefficients independent of q.


### `D`

 Covariant derivative along a cloud vector field. 


## Growth of weighted fields

A uniform pointwise bound through weight n with growth M (meaning that
a field of weight k ≤ n is O(M^k)) follows from bounds on the w-jets
through the same weight. We specialize this elementary induction to
M ≡ 1 and, through weight one only, M = 1+‖w‖.


### `cloud_bound`

 Coefficients have a common bound on compact ranges in the family tail. 
