---
{
  "module": "OAI/Yamabe/Continuation/SphereProduct.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/SphereProduct.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Continuation/SphereProduct.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Sphere product formula

By Mayer–Vietoris and recursive two-open covers we decompose
`H (Sⁿ × F) = H F ⊕ s H F`, `s` of degree n.
The induction works best with:
- thick spheres B, so that the overlap itself qualifies at lower n;
- spaces presented as products X ≃ B × F with a specified projection p.


### `SphereThickening`

 Thickening of a sphere by taking the product with a contractible space. This is closed under
taking intersections in a suitable two-set open cover. 

### `sliceLeft`

 Restrict a product decomposition on the first factor. 

### `Cylinder`

 Product projection with contractible factor. 

### `Clutched`

 Cover as arising from a bundle over the (thick) 3-sphere with fiber `F`. 

### `SphereBasis`

 The product formula as a freeness statement over H(F). 

### `HomotopyInvariant`

 Homotopy invariance input. 
