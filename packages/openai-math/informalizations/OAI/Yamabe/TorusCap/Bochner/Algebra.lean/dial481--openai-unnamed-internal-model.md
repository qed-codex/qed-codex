---
{
  "module": "OAI/Yamabe/TorusCap/Bochner/Algebra.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Bochner/Algebra.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Yamabe/TorusCap/Bochner/Algebra.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Frame algebra for the boundary vanishing argument. 


# Tilted meridian algebra

A vector-valued covector which in one orthonormal frame lies in the 01
plane, and in another lies in the 23 plane, must vanish, provided the
second frame respects axis 0 and the respective first (index 1) axes are
not perpendicular.


### `tilt`

 Version comparing two covectors a,b in two frames. a vanishes on
the 01-plane, b on its transverse plane. R takes b-frame positions to
a-frame positions. The covectors may additionally differ by a gauge
rotation (the hypothesis compares only their zero-sets). 

### `tilt'`

 Reverse-plane analogue of `tilt`. Here no orthogonality needed. 

### `tilt_packConfiguration`

 The primal parallel value vanishes if cylindrical-frame shorts and spin
vanish, and world-frame disk components vanish. 

### `tilt_packEquation`

 Dual version: cylindrical-frame normal, axial and spin vanish;
in world frame only disk components can survive under untwist. 
