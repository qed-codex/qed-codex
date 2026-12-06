---
{
  "module": "OAI/Yamabe/Clutching/Transgression.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/Transgression.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/Transgression.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Chern–Simons transgression

For the triangle formula we cyclically average the result of
calculating the exterior derivative of the corner form using each
of the three connections.

For the main transgression, we rewrite the edge form by the Simpson
quadrature in terms of the two endpoint curvatures and the midpoint
curvature. Each of the three terms of its exterior derivative is
simple via the Bianchi identity.


### `SmoothDomain`

 Standard pointwise hypotheses. 

### `twist`

 Exterior covariant derivative on adjoint-valued forms. 

 ## Curvature variation 

 ## Triangle transgression 

### `dr_corner`

 Exterior derivative of the corner form. 

 ## Simpson formula 

### `avg_expansion`

 Expanding curvature at the midpoint determines both midpoint
curvature and the covariant derivative of delta there. 

### `edge_germ`

 Simpson expression as a germ (ready to differentiate). 

 ## Edge transgression 

### `dr_edge`

 Exterior derivative of the edge form. 
