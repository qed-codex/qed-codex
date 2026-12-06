---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LSatLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.lsat_mem_dualWeyl"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "47a902241e5354438f4815a0b6ddbe2fc7d51114991ec403cd78c9c7988e8b35", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 2, "verified": 1, "wrong": 0}
---

# Setting

The module lives in the namespace `Formalism.GradedWeylDivisibility` and is contained in a `noncomputable section`. It opens `MvPolynomial`, so names from that namespace are used unqualified. No new notation is introduced.

All ring types $R,S$ are arbitrary universe-polymorphic types equipped with `CommRing` structures; they are not restricted to lie in `Type`. In D3 the index type $\sigma$ and the additive commutative monoid $M$ are also arbitrary universe-polymorphic types. The natural numbers $r,n$ are parameters. The module contains only the three theorems listed below.

## D1. `Formalism.GradedWeylDivisibility.lsat_mem_dualWeyl`

All parameters are implicit. Let $R$ be a commutative ring, let $r,n\in\mathbb N$, let $\nu:\operatorname{Fin}(n)\to\mathbb N$, and let

$$
f\in R[\operatorname{Fin}(r)\times \operatorname{Fin}(n)].
$$

The theorem states

$$
f\in \operatorname{dualWeyl} R r n \nu
\Longleftrightarrow
\operatorname{IsWeightedHomogeneous}(\operatorname{colW} r n, f, \nu)
\ \wedge\
\forall l,j\in\operatorname{Fin}(n),\ l<j \Rightarrow
\operatorname{colAddGen} R l j f
=
\operatorname{rename}_{\operatorname{some}} f.
$$

The equality on the right is in

$$
R[\operatorname{Option}(\operatorname{Fin}(r)\times \operatorname{Fin}(n))].
$$

Here $\operatorname{rename}_{\operatorname{some}}$ is the polynomial map induced by the canonical embedding
$\operatorname{Fin}(r)\times \operatorname{Fin}(n)\to \operatorname{Option}(\operatorname{Fin}(r)\times \operatorname{Fin}(n))$.

The proof unfolds `dualWeyl` and rewrites membership in its defining intersection. It uses the membership lemmas for `Submodule.inf` and `Submodule.iInf`, the kernel membership criterion, the formula for subtraction of linear maps, the fact that an algebra homomorphism applied as a linear map is the same as direct application, the equivalence between a difference being zero and equality, and the characterization of membership in `weightedHomogeneousSubmodule`. After these rewrites, the stated conjunction is exactly obtained.

## D2. `Formalism.GradedWeylDivisibility.lsat_map_colAddGen`

Implicit parameters are the commutative rings $R,S$ and the natural numbers $r,n$. Explicit parameters are a ring homomorphism $\varphi:R\to S$, elements $l,j\in\operatorname{Fin}(n)$, and

$$
f\in R[\operatorname{Fin}(r)\times \operatorname{Fin}(n)].
$$

The theorem states

$$
\operatorname{map}_\varphi\bigl(\operatorname{colAddGen} R l j f\bigr)
=
\operatorname{colAddGen} S l j\bigl(\operatorname{map}_\varphi f\bigr)
$$

in

$$
S[\operatorname{Option}(\operatorname{Fin}(r)\times \operatorname{Fin}(n))].
$$

Here $\operatorname{map}_\varphi$ is the coefficient-change map induced by $\varphi$.

The proof is by induction on $f$ using `MvPolynomial.induction_on`. The constant case is handled by simplification from the definition of `colAddGen` as an algebra homomorphism. The addition case uses `map_add` and the induction hypotheses. In the multiplication-by-a-variable case, the proof uses `map_mul`, `map_X`, and the induction hypothesis, reducing the remaining point to the image of a variable. That variable case is handled by unfolding `colAddGen` through `aeval_X`, splitting on whether the second coordinate of the variable equals $j$, and simplifying in both branches.

## D3. `Formalism.GradedWeylDivisibility.lsat_isWH_map`

Implicit parameters are the commutative rings $R,S$, an arbitrary type $\sigma$, and an arbitrary additive commutative monoid $M$. Explicit parameters are a ring homomorphism $\varphi:R\to S$, a weight function $w:\sigma\to M$, an element $m:M$, a polynomial

$$
f\in R[\sigma],
$$

and a hypothesis $h_f$ that $f$ is weighted homogeneous with weight $w$ and degree $m$. The theorem concludes that

$$
\operatorname{map}_\varphi f\in S[\sigma]
$$

is also weighted homogeneous with weight $w$ and degree $m$.

The proof uses the coefficient criterion for weighted homogeneity. Given an exponent vector $d$, assume the coefficient of $d$ in $\operatorname{map}_\varphi f$ is nonzero. By `coeff_map`, this coefficient equals $\varphi$ applied to the coefficient of $d$ in $f$. If the coefficient of $d$ in $f$ were zero, then applying $\varphi$ would give zero, contradicting nonvanishing. Hence the coefficient of $d$ in $f$ is nonzero, so the hypothesis $h_f$ gives that the weighted degree of $d$ is $m$. Therefore $\operatorname{map}_\varphi f$ is weighted homogeneous with the same weight and degree.
