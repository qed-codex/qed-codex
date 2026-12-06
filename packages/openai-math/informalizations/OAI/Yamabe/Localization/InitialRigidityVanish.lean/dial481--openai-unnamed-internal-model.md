---
{
  "module": "OAI/Yamabe/Localization/InitialRigidityVanish.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/InitialRigidityVanish.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Localization/InitialRigidityVanish.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Working in frames

* Smoothness of a vertical isomorphism matching smooth regular spinors.
* Infinitesimal projection to normal spinor variations.


 ## Lifting 

### `gauge_match`

 A vertical isomorphism of point-sets matching two regular spinors
is a smooth gauge isomorphism. In frames e.g. at x, prescribe its
value at x and recover it smoothly near x. 

 ## NormalToGaugeOrbit projection 


# Parallel spinors

A regular parallel spinor determines the connection. Thus, using
gauge invariance of `kin`, we obtain full uniqueness up to unique
gauge isomorphism.

We record also the exact quadratic scaling of `kin` for varying a
connection away from a parallel configuration.



# Vanishing argument

Assumes a *normal* variation and analytical inputs along the line:
smooth configurations and a continuously differentiable residual,
with no first-order term by hypothesis.

