---
{
  "module": "OAI/Yamabe/TorusCap/FlagCombine.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/FlagCombine.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/FlagCombine.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Flag Euler certificate

We compare a smaller and a larger exterior group, with quotient
identified with a finite product of flags by boundary restriction.
Given extra equation rows of diagonal characters of a certain
pattern, we produce Euler data (see EulerProblem). The key ingredient
is an explicit section per character; zeros are precisely the poles,
with differential calibrated at all pole representatives.


 ## Topology and split exact sequences 

### `compact_lift_local`

 If some compact set in the identity path component suffices locally
around the identity, some such set suffices to lift the entire connected
compact group. 

### `desc_quot`

 Given an action preserving `ker p`, obtain the action downstairs on the
quotient with explicit formula (also witnessing continuity). 

 ## Pullback to the larger (possibly infinite-dimensional) group 

### `Square`

 Pulling back the smaller group along πb. 

### `FieldTest`

 Leaner Euler certificate on C in place of G. We ask the differential
at pole representatives to be the quotient row q on the nose. The
representation is still specified upstairs on H, with equivariance
and triviality on the kernel. 

### `tangent_lift`

 Since inc is a topological embedding, use logs near 1 to recognize
elements in the image of its differential. 

### `tangent_exact`

 We again have a pullback square on Lie algebras. 

 ## Explicit weight sections on coordinate space 

 Explicit weight sections for the two relevant magnitudes in one
Sp(1) factor. Input z, w means the quaternion z+w j.  For weight-two
multiply zw by a nonvanishing phase correction so the infinitesimal
test at 1 and j is literally the same. 

### `atom_deriv`

 At the identity the derivative sees w-prime;
at j under left multiplication (i.e. along exp(tL) * j)
it sees minus z-prime. 


Tuple of such sections on the lifted group. `Q` is bare quaternionic
coordinates in every factor, including the final circle (where w is
zero). Rows indexed by the active set s. Off the row's own factor
fill in required phases using ordinary powers or conjugate powers.

The hypotheses on weights are exactly: signed m on the row's own
factor, zero on all other active factors. We only need m = 1 or 2.


 ## The product quaternion group 

### `pick`

 Factor-wise representative for a pole: 1 or j. 

### `tip`

 Representatives for each pole pattern in the product. 

### `F`

 Polynomial field on the product group. 

### `off`

 Infinitesimal w-component in factor i. 

### `wind`

 The signed (possibly conjugated) row differential. 

 ## Smoothness and pole differentials 

 ## Descent to effective group; conclusion 
