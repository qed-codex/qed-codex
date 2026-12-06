---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/ShearLimit.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ShearLimit.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ShearLimit.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Pointwise toric bounds depend only on first jets. 


# Stability of the normalized shear strip

Here the reference point is (1,1). The pitch is also in normalized units,
hence stays in a fixed compact interval away from zero. There is no stretch
on this strip. We only need the first jet of the pitch and work first in a
finite-dimensional affine-pitch model. We also clamp a cutoff parameter.
With those reductions the limit problem has compact parameters.

The (normalized) shear amount A is the one small parameter. At A = 0
the field is exactly cuspidal near (1,1) and the displaced transverse
coordinate is simply the second coordinate. Stability now gives uniform
bounds on some neighborhood of A = 0. This is the only place where we
need an aspect ratio chosen small depending on the target torsion.


### `model`

 Normalized shear strip, with pitch σ as a function of the developed coordinate. 

### `model_stability`

 Uniform stability for the normalized strip. Only the value and derivative
of the pitch at the point are restricted. 
