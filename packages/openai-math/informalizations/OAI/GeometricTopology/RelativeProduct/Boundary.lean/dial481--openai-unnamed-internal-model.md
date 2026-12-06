---
{
  "module": "OAI/GeometricTopology/RelativeProduct/Boundary.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/RelativeProduct/Boundary.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/RelativeProduct/Boundary.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


A product parametrization induces a homeomorphism between its two ends. The incoming
parametrization is prescribed and the outgoing end is specified by its image.


### `slice`

 Cylinder convention throughout this development: time last. 

### `sliceEquiv`

 Test *both* inclusion equivalences in the coordinate product (in fact any slice works). 

### `RelativeProduct`

 Product relative to incoming end, taking the top slice ONTO the outgoing end. 

### `ofRanges`

 Variant for use after decomposing cobordism by handles: also parameterize the
bottom initially by an equality of ranges, with an arbitrary product base. 

### `cylinder`

 TOP coordinate test. No collar/product *differentiability* is being asserted. 
