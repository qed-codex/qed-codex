---
{
  "module": "OAI/Yamabe/Degree/SmoothFamily.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/SmoothFamily.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Degree/SmoothFamily.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Continuous families of smooth Banach-space equations

In a parameter homotopy we require only the equation and its vertical first
derivative to depend continuously on the parameters. Sufficient regularity in the
*variable* for Sard etc. comes from smoothness on each fiber.

As with `ContinuousAt`, `SmoothFamilyAt` is a pointwise property; to assert it in
a neighborhood, use `∀ᶠ w in 𝓝 (p,x), SmoothFamilyAt f w.1 w.2`.

