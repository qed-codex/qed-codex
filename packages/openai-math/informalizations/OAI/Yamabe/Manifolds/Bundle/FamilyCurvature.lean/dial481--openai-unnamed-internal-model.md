---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/FamilyCurvature.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/FamilyCurvature.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/FamilyCurvature.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Families of connections: gauge change and locality

Change of frame and gauge isomorphisms (also parameter-dependent).
Pullback by a fixed map. Locality of family regularity.


### `ConnectionFamilyWithin.gaugeWithin`

 Gauge transformation by a family. 

### `connectionFamilyWithin_gaugeWithin_iff`

 Gauge transformation also reflects family regularity. 

### `connectionFamilyWithin_iff_smoothSectionWithin_potentialWithin`

 Testing in a single regular potential. 

 ### Locality 

 ### Pullback 

### `connectionCoefficient_pullWithin`

 Pullback in coefficients. 


# Families of connections: curvature

Regularity is immediate from its formula in a fixed frame. The exterior
derivative term is calculated in the coordinates of the tangent frame.


### `curvatureWithin_connectionCoefficient`

 Curvature in a fixed frame. 

### `ConnectionFamilyWithin.curvatureWithin`

 Curvature is smooth in families. 
