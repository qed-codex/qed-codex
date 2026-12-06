---
{
  "module": "OAI/Yamabe/Sobolev/MixedDerivatives.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/MixedDerivatives.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/MixedDerivatives.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Spatial differentiation

Spatial derivative of a mixed Sobolev field: lose one spatial order,
parameter order unchanged (including infinite).

Proof: represent each germ by modes in torus coordinates adapted to a fixed
chart at the base point. Then derivative in the tangent frame matches the
continuous linear operation of taking the gradient in the torus coordinates,
an operator independent of the germ.


### `grad`

 Continuous operation of taking framed derivatives in torus coordinates. 

### `MixedRegularityWithin.dx_fr`

 Spatial derivative, precomposed with the local frame. 

### `MixedRegularityWithin.dx`

 Spatial derivative is mixed as a section of the cotangent-type bundle. 
