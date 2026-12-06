---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockPos.lean"
declarations: ["Formalism.GradedWeylDivisibility.fischerInnerPos"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9e6a1f9013d31eb07821c1662f96bb6b9416a6930a980ea96102ce1d90917182", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens `MvPolynomial` and lies inside a `noncomputable section`. All declarations are in the namespace `Formalism.GradedWeylDivisibility`. There are no module-level variables or assumptions. The only declaration is the theorem below. In the unfolded statement, the variable $\sigma$ ranges over `Type` (Lean’s Type 0), not an arbitrary universe, and the polynomials are over $\mathbb C$.

## D1. `Formalism.GradedWeylDivisibility.fischerInnerPos`

This is a theorem with no explicit arguments. Its type is exactly

`Formalism.GradedWeylDivisibility.FockPos`.

Equivalently, unfolding `FockPos`, it asserts: for every type $\sigma$ in `Type`, for every polynomial $f$ in `MvPolynomial σ ℂ`, if $f \ne 0$, then

$$
0 < (\operatorname{fockF} f f).\mathrm{re}
\quad\text{and}\quad
(\operatorname{fockF} f f).\mathrm{im} = 0.
$$

Here `fockF` is `Formalism.REAL.fockF`.

**Proof.** The proof unfolds `FockPos` and introduces an arbitrary type $\sigma$, an arbitrary polynomial $f$, and the hypothesis $f \ne 0$. It then rewrites `fockF f f` using `Formalism.GradedWeylDivisibility.LFockb_fockF_self`, obtaining

$$
\operatorname{fockF} f f
=
\uparrow\!\left(
\sum_{m \in f.\mathrm{support}}
\operatorname{normSq}(\operatorname{coeff}_m f)
\cdot
\uparrow\!\left(\prod_{k \in m.\mathrm{support}} (m(k))!\right)
\right),
$$

where the outer cast is from $\mathbb R$ to $\mathbb C$. The goal is split into the two conjuncts.

For the imaginary part, `Complex.ofReal_im` shows that the imaginary part of a real number cast to $\mathbb C$ is zero.

For the real part, `Complex.ofReal_re` reduces the goal to proving that the real sum

$$
S =
\sum_{m \in f.\mathrm{support}}
\operatorname{normSq}(\operatorname{coeff}_m f)
\cdot
\uparrow\!\left(\prod_{k \in m.\mathrm{support}} (m(k))!\right)
$$

is positive. The proof applies `Finset.sum_pos`.

- The index set $f.\mathrm{support}$ is nonempty: if it were empty, then `support_eq_empty` would give $f = 0$, contradicting $f \ne 0$. This uses `Finset.nonempty_of_ne_empty`.
- For each $m \in f.\mathrm{support}$, `mem_support_iff` gives $\operatorname{coeff}_m f \ne 0$, so `Complex.normSq_pos` gives
  

$$
\operatorname{normSq}(\operatorname{coeff}_m f) > 0.
$$

- The factorial product is positive: `Finset.prod_pos` together with `Nat.factorial_pos` proves the natural product is positive, and `Nat.cast_pos` casts this to positivity in $\mathbb R$.
- The product of these two positive factors is positive by `mul_pos`.

Thus the sum $S$ is positive, so the real-part conjunct holds. Together with the zero imaginary part, this proves `FockPos`, hence the theorem.
