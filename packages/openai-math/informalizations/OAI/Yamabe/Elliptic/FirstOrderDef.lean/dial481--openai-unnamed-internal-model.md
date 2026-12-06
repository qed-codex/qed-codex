---
{
  "module": "OAI/Yamabe/Elliptic/FirstOrderDef.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/FirstOrderDef.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Elliptic/FirstOrderDef.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# First-order differential operators

`FirstOrder P Q D σ` expresses that the (unbundled) operator `D` on (unbundled)
sections is a real-linear differential operator of order ≤ 1 from the vector
bundle `P` to the vector bundle `Q`, with (unbundled) real symbol `σ`.

The condition is local: at every point the operator maps smooth sections to
smooth sections and satisfies additivity and the first-order Leibniz formula
on C¹ sections. In the usual setting (finite-dimensional,
smooth manifold and bundles) this suffices to characterize `D` on C¹ germs, show that `σ`
is bilinear on fibers, and prove smoothness of coefficients in local frames.

`FirstOrderFamily(On)` adds smooth dependence on parameters, tested on fixed smooth
sections.


### `FirstOrder`

 First-order differential operator with symbol `σ`, convention
`D(fu) = f D u + σ(df)(u)` (no imaginary unit).
Assumptions apply to germs. 

### `FirstOrderFamilyOn`

 Family of first-order differential operators depending smoothly on
parameters in `s`. Smoothness is tested by applying to fixed smooth germs. 

### `FirstOrderFamily`

 Family of first-order differential operators depending smoothly on
parameters. 
