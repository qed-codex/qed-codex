---
{
  "module": "OAI/Analysis/Hilbert/Hilbertizable.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Analysis/Hilbert/Hilbertizable.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/Analysis/Hilbert/Hilbertizable.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 Closed subspaces of Hilbertizable spaces admit closed complements. 


# Hilbertizable normed spaces

A Prop/marker/API for _topological_ Hilbertizability without fixing/changing the norm.
No completeness requirement; assume `[CompleteSpace E]` separately when necessary.
Compare Mathlib's `InnerProductSpaceable` (concerns an inner product for the actual norm).

If typeclass search for `Hilbertizable` fails despite an `InnerProductSpace`
instance, check for a `NormedSpace` diamond. On an abstract inner product
space, do not include a separate `[NormedSpace ℝ E]` hypothesis.

