---
{
  "module": "OAI/Yamabe/TorusCap/Boundary/TemporalGaugeData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/TemporalGaugeData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Boundary/TemporalGaugeData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The temporal slab. 

### `times`

 Closed interval on which the size is measured. 

### `slab`

 Closed slab on which the size is measured. 

### `halfOpen`

 Slab with outer ends removed. 

### `line`

 Vertical segment from seam to point, on `[0,1]`. 

### `core`

 Image of the closed slab. 


# Temporal gauge size on a fixed flat collar

The tube width requirement is `1/8 < t.width`. The size below is a guard
for boundary compactness. It belongs to raw configurations: on an abstract
tube, use after cutting (`tubeSize`); for Sobolev, use on the underlying
raw configuration.


### `covIter`

 Iterated tangential covariant derivative. 

### `tempGauge`

 Temporal gauge gauge: trivialize by parallel transport from the seam. 

### `temp`

 Temporal gauge representative within the closed slab. 

### `wave`

 Tangential fields centered at a flat reference, at a given time. 

### `size`

 Size controlling a few derivatives of the temporal wave, for C⁶ configuration.
Off this locus, set to zero so that locality holds without any assumptions. 

### `tubeSize`

 Size in the cylindrical framing of a tube of width `>1/8`. 
