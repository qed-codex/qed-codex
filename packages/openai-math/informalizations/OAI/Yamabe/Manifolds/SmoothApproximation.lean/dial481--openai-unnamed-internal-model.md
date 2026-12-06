---
{
  "module": "OAI/Yamabe/Manifolds/SmoothApproximation.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/SmoothApproximation.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/SmoothApproximation.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Smooth approximation

For a continuous map from a fine Lindelöf space into a boundaryless manifold, already
smooth near a closed set, we can make a smooth approximation agreeing there
(and staying in any prescribed open neighborhood of the graph).

Proof by countably many local modifications. At each step we work in one chart and make a
smooth vector-valued approximation, fading out using a bump function. A fixed open graph
constraint makes sure necessary charts keep working throughout the construction.


### `smooth_bump_cover`

 Smooth bump covering subordinate to an open cover of a closed set. 

### `patch`

 Region allowing smooth change to coordinates and back. 

### `modify`

 One modification in a chart where the bump is supported.
Preserve smoothness and additionally produce smoothness on the bump's plateau. 

### `approx_smooth`

 Relative smooth approximation. 

### `approx_smooth_homotopy`

 Given a continuous homotopy with smooth endpoints, produce a smooth one.
We may constrain the image to an open subset. 

### `exists_smooth_homotopy`

 If smooth maps are homotopic, they are smoothly homotopic. 
