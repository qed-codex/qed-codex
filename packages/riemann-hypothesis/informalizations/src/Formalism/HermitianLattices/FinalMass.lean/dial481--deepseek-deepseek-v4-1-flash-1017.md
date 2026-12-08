---
module: "src/Formalism/HermitianLattices/FinalMass.lean"
declarations: ["Formalism.HermitianLatticesTheory.final_massBasic"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e18601d0ef0e5c510457400c47dcef5b601b509a0235b7fcf37784bf9f346f4e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module works inside the namespace `Formalism.HermitianLatticesTheory`. It introduces no ambient variables, no hypotheses, no notation, and no typeclass assumptions. The only declaration is a theorem, so there is no noncomputable definition. The theorem has no explicit or implicit type parameters of its own; its statement is a closed proposition, namely `Formalism.HermitianLatticesTheory.MassBasic`.

## D1. `Formalism.HermitianLatticesTheory.final_massBasic`

This is a theorem with no parameters and no hypotheses. Its conclusion is exactly the proposition

`Formalism.HermitianLatticesTheory.MassBasic`.

Equivalently, the theorem asserts `Formalism.HermitianLatticesTheory.MassBasic`.

The proof is direct: it invokes the earlier theorem `Formalism.HermitianLatticesTheory.massBasic`, whose declared type is precisely `Formalism.HermitianLatticesTheory.MassBasic`. That earlier result supplies the required proof term, so `final_massBasic` is proved by a single application of `massBasic`. No other earlier results are used, and the proposition `MassBasic` is not unfolded or reproved in this module.
