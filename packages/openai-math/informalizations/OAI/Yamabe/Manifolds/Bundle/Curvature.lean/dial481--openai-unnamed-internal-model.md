---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/Curvature.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/Curvature.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/Curvature.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Curvature

We prove gauge covariance on the trivial bundle by direct computation:
expand d of the gauge-transformed connection by the product rule and
Maurer–Cartan, then combine with the quadratic term. This yields

* covariance in general by working in potentials (`curvatureWithin_gaugeWithin`),
* hence computation on any frame (`curvatureWithin_potentialWithin`),
* hence regularity (`SmoothConnectionWithin.curvatureWithin`).

We also compute naturality for pullback (`curvatureWithin_pullWithin`) and change of
structure group (`curvatureWithin_push`). We give the Taylor expansion (quadratic)
in the connection (`curvatureWithin_add`). See Forms for Bianchi.

