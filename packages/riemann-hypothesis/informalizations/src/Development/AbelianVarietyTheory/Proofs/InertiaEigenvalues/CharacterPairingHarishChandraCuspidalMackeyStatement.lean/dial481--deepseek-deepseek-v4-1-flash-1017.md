---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/CharacterPairingHarishChandraCuspidalMackeyStatement.lean"
declarations: ["GlobalTheory.T.characterPairing_harishChandra_cuspidal_mackey"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "31b42a2d707f880c57c3da74d8edd545f56856a1bb592a1fb47264179ba6a4fd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and opens the scoped namespace `Classical`. There are no module-level ambient variables or assumptions; all parameters are bound in the single theorem below. The theorem is declared with full name `GlobalTheory.T.characterPairing_harishChandra_cuspidal_mackey` at the root. Its proof is preceded by a local setting raising the elaboration heartbeat limit to `1000000`; this has no mathematical content.

All types appearing in the statement are ordinary types in `Type`, not universe-polymorphic: `ℕ`, `ℂ`, `Pc g`, `List (Pc g)`, and the groups `Gn g n` used inside `hcL` and `ip`. The theorem itself is a proposition.

## D1. `GlobalTheory.T.characterPairing_harishChandra_cuspidal_mackey`

For every natural number `g` with an instance assumption that `g` is prime, for every pair of lists `L` and `L'` of elements of `Pc g`, and for every natural number `n`, suppose:

1. `degL L = n`;
2. `degL L' = n`;
3. for every `p ∈ L`, the second component `p.2` satisfies `IsCusp p.2`;
4. for every `p ∈ L'`, the second component `p.2` satisfies `IsCusp p.2`.

Then the following conjunction holds:

- If `L` and `L'` are not permutations of one another, then
  

$$
\operatorname{ip}(\operatorname{hcL} L n,\ \operatorname{hcL} L' n)=0.
$$

- If `L` has no duplicate entries, then
  

$$
\operatorname{ip}(\operatorname{hcL} L n,\ \operatorname{hcL} L n)=1.
$$

Here `ip` is the inner product `GlobalTheory.GLq.ip` on functions on the group `Gn g n`, `hcL L n` and `hcL L' n` are the functions on `Gn g n` supplied by `GlobalTheory.GLq.hcL`, and `degL`, `Pc`, and `IsCusp` are as in the reference material. The notation `p.2` denotes the second component of the element `p : Pc g`.

The proof is a direct application of the reference theorem `GlobalTheory.GLq.IpCuspProd.ip_hcL_cusp`. The source uses a `first` tactic with three alternatives: an explicit application of that theorem, a plain application of it, and an introduction of the universally quantified variables followed by applying the same theorem and discharging the hypotheses by assumption. In every case, the only earlier result used is `GlobalTheory.GLq.IpCuspProd.ip_hcL_cusp`, whose statement is exactly the same theorem. No other declarations are combined in the proof.
