---
{
  "module": "OAI/Yamabe/Surgery/ArcTorus/ReferenceGeometry.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/ReferenceGeometry.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ArcTorus/ReferenceGeometry.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Assembling through the Luttinger twist

From the signed block geometry after restoring the arc-band cuffs:
descend to blockManifold unsigned, twist on the restored band to get arcFilling.
We certify pinching estimates on arcFilling by the cut-wall comparison map.


### `CalibrationTransfer`

 Inputs for transfer: the block geometry, the descended geometry on blockManifold,
and the result of the twist on arcFilling. 

### `q`

 Map from blocks via the cut bijection. 

### `grow`

 Global comparison constant amplified to absorb the twist. 

### `q_pullFamily`

 Express pull along q as two pulls. 

### `plain`

 Identical points lie off wall and see unchanged twisted almost Kähler data.
Consequently in blocks too we recover the web there after the cut. 

### `q_area`

 Off wall, pulling back along q preserves axes. In particular
the symplectic sign lift on each block works after twist too. 

### `q_hardy`

 Off wall the crude Hardy cost bound persists, by metric comparison. 

### `safe`

 Active tube occupancy excludes safe blocks. 

### `slit`

 Wall occupancy has prescribed depth, including at joins. 

### `ramp`

 Ramp witnesses transfer unchanged. Safe block = region protected from
the twist. A hot (high torsion) point cannot have changed data.
In old block coordinates it thus comes with a ramp witness. Its rectangle
uses only safe points; hence still works after twisting. 

### `sector`

 Separation from the exceptional sectors. 

### `exists_initialReference`

 Construct reference geometry with a uniform bound on weight and torsion. 
