---
{
  "module": "OAI/Yamabe/TorusCap/EulerComparisonPair.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/EulerComparisonPair.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/EulerComparisonPair.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Change of gauge fixing at the linear level

Pairs after restriction of gauges and addition of an extra equation;
orientation comparison by matching the augmented operators.



## Split row algebra

A partial gauge fixing adds a row with values in V, the infinitesimal
quotient G/H. Gauges plus new-row variables total the same:
the split identification G ≃ V × H yields the **exchange** isomorphism
between augmented operator targets Y × G ≃ (Y × V) × H.

Also define the admissible rotations between quotient identifications.


### `CompactOperator`

 Compactness shorthand for CLMs. 

### `exchange`

 The output identification. 

### `adjust`

 Adjust B so that p B = R without changing s B. 

### `Rotate`

 Compatible variation of quotient identification.
Relative to p one moves only by compact operators. 

### `slide`

 Linear interpolation. 


## Algebra of changing pairs

This treats both flagging (finite-dimensional added row)
and partial gauge fixing (possibly infinite-dimensional).

`Change i p P Q`: downstairs good pair P, upstairs pair Q, compatible
via split quotient `p : G → V`. The extra row R satisfies
`R P.L = p` modulo compact operators.

We can choose a downstairs admissible gauge row B with `p B = R`:
start with an arbitrary one and correct the p component.
Also choose a left inverse s to i. Such choices form a convex family.
The corresponding upstairs admissible gauge row is s B.
Now the augmented operators are literally isomorphic via `exchange`.

In particular Q is good and has the same index.


### `Change`

 Q is obtained from P by exchanging some gauge conditions for
an extra equation, up to compact error. 

### `SplitComparison`

 A change together with choices realizing an isomorphism between
the augmented operators. 

### `SplitComparison.push`

 Given compatible pair isomorphisms, we can choose compatible
rows and retractions. 

### `standard`

 Standard choice of gauge row. 

 ### Changing gauges without adding an equation 


## Orientation comparison for pairs

The pair orientation is defined via any admissible augmentation.
So the algebraic isomorphism of augmented operators constructed in
`Change` determines a sign isomorphism.

* Continuous on the valid data by operator and pair theory.
* The choices form convex sets; continuity gives independence.
* Also unchanged on rotating the fixed identification p.
* Natural for compatible pair isomorphisms, by choosing
  compatible augmentations.


### `turn`

 Orientation comparison, made with specific choices of retraction and
gauge row. 

### `swap`

 Orientation comparison. 


## Compatibility with quasiisomorphisms

Between the pair with the extra row and the original pair, the
identity on X and projection on equations define a comparison.
For free pairs, if the vertical derivative is compatible with the
fixed identification p, this is a quasiisomorphism; moreover its
map on orientations agrees with the one used everywhere to compare
the orientations of the problems.

Indeed we may assume the vertical derivative equals p; choose a
stage as in the orientation comparison, now using rows which are
actual left inverses. On the augmented operators the comparison is
now represented by a genuine isomorphism, the very one used by the
orientation comparison.

