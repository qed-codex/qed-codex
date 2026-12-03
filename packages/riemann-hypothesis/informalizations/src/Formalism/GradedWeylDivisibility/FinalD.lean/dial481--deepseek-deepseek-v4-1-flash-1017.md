---
module: "src/Formalism/GradedWeylDivisibility/FinalD.lean"
declarations: ["Formalism.GradedWeylDivisibility.sSIdxFinite", "Formalism.GradedWeylDivisibility.sSBasis", "Formalism.GradedWeylDivisibility.rowActDiagWeight", "Formalism.GradedWeylDivisibility.rowActMul", "Formalism.GradedWeylDivisibility.nablaLLe", "Formalism.GradedWeylDivisibility.nablaLBasis", "Formalism.GradedWeylDivisibility.nablaLKBasis", "Formalism.GradedWeylDivisibility.nablaLDiag", "Formalism.GradedWeylDivisibility.nablaLTwMem", "Formalism.GradedWeylDivisibility.tensorBasis", "Formalism.GradedWeylDivisibility.blockActTensor"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5397b0f8d85eb59fd019338468420580fc4a2b7a844c427813456e5b4b323052", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 0, "verified": 11, "wrong": 0}
---

# Setting

The entire module lies in the namespace `Formalism.GradedWeylDivisibility`. It introduces no section variables, no universe parameters, no typeclass assumptions, no local notation, no definitions, no structures, no classes, and no instances. All eleven declarations are closed theorems: each has no explicit or implicit arguments and no hypotheses. Each theorem proves a proposition named in the reference material, and the proof is obtained by directly invoking an existing theorem from the same namespace. No declaration is marked noncomputable; since all declarations are proofs, this has no computational content.

## D1. `Formalism.GradedWeylDivisibility.sSIdxFinite`

The theorem has no arguments and no hypotheses. Its conclusion is the proposition `Formalism.GradedWeylDivisibility.SSIdxFinite`.

The proof is exactly the reference theorem `Formalism.GradedWeylDivisibility.semistandard_index_finite`, whose conclusion is the same proposition.

## D2. `Formalism.GradedWeylDivisibility.sSBasis`

The theorem has no arguments and no hypotheses. Its conclusion is the proposition `Formalism.GradedWeylDivisibility.SSBasis`.

The proof is exactly the reference theorem `Formalism.GradedWeylDivisibility.semistandard_basis`, whose conclusion is the same proposition.

## D3. `Formalism.GradedWeylDivisibility.rowActDiagWeight`

The theorem has no arguments and no hypotheses. Its conclusion is the proposition `Formalism.GradedWeylDivisibility.RowActDiagWeight`.

The proof is exactly the reference theorem `Formalism.GradedWeylDivisibility.row_action_diagonal_weight`, whose conclusion is the same proposition.

## D4. `Formalism.GradedWeylDivisibility.rowActMul`

The theorem has no arguments and no hypotheses. Its conclusion is the proposition `Formalism.GradedWeylDivisibility.RowActMul`.

The proof is exactly the reference theorem `Formalism.GradedWeylDivisibility.row_action_mul`, whose conclusion is the same proposition.

## D5. `Formalism.GradedWeylDivisibility.nablaLLe`

The theorem has no arguments and no hypotheses. Its conclusion is the proposition `Formalism.GradedWeylDivisibility.NablaLLe`.

The proof is exactly the reference theorem `Formalism.GradedWeylDivisibility.nabla_weight_le`, whose conclusion is the same proposition.

## D6. `Formalism.GradedWeylDivisibility.nablaLBasis`

The theorem has no arguments and no hypotheses. Its conclusion is the proposition `Formalism.GradedWeylDivisibility.NablaLBasis`.

The proof applies the reference theorem `Formalism.GradedWeylDivisibility.nablaLBasis_of` to the already proved theorem D4, `Formalism.GradedWeylDivisibility.rowActMul`. The reference theorem takes a proof of `RowActMul` and returns a proof of `NablaLBasis`.

## D7. `Formalism.GradedWeylDivisibility.nablaLKBasis`

The theorem has no arguments and no hypotheses. Its conclusion is the proposition `Formalism.GradedWeylDivisibility.NablaLKBasis`.

The proof applies the reference theorem `Formalism.GradedWeylDivisibility.nablaLKBasis_of` to the already proved theorem D4, `Formalism.GradedWeylDivisibility.rowActMul`, and then to the already proved theorem D2, `Formalism.GradedWeylDivisibility.sSBasis`. The reference theorem takes a proof of `RowActMul` and a proof of `SSBasis` and returns a proof of `NablaLKBasis`.

## D8. `Formalism.GradedWeylDivisibility.nablaLDiag`

The theorem has no arguments and no hypotheses. Its conclusion is the proposition `Formalism.GradedWeylDivisibility.NablaLDiag`.

The proof applies the reference theorem `Formalism.GradedWeylDivisibility.nablaLDiag_of` to the already proved theorem D4, `Formalism.GradedWeylDivisibility.rowActMul`, then to D3, `Formalism.GradedWeylDivisibility.rowActDiagWeight`, and then to D6, `Formalism.GradedWeylDivisibility.nablaLBasis`. The reference theorem takes proofs of `RowActMul`, `RowActDiagWeight`, and `NablaLBasis` and returns a proof of `NablaLDiag`.

## D9. `Formalism.GradedWeylDivisibility.nablaLTwMem`

The theorem has no arguments and no hypotheses. Its conclusion is the proposition `Formalism.GradedWeylDivisibility.NablaLTwMem`.

The proof is exactly the reference theorem `Formalism.GradedWeylDivisibility.nabla_twist_mem`, whose conclusion is the same proposition.

## D10. `Formalism.GradedWeylDivisibility.tensorBasis`

The theorem has no arguments and no hypotheses. Its conclusion is the proposition `Formalism.GradedWeylDivisibility.TensorBasis`.

The proof is exactly the reference theorem `Formalism.GradedWeylDivisibility.tensor_power_basis`, whose conclusion is the same proposition.

## D11. `Formalism.GradedWeylDivisibility.blockActTensor`

The theorem has no arguments and no hypotheses. Its conclusion is the proposition `Formalism.GradedWeylDivisibility.BlockActTensor`.

The proof is exactly the reference theorem `Formalism.GradedWeylDivisibility.block_action_tensor`, whose conclusion is the same proposition.
