---
{
  "module": "OAI/Yamabe/Surgery/Pants/GeometryIdentities.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Pants/GeometryIdentities.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Pants/GeometryIdentities.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Metric and area identities on a pair of pants

Everywhere there are (orientation-preserving) Fermi charts, i.e. local
diffeomorphisms expressed in standard orthogonal coordinates based on
geodesics. We use coordinates normalized such that:
* `dp ∧ dt` is the area form.
* `p` is an explicit function of signed distance to the geodesic, namely
  `Klein.C` times sinh(distance).
* `t` is arclength along the geodesic divided by the fixed length `Klein.C`.

In particular the collar maps are Fermi charts. This gives an elementary
interface to the hyperbolic metric, without needing any general curvature
computations. Its normalization exactly matches the one for the collars
after pinching, with `Klein.C` there replaced by some other constant.

The reference metric has core volume 2π. The area form is a fixed symplectic
form we retain throughout the metric modifications.


### `FermiChart`

 Pointwise conditions for a Fermi chart. 
