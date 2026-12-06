---
{
  "module": "OAI/Yamabe/Localization/SurfacePoincare.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/SurfacePoincare.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/SurfacePoincare.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Weighted Poincaré on a surface

Here we use open smooth plots in which, around boundary points, the boundary
defining function is the first coordinate up to translation. We do not
depend on the actual implementation of surfaces, charts, etc.; just the
plot properties encoded in `Plot`.


 ## Rectangles 

### `Plot`

 A usable plot at point φ z0. `b` is the boundary function, positive on
the domain of interest. The `slice` predicate encodes the original weighted
differential inequality. 
