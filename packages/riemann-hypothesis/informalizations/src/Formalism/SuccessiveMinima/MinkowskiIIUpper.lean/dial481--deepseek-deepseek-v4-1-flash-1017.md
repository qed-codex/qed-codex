---
module: "src/Formalism/SuccessiveMinima/MinkowskiIIUpper.lean"
declarations: ["Formalism.FN.minkowskiIIUpper"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c0af48c3afbe73f79e58c9f092f2a2dff93e7c46534d2e211bec4a01aa3afe22", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.FN`. It introduces no ambient variables, assumptions, notation, or local definitions. The only declaration is a closed theorem: it has no explicit parameters, no hypotheses, and no universe binders of its own. The proposition it proves is fixed by the definition of `Formalism.FN.MinkowskiIIUpper`; any types quantified inside that proposition are ordinary `Type`, not arbitrary universe-polymorphic `Type u`. No `noncomputable` annotation appears.

## D1. `Formalism.FN.minkowskiIIUpper`

The theorem has no explicit arguments or hypotheses. Its conclusion is the proposition

$$
\texttt{Formalism.FN.MinkowskiIIUpper}.
$$

Equivalently, the declaration states exactly that `Formalism.FN.MinkowskiIIUpper` holds.

The proof is a direct application of `Formalism.FN.minkowskiIIUpper_of`, whose three hypotheses are a proof of `Formalism.FN.MinkCore`, a proof of `Formalism.FN.SuccMinFacts`, and a proof of `Formalism.FN.AdaptedBasis`. The proof supplies these in the following order.

1. It forms a proof of `Formalism.FN.MinkCore` by applying `Formalism.FN.minkCore_of` to `Formalism.FN.partialBoxVolumeMonotoneStep`, which has type `Formalism.FN.GjLevel`, and `Formalism.FN.partialBoxVolumeScaling`, which has type `Formalism.FN.GjScale`.
2. It supplies `Formalism.FN.existsSuccessiveMinimaVectors` as a proof of `Formalism.FN.SuccMinFacts`.
3. It supplies `Formalism.FN.existsAdaptedBasis` as a proof of `Formalism.FN.AdaptedBasis`.

Applying `Formalism.FN.minkowskiIIUpper_of` to these three facts yields exactly `Formalism.FN.MinkowskiIIUpper`, which is the claimed conclusion. No further cases, parameters, or side conditions are involved.
