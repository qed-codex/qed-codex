---
{
  "module": "OAI/Yamabe/Surgery/Pants/Geometry.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Pants/Geometry.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Surgery/Pants/Geometry.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Volume computations

Volume of the pair of pants (2π), as twice the right hexagon integral.
Also cuff collars have their standard product measure.

We use change of variables from planar domains for both computations.



This file finishes the proof of the metric and area identities on a pair of pants. The remaining
input is a planar-domain change of variables formula; here we plug in the
general Riemannian volume integration theorem with a product unit frame.

