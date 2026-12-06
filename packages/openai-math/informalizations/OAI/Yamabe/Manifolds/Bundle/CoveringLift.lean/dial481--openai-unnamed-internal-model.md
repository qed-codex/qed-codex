---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/CoveringLift.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/CoveringLift.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/CoveringLift.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Lifting a bundle via two frames

Given frames on an open cover by two sets, and a transition function lifting
the associated transition on the overlap, we lift the bundle along the
group homomorphism. By refitting, the lift projects strictly to the given bundle.


### `Regular.clutchLift`

 A strict lift by clutching. The group map is surjective with a section
smooth at the identity. Lifted frames are provided with prescribed transition. 


# Lift along a covering group on a sphere-like manifold

Take a chart and the complement of its center, contractible (by hypothesis).
A bundle has frames on the two pieces. The overlap is a punctured vector space:
simply connected in dimension ≥ 3. So the transition function lifts.


### `Bundle.Regular.exists_lift_spherelike`

 Positive chart at the prescribed point and a lift (projecting strictly). 
