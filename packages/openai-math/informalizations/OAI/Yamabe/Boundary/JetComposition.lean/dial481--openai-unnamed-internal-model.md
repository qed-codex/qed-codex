---
{
  "module": "OAI/Yamabe/Boundary/JetComposition.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/JetComposition.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Boundary/JetComposition.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Smooth superposition with two matching inputs preserves matching through
the same order k.

* The output jets depend continuously on an H^m input by the local Sobolev
  calculus, compact extension, and bounded traces.
* For inputs of regularity 16 + k use induction: a normal derivative
  lowers k by one, and its chain rule expression is itself a smooth
  superposition.
* Approximate the two inputs simultaneously by smooth fields still matching
  through k, and pass to the limit.


### `post`

 Superposition. 

### `SmoothNearSeam`

 Smoothness at the seam of the input. 

 ## Sobolev continuity 

### `lift_post`

 Lift the output of superposition continuously, near the seam. 

 ## One normal derivative of a superposition 

 ## Matching for arbitrarily regular inputs 

 ## Passage by density 

 Smooth superposition preserves matching jets. 
