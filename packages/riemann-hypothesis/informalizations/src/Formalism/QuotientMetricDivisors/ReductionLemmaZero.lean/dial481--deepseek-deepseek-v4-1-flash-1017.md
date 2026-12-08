---
module: "src/Formalism/QuotientMetricDivisors/ReductionLemmaZero.lean"
declarations: ["Formalism.DivisionValues.reduction_lemma_zero", "Formalism.DivisionValues.lemmaRb", "Formalism.DivisionValues.specDet", "Formalism.DivisionValues.stepB", "Formalism.DivisionValues.stepA", "Formalism.DivisionValues.stepC", "Formalism.DivisionValues.interlace"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8cbd03f6a2ad6e06063e7fece01fbd6ca882554fa95e6d1d6bbf663c2f149b36", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 7, "wrong": 0}
---

# Setting

This module is contained in the namespace `Formalism.DivisionValues`. It introduces no local variables, no typeclass assumptions, no notation, and no definitions. Every declaration in the module is a theorem whose statement is exactly one of several named propositions from the imported development, and whose proof is a direct appeal to a corresponding previously established theorem or proposition.

None of the declarations is a noncomputable definition; all are proofs of propositions. At the level of this module, there are no parameters or types that need to be placed in a particular universe. The named propositions being asserted may themselves quantify over types and assumptions, but those quantifiers are part of the imported propositions, not additional parameters of these alias theorems.

## D1. `Formalism.DivisionValues.reduction_lemma_zero`

This theorem has no explicit or implicit parameters. Its conclusion is the proposition
`Formalism.DivisionValues.GramDeterminantQuotientMetric`.

The proof is immediate from the previously established theorem
`Formalism.DivisionValues.gram_determinant_quotient_metric`, which has exactly the same conclusion.

## D2. `Formalism.DivisionValues.lemmaRb`

This theorem has no explicit or implicit parameters. Its conclusion is the proposition
`Formalism.DivisionValues.LemmaRb`.

The proof is immediate from the previously established theorem
`Formalism.DivisionValues.reduction_lemma_second`, whose conclusion is exactly `Formalism.DivisionValues.LemmaRb`.

## D3. `Formalism.DivisionValues.specDet`

This theorem has no explicit or implicit parameters. Its conclusion is the proposition
`Formalism.DivisionValues.SpecDet`.

The proof is immediate from the previously established theorem
`Formalism.DivisionValues.spectral_determinant_formula`, whose conclusion is exactly `Formalism.DivisionValues.SpecDet`.

## D4. `Formalism.DivisionValues.stepB`

This theorem has no explicit or implicit parameters. Its conclusion is the proposition
`Formalism.DivisionValues.StepB`.

The proof is immediate from the previously established theorem
`Formalism.DivisionValues.reduction_second_step`, whose conclusion is exactly `Formalism.DivisionValues.StepB`.

## D5. `Formalism.DivisionValues.stepA`

This theorem has no explicit or implicit parameters. Its conclusion is the proposition
`Formalism.DivisionValues.StepA`.

The proof is immediate from the previously established theorem
`Formalism.DivisionValues.reduction_first_step`, whose conclusion is exactly `Formalism.DivisionValues.StepA`.

## D6. `Formalism.DivisionValues.stepC`

This theorem has no explicit or implicit parameters. Its conclusion is the proposition
`Formalism.DivisionValues.StepC`.

The proof is immediate from the previously established theorem
`Formalism.DivisionValues.reduction_third_step`, whose conclusion is exactly `Formalism.DivisionValues.StepC`.

## D7. `Formalism.DivisionValues.interlace`

This theorem has no explicit or implicit parameters. Its conclusion is the proposition
`Formalism.LatticeIndexTer.Interlace`.

The proof is immediate from the previously established theorem
`Formalism.LatticeIndexTer.sumInterlacedBound`, whose conclusion is exactly `Formalism.LatticeIndexTer.Interlace`.
