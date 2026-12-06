---
{
  "module": "OAI/Yamabe/Surgery/ToricCorner/ShearStrip.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ShearStrip.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/ToricCorner/ShearStrip.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Estimates on the strip where the shear coefficient varies

Rescale at a point (x,y) on this strip by using x and y as units. In
these units the pitch is

    σ(u) = w(y u) / x,

and the developed coordinate is u = v₁ + A v₀ with A = a.amt * x / y.
The stretch disappears since x is larger than its support radius.
The width has controlled first jet at u = 1+A as long as |A| ≤ 1/2.
Thus the stability estimate applies for A sufficiently small.


### `pitch_deriv`

 Bounded derivative in normalized coordinates follows from bounded speed. 

### `strip`

 Strip estimate, to be applied with a sufficiently small aspect ratio.
We give it also when the seam amount is zero (then no aspect condition). 
