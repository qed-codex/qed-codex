---
module: "src/Formalism/GradedWeylDivisibility/FinalB.lean"
declarations: ["Formalism.GradedWeylDivisibility.hwLine", "Formalism.GradedWeylDivisibility.hwLineTall", "Formalism.GradedWeylDivisibility.fockQPos", "Formalism.GradedWeylDivisibility.fockQBilin", "Formalism.GradedWeylDivisibility.fockQRowDivAdj", "Formalism.GradedWeylDivisibility.rowDivClosedGraded", "Formalism.GradedWeylDivisibility.hwInClosed", "Formalism.GradedWeylDivisibility.closedEqNabla", "Formalism.GradedWeylDivisibility.weylEqNablaQ", "Formalism.GradedWeylDivisibility.weylRational"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ffb43d577b7620355ce1aa8bc8d30fbbc6efb296db3afcc161e5f89b5fe44ad8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 0, "verified": 10, "wrong": 0}
---

# Setting

The module works entirely inside the namespace `Formalism.GradedWeylDivisibility`. It introduces no ambient variables, no section variables, no hypotheses, no notation, and no local instances. Every declaration in the module is a closed theorem with no explicit or implicit arguments. The module defines no new structures, classes, instances, or data; it only gives shorter theorem names to proofs of previously named propositions. No declaration in the module itself introduces a type parameter, so no declaration here imposes a universe restriction; the propositions being asserted are those from the reference material.

## D1. `Formalism.GradedWeylDivisibility.hwLine`

The theorem `Formalism.GradedWeylDivisibility.hwLine` has no arguments and concludes the proposition `HWLine`. Its proof is exactly the previously established theorem `Formalism.GradedWeylDivisibility.highest_weight_line`.

## D2. `Formalism.GradedWeylDivisibility.hwLineTall`

The theorem `Formalism.GradedWeylDivisibility.hwLineTall` has no arguments and concludes the proposition `HWLineTall`. Its proof is exactly the previously established theorem `Formalism.GradedWeylDivisibility.highest_weight_line_tall`.

## D3. `Formalism.GradedWeylDivisibility.fockQPos`

The theorem `Formalism.GradedWeylDivisibility.fockQPos` has no arguments and concludes the proposition `FockQPos`. Its proof is exactly the previously established theorem `Formalism.GradedWeylDivisibility.fischerInnerRatPos`.

## D4. `Formalism.GradedWeylDivisibility.fockQBilin`

The theorem `Formalism.GradedWeylDivisibility.fockQBilin` has no arguments and concludes the proposition `FockQBilin`. Its proof is exactly the previously established theorem `Formalism.GradedWeylDivisibility.fischerInnerRatBilinear`.

## D5. `Formalism.GradedWeylDivisibility.fockQRowDivAdj`

The theorem `Formalism.GradedWeylDivisibility.fockQRowDivAdj` has no arguments and concludes the proposition `FockQRowDivAdj`. Its proof is exactly the previously established theorem `Formalism.GradedWeylDivisibility.fock_space_row_divided_adjoint`.

## D6. `Formalism.GradedWeylDivisibility.rowDivClosedGraded`

The theorem `Formalism.GradedWeylDivisibility.rowDivClosedGraded` has no arguments and concludes the proposition `RowDivClosedGraded`. Its proof is exactly the previously established theorem `Formalism.GradedWeylDivisibility.row_divided_closed_graded`.

## D7. `Formalism.GradedWeylDivisibility.hwInClosed`

The theorem `Formalism.GradedWeylDivisibility.hwInClosed` has no arguments and concludes the proposition `HWInClosed`. Its proof applies the theorem `Formalism.GradedWeylDivisibility.hwInClosed_of` to two earlier results, in this order: first `Formalism.GradedWeylDivisibility.hwLine`, which supplies `HWLine`, and second `Formalism.GradedWeylDivisibility.rowDivClosedGraded`, which supplies `RowDivClosedGraded`. The theorem `hwInClosed_of` takes those two propositions as hypotheses and returns `HWInClosed`.

## D8. `Formalism.GradedWeylDivisibility.closedEqNabla`

The theorem `Formalism.GradedWeylDivisibility.closedEqNabla` has no arguments and concludes the proposition `ClosedEqNabla`. Its proof applies the theorem `Formalism.GradedWeylDivisibility.closedEqNabla_of` to four earlier results, in this order: `Formalism.GradedWeylDivisibility.hwInClosed`, which supplies `HWInClosed`; `Formalism.GradedWeylDivisibility.fockQPos`, which supplies `FockQPos`; `Formalism.GradedWeylDivisibility.fockQBilin`, which supplies `FockQBilin`; and `Formalism.GradedWeylDivisibility.fockQRowDivAdj`, which supplies `FockQRowDivAdj`. The theorem `closedEqNabla_of` takes exactly those four hypotheses in that order and returns `ClosedEqNabla`.

## D9. `Formalism.GradedWeylDivisibility.weylEqNablaQ`

The theorem `Formalism.GradedWeylDivisibility.weylEqNablaQ` has no arguments and concludes the proposition `WeylEqNablaQ`. Its proof applies the theorem `Formalism.GradedWeylDivisibility.weylEqNablaQ_of` to the earlier result `Formalism.GradedWeylDivisibility.closedEqNabla`, which supplies `ClosedEqNabla`. The theorem `weylEqNablaQ_of` takes a proof of `ClosedEqNabla` and returns `WeylEqNablaQ`.

## D10. `Formalism.GradedWeylDivisibility.weylRational`

The theorem `Formalism.GradedWeylDivisibility.weylRational` has no arguments and concludes the proposition `WeylRational`. Its proof uses the previously established theorem `Formalism.GradedWeylDivisibility.weyl_module_rational`, whose statement is the implication proposition `WeylRationalOf`, i.e. it is a proof of `WeylEqNablaQ → WeylRational`. It applies that implication to the earlier result `Formalism.GradedWeylDivisibility.weylEqNablaQ`, which supplies `WeylEqNablaQ`, and thereby obtains `WeylRational`.
