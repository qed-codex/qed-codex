---
{
  "module": "OAI/Yamabe/Sobolev/MixedGradients.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/MixedGradients.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Sobolev/MixedGradients.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 # Raising the order via gradients

At high Sobolev orders, if a field and all its derivatives (in the tangent frame)
vary in MixedRegularity families, the field belongs to a MixedRegularity family of order one higher.
Requires a halfspace chart. Proof uses an inward-cone gradient parametrix: apply
FTC along inward rays, average with a smooth kernel in ray vectors, and show
one derivative gain as a Fourier multiplier.

