---
{
  "module": "OAI/Yamabe/Manifolds/Bundle/Homotopy.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/Homotopy.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Manifolds/Bundle/Homotopy.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


Implementation of principal bundle homotopy invariance by local moves.


 ## Countable scheduling 

### `schedule`

 A Lindelöf scheduling lemma: there is a single sequence of moves which
eventually advances the state past one at every point of s. 

### `schedulePayload`

 Abstract schedule induction with a payload: assume initial and progress.
Take the stable payload, which locally agrees with a successful state. 

 ## Schedule homotopy transport 

### `smallStep`

 A smooth local increase of time c↦c+δ(c, x), small enough
that old and new points stay in k (or δ locally vanishes). 

### `scheduleHomotopy`

 A local condition L on a lift b of f admits relative homotopy transport,
provided there are local transports on the target. Here f is always
globally smooth; L is tested within s. 

 ## Transport in adapted frames 

### `adaptedFrames`

 Near any point there are frames in which a is constant. 

 ## Cylinder theorem and corollaries 


# Homotopy invariance of principal bundles

 The main theorem `Bundle.extend_cylinder_over` extends a bundle iso on
`{0}×X` to the cylinder `[0,1]×X`, while fixing its projection along a structure-group
epimorphism (for which a smooth local section at identity suffices). The other results
here are simple consequences. In particular, `pull_homotopy` gives an isomorphism of
pullback bundles along two homotopic maps.

