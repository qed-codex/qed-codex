---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/SmoothConnections.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/SmoothConnections.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/SmoothConnections.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Families of connections: basic operations

Potential coefficients in a fixed frame. Smoothness of the family,
reparametrization, affine operations, and extension of structure group.


### `connectionCoefficient`

 Coefficients of the potential in the local frame based at `x`.
These are also useful to characterize Sobolev regularity. 

### `ConnectionFamilyWithin.smoothConnectionWithin`

 A slice of a smooth family is smooth. 

### `ConnectionFamilyWithin.comp`

 Reparametrization. 

 ### Change of structure group 

### `connectionCoefficient_push`

 Change of group acts linearly on the coefficients, locally. 

 ### Gauge change in coefficients

The corresponding family regularity results are in the Gauge module.


### `connectionCoefficient_gaugeWithin`

 Coefficient formula for gauge transformations. 
