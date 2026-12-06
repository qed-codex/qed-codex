---
{
  "module": "OAI/GeometricTopology/Schoenflies/ProperQuotient.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/Schoenflies/ProperQuotient.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/GeometricTopology/Schoenflies/ProperQuotient.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 A proper surjection is a homeomorphism away from its exceptional fibers. A neighborhood embedding lifts across an isolated fiber. 


Point-set machinery for the proposed double trick. We need only the cellular reading of Brown's
Schoenflies argument (two singular fibers of a proper quotient of Euclidean space). No Jordan /
sector assumptions, no transversality. This version avoids the actual sequence of shrinks for
finite decomposition: engulf supported *homeomorphisms* of the domain and descend them to the
quotient. Does NOT show Bing shrink criterion; use a full shrink proof for CH.

