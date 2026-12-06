---
{
  "module": "OAI/Yamabe/Clutching/LineCriterion.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/LineCriterion.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/Clutching/LineCriterion.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A continuous real line field would nullify the unit quaternion clutch map.

For lines varying continuously in one parameter t over compact X, the
property of admitting a nullhomotopic Spin(3) frame is locally constant.
Indeed, given such a frame f at time t, its marked Z vector spans our
line. For a nearby time t', project that vector onto the new line; in f
coordinates, this gives the vector `adjust`. It is close to Z, uniformly
in x and the old frame. So we can correct the frame by a small rotor
`alignRotation`, providing the new frame.

Apply separately on the two sides of the clutch, contracting line fields
radially. Then the clutch map, modified within its homotopy class by these
two frames, must preserve the fixed line; in particular it misses a point
of the sphere Spin(3), hence is nullhomotopic.


### `Line`

 A continuous field of unoriented lines in the imaginary quaternions. Local generators need
only be continuous at their own center. 

### `null_of_line`

 Nullity test for a clutch map: if two varying families of unoriented
lines, both nullhomotopic from their respective centers, correspond at the
equator via the adjoint of the clutch map. 

 Projective sections and the adjoint clutch test. 
