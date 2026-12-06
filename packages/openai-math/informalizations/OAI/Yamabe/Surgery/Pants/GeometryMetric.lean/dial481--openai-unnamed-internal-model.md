---
{
  "module": "OAI/Yamabe/Surgery/Pants/GeometryMetric.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Pants/GeometryMetric.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Pants/GeometryMetric.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Metric and area of the reference pants

* Descend tensors across the seam. This uses the reflection formulas
  (`Klein.g_reflect`, `area_reflect`) including sign used on the back.
* Symmetry formulas
* Smoothness and positivity
* Area form density matches metric volume
* Fermi chart formulas


 ## Descending the tensors 

 ## Symmetry 

 ## Smoothness

This could also follow more abstractly via pullback descent in the vector
bundle API. Here we use that coordinates are already given by the panels.


 ## Fermi charts 

### `reang`

 Shift and possibly negate the angle: accounts for the orientation sign on the back. 

 ## Positivity and density 
