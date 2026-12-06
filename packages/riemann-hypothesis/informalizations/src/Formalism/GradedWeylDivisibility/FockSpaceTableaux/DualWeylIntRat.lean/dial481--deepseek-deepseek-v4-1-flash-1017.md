---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylIntRat.lean"
declarations: ["Formalism.GradedWeylDivisibility.dualWeylModuleIntRat"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e060d60d8930aa3efe664be5bd7cc3795b96b56e482d1e9bad0895f4ee52938e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the multivariate polynomial namespace and is contained in a noncomputable section. All named declarations live in the namespace `Formalism.GradedWeylDivisibility`. There are no global ambient variables or assumptions and no special notation introduced once for all declarations.

The single listed public declaration is a closed theorem whose conclusion is the proposition `Formalism.GradedWeylDivisibility.DualWeylIntRat`. When that proposition is unfolded, it quantifies over natural numbers $r,n$, a function $\nu : \mathrm{Fin}\,n \to \mathbb{N}$, and a polynomial $f$ over $\mathbb{Z}$ in variables $\mathrm{Fin}\,r \times \mathrm{Fin}\,n$. The coefficient rings occurring in the statement are specifically $\mathbb{Z}$ and $\mathbb{Q}$, both in `Type`; there is no arbitrary universe parameter in the public theorem statement. The noncomputable marking does not change the mathematical content of the theorem.

## D1. `Formalism.GradedWeylDivisibility.dualWeylModuleIntRat`

This theorem has no explicit hypotheses and proves the proposition `Formalism.GradedWeylDivisibility.DualWeylIntRat`. Equivalently, it states that for every $r,n\in\mathbb{N}$, every $\nu:\mathrm{Fin}\,n\to\mathbb{N}$, and every polynomial $f$ over $\mathbb{Z}$ in the variables $\mathrm{Fin}\,r\times \mathrm{Fin}\,n$,

$$
f\in \texttt{Formalism.GradedWeylDivisibility.dualWeyl}\ \mathbb{Z}\ r\ n\ \nu
$$

if and only if the image of $f$ under the coefficientwise map induced by the canonical ring homomorphism $\mathbb{Z}\to\mathbb{Q}$ lies in

$$
\texttt{Formalism.GradedWeylDivisibility.dualWeyl}\ \mathbb{Q}\ r\ n\ \nu .
$$

The proof begins by recording that the canonical map $\mathbb{Z}\to\mathbb{Q}$ is injective. It then proves the two directions of the equivalence.

For the forward direction, it applies the previously known theorem `Formalism.GradedWeylDivisibility.dualWeylModuleMap` with coefficient rings $\mathbb{Z}$ and $\mathbb{Q}$ and the canonical ring homomorphism $\mathbb{Z}\to\mathbb{Q}$. This directly transports membership in the integer dual Weyl module to membership in the rational dual Weyl module.

For the converse direction, assume that the rational image of $f$ belongs to the rational dual Weyl module. The proof rewrites this membership, and the desired integer membership, using `Formalism.GradedWeylDivisibility.lsat_mem_dualWeyl`. Thus each membership is reduced to two conditions: weighted homogeneity for the weight `colW`, and compatibility with all column-additions `colAddGen` for pairs $l<j$.

The weighted-homogeneity part of the rational condition is transported back to $f$ over $\mathbb{Z}$ using a private auxiliary lemma of the module. That lemma states, in general, that for commutative rings $R,S$, an injective ring homomorphism $\varphi:R\to S$, an additive commutative monoid of weights, and a polynomial $f$ over $R$, if the coefficientwise image of $f$ under $\varphi$ is weighted homogeneous of weight $m$, then $f$ itself is weighted homogeneous of weight $m$. Its proof is a coefficient check: if a coefficient of $f$ were nonzero, injectivity of $\varphi$ and preservation of zero would make its image nonzero, so the weighted homogeneity of the image would force the required weight.

For the column-addition conditions, the proof fixes $l<j$ and needs to show equality over $\mathbb{Z}$ between the result of `colAddGen` applied to $f$ and the renamed polynomial. Since the coefficientwise map $\mathbb{Z}\to\mathbb{Q}$ is injective on polynomials, it suffices to prove the equality after applying this map. The proof then uses `Formalism.GradedWeylDivisibility.lsat_map_colAddGen` to commute the coefficient map past `colAddGen`, and `MvPolynomial.map_rename` to commute it past variable renaming. The resulting rational equality is exactly the column-addition condition obtained from the assumed rational membership of the image of $f$.

Combining the transported weighted-homogeneity condition and the transported column-addition conditions gives the desired integer membership by applying `Formalism.GradedWeylDivisibility.lsat_mem_dualWeyl` again.
