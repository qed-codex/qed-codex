---
{
  "module": "OAI/Yamabe/Monopole/DualityComponents.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/DualityComponents.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Monopole/DualityComponents.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Components via a coframe

Pointwise covariance under pullback, norm bounds, and smooth dependence on
a coframe. These are immediate from the component operations on two-forms:
pullback; projection onto self-dual and anti-self-dual components, and the
inclusions of these.

Rotation/gauge covariance and the resulting smoothness in bundles handled
separately.



# Components via a coframe: gauge covariance and bundle constructions

Gauge covariance when simultaneously changing coefficients of the tensor
and rotating the coframe is precisely the SO(4)-equivariance statement
for component projection. Combining with pullback covariance gives
bundle regularity by trivializing. The bundle lemma requires no regularity
or normalization of frames themselves.

