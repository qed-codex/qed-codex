---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/CompDeg.lean"
declarations: ["Formalism.GradedWeylDivisibility.componentDegree"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8947ffd2d7b5525f3dd29dc0c5961543b1d9160b3a7de469ca94e38af0bc53ca", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the `MvPolynomial` namespace and is contained in a `noncomputable section`. It works inside the namespace `Formalism.GradedWeylDivisibility`. There are no module-level variables, assumptions, or local notation declarations. The only declaration is a theorem whose statement is the proposition `CompDeg` from the reference material.

## D1. `Formalism.GradedWeylDivisibility.componentDegree`

This theorem has no explicit parameters. Its type is exactly the proposition `CompDeg`.

Unfolding `CompDeg`, the theorem asserts the following. Let `B` be a type in `Type` (that is, in `Type 0`) equipped with a commutative ring structure. For natural numbers `r` and `n`, indices `l j : Fin n`, a finitely supported weight `ω : Fin r × Fin n →₀ ℕ`, a natural number `s`, and a polynomial `f` in `MvPolynomial (Fin r × Fin n) B`, if

$$
\operatorname{degreeOf}_{\mathrm{none}}\bigl(\operatorname{colAddGen}(B,l,j)(f)\bigr) \le s,
$$

then

$$
\operatorname{degreeOf}_{\mathrm{none}}\!\left(
\operatorname{colAddGen}(B,l,j)\bigl(
\operatorname{weightedHomogeneousComponent}_{(pairW(l,j))}(\omega)(f)
\bigr)
\right) \le s.
$$

The proof introduces the universally quantified data of `CompDeg`: the ring `B`, the natural numbers `r,n`, the indices `l,j`, the weight `ω`, the bound `s`, the polynomial `f`, and the hypothesis `hf` that the `none`-degree of `colAddGen B l j f` is at most `s`.

It first rewrites the target using `lccomp_component_colAddGen` backwards. That result states that the `ω`-weighted homogeneous component, with respect to the weight `lccompW l j`, of `colAddGen B l j f` is equal to `colAddGen B l j` applied to the `ω`-weighted homogeneous component, with respect to the weight `pairW l j`, of `f`. Thus the target degree becomes the `none`-degree of a weighted homogeneous component of `colAddGen B l j f`.

Next it applies `lccomp_degreeOf_component_le` with weight `lccompW l j`, component index `ω`, polynomial `colAddGen B l j f`, and variable `none`. This gives the inequality

$$
\operatorname{degreeOf}_{\mathrm{none}}\!\left(
\operatorname{weightedHomogeneousComponent}_{(lccompW(l,j))}(\omega)
\bigl(\operatorname{colAddGen}(B,l,j)(f)\bigr)
\right)
\le
\operatorname{degreeOf}_{\mathrm{none}}\bigl(\operatorname{colAddGen}(B,l,j)(f)\bigr).
$$

Finally, transitivity of `≤` combines this inequality with the hypothesis `hf` to obtain the desired bound by `s`.
