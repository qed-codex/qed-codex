---
{
  "module": "OAI/Yamabe/Gauge/PairSegments.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/PairSegments.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Gauge/PairSegments.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 ### Segments of good pairs

The additive structure on pairs (and topology) is inherited from
the product of operator spaces. `P.seg Q t` and `segmentAt P Q t` are
interchangeable on the unit interval.


### `eventually_isFredholm_segment`

 All nearby segments of comparable gauge rows are good too,
provided their endpoints are complexes modulo compacts. 

### `IsFredholm.eventually_isFredholm_segment`

 Any two nearby good pairs of common gauge have good segment. 

### `IsFredholm.eventually_isFredholm_triangle`

 Nearby triangles are good too (same assumptions pairwise). 

 ### Orientation transport 

### `segmentTransport_triangle`

 Cocycle law on a triangle of good pairs. 

### `along_eq`

 Transport along a continuous path is characterized by continuous
extension of the orientation. 

 ### Compatibility of orientation transport 

### `segmentTransport_viaRow`

 Transport can be computed via augmentation whenever the
interpolated rows are admissible. 

### `Iso.isoTransport_segmentTransport`

 Naturality under change of coordinates. 
