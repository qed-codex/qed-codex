---
{
  "module": "OAI/Yamabe/Degree/FamilyContinuity.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/FamilyContinuity.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/FamilyContinuity.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Continuous families of smooth maps

For closure properties, use `SmoothFamilyNear` (continuous family of smooth maps
on a neighborhood). Composition needs a neighborhood hypothesis because
a function that is merely smooth in the variables at a *single parameter*
can fail differentiability at nearby parameters.


### `const_param`

 A constant family is continuous. 

### `const`

 Constant in each fiber, varying in the parameter. 
