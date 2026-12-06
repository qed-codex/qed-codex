---
{
  "module": "OAI/Yamabe/Surgery/CalibrationAlmostKahlerData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/CalibrationAlmostKahlerData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/CalibrationAlmostKahlerData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Pointwise bridge to twisted almost Kähler data

The signed recipe stores the metric, weight, log derivative, area, and
a bouquet of pairs (β,n). We extract tripod data of **both signs**,
with bare n₀ = n − d log(q) ∧ β as well as weighted n.

`τ` and `Bound` are the twisted almost Kähler torsion sizes and pointwise bounds of interest.


### `SignedCalibration.trio`

 Components of twisted almost Kähler tripod data from one sign. 

### `SignedCalibration.Bound`

 `TwistedAlmostKahler.Bound` specialized to recipes. 

### `CalibrationClass.Bound`

 `TwistedAlmostKahler.Bound` specialized to recipes. 

### `packQuad`

 Pack two complex numbers as E4 coordinates. 

### `mkQuad`

 The E4 coframe of the pair of complex forms. 
