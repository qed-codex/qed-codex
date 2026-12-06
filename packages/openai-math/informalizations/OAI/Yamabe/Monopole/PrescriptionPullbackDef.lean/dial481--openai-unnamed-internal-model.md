---
{
  "module": "OAI/Yamabe/Monopole/PrescriptionPullbackDef.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/PrescriptionPullbackDef.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/PrescriptionPullbackDef.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Prescriptions

A prescription is an algebraic, possibly nonlinear, map between associated bundles,
equivariant for gauge transformations and meaningful on any combined lift of
a fixed rotation bundle. A motivating example is a map taking spinor values
to self-dual curvature values.

Concretely, relative to the discontinuous coordinates of the rotation bundle,
we represent prescriptions by raw fields `f : X → V → W` and impose
`SmoothEquivariantOn` requiring gauge-equivariance and smoothness.



### `GaugeEquivariant`

 Gauge equivariance. 

### `rotate`

 Rotation action, via a fixed section of the combined group.
For gauge-equivariant functions the result does not depend on that choice,
cf. `GaugeEquivariant.rotate_apply`. 

### `pull`

 Pull a prescription along a map of bases with bundle isomorphism.
Convention: a is the isomorphism **from** the pulled bundle **to** the new bundle. 

### `SmoothEquivariantOn`

 Prescription validity and smoothness on a subset. 
