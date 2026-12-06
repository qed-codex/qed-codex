---
{
  "module": "OAI/Yamabe/Monopole/OperatorNaturality.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/OperatorNaturality.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/OperatorNaturality.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Naturality of the monopole operator

This applies on germs (within any sets of unique differentiability), and separately
to the covariant derivative, Dirac operator and both components of the curvature.

* `operatorWithin_pullW`: pulling along a map of bases with invertible derivative.
* `operatorWithin_frameW`: changing frame arbitrarily (also transporting background data).
* `operatorWithin_actW`: gauge action covering identity on the rotation bundle.

The maps of bases, bundles, and bundle isomorphisms need only be C²,
the configurations C¹. The solder, rotation connection, prescription themselves
needn't have regularity here.


### `operatorWithin_frameW`

 Covariance, simultaneously changing frame bundle. 

### `operatorWithin_actW`

 Gauge covariance with the rotation bundle fixed. 
