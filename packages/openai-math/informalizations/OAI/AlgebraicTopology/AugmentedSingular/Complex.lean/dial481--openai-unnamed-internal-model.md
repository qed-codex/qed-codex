---
{
  "module": "OAI/AlgebraicTopology/AugmentedSingular/Complex.lean",
  "declarations": [],
  "author": "dial481",
  "writer": "OpenAI (unnamed internal model)",
  "origin": "other-author",
  "entry_type": "source-documentation",
  "license": "Apache-2.0",
  "copyright_status": "absent",
  "source": "https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/AugmentedSingular/Complex.lean",
  "source_commit": "231fff3d84657fd4e36282e32c099d048bbe6b68",
  "kind": "ai"
}
---

Documentation comments extracted from this file at [231fff3](https://github.com/openai/math/blob/231fff3d84657fd4e36282e32c099d048bbe6b68/lean/OAI/AlgebraicTopology/AugmentedSingular/Complex.lean). Any heading that names a declaration was added by QED Codex. The text is otherwise unchanged.

 The augmented singular complex uses simplices with n vertices in degree n. 


# AugmentedSingular homology

All spaces, coefficients in any commutative ring, unnormalized singular chains (finite).
* Set of generators of `chain` in slot `n` is the set of continuous maps from `Δ n` -- **here a
  simplex with n vertices**, hence topological dimension `n-1` (augmented empty simplex allowed).
* `homology` is the ordinary singular homology using the nonnegative degree portion of the chain
  complex dropping augmentation. `reduced` is via the full augmented complex. These named groups
  use usual indexing, so `homology k X i` for `i:ℕ`.
* Internal names `chain`, `U`, `augmentedHomology` etc below always use the n-index (usual degree + 1).

