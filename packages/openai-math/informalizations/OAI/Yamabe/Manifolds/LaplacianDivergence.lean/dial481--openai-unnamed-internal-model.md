---
{
  "module": "OAI/Yamabe/Manifolds/LaplacianDivergence.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/LaplacianDivergence.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/LaplacianDivergence.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Vanishing of divergence integral

In a chart, multiplying a vector field by the volume density changes
its covariant divergence into an ordinary divergence (metric compatibility,
zero torsion). Thus the manifold statement for fields supported within a
chart reduces by change of variables to the ordinary Euclidean statement,
proved in the helper module via Rademacher. Globalize by partition of unity.


 ## In a normed space 

 ## Localization 

 ## Globalization 


# Vanishing of the integral of a divergence

No orientation needed. The proof uses a partition of unity,
the local coordinate formula and a zero extension argument (the set of
boundary points need not have zero volume).


### `integral_divergence_eq_zero`

 The divergence of a compactly supported vector field integrates to zero,
provided the field vanishes on the boundary. 
