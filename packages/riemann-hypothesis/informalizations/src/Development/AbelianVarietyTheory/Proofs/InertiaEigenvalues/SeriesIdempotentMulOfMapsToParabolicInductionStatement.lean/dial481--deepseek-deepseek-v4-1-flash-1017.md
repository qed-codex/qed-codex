---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/SeriesIdempotentMulOfMapsToParabolicInductionStatement.lean"
declarations: ["GlobalTheory.T.seriesIdempotent_mul_of_maps_to_parabolicInduction"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fd8df197c41c909799f8430937ab51ba0e5772b67d3c2dc5e938b21cf0d61bbd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module contains no local namespace declaration. It opens the namespaces `Polynomial`, `GlobalTheory.GLq`, `GlobalTheory.GLp`, `GlobalTheory.GLp.Supp`, `GlobalTheory.SerSys`, `GlobalTheory.TypeLeaf`, `Formalism.BasicNotions`, `Formalism.MainNotions.N`, and `Formalism.MainNotions.ArithmeticCylinders`, and it opens the `Classical` scope. The single theorem is stated under an increased heartbeat limit, which has no mathematical content. There are no noncomputable definitions in this module.

Throughout the theorem, $g$ is a natural number equipped with the typeclass assumption `[Fact (Nat.Prime g)]`. The notation $\mathbb Q_g$ denotes `ℚ_[g]`, and $\mathbb Z/g\mathbb Z$ denotes `ZMod g`. For $m\in\mathbb N$, $GL_m(\mathbb Q_g)$ denotes `GL (Fin m) ℚ_[g]`. The types $V,W,W'$ are each assumed to lie in `Type` (the lowest universe), with additive commutative group structures and complex vector-space structures. The symbols $\pi,\sigma,\rho$ denote complex representations of the indicated general linear groups. The predicates `GlobalTheory.GLp.IsIrrRep`, `GlobalTheory.GLp.Supp.MapsToProd`, and `GlobalTheory.SerSys.Has` are used with their usual meanings from the reference material.

## D1. `GlobalTheory.T.seriesIdempotent_mul_of_maps_to_parabolicInduction`

Let $g$ be a natural number with a proof that $g$ is prime. Let $S$ be a `GlobalTheory.SerSys.Sys g`. Let $n,a,b\in\mathbb N$. Let $V$ be a type in `Type` with an additive commutative group structure and a complex module structure. Let

$$
\pi : GL_n(\mathbb Q_g) \longrightarrow \mathrm{GL}_{\mathbb C}(V)
$$

be a complex representation. Let $W$ and $W'$ be types in `Type`, each with an additive commutative group structure and a complex module structure. Let

$$
\sigma : GL_a(\mathbb Q_g) \longrightarrow \mathrm{GL}_{\mathbb C}(W),
\qquad
\rho : GL_b(\mathbb Q_g) \longrightarrow \mathrm{GL}_{\mathbb C}(W')
$$

be complex representations.

Assume first that $\pi$ is irreducible, i.e. `GlobalTheory.GLp.IsIrrRep π`. Assume next that `GlobalTheory.GLp.Supp.MapsToProd π σ ρ` holds. Let $F$ be a polynomial over $\mathbb Z/g\mathbb Z$. Assume that $S$ has label $F$ for $\pi$, i.e. `GlobalTheory.SerSys.Has S π F` holds.

Then there exist polynomials $f,f'$ over $\mathbb Z/g\mathbb Z$ such that

$$
\mathrm{Has}(S,\sigma,f),
\qquad
\mathrm{Has}(S,\rho,f'),
\qquad
F=f f'.
$$

The proof is a direct application of the earlier theorem `GlobalTheory.SerSys.Prod.series_of_mapsToProd`. After introducing the two hypotheses on $\pi$, the polynomial $F$, and the hypothesis `Has S π F`, the argument invokes that theorem with the same parameters $g,S,n,a,b,V,\pi,W,W',\sigma,\rho$ and with those hypotheses. The existential conclusion is exactly the conclusion supplied by that earlier result. No other mathematical input is used.
