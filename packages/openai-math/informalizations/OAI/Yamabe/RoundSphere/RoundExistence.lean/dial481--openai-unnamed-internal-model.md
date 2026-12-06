---
{
  "module": "OAI/Yamabe/RoundSphere/RoundExistence.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/RoundSphere/RoundExistence.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/RoundSphere/RoundExistence.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Existence of the round sphere package

Input: a solder structure on X and a diffeomorphism to the sphere.
We need not assume that this diffeomorphism preserves orientation.

* From the diffeomorphism produce stereographic coordinates and round metric.
  Move the solder to this metric by positive transport. The charts frame
  the solder upon rescaling by ρ. We calculate the rotation transition and
  its spin lift (the pair of inverse unit quaternions).
* Determinant parity of frames is locally constant even though the raw
  matrices need not be continuous: we have smoothness after dividing out
  bundle frames. Reindex the charts by linear isometries so as to align
  one frame at one point, while maintaining the same overlap map. We obtain
  even parity everywhere and thus legitimate rotation frames.
* Lift to spin by clutching and refitting, producing the package. Smoothness
  inputs collected at the end.

This argument allows the round metric in the contradiction to be paired
with access to explicit spin bundle topology on X; it is thus also useful
for other steps en route to that contradiction.


### `liftFrames`

 Lift a bundle using the lift of one overlap function. 

 The underlying pair of stereographic charts. 

 Recover rotation frames from a conformal pair, choosing parity. 

 Lifting the pair of frames to spin. 

 A diffeomorphism to the standard sphere supplies round geometry compatible with the prescribed rotation bundle. 

### `DiffeomorphicSphere.roundGeometry`

 Given a solder structure and a hypersphere diffeomorphism, we can
vary the metric to obtain a round structure with the canonical stereographic
description. No assumption is made on the parity of the diffeomorphism. 
