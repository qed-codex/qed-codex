---
{
  "module": "OAI/Yamabe/TorusCap/ChamberDegree/WallBridge.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/ChamberDegree/WallBridge.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/ChamberDegree/WallBridge.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Flag degree transfer at singular axial parameters

At an axial parameter the weak and flag tests have the same underlying
problem except for the choice of boundary gauge group (connected centralizer
or fixed torus) and the finite-dimensional equations on discarded components:
the tuples of negative soft matter coordinates and negative soft transverse
connection coordinates. Associate products to put these tuples last. This
gives exactly the inputs for the raw Euler and one-wall theorems.

* `nonres_transfer`: at a point without matter resonance,
  Euler comparison applies directly between weak and flag equations.
* `wall_law`: at a selected rank-one point with matter resonance,
  apply the wall result comparing the incident chambers. Its guard
  hypothesis is control of weak solutions with nonnegative soft cubic,
  i.e., exactly the admitted solutions.

The output includes definedness propagation and is insensitive to choosing
a sign for the degree.


 ### Low-mode components of the trace 

### `weakAct`

 Gauge action in the weak test. 

### `weakRep`

 Target action in the weak test. 

### `weakF`

 Equation in the weak test. 

### `disp`

 Trace displacement from the reference flat. 

 ### Reordering the flag equation 

 ### Spinor-nonresonant point 

### `nonres_transfer`

 At a matter-nonresonant parameter, flagging has Euler multiplier
`2` per simple axis with central holonomy. 

 ### Guard at a wall 

 ### Spinor-resonant point 

### `wall_law`

 Rank-one wall relation, in the vanishing form needed for arithmetic. 
