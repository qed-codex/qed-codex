---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/QuadraticInequalityBoundHolds.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves two analytic facts. The first is an iterated growth bound for a complex-linear endomorphism that maps a sequence of subspaces forward with a norm bound linear in the subspace index; the proof is an induction on the number of iterations, uniform in the subspace index. The second is a summability criterion for a Taylor-type series whose terms involve $(\alpha\tau)^k(\mu+k)^k/k!$; the proof uses the factorial-power estimate and comparison with a geometric series. No external source is cited in the module.

<!-- lean: Formalism.REAL.iteratedGrowthBound_holds -->
**Theorem 1 (Iterated growth bound).** Let $V$ be a normed vector space over $\mathbb C$, let $T$ be a complex-linear endomorphism of $V$, let $(U_i)_{i\ge 0}$ be a sequence of complex linear subspaces of $V$, and let $B,C$ be real numbers with $B\ge 0$ and $C\ge 0$. Assume that for every $i\ge 0$ and every $v\in U_i$,
$$T v\in U_{i+1}\quad\text{and}\quad \lVert T v\rVert \le C(B+i)\lVert v\rVert,$$
where natural numbers in real expressions are identified with their real casts. Then for every $i,n\ge 0$ and every $v\in U_i$,
$$\lVert T^n v\rVert \le C^n(B+i+n)^n\lVert v\rVert.$$

**Proof.** We prove by induction on $n$ the assertion for all subspace indices $i$. For $n=0$, $T^0$ is the identity, and both sides equal $\lVert v\rVert$. Suppose the assertion holds for $n$ and all subspace indices. Let $v\in U_i$. By the hypothesis, $Tv\in U_{i+1}$ and
$$\lVert Tv\rVert \le C(B+i)\lVert v\rVert.$$
Applying the induction hypothesis with subspace index $i+1$ to the vector $Tv$ gives
$$\lVert T^n(Tv)\rVert \le C^n(B+i+1+n)^n\lVert Tv\rVert.$$
Since $B+i+1+n=B+i+(n+1)$ and $T^{n+1}v=T^n(Tv)$, we obtain
$$\lVert T^{n+1}v\rVert \le C^n(B+i+(n+1))^n C(B+i)\lVert v\rVert.$$
Because $B\ge 0$ and $i\ge 0$, we have $B+i\ge 0$; because $n\ge 0$, we have $n+1\ge 0$, so $B+i\le B+i+(n+1)$ (and in particular $B+i+(n+1)\ge 0$). Since $C\ge 0$, it follows that $C(B+i)\le C(B+i+(n+1))$. Also $C^n(B+i+(n+1))^n\ge 0$ because $C\ge 0$ and $B+i+(n+1)\ge 0$. Therefore
$$\lVert T^{n+1}v\rVert \le C^n(B+i+(n+1))^n C(B+i+(n+1))\lVert v\rVert
= C^{n+1}(B+i+(n+1))^{n+1}\lVert v\rVert.$$
This completes the induction.

<!-- lean: Formalism.REAL.taylorSummable_holds -->
**Theorem 2 (Summability of a Taylor-type series).** Let $\alpha,\mu,\tau$ be real numbers with $\alpha\ge 0$, $\mu\ge 0$, and $\tau\ge 0$, and let $e=\exp(1)$. If $\alpha\tau e<1$, then the series
$$\sum_{k=0}^{\infty}\frac{(\alpha\tau)^k(\mu+k)^k}{k!}$$
converges.

**Proof.** Put $q=\alpha\tau e$. Since $\alpha\ge 0$ and $\tau\ge 0$, we have $q\ge 0$, and the hypothesis gives $q<1$. For each $k\ge 0$, the number $\mu+k$ is nonnegative. The factorial-power estimate states that for every real $x\ge 0$ and every natural $k$,
$$\frac{x^k}{k!}\le \exp x.$$
Applying this with $x=\mu+k$ gives
$$\frac{(\mu+k)^k}{k!}\le \exp(\mu+k).$$
Thus the $k$-th term $a_k$ of the series is nonnegative and satisfies
$$a_k=\frac{(\alpha\tau)^k(\mu+k)^k}{k!}
\le (\alpha\tau)^k\exp(\mu+k)
= \exp(\mu)(\alpha\tau e)^k
= \exp(\mu)q^k.$$
The equality uses $\exp(\mu+k)=\exp(\mu)\exp(k)$ and $\exp(k)=(\exp 1)^k=e^k$. Since $0\le q<1$, the geometric series $\sum_{k\ge 0}q^k$ converges, so its scalar multiple $\sum_{k\ge 0}\exp(\mu)q^k$ converges. By comparison, the nonnegative series $\sum_{k\ge 0}a_k$ converges.
