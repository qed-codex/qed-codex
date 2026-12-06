---
{
  "module": "OAI/Yamabe/Monopole/CalibrationGraded.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/CalibrationGraded.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/CalibrationGraded.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Local estimates at graded points

* Generic tools for patching a penalty and comparing Taylor terms.
* The orbit Hessian implies growth in normal directions.
* Bounds for the torsion term, including the sharp estimate.



## Local estimates: Taylor comparisons and globalization of a penalty coefficient


### `uniform_penalty`

 Suppose a continuous function `A` is positive when the penalty `B ≥ 0`
vanishes, except possibly at a locus `S`. We want to bound `A + p * B` from
below globally by a small positive multiple of `d²`. It suffices to prove
this locally near `S` (for some coefficient) and at infinity (here with
unit coefficients). 

 ### Consequences of differentiability 


## Estimates based at a graded point

We prove local growth from the orbit Hessian test. We also compare the linearized
cross moments with actual moments (for the sharp torsion estimate).


### `extra`

 Terms to penalize quadratically, complementary to the real B moment. 

### `growth`

 Quadratic growth near a graded point, in directions satisfying
the Hessian test. The coefficient can be increased since the penalty
is nonnegative; we just give one choice. 

### `compare_cross`

 The linearized cross-moment comparison used in the sharp estimate. 


## Paying for the torsion term out of kinetic and potential energy

These inequalities do not involve the gauge representation.


### `bias`

 The negative calibration torsion term. 

### `bias_bound`

 General estimate, charging potential proportional to squared norm of torsion. 

### `pair_eq`

 Split two entries into P and Q. 

### `bias_sharp`

 Under the ramp condition, a complex-linear form of norm ≤ A can be
paid for at a cost of (3/4) h² A² together with 15/16 of the kinetic energy. 


## Adjusted symplectic potential and the sharp torsion bound


### `adjusted`

 Auxiliary for working with `Coefficients.adjustedPotential` before assembling a kit. 

 ### Sharp estimate 

### `sharp_cost`

 Near a graded point, if τ vanishes there and its linearization
has the cross-moment bound, then paying the reserve leaves arbitrarily
small loss relative to square distance. 

 ## A crude estimate for the secondary formula 

### `secondary_far`

 Away from the unit orbit, the secondary estimate holds for trivial
growth reasons. 
