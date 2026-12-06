---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/BideterminantDominance.lean"
declarations: ["Formalism.GradedWeylDivisibility.bideterminantDominance"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "fcbaf809f85859b6493439c0d519c2930c66d3f50e73635b131c593441bfd115", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens `MvPolynomial` and `Finset`, is contained in a `noncomputable section`, and declares its results in the namespace `Formalism.GradedWeylDivisibility`. There are no ambient variables or assumptions stated once for all declarations. The sole declaration is a theorem with no explicit parameters; its type is the proposition `Formalism.GradedWeylDivisibility.BideterminantDominance`. In the expansion of that proposition, the coefficient type `R` is quantified as a term of `Type` (universe 0, not an arbitrary universe) and is equipped with a `CommRing R` instance. All other parameters are natural numbers or functions between finite types built from them. The proof is classical.

## D1. `Formalism.GradedWeylDivisibility.bideterminantDominance`

The theorem asserts the proposition `Formalism.GradedWeylDivisibility.BideterminantDominance`. Unfolding this proposition, the statement is:

For every coefficient type `R` in `Type` with `CommRing R`, every natural numbers `r`, `n`, `K`, every function `sz : Fin K → ℕ`, every proof `hsz` that `sz k ≤ n` for all `k : Fin K`, every function `I` assigning to each `k : Fin K` a map `Fin (sz k) → Fin r`, and every finitely supported exponent vector `m : Fin r × Fin n →₀ ℕ`, if `m` belongs to the support of `bideterminant R sz hsz I`, then the following two statements hold:

1. For every natural number `k`,

$$
\sum_{\substack{a:\mathrm{Fin}\,r\\ a.val<k}} \operatorname{rowDeg} m\, a
\le
\sum_{\substack{t:\mathrm{Fin}\,n\\ t.val<k}} \operatorname{shapeDeg} sz\, t .
$$

2. 

$$
\sum_{a:\mathrm{Fin}\,r} \operatorname{rowDeg} m\, a
=
\sum_{t:\mathrm{Fin}\,n} \operatorname{shapeDeg} sz\, t .
$$

Here `rowDeg`, `shapeDeg`, `bideterminant`, and `initMinor` are the reference declarations with those names. The left side of the first inequality is the quantity `rowPart k m`, and the left side of the second equality is `rowTot m`.

Proof. The proof starts by introducing the parameters and the hypothesis `m ∈ support(bideterminant R sz hsz I)`. Since `bideterminant R sz hsz I` is the product over `k : Fin K` of `initMinor R (I k) (hsz k)`, this hypothesis is used as membership of `m` in the support of that product.

For the first conjunct, fix a natural number `k`. Apply `support_prod_le_of_additive` to the additive function `rowPart k`, using `rowPart_zero k` and `rowPart_add k`, with index set `Finset.univ`, factors `initMinor R (I k') (hsz k')`, and bounds `min k (sz k')`. The needed bound on each factor is supplied by the first part of `initMinor_support`: for every `m'` in the support of `initMinor R (I k') (hsz k')`, one has `rowPart k m' ≤ min k (sz k')`. This yields

$$
\operatorname{rowPart} k\, m \le \sum_{k':\mathrm{Fin}\,K} \min(k, sz\, k').
$$

Then `sum_min_eq_shapeDeg sz hsz k` rewrites the right-hand side as

$$
\sum_{\substack{t:\mathrm{Fin}\,n\\ t.val<k}} \operatorname{shapeDeg} sz\, t,
$$

which gives the first inequality.

For the second conjunct, apply `support_prod_eq_of_additive` to the additive function `rowTot`, using `rowTot_zero` and `rowTot_add`, again with index set `Finset.univ`, factors `initMinor R (I k') (hsz k')`, and bounds `sz k'`. The needed equality on each factor is supplied by the second part of `initMinor_support`: for every `m'` in the support of `initMinor R (I k') (hsz k')`, one has `rowTot m' = sz k'`. Hence

$$
\operatorname{rowTot} m = \sum_{k':\mathrm{Fin}\,K} sz\, k'.
$$

Next, `sum_min_eq_shapeDeg sz hsz n` gives

$$
\sum_{k':\mathrm{Fin}\,K} \min(n, sz\, k')
=
\sum_{\substack{t:\mathrm{Fin}\,n\\ t.val<n}} \operatorname{shapeDeg} sz\, t.
$$

Since `hsz k'` says `sz k' ≤ n`, each `min(n, sz k')` equals `sz k'`, so the left side is the same as `∑ k', sz k'`. Also, every `t : Fin n` satisfies `t.val < n`, so the filtered sum over `t.val < n` equals the full sum over all `t : Fin n`. Combining these equalities gives

$$
\operatorname{rowTot} m = \sum_{t:\mathrm{Fin}\,n} \operatorname{shapeDeg} sz\, t,
$$

which is the second desired conclusion.
