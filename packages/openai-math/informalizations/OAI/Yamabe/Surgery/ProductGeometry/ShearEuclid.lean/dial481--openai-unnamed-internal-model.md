---
{
  "module": "OAI/Yamabe/Surgery/ProductGeometry/ShearEuclid.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/ShearEuclid.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ProductGeometry/ShearEuclid.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Euclidean ODE input for seam shears



## Local smooth flows in finite dimensions

The local-existence input to the manifold flow construction. Repackage
the smooth-dependence result in the recognition library for autonomous
equations in finite dimensions with smoothness only locally.


### `local_flow`

 Local flow simultaneously smooth near `(0,x)`. 

### `germ_unique`

 Uniqueness on germs for autonomous locally smooth equations. 


## Local Hamiltonian flows preserve area

Elementary Euclidean derivative calculation for autonomous planar flows.


### `det`

 Determinant in momentum-angle order. 

### `ham`

 Negative area-gradient. 

### `ev_segment`

 Fill in the short segment in the time variable when working in germs. 

### `conservation`

 Conservation laws for the local planar Hamiltonian flow.
The determinant identity is stated on extended phase space (includes time). 
