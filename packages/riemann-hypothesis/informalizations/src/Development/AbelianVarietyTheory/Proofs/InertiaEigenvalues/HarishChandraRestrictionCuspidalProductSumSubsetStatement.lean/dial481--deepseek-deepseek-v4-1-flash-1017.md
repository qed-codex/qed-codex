---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraRestrictionCuspidalProductSumSubsetStatement.lean"
declarations: ["GlobalTheory.T.harishChandraRestriction_cuspidal_product_sum_subsets"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3b507cf1e2fee6bae36585027103110e99d28476854281fb76e02e481dfbd8da", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespaces `GlobalTheory.GLq`, `Formalism.MainNotions.ArithmeticCylinders`, and `Polynomial`, and uses classical logic via `open scoped Classical`. It declares no ambient variables, assumptions, notation, or noncomputable definitions of its own. All quantification is contained in the single theorem below. The types `Pc g`, `Gn g a`, and `Gn g b` are ordinary types in `Type` as given in the reference material; the theorem itself only quantifies over natural numbers, lists of `Pc g`, and elements of `Gn g n`.

## D1. `GlobalTheory.T.harishChandraRestriction_cuspidal_product_sum_subsets`

Let $g$ be a natural number, with a supplied instance proving that $g$ is prime. Let $L$ be a list of elements of `Pc g`, and let $a,b$ be natural numbers. Assume that

$$
\operatorname{degL}(L)=a+b,
$$

and assume that for every member $p\in L$, the second component of $p$ is cuspidal, i.e. `IsCusp p.2`.

Then for every $x\in Gn(g,a)$ and every $y\in Gn(g,b)$, the theorem states

$$
\operatorname{res}_{a,b}\bigl(\operatorname{hcL}(L,a+b)\bigr)(x,y)
=
\sum_{\substack{I\subseteq \operatorname{Fin}(|L|)\\
\sum_{i\in I} (L.\mathrm{get}\ i).\mathrm{fst}=a}}
\operatorname{hcL}\bigl((L.\mathrm{get}\ i)_{i\in I}^{\uparrow},a\bigr)(x)
\cdot
\operatorname{hcL}\bigl((L.\mathrm{get}\ i)_{i\in I^{c}}^{\uparrow},b\bigr)(y).
$$

Here $|L|$ is the length of the list $L$. The outer sum is over all finite subsets $I$ of $\{0,\dots,|L|-1\}$, i.e. finite subsets of `Fin L.length`, satisfying that the sum of the first components $(L.\mathrm{get}\ i).\mathrm{fst}$ over $i\in I$ equals $a$. For such an $I$, the notation $I^{\uparrow}$ means that $I$ is sorted in increasing order and then mapped through `L.get`; similarly $I^{c}$ is the complement of $I$ in `Fin L.length`, sorted increasingly and mapped through `L.get`.

The proof uses no result other than `GlobalTheory.GLq.ResCuspProd.main`. It applies that theorem directly to $g$, the prime instance, $L$, $a$, and $b$. The two hypotheses of this theorem, namely `degL L = a + b` and `∀ p ∈ L, IsCusp p.2`, are supplied exactly as the corresponding assumptions, and the quantified points $x,y$ are passed unchanged. The conclusion is exactly the displayed equality. No additional lemmas or transformations are used.
