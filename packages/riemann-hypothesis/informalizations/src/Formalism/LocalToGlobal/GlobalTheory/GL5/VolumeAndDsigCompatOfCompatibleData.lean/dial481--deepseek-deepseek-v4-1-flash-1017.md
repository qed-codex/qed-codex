---
module: "src/Formalism/LocalToGlobal/GlobalTheory/GL5/VolumeAndDsigCompatOfCompatibleData.lean"
declarations: ["Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.siegel_weil_part_one_of_weil_theorem"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2e5c886e8dd8e4d8238fe2bc657007e469e51f590203b273f6130e2b79860874", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in a `noncomputable section`. Its namespace is `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes`, and it opens `Formalism.BasicNotions`. There are no ambient variables, typeclass assumptions, or notation declarations introduced in the module. The only declaration is the theorem listed below. It is a proposition-valued theorem, so it has no computational content; the noncomputable section does not affect its mathematical statement.

## D1. `Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.siegel_weil_part_one_of_weil_theorem`

The theorem has no explicit parameters in its declaration. Its statement is the proposition `SiegelWeilPartOneFromWeil`. Thus the theorem asserts that `SiegelWeilPartOneFromWeil` holds. The definition of this proposition is given in the reference material.

The proof is a five-argument function. When the proposition is unfolded, the first two arguments correspond to the universally quantified parameters of `SiegelWeilPartOneFromWeil`, the third argument is a proof of `WeilSiegelCM`, and the remaining two arguments are the additional arguments required by the conclusion `Formalism.MainNotions.StandardLattice.FamilyPartOne Fm`. The proof ignores the first, second, fourth, and fifth arguments, and returns the third argument. Equivalently, after introducing the `WeilSiegelCM` hypothesis and the two further arguments expected by `FamilyPartOne Fm`, the required conclusion is exactly `WeilSiegelCM`, which is supplied by that hypothesis. No earlier results are used.
