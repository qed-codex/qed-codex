---
{
  "module": "OAI/Yamabe/Surgery/ProductGeometry/SurfaceProfileData.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/SurfaceProfileData.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/SurfaceProfileData.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Cuff profiles on surfaces

This file contains pointwise definitions for weighted torsion-free cylinder recipes.
Coordinates are signed momentum and angle (measured in turns).


### `hyperH`

 Circumference function in a Fermi collar of a geodesic of length `|c|`. 

### `hyper`

 Hyperbolic Fermi (or cusp if `c=0`) line recipe. 

### `profile`

 Profile recipe with metric coefficient `U`, weight parameter `V`.
Valid under smoothness, `U > 0`, `V'=p U`. 
