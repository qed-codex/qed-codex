---
{
  "module": "OAI/Yamabe/Manifolds/ConvexGluing.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/ConvexGluing.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/ConvexGluing.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Convex gluing by local binary combinations.


### `convexGerm_sum`

 A local predicate closed under smooth binary convex combinations
is closed under finite smooth convex combinations. 

### `convexGlue`

 A local predicate closed under smooth pointwise convex combinations
passes from local to global by a smooth partition of unity.
The functions are raw and the predicate encodes both regularity and constraints.
No topology needed on the target. 
