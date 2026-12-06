---
{
  "module": "OAI/Yamabe/TorusCap/Cigar/TransmissionData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Cigar/TransmissionData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Cigar/TransmissionData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Transmission family for a cigar filling

For fixed axial reference t and exterior bundle, form an interior gauge problem on the
pair of pieces, exterior and cigar. The boundary conditions interpolating
matching and split are

    l_e = l_c = 0,  n_e = h n_c,  x_e = h² x_c,  p_c = h p_e,  z_c = h z_e.

Here e,c stand for exterior and cigar traces (after centering at the reference),
and (p,n,l,x,z) for the components in the spectral splitting. Gauge transformations
are constrained on the boundary to a common element of the connected centralizer of t.


### `incoming`

 Model incoming modes for the cigar. 

### `capBoundaryTarget`

 Homogeneous boundary condition for the cigar (zero input). 

### `transmissionSubgroup`

 Window for transmission. 

### `OrientationReflection`

 To test gauge orientability it suffices to test gauges supported on the exterior. 

### `AcyclicAtReference`

 Linear regularity at the reference cigar with zero input. 

### `Regular`

 Local regularity at the reference cigar. 

### `TransmissionData`

 Hypotheses for the comparison, furnished by localization and cigar regularity. 
