---
{
  "module": "OAI/Yamabe/Surgery/ProductGeometry/ShearMap.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/ShearMap.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/ShearMap.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Hamiltonian flows and seam shears

Proves `geometry`, the API needed for constructing manifold transition
maps. Also contains conservation laws used to build metrics.

## Calculus shorthands



## Paths determine the flow given uniqueness


### `UniquePath`

 Uniqueness of germs given initial condition. 


## Transfer paths and germs by charts



## Hamiltonian fields in Darboux charts


### `Sends`

 A linear map identifies the target area with standard determinant. 

### `DarAt`

 Chart data at a point; A is an angle coordinate for a. 


## Local Hamiltonian flow on a surface


### `Conserves`

 Conservation and reversibility at a point, in time × space. 

### `area_transfer`

 Transfer the determinant identity to a point via the germ relation between flows. 


## Shear as seam transition: inversion and cuff formula

