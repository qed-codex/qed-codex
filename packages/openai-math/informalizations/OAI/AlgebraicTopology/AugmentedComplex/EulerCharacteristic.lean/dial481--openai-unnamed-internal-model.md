---
{
  "module": "OAI/AlgebraicTopology/AugmentedComplex/EulerCharacteristic.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/AugmentedComplex/EulerCharacteristic.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/AugmentedComplex/EulerCharacteristic.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The Euler characteristic is the stable alternating sum of the dimensions of homology groups. 


# Computing Euler characteristic via homology, not triangulation

Internal chain invariant. Well-definedness requires finite-dimensional homology in bounded above
degrees proved alongside. Slots inclusive: tally from `0` through parameter `m`.

