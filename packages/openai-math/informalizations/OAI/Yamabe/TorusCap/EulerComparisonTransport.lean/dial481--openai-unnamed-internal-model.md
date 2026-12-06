---
{
  "module": "OAI/Yamabe/TorusCap/EulerComparisonTransport.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/EulerComparisonTransport.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/EulerComparisonTransport.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Orientation and degree transport

Lifting the pointwise linear comparison to gauge problems, and
a degree law in the vertically transverse case.



## Rotation lemma for finite-dimensional flags


### `split_post`

 Changing coordinates on the quotient preserves split exactness. 

### `rotate_twist`

 Suppose g acts on quotient V via w, orientation compatible
with v; and u is orientation preserving. Then we can rotate p
so as to intertwine with v u. 


## Added rows


### `vert`

 Vertical derivative. 

### `Row`

 Smooth equivariant added row. 

### `GaugeFixing`

 Added row implementing a gauge change.
Its vertical derivative equals p modulo compact operators, so gives
an admissible gauge condition after supplementing by H-gauge conditions.
The intertwining condition on p ensures orientation compatibility. 


## Changing gauges in raw problems

The row change acts pointwise on linearizations and orientations; it
preserves indices and intertwines all orientation actions by H. This
lifts globally good problems, and valid problems on any upstairs island
lying over a downstairs island (also in families).


### `liftMarking`

 Transport orientations to the stacked problem. 

 ### Families and validity 

 ### Finite-dimensional flag case 


## Signed to absolute degree


### `Law`

 Signed comparison law. 


## Signed law by transfer

If solutions upstairs regularly cover solutions downstairs with
good vertical derivatives, we have the signed law by naturality.

In the Euler case this applies after deformation downstairs, and
after choosing a convenient row upstairs. In partial gauge fixing
applications it applies directly, typically with N = 1.

