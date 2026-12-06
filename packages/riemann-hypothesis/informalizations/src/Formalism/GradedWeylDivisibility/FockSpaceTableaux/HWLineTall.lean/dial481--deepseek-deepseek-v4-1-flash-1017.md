---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/HWLineTall.lean"
declarations: ["Formalism.GradedWeylDivisibility.highest_weight_line_tall"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9aa6768e0840251d93d679343103ab1984834f9c578034983f315b361a100ae1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.GradedWeylDivisibility`. It opens `MvPolynomial` and is contained in a `noncomputable section`. There are no ambient variables, typeclass assumptions, or local notation declared once for all declarations.

The single declaration is a theorem whose statement is the proposition `Formalism.GradedWeylDivisibility.HWLineTall`. In that proposition, the field `K` is required to lie in `Type` (universe 0), not in an arbitrary universe. The natural numbers `r n` and the weight function `ν : Fin n → ℕ` are quantified internally.

## D1. `Formalism.GradedWeylDivisibility.highest_weight_line_tall`

The theorem proves exactly the proposition `Formalism.GradedWeylDivisibility.HWLineTall`.

Explicitly, it states: for every field `K` in `Type` with `Infinite K`, for every `r n : ℕ` and every weight function `ν : Fin n → ℕ`, if there exists `s : Fin n` such that

$$
r \le s.\mathrm{val}
\quad\text{and}\quad
0 < \nu(s),
$$

then for every polynomial

$$
f \in \operatorname{dualWeyl}(K,r,n,\nu),
$$

if for every pair `a b : Fin r` with `a < b` and every natural number `k` with `1 ≤ k` one has

$$
\operatorname{rowDiv}(K,a,b,k,f)=0,
$$

then

$$
f=0.
$$

Here `dualWeyl K r n ν` is the previously defined `K`-submodule of `MvPolynomial (Fin r × Fin n) K`, and `rowDiv` is the previously defined row-division operation.

The proof proceeds as follows. It introduces the field `K`, its field and infinite instances, the natural numbers `r n`, the weight function `ν`, a witness `s : Fin n` satisfying `r ≤ s.val` and `0 < ν s`, a polynomial `f`, the membership hypothesis `f ∈ dualWeyl K r n ν`, and the row-divisibility hypothesis.

It then applies `dualWeylPoint K r n ν f` to the membership hypothesis. This yields the two properties needed later: the weighted-homogeneity property for `f` with respect to `colW r n` and `ν`, and the column-invariance property of `f` under the `colAdd` operations.

Next it applies `lhwline_vanish` to `f`. The three hypotheses required by `lhwline_vanish` are supplied as follows.

1. For the row condition, for each `a b : Fin r` with `a < b`, it uses `lhwline_rowGen_eq a b f` together with the given hypothesis that all positive `rowDiv K a b k f` vanish. This gives
   

$$
\operatorname{rowGen}(K,a,b)(f)=\operatorname{C}(f).
$$

2. For the column condition, it uses the column-invariance property obtained from `dualWeylPoint`.

3. For the condition that evaluation at every off-diagonal vector vanishes, let `D : Fin r × Fin n → K` satisfy `D(a,j)=0` whenever `a.val ≠ j.val`. Then it applies `lhwline_diag_tall` with parameters `ν`, `s`, the inequalities `r ≤ s.val` and `0 < ν s`, the polynomial `f`, the weighted-homogeneity property of `f`, the vector `D`, and the off-diagonal vanishing hypothesis for `D`. This yields
   

$$
\operatorname{eval}(D)(f)=0.
$$

Applying `lhwline_vanish` with these three facts gives `f = 0`, which is the desired conclusion.
