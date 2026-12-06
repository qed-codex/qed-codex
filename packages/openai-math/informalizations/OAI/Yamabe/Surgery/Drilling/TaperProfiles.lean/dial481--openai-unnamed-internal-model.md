---
{
  "module": "OAI/Yamabe/Surgery/Drilling/TaperProfiles.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/TaperProfiles.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Drilling/TaperProfiles.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Smooth scalar profiles for interpolating the metric and coframe across the drilled collar.


### `cigarTime`

 Cigar interpolation parameter in time. 

### `blend`

 First-stage interpolation, concentrated on the inner disk. 

### `axial`

 Radial length coefficient. 

### `smoothPosPart`

 Smooth hinge, nonnegative and ≤ x⁺. 

### `smoothClip`

 Smooth clipping to [0,R]. 

### `logCoord`

 Taper log-coordinate. 

### `torusScale`

 Scale of torus. 

### `corner`

 Initial short basis matrix in the c,f coframe. 

### `hex`

 Final unit torus shape. 

### `frame`

 Torus matrix in variables da/2,db. 

### `flatMatrix`

 Torus matrix at the flat end. 
