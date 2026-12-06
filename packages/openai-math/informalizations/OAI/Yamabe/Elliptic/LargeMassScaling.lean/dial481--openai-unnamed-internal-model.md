---
{
  "module": "OAI/Yamabe/Elliptic/LargeMassScaling.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/LargeMassScaling.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/LargeMassScaling.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


## Zoom to torus

At an interior point x, choose a centered local chart φ and use bundle frames there.
In these coordinates `y` the first-order operator D becomes
`u ↦ A(y) du(y) + B(y) u(y)`. We extend A, B globally and define a rescaled
family Dᵣ on the torus:

    Dᵣ u(z) = A(r Z(z)) du(z) + r B(r Z(z)) u(z).

Z is a globally smooth function (standard coordinates
near 0). D₀ is the frozen operator, containing just the principal part at x. For r ≠ 0,
Dᵣ corresponds near 0 to r D by the coordinate change y = r z.


### `Intertwines`

 Local transplantation of operators, in the chosen frames at x and up to a
scalar factor. 

### `extend`

 A smooth germ extends to a global smooth function. 

### `centered`

 A centered chart at an interior point, to real coordinates. 

### `coord_Z`

 The fixed extension of flat coordinates near 0. 

### `zoomChart`

 Torus chart after rescaling, given a chart to real coordinates. 

### `in_chart`

 Expression for a first-order operator in a centered chart, with coefficients
extended smoothly to the entire vector space. 

### `flat_intertwines`

 Reading the coordinate expression in torus coordinates. 

### `zoom`

 Zoom the operator in any centered chart. Gives:
* the symbol identification at the center,
* a smooth family on the torus,
* frozen operator at scale zero,
* local intertwining at every nonzero scale,
* persistence of symbol injectivity at small scales. 
