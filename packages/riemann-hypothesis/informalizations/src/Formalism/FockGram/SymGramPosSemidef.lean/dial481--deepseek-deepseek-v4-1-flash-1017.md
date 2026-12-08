---
module: "src/Formalism/FockGram/SymGramPosSemidef.lean"
declarations: ["Formalism.E.fockHerm", "Formalism.E.subIndexNorm", "Formalism.E.hermDual"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ae8e314ac06a6e21c77a776e1d3f09472c8335a0b1f561e74b15694b03a128c8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module opens the namespace `Formalism.E`. It has no ambient variables, no section assumptions, no local notation, and no noncomputable definitions. All three declarations in the module are theorems whose conclusions are the propositions named in the reference material. The declarations have no explicit parameters or hypotheses of their own.

## D1. `Formalism.E.fockHerm`

This theorem has no arguments. Its conclusion is the proposition `Formalism.E.FockHerm`.

The proof is immediate: it uses the earlier result `Formalism.E.fischerInnerConjSymm_holds`, whose stated type is exactly `Formalism.E.FockHerm`.

## D2. `Formalism.E.subIndexNorm`

This theorem has no arguments. Its conclusion is the proposition `Formalism.E.SubIndexNorm`.

The proof is immediate: it uses the earlier result `Formalism.E.indexEqNormDet`, whose stated type is exactly `Formalism.E.SubIndexNorm`.

## D3. `Formalism.E.hermDual`

This theorem has no arguments. Its conclusion is the proposition `Formalism.E.HermDual`.

The proof uses the reference theorem `Formalism.E.hermDual_of`, which takes a proof of `Formalism.E.SubIndexNorm` as its hypothesis and returns a proof of `Formalism.E.HermDual`. The needed proof of `Formalism.E.SubIndexNorm` is supplied by the preceding theorem `Formalism.E.subIndexNorm`. Thus the conclusion follows by applying `Formalism.E.hermDual_of` to D2.
