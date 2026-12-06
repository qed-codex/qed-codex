---
{
  "module": "OAI/GeometricTopology/Shrinking/BallMaps.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/Shrinking/BallMaps.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/Shrinking/BallMaps.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

### `ApproximableByHomeomorphisms`

 Uniform approximation by homeomorphisms, relative to the preimage of K. 

### `ball_to_ball`

 Relative ball-to-ball theorem out of the diagram shrinking step. The frozen **closed** region
can be much larger than the rim (use e.g. an entire external collar when applying to a compact
wheel). Make *no assumption on the topology of the non-singleton fibers*. Null family means only
finitely many can have diameter ≥ ε for each positive ε. See QuotientWithNullFibers (requires also boundary-to-
boundary conditions and nowhere dense, i.e. even closure of singular values has empty interior).

