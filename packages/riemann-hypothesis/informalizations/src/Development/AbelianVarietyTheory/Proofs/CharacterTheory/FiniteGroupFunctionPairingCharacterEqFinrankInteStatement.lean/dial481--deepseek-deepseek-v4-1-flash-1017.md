---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/FiniteGroupFunctionPairingCharacterEqFinrankInteStatement.lean"
declarations: ["GlobalTheory.T.finiteGroupFunctionPairing_character_eq_finrank_intertwining"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ae7bc6c0eaef0bbff57dabb782b9da630ca066a8b29e07c1b5c00392fc52e521", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

This module introduces no new definitions, structures, classes, or instances. It contains a single theorem. It opens the namespace `GlobalTheory.BI`, so the unqualified name `pair` in the declaration denotes `GlobalTheory.BI.pair`.

The theorem is stated with an explicit universal quantification over all its parameters. There are no module-level ambient variables. The types $K,L,G,V,W$ are introduced as Lean `Type`s; the statement does not impose any fixed universe restriction on them. Since no definitions are introduced, there is no noncomputability annotation to record.

## D1. `GlobalTheory.T.finiteGroupFunctionPairing_character_eq_finrank_intertwining`

Let $K$ and $L$ be fields, with a $K$-algebra structure on $L$, and assume both $K$ and $L$ have characteristic zero. Let $G$ be a finite group. Let $V$ be a finite-dimensional $K$-vector space, and let $W$ be a finite-dimensional $K$-vector space. Let $\rho$ be a $K$-linear representation of $G$ on $V$, and let $\sigma$ be a $K$-linear representation of $G$ on $W$.

The theorem states the following equality in $L$:

$$
\operatorname{pair}\left(
  g \mapsto \operatorname{algebraMap}_{K}^{L}(\sigma.\mathrm{character}(g)),
  \;
  g \mapsto \operatorname{algebraMap}_{K}^{L}(\rho.\mathrm{character}(g))
\right)
=
\left(\dim_K \operatorname{IntertwiningMap}(\rho,\sigma)\right)_L .
$$

Here `pair` is `GlobalTheory.BI.pair`, so the first displayed function uses the character of $\sigma$ and the second uses the character of $\rho$, in that order. The right-hand side is the natural number $\dim_K \operatorname{IntertwiningMap}(\rho,\sigma)$, coerced into $L$. Equivalently, the right-hand side is the coercion to $L$ of `Module.finrank K (Representation.IntertwiningMap ρ σ)`.

The proof is an immediate application of the earlier theorem `GlobalTheory.BI.pair_character_eq_finrank`, using the same fields $K,L$, the same group $G$, the same representations $\rho,\sigma$, and the same typeclass assumptions. That reference theorem has exactly the same conclusion, with `ρ.IntertwiningMap σ` notation standing for `Representation.IntertwiningMap ρ σ`. The proof first attempts a direct exact application of the reference theorem, then falls back to introducing the universally quantified parameters and applying the same reference theorem with the listed assumptions discharged. No other results are used.
