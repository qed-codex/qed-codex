---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/NonlinearMaps.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/NonlinearMaps.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/NonlinearMaps.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smooth nonlinear vector bundle maps

API for smooth nonlinear maps between vector bundles:
locality, operations, fiber derivative.

For bundles `P : VectorBundle X E` and `Q : VectorBundle X F`, our maps are simply functions
`f : X → E → F`; smoothness is expressed relative to frames underlying
the bundles. The predicates

* `P.SmoothFiberMapWithin Q n f s x`: Cⁿ within `s` near `x`;
* `P.SmoothFiberMapAt Q n f x`: Cⁿ near `x`;
* `P.SmoothFiberMapOn Q n f s`: Cⁿ on `s`;
* `P.SmoothFiberMap Q n f`: Cⁿ globally;

test joint smoothness on the entire fiber, over the corresponding
region in the base. Statements using these predicates work for continuous
families as in Manifolds.Space.


 ## Locality 

 ## Evaluation and composition 

 ## Pullback 

 ## Operations 

 ## Fiber derivative 

### `SmoothFiberMapWithin.fiberDeriv`

 Fiber derivative preserves regularity up to losing one order.
Even on an arbitrary set in an arbitrary `Space`, we can differentiate
along the fibers. 

 ## Frames 
