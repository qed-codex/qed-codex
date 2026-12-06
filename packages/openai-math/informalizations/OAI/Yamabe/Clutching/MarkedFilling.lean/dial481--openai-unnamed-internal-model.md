---
{
  "module": "OAI/Yamabe/Clutching/MarkedFilling.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/MarkedFilling.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/MarkedFilling.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Markings, sectors and filling

Bootstrap definitions for closing an exterior combined structure by a reference
cap, preserving sectors and charges. No quotient by isomorphism: instead we work
directly with representatives of sectors, witnesses to fillings, markings
actual bundle maps to the fixed trivial cap model.

Standing notation: `E` exterior; `D` cap; `X` filling; glued with seam `Y`.
Underlying oriented frame SO(4)-bundles `Q` are fixed and identifications
strict (`.rot = Q`). Over cap, *both* SO and combined Bundle literally trivial
(`= 1`). Even there the **tube** frames are nontrivial.


### `capGauge`

 Expression in cap coordinates of a closed bundle map, given identifications
`v` and `v'` of the restrictions to `D` with trivial model. 

### `ClosedBundle`

 Combined structure on the closed manifold. 

### `IsMark`

 A marking on a closed combined structure (`ClosedBundle` assumed separately).
An isomorphism to the fixed model on cap. Its rotation must agree with `r`. 

### `EquivalentMarkings`

 Equivalence relation for markings on closed combined structures.
Only a continuous isomorphism on whole space, homotopy on cap.
We take `TorusCap.HomotopicToOne` in `SpinGaugeGroup` itself; equivalent to in `GaugeGroup`
for valid inputs, since `GaugeGroup` is a retract. 

### `SectorBundle`

 Exterior sector representative. Both bundle and tube frame of
`s` project strictly to those of SO model `Q` (even garbage values!). 

### `EquivalentSectors`

 Equivalence relation for sectors. Continuously isomorphic over SO,
with null discrepancy of frames at seam. 

### `FillingBundle`

 Filling witness `P` matches background SO glue diagram `Q`. 

### `Fits`

 The exterior sector fills against cap model, producing exactly
this marked closure, with all the compatibility of `BundleGluing`. 

### `GluingData`

 Valid smooth setup for filling, including reference model on cap. 

 ## Projections 
