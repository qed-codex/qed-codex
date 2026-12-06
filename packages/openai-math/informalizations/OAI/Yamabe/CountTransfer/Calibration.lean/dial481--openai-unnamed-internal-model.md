---
{
  "module": "OAI/Yamabe/CountTransfer/Calibration.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/CountTransfer/Calibration.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/CountTransfer/Calibration.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# The unconditional absolute-degree-two count

On our new filling, a topological sphere, there is only one combined
structure at target charge over the rotation structure of the stage,
up to isomorphism. In fact it can be taken to be the canonical one
(split). We also have determinant positivity and index zero there.

Thus we do not have to assume a diffeomorphism to the sphere for the count
part of the argument.

The main predicate of this file is `Calibrated` (enriching `CountTwo`).
`calibrated_of_transfer` applies to a topological sphere admitting the count transfer.
`Calibrated.not_diffeomorphic_sphere` gives the smooth obstruction.


### `canonical`

 The split combined structure on a closed space of a stage. 

### `Certificate`

 Certificate of a full count of absolute degree two for
the equation on the new filling of this stage.
This augments DegreeTwoEndpoint with uniqueness at target charge. We state the
absolute count (oriented degree in the full-gauge quotient, up to an
overall sign) as `count? ... = some 2`, i.e. index zero and gauge
positivity as well as numerical absolute degree two.
Use in the context of `Hypotheses`, which also provides compactness and
freeness at this charge (the `EndpointConditions` property). 

### `Calibrated`

 An unconditional calibrated count of absolute degree two on X.

Certificate and Hypotheses exhibit the new filling X with an equation of absolute degree two
at target charge, all within a calibrated stage linking the two fillings. 

 ## Charge of split structure 

### `cap_relativeCharge_eq_zero`

 The cap contribution to the charge vanishes: its rim framing
transition function pulls back from a single circle coordinate. 

### `canonical_charge_eq_exterior`

 Consequently the canonical charge depends only on the exterior. 

 ## Shortcuts granted by sphere topology 

### `orientation_preserving_gauges`

 Applying the punctured-framing criterion for gauge positivity. 

 ## The certificate 

### `calibrated_of_transfer`

 On a topological sphere as new filling, stage availability implies
a calibrated full count of absolute degree two. 

### `Calibrated.not_diffeomorphic_sphere`

 The calibrated count obstructs smooth sphericity. 
