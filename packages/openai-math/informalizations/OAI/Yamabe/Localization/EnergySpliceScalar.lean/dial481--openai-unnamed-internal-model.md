---
{
  "module": "OAI/Yamabe/Localization/EnergySpliceScalar.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/EnergySpliceScalar.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/EnergySpliceScalar.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Splicing calculation

Here we combine two pointwise estimates (AK and WB) to get the inequalities to
be integrated later. No geometry in this file.

* Constants: `a` is the small AK gain (also radius/torsion tolerance), `A` the large AK
  cost; `w`, `W` the WB counterparts; `J` controls slip from differentiating a cutoff
  times a current.
* `b` is the exceptional marker (small integral), `r` the ramp marker, `χ` the cutoff
  (one on the AK core). `δ = exp (-t)`.
* `s`, `h`: squared norms of positive curvature, on B respectively H = {A,C,D}.
* `k`: kinetic energy. `v`: ordinary cost (spinor fourth power plus total positive curvature
  norm squared) on the WB region.
* `g`, `l`: distances to the regular orbit resp. union of three orbits (needed in AK only).
* `d0 d1 d2`: current derivatives. `c0 c1 c2`: derivatives after multiplying the currents by χ.
  Their integrals vanish.


### `CurrentProductRule`

 Current Leibniz, with the wedge norm controlled by `J√k`, actually zero where the
marker is small since the cutoff is locally constant there. 

### `CalibratedEstimates`

 AK bounds on χ ≠ 0. When b < 1, χ=1 and the primary error improves:
either torsion small, or on the ramp one gets zero error inside the tube. 

### `LocalBounds`

 Inputs for the scalar calculation. 

### `SplicedBounds`

 Desired splice inequalities with corrections. 

 Integrate the splice estimates. 
