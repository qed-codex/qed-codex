---
module: "src/Formalism/GradedWeylDivisibility/DualWeylDominanceOf.lean"
declarations: ["Formalism.GradedWeylDivisibility.bidetMem", "Formalism.GradedWeylDivisibility.hwMem", "Formalism.GradedWeylDivisibility.hwNe", "Formalism.GradedWeylDivisibility.hwRowWeight", "Formalism.GradedWeylDivisibility.dualWeylSat", "Formalism.GradedWeylDivisibility.dualWeylPoint", "Formalism.GradedWeylDivisibility.dualWeylRowStable", "Formalism.GradedWeylDivisibility.rowDivStable", "Formalism.GradedWeylDivisibility.dualWeylRowGraded", "Formalism.GradedWeylDivisibility.dualWeylMap", "Formalism.GradedWeylDivisibility.dualWeylIntRat", "Formalism.GradedWeylDivisibility.weylLeDual", "Formalism.GradedWeylDivisibility.dualWeylNonDom", "Formalism.GradedWeylDivisibility.bidetDominance", "Formalism.GradedWeylDivisibility.dualWeylMul", "Formalism.GradedWeylDivisibility.hwRaise", "Formalism.GradedWeylDivisibility.weylRowDivStable", "Formalism.GradedWeylDivisibility.rowNuSum", "Formalism.GradedWeylDivisibility.fockHerm", "Formalism.GradedWeylDivisibility.fockPos", "Formalism.GradedWeylDivisibility.fockWeightOrth", "Formalism.GradedWeylDivisibility.fockSubAdj", "Formalism.GradedWeylDivisibility.fockRowAdj", "Formalism.GradedWeylDivisibility.domPow", "Formalism.GradedWeylDivisibility.fockDiagBound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f979b1ba493efcf0158cb6d3704c39a22d6b42ceedb338730c219a3e4582289d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 25, "undecided": 0, "verified": 25, "wrong": 0}
---

# Setting

All declarations are in the namespace `Formalism.GradedWeylDivisibility`. The module introduces no ambient variables, no section assumptions, no notation, no structures, classes, instances, or new definitions. It consists only of 25 theorem declarations. Each theorem is a closed proposition with no explicit parameters. No declaration is marked noncomputable. The only Type-universe restriction appearing in the account is in D12, where the quantified ring is an ordinary type in `Type` (universe 0), because the named proposition `WeylLeDual` quantifies over a ring whose underlying type lies in `Type`.

## D1. `Formalism.GradedWeylDivisibility.bidetMem`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.BideterminantMem`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.bideterminantMem`.

## D2. `Formalism.GradedWeylDivisibility.hwMem`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.HWMem`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.highestWeightVectorMem`.

## D3. `Formalism.GradedWeylDivisibility.hwNe`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.HWNe`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.highestWeightVectorNeZero`.

## D4. `Formalism.GradedWeylDivisibility.hwRowWeight`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.HWRowWeight`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.highestWeightVectorRowWeight`.

## D5. `Formalism.GradedWeylDivisibility.dualWeylSat`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.DualWeylSat`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.dualWeylModuleSaturated`.

## D6. `Formalism.GradedWeylDivisibility.dualWeylPoint`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.DualWeylPoint`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.dualWeylModuleMemIff`.

## D7. `Formalism.GradedWeylDivisibility.dualWeylRowStable`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.DualWeylRowStable`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.dualWeylModuleRowActionStable`.

## D8. `Formalism.GradedWeylDivisibility.rowDivStable`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.RowDivStable`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.dualWeylModuleRowDividedPowerStable`.

## D9. `Formalism.GradedWeylDivisibility.dualWeylRowGraded`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.DualWeylRowGraded`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.dualWeylModuleRowGraded`.

## D10. `Formalism.GradedWeylDivisibility.dualWeylMap`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.DualWeylMap`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.dualWeylModuleMap`.

## D11. `Formalism.GradedWeylDivisibility.dualWeylIntRat`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.DualWeylIntRat`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.dualWeylModuleIntRat`.

## D12. `Formalism.GradedWeylDivisibility.weylLeDual`

Statement: no explicit parameters; the conclusion is the proposition `Formalism.GradedWeylDivisibility.WeylLeDual`. Unfolded, this says: for every commutative ring `R` whose underlying type lies in `Type`, natural numbers `r` and `n`, an assumption `hn : n ≤ r`, a function `ν : Fin n → ℕ`, and an assumption `Antitone ν`, the submodule `weyl R r n hn ν` is contained in `dualWeyl R r n ν`.

Proof: introduce the ring `R`, its commutative ring structure, `r`, `n`, `hn`, `ν`, and `hν`. Unfold `weyl` and use `Submodule.span_le`; it suffices to prove that every generator of the span lies in `dualWeyl R r n ν`. Such a generator has the form `applyWord R w (hw R hn ν)` for a list `w` of triples in `Fin r × Fin r × ℕ`. Induct on `w`. For the empty list, `applyWord` is the identity on `hw R hn ν`, and D2 `hwMem R r n hn ν hν` gives membership in `dualWeyl R r n ν`. For the step, write the new triple as `(a,b,k)`. The induction hypothesis gives that `applyWord R w (hw R hn ν)` lies in `dualWeyl R r n ν`; then D8 `rowDivStable R r n ν a b k` applied to this membership gives that `rowDiv R a b k (applyWord R w (hw R hn ν))` lies in `dualWeyl R r n ν`. This last polynomial is exactly `applyWord R ((a,b,k) :: w) (hw R hn ν)`. Hence all generators lie in `dualWeyl R r n ν`, proving the containment.

## D13. `Formalism.GradedWeylDivisibility.dualWeylNonDom`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.DualWeylNonDom`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.dualWeylModuleNonDominant`.

## D14. `Formalism.GradedWeylDivisibility.bidetDominance`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.BideterminantDominance`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.bideterminantDominance`.

## D15. `Formalism.GradedWeylDivisibility.dualWeylMul`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.DualWeylMul`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.dualWeylModuleMul`.

## D16. `Formalism.GradedWeylDivisibility.hwRaise`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.HWRaise`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.highestWeightVectorRaising`.

## D17. `Formalism.GradedWeylDivisibility.weylRowDivStable`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.WeylRowDivStable`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.weylModuleRowDividedPowerStable`.

## D18. `Formalism.GradedWeylDivisibility.rowNuSum`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.RowNuSum`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.rowPartSum`.

## D19. `Formalism.GradedWeylDivisibility.fockHerm`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.FockHerm`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.fischerInnerConjSymm_holds`.

## D20. `Formalism.GradedWeylDivisibility.fockPos`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.FockPos`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.fischerInnerPos`.

## D21. `Formalism.GradedWeylDivisibility.fockWeightOrth`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.FockWeightOrth`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.fischerInnerWeightOrthogonal_holds`.

## D22. `Formalism.GradedWeylDivisibility.fockSubAdj`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.FockSubAdj`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.fischerInnerSubstitutionAdjoint`.

## D23. `Formalism.GradedWeylDivisibility.fockRowAdj`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.FockRowAdj`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.fischerInnerRowActionAdjoint`.

## D24. `Formalism.GradedWeylDivisibility.domPow`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.DomPow`.

Proof: exact reference theorem `Formalism.GradedWeylDivisibility.dominancePowerProduct_holds`.

## D25. `Formalism.GradedWeylDivisibility.fockDiagBound`

Statement: no explicit parameters or hypotheses; the conclusion is the proposition `Formalism.GradedWeylDivisibility.FockDiagBound`.

Proof: apply the reference theorem `Formalism.GradedWeylDivisibility.fockDiagBound_of` to the theorem D24 `Formalism.GradedWeylDivisibility.domPow`, which has type `Formalism.GradedWeylDivisibility.DomPow`.
