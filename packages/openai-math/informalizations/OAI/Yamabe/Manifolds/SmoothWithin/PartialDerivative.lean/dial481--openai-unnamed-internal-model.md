---
{
  "module": "OAI/Yamabe/Manifolds/SmoothWithin/PartialDerivative.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/SmoothWithin/PartialDerivative.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/SmoothWithin/PartialDerivative.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Taking partial derivatives in the right variable

If `f : X × E → F` is smooth within `s` and the slices `sₚ` for `p : X`
have unique derivatives, we can take `E` derivatives within `sₚ` and
the result will still be smooth. No chart regularity on `X` is assumed.

In particular this handles spatial derivatives in the presence of
parameters and is useful in building a manifold theory.

