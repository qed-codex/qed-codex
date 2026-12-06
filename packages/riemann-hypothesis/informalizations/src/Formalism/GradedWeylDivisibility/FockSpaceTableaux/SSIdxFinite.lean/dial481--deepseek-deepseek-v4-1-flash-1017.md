---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/SSIdxFinite.lean"
declarations: ["Formalism.GradedWeylDivisibility.ldbasis_ssIdx_subset_Iic", "Formalism.GradedWeylDivisibility.semistandard_index_finite"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c1678fc8c5d8146319e6a7d3f61b47b8a9ad0c60d5d8c663e9761e92f14231f7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module works in the namespace `Formalism.GradedWeylDivisibility` and opens `MvPolynomial`. It contains no ambient section variables, no typeclass assumptions, and no definitions or instances; the two declarations are theorems. No noncomputable definitions occur. The declarations use natural numbers $k,n$, finite index types $\operatorname{Fin} n$, finitely supported functions $\operatorname{Fin} k \times \operatorname{Fin} n \to_{\mathrm{fs}} \mathbb N$, and sets of such functions. No universe-polymorphic parameters appear in these two declarations.

## D1. `Formalism.GradedWeylDivisibility.ldbasis_ssIdx_subset_Iic`

For all natural numbers $k,n$ and every function $\nu:\operatorname{Fin} n\to\mathbb N$, let $U$ be the finitely supported function on $\operatorname{Fin} k\times \operatorname{Fin} n$ defined by

$$
U(a,t)=\nu(t).
$$

Equivalently, $U$ is obtained by applying the inverse of `Finsupp.equivFunOnFinite` to the function $(a,t)\mapsto \nu(t)$. The theorem states

$$
\operatorname{ssIdx} k n \nu \subseteq \operatorname{Iic}(U),
$$

where `Set.Iic` is the lower interval in the usual pointwise order on finitely supported functions.

Thus, if $m$ belongs to `ssIdx k n ν`, then $m\le U$ pointwise; explicitly, for every $a:\operatorname{Fin}k$ and $t:\operatorname{Fin}n$,

$$
m(a,t)\le \nu(t).
$$

There are no hypotheses beyond the parameters $k,n,\nu$.

Proof: Take $m\in \operatorname{ssIdx} k n \nu$. Unpacking the definition of `ssIdx` gives that $m$ is interlaced and satisfies the column-sum equations

$$
\sum_{a:\operatorname{Fin}k} m(a,t)=\nu(t)
$$

for every $t:\operatorname{Fin}n$. To prove $m\in \operatorname{Iic}(U)$, it suffices to show $m(a,t)\le \nu(t)$ for an arbitrary pair $(a,t)$. Rewrite $\nu(t)$ using the column-sum equation as

$$
\nu(t)=\sum_{a':\operatorname{Fin}k} m(a',t).
$$

Then apply `Finset.single_le_sum` to the finite sum over all $a':\operatorname{Fin}k$, using that every summand $m(a',t)$ is a natural number and hence nonnegative. This gives

$$
m(a,t)\le \sum_{a':\operatorname{Fin}k} m(a',t)=\nu(t).
$$

The interlacing condition is not used in the proof.

## D2. `Formalism.GradedWeylDivisibility.semistandard_index_finite`

The theorem asserts the proposition `SSIdxFinite`. Concretely, it states that for every $k,n:\mathbb N$ and every $\nu:\operatorname{Fin}n\to\mathbb N$, the set

$$
\operatorname{ssIdx} k n \nu
$$

is finite. There are no additional hypotheses.

Proof: Let $k,n,\nu$ be arbitrary. Define $U$ as in D1 by $U(a,t)=\nu(t)$. By D1, `ssIdx k n ν` is a subset of `Set.Iic U`. The lower interval `Set.Iic U` is finite by `Set.finite_Iic`. Since a subset of a finite set is finite, `ssIdx k n ν` is finite. This proves the universal assertion `SSIdxFinite`.
