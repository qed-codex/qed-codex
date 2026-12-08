---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/LabelUniqueOfIrreducibleStatement.lean"
declarations: ["GlobalTheory.T.label_unique_of_irreducible"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "98c9b8bf9fe26ce4df12464d05d64588474d00d56c532d9060086e1578741a6a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespaces `GlobalTheory.GLq`, `GlobalTheory.GLp`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and uses `open scoped Classical`. A `maxHeartbeats` resource option is set for the theorem; it has no mathematical content. There are no ambient variables or section assumptions: all variables are bound by the single theorem. No new notation is introduced by the module.

The only declaration is a theorem in the root namespace `GlobalTheory.T`. Its full name is `GlobalTheory.T.label_unique_of_irreducible` (written in the source with an explicit root prefix). The type `V` appearing in the theorem is required to be in `Type` (the lowest universe), not in an arbitrary universe. There are no noncomputable definitions in the module; the only declaration is a proposition.

## D1. `GlobalTheory.T.label_unique_of_irreducible`

This theorem has the following statement.

For every natural number `g`, with the typeclass assumption that `g` is prime, i.e. `Fact (Nat.Prime g)`, and for every label datum `L : GlobalTheory.GLq.LabelDatum g`, if `5 ≤ g` and if the proposition `GlobalTheory.GLq.Green` holds, then for every natural number `n`, every type `V : Type` equipped with an additive commutative group structure `[AddCommGroup V]` and a complex module structure `[Module ℂ V]`, and every representation

$$
\pi : \operatorname{Representation}(\mathbb C, \operatorname{GL}(\operatorname{Fin} n, \mathbb Q_g), V),
$$

if `GlobalTheory.GLp.IsIrrRep π` holds, then for every pair of polynomials

$$
f, f' : \operatorname{Polynomial}(\operatorname{ZMod} g),
$$

the assumptions `GlobalTheory.GLp.HasLab L π f` and `GlobalTheory.GLp.HasLab L π f'` together imply

$$
f = f'.
$$

In the quantifier order, the explicit variables are `g`, `L`, `n`, `V`, `π`, `f`, and `f'`. The assumptions `[Fact (Nat.Prime g)]`, `[AddCommGroup V]`, and `[Module ℂ V]` are typeclass-implicit arguments. The hypotheses `5 ≤ g`, `Green`, `IsIrrRep π`, `HasLab L π f`, and `HasLab L π f'` are ordinary explicit hypotheses in the theorem’s function type.

The proof is an immediate restatement of the earlier theorem `GlobalTheory.GLp.OneLabel.label_unique`, whose statement has exactly the same hypotheses and conclusion. The source proof first attempts to close the goal by the fully explicit form of that earlier theorem, then by its ordinary form; if needed, it introduces all variables and hypotheses and applies `GlobalTheory.GLp.OneLabel.label_unique`, discharging each resulting hypothesis by assumption. No other results or constructions are used.
