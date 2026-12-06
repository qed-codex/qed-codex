---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylDominanceOf.lean"
declarations: ["Formalism.GradedWeylDivisibility.rowNu_partial_sum", "Formalism.GradedWeylDivisibility.dualWeylModuleDominanceOfSpan"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f2d5e1d9274f4f5a1f51e3b958e184b8288465e27477676b19cf72358cdfe0cd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 2, "wrong": 1}
---

# Setting

All declarations are in the namespace `Formalism.GradedWeylDivisibility`. The module opens `MvPolynomial` and `Finset`, and it is a `noncomputable` section. There are no ambient variables or global hypotheses declared once for all declarations. The natural numbers are denoted by `ℕ`, and `Fin N` denotes the type of natural numbers less than `N`, with underlying value written `a.val`.

The three declarations concern finite sums over filtered finite types, the function `rowNu`, and the proposition `DualWeylDominanceOf`.

---

### D1. `Formalism.GradedWeylDivisibility.sum_fin_filter_lt_eq_range`

Let `N : ℕ`, `G : ℕ → ℕ`, and `k : ℕ`. The theorem states

$$
\sum_{\substack{a:\mathrm{Fin}\,N\\ a.\mathrm{val}<k}} G(a.\mathrm{val})
=
\sum_{i\in \mathrm{range}(\min(N,k))} G(i),
$$

where the left sum is over all `a : Fin N` satisfying `a.val < k`, and the right sum is over the finite set of natural numbers `i` with `i < min(N,k)`.

Proof: first convert the filtered sum over `Fin N` into a sum over `Fin N` of the function which is `G(a.val)` when `a.val < k` and `0` otherwise. Then rewrite the sum over `Fin N` as a sum over `range N` using `Fin.sum_univ_eq_sum_range`. The remaining equality identifies the filtered set

$$
\{i \in \mathrm{range}(N) \mid i < k\}
$$

with `range(min(N,k))`; this is proved by extensionality and the arithmetic fact that `i < N` and `i < k` are equivalent to `i < min(N,k)`.

---

### D2. `Formalism.GradedWeylDivisibility.rowNu_partial_sum`

Let `r n : ℕ`, let `ν : Fin n → ℕ`, let `hnr : n ≤ r`, and let `k : ℕ`. The theorem states

$$
\sum_{\substack{a:\mathrm{Fin}\,r\\ a.\mathrm{val}<k}} \mathrm{rowNu}(\nu,a)
=
\sum_{\substack{t:\mathrm{Fin}\,n\\ t.\mathrm{val}<k}} \nu(t),
$$

where `rowNu(ν,a)` is defined for `a : Fin r` by

$$
\mathrm{rowNu}(\nu,a)=
\begin{cases}
\nu(\langle a.\mathrm{val},h\rangle), & \text{if } a.\mathrm{val}<n \text{ with proof } h,\\
0, & \text{otherwise}.
\end{cases}
$$

Proof: define an auxiliary function `G : ℕ → ℕ` by `G(i) = ν(⟨i,h⟩)` when `i < n`, and `G(i)=0` otherwise. For `a : Fin r`, `rowNu(ν,a)` is exactly `G(a.val)`. For `t : Fin n`, `G(t.val)` equals `ν(t)` because `t.val < n` is automatic. Thus the two sides become filtered sums of `G` over `Fin r` and `Fin n`, respectively. Applying D1 to both sides reduces the goal to equality of sums over `range(min(r,k))` and `range(min(n,k))`. Since `n ≤ r`, the set `range(min(n,k))` is contained in `range(min(r,k))`. The extra indices in `range(min(r,k))` are at least `n`, so `G` vanishes there. Hence the two range sums agree.

---

### D3. `Formalism.GradedWeylDivisibility.dualWeylModuleDominanceOfSpan`

This theorem has no explicit arguments and asserts the proposition

$$
\texttt{DualWeylDominanceOf}.
$$

Unfolding the reference definition of `DualWeylDominanceOf`, the theorem states the following implication.

Assume `StandardMonomialSpan`: for every `r n : ℕ` and every antitone `ν : Fin n → ℕ`, the dual Weyl submodule `dualWeyl ℤ r n ν` is equal to the `ℤ`-span of all bideterminants `bideterminant ℤ sz hsz I` whose shape degree `shapeDeg sz` is exactly `ν`.

Then for all `r n : ℕ`, all `ν : Fin n → ℕ`, all `hnr : n ≤ r`, and all antitone `ν`, for every `f ∈ dualWeyl ℤ r n ν` and every monomial exponent vector `m` in the support of `f`, the following two statements hold:

1. For every `k : ℕ`,

$$
\sum_{\substack{a:\mathrm{Fin}\,r\\ a.\mathrm{val}<k}} \mathrm{rowDeg}(m,a)
\le
\sum_{\substack{a:\mathrm{Fin}\,r\\ a.\mathrm{val}<k}} \mathrm{rowNu}(\nu,a).
$$

2.

$$
\sum_{a:\mathrm{Fin}\,r} \mathrm{rowDeg}(m,a)
=
\sum_{a:\mathrm{Fin}\,r} \mathrm{rowNu}(\nu,a).
$$

Here `rowDeg(m,a)` is the sum of the coefficients of the exponent vector `m` over the `a`-th row, i.e.

$$
\mathrm{rowDeg}(m,a)=\sum_{s:\mathrm{Fin}\,n} m(a,s).
$$

Proof: assume `StandardMonomialSpan`, and introduce `r`, `n`, `ν`, the inequality `n ≤ r`, the antitonicity hypothesis for `ν`, a polynomial `f ∈ dualWeyl ℤ r n ν`, and a monomial `m` in the support of `f`. Rewrite the membership of `f` using `StandardMonomialSpan`, so `f` lies in the `ℤ`-span of the bideterminants whose shape degree is `ν`.

First establish the total equality for `ν`:

$$
\sum_{a:\mathrm{Fin}\,r} \mathrm{rowNu}(\nu,a)
=
\sum_{t:\mathrm{Fin}\,n} \nu(t).
$$

This is D2 applied with `k = r`. Since every `a : Fin r` satisfies `a.val < r`, and every `t : Fin n` satisfies `t.val < n ≤ r`, both filters in D2 are all of the corresponding finite type.

Now induct on the expression of `f` as an element of the span.

- Generator case. The generator has the form `bideterminant ℤ sz hsz I`, and its shape degree satisfies `shapeDeg sz = ν`. For `m` in the support of this bideterminant, the referenced theorem `bideterminantDominance` supplies two facts: the partial sums of `rowDeg(m,·)` are bounded above by the corresponding partial sums of `shapeDeg sz`, and the total sum of `rowDeg(m,·)` equals the total sum of `shapeDeg sz`. Using `shapeDeg sz = ν` and D2, these become the desired partial inequalities and total equality for `rowNu(ν,·)`.

- Zero case. The support of the zero polynomial is empty, so there is no monomial `m` in it.

- Addition case. If the desired statement holds for `x` and for `y`, and if `m` lies in the support of `x + y`, then `m` lies in the union of the supports of `x` and `y`. Therefore the result follows from the induction hypotheses for `x` or `y`.

- Scalar multiplication case. If the statement holds for `x` and `m` lies in the support of `c • x`, then `m` lies in the support of `x`, since the support of a scalar multiple is contained in the original support. Hence the induction hypothesis for `x` applies.

Combining these cases over the span gives the claimed dominance inequalities and total equality for every monomial in the support of every element of `dualWeyl ℤ r n ν`.
