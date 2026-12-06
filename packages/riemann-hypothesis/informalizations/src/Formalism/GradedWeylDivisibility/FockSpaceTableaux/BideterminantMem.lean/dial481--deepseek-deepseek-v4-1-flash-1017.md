---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/BideterminantMem.lean"
declarations: ["Formalism.GradedWeylDivisibility.sum_initW_eq_shapeDeg", "Formalism.GradedWeylDivisibility.bideterminantMem"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1c0a1bc358e2a95c84915d4c155f8af4f76422c1c86428fb80bdae1bd1fcc0e8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.GradedWeylDivisibility`. It opens `MvPolynomial` and sits inside a `noncomputable section`. There are no ambient variables or hypotheses shared by all declarations; each declaration introduces its own parameters. The natural-number indices in the statements are finite indices of the form `Fin n`, `Fin K`, etc.

In the proposition `BideterminantMem`, the universal ring variable `R` is required to lie in `Type` (that is, `Type 0`), not in an arbitrary universe. It carries a `CommRing R` instance. The corresponding polynomial ring is over `R` in the variables `Fin r × Fin n`.

## D1. `Formalism.GradedWeylDivisibility.sum_initW_eq_shapeDeg`

This is a theorem with implicit natural numbers `n` and `K` and an explicit function `sz : Fin K → ℕ`. It states that

$$
\sum_{k:\mathrm{Fin}\,K} \mathrm{initW}(n, sz(k))
=
\mathrm{shapeDeg}(sz)
$$

as elements of the function space $\mathrm{Fin}\,n \to \mathbb{N}$. Thus the sum is taken pointwise: for each $t:\mathrm{Fin}\,n$,

$$
\sum_{k:\mathrm{Fin}\,K} \mathrm{initW}(n, sz(k))(t)
=
\mathrm{shapeDeg}(sz)(t).
$$

Here the left side is the sum over $k$ of the indicator of the condition $t.val < sz(k)$, and the right side is the cardinality of the finite set of $k$ satisfying $t.val < sz(k)$.

The proof is by function extensionality on $t : \mathrm{Fin}\,n$. For a fixed $t$, it rewrites the pointwise sum using `Finset.sum_apply`, then unfolds `initW` and `shapeDeg`. Finally, it uses the standard description of the cardinality of a filtered finite set as the sum of the corresponding indicator values, via `Finset.card_filter`. No additional hypotheses are used.

## D2. `Formalism.GradedWeylDivisibility.bideterminantMem`

This theorem has no explicit parameters. It proves the proposition `BideterminantMem`. Spelled out, this means:

For every ring $R$ in `Type` with a commutative ring structure, for all natural numbers $r,n,K$, for every shape function $sz : \mathrm{Fin}\,K \to \mathbb{N}$, for every proof $hsz$ that $sz(k) \le n$ for all $k : \mathrm{Fin}\,K$, and for every family of row-index maps

$$
I : \forall k:\mathrm{Fin}\,K,\ \mathrm{Fin}(sz(k)) \to \mathrm{Fin}\,r,
$$

the bideterminant

$$
\mathrm{bideterminant}_R(sz,hsz,I)
$$

belongs to the submodule

$$
\mathrm{dualWeyl}_R(r,n,\mathrm{shapeDeg}(sz)).
$$

Equivalently, the product over $k:\mathrm{Fin}\,K$ of the initial minors $\mathrm{initMinor}_R(I(k), hsz(k))$ lies in the dual Weyl module with weight vector `shapeDeg sz`.

The proof fixes $R$, its commutative ring structure, $r,n,K,sz,hsz$, and $I$. For each $k:\mathrm{Fin}\,K$, the theorem `initMinor_mem` gives

$$
\mathrm{initMinor}_R(I(k),hsz(k))
\in
\mathrm{dualWeyl}_R(r,n,\mathrm{initW}(n,sz(k))).
$$

Applying `dualWeyl_prod` to the finite index set `Finset.univ` with weight family $k \mapsto \mathrm{initW}(n,sz(k))$ and factor family $k \mapsto \mathrm{initMinor}_R(I(k),hsz(k))$ shows that their product lies in

$$
\mathrm{dualWeyl}_R\!\left(r,n,\sum_{k:\mathrm{Fin}\,K}\mathrm{initW}(n,sz(k))\right).
$$

This product is exactly the bideterminant. Finally, D1, `sum_initW_eq_shapeDeg sz`, identifies the weight sum with `shapeDeg sz`, and `dualWeyl_of_eq` changes the weight from the sum to `shapeDeg sz`. This proves the required membership.
