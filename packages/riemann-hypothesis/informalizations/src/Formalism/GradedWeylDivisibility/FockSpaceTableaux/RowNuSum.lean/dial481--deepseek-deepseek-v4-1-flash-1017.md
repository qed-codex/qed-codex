---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/RowNuSum.lean"
declarations: ["Formalism.GradedWeylDivisibility.rowPartSum"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "54ed5d0ecfcada09c2c084f95cdc938de3aa95fc18d41919bcbcb6601eb4ba62", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is placed in the namespace `Formalism.GradedWeylDivisibility` and opens the namespace `MvPolynomial`. No ambient variables, hypotheses, notation, or type-universe parameters are declared at module level. The only declaration is a theorem; it is not a definition and does not introduce noncomputable data. Its proof uses classical logic.

The only types appearing in the theorem statement are `ℕ` and `Fin n`; no universe-polymorphic type parameter is used.

## D1. `Formalism.GradedWeylDivisibility.rowPartSum`

The theorem `Formalism.GradedWeylDivisibility.rowPartSum` has type `RowNuSum`. Thus it proves the proposition `RowNuSum`, with no explicit arguments at the outer level. Unfolding `RowNuSum`, the theorem asserts the following.

For every pair of natural numbers `r` and `n`, every function `ν : Fin n → ℕ`, every hypothesis `hn : n ≤ r`, and every natural number `k`,

$$
\sum_{\substack{a : \mathrm{Fin}\,r\\ a.\mathrm{val}<k}}
  \mathrm{rowNu}(\nu,a)
=
\sum_{\substack{t : \mathrm{Fin}\,n\\ t.\mathrm{val}<k}}
  \nu(t).
$$

Here `rowNu` is the function from the reference material: for `a : Fin r`, it equals `ν ⟨a.val, h⟩` when `a.val < n` (with `h` the proof of this inequality), and equals `0` otherwise.

The proof proceeds as follows. First it uses classical logic and introduces `r`, `n`, `ν`, `hn`, and `k`. It defines an auxiliary function

$$
g(i)=
\begin{cases}
\nu(\langle i,h\rangle), & i<k \text{ and } i<n \text{ with proof } h,\\
0, & \text{otherwise}.
\end{cases}
$$

It then proves that the left-hand filtered sum over `a : Fin r` with `a.val < k` of `rowNu ν a` is equal to the sum of `g i` over `i` in `Finset.range r`. This uses `Finset.sum_filter`, the identification `Fin.sum_univ_eq_sum_range`, `Finset.sum_congr`, and simplification with the definitions of `g` and `rowNu`.

Similarly, it proves that the right-hand filtered sum over `t : Fin n` with `t.val < k` of `ν t` is equal to the sum of `g i` over `i` in `Finset.range n`. This again uses `Finset.sum_filter`, `Fin.sum_univ_eq_sum_range`, and `Finset.sum_congr`, together with the fact that each `t : Fin n` satisfies `t.val < n`.

After rewriting the goal using these two equalities, it remains to compare the sums of `g` over `Finset.range r` and `Finset.range n`. Since `hn : n ≤ r`, the set `Finset.range n` is contained in `Finset.range r`. The proof applies `Finset.sum_subset` to this inclusion. For an index `i` in `Finset.range r` but not in `Finset.range n`, one has `¬ i < n`; hence the inner conditional in `g i` vanishes, and `g i = 0`. The inequality `n ≤ r` is handled by the arithmetic tactic `omega`. The resulting equality is reversed with `.symm` to match the required orientation, completing the proof of `RowNuSum`.
