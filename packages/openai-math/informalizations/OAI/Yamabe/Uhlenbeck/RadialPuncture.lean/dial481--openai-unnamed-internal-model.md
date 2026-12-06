---
{
  "module": "OAI/Yamabe/Uhlenbeck/RadialPuncture.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/RadialPuncture.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Uhlenbeck/RadialPuncture.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.


# Gauge removability under derivative bounds

Suppose a smooth connection on a punctured ball has all covariant derivatives of curvature
uniformly bounded. Then in some frame the connection extends smoothly to the ball; sections
with the same derivative bounds also extend smoothly in this frame.

Proof: radial gauge from a point away from the puncture. The domain is a slit ball ς,
star-convex. We get uniform ordinary derivative bounds by radial estimates, so the potential
extends smoothly by the slit lemma. We must now extend the frame to the full punctured ball.
Do so via parallel transport from a second center z ∈ ς; on a second slit ball use the unique
answer forced by compatibility with transport on segments emanating from z. It agrees with
the old gauge wherever the entire segment misses the first slit, thus by density on all the
overlap. For this full frame, the remaining conclusions follow by continuity.


### `rad_pot`

 Recover the frame by transport/covariance. 

### `fill`

 Extend an admissible frame from the slit first set to the union. 

### `removable`

 Removable puncture in some gauge, assuming uniform covariant derivative bounds on
curvature. Associated sections subject to the same bounds extend in that gauge. 
