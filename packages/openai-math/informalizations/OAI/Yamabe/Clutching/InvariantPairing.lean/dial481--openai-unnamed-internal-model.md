---
{
  "module": "OAI/Yamabe/Clutching/InvariantPairing.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/InvariantPairing.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/InvariantPairing.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Algebra for the two transgression identities.

* Simpson's rule exactly integrates a quadratic: edge CS can be
  written as a linear combination of endpoint and midpoint pairings.
* Cyclic averaging of the expression for the derivative of corner CS
  at each vertex of a triangle expresses this derivative as the sum
  of edge CS forms.


### `edge_simpson`

 Simpson formula for edge CS itself. 

### `trans_simpson`

 Algebraic identity for derivative via Simpson formula. 

### `triangle_derivative`

 Recover the corner derivative from the three expressions at
the three vertices of a triangle, by cyclic averaging. 

### `solve_mid`

 From expanding endpoint curvatures around the midpoint, recover
both midpoint curvature and covariant derivative there. 
