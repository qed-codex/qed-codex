---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/ClassSetFinite.lean"
declarations: ["Formalism.HermitianLatticesTheory.classSetFinite"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6ce041d9e4fade8b440675bc608d774f74dfd17db07c6ae4d4e5a782028f10c3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.HermitianLatticesTheory`. It introduces no ambient variables, typeclass assumptions, notation, or universe restrictions. The only declaration is a theorem whose type is a proposition; it is not marked noncomputable and has no explicit or implicit parameters. No definitions or structures are introduced.

## D1. `Formalism.HermitianLatticesTheory.classSetFinite`

The theorem has no hypotheses and concludes

`Formalism.HermitianLatticesTheory.ClassSetFinite`.

The proof applies the earlier theorem `Formalism.HermitianLatticesTheory.classSetFinite_of`, whose hypotheses are, in order:

1. `Formalism.HermitianLatticesTheory.TraceReal`,
2. `Formalism.HermitianLatticesTheory.GenusCovolBound`,
3. `Formalism.HermitianLatticesTheory.ShortVectors`,
4. `Formalism.HermitianLatticesTheory.GenusScale`,
5. `Formalism.HermitianLatticesTheory.FinIntermediate`,
6. `Formalism.HermitianLatticesTheory.IsomOfTrace`.

The proof supplies these six arguments respectively as:

1. `Formalism.HermitianLatticesTheory.traceReal`,
2. `Formalism.HermitianLatticesTheory.genusCovolBound`,
3. `Formalism.HermitianLatticesTheory.shortVectors`,
4. `Formalism.HermitianLatticesTheory.genusScale`,
5. `Formalism.HermitianLatticesTheory.finIntermediate`,
6. `Formalism.HermitianLatticesTheory.isomOfTrace`.

Thus the conclusion `Formalism.HermitianLatticesTheory.ClassSetFinite` is obtained directly from `Formalism.HermitianLatticesTheory.classSetFinite_of` by discharging all six of its hypotheses with the listed earlier results.
