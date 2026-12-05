---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/MertensLogSum/PrimeLogOverPTop.lean"
declarations: ["PI.PrimeLogOverPWork.sum_log_div_prime_le"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3228d01478260a4ed3d00ebf27e52f74ade0630237899cb7c8cb6ae690c02f51", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `PI.PrimeLogOverPWork`. The single theorem is stated with `Finset` notation opened locally, so finite-set membership and sums are written in the usual `Finset` notation. There are no ambient variables or global assumptions. The theorem has no explicit arguments: its type is the proposition `PI.PrimeLogOverP`. The declaration is a theorem, not a definition, and no universe-restricted types occur in it.

## D1. `PI.PrimeLogOverPWork.sum_log_div_prime_le`

The theorem has no explicit parameters and proves the proposition `PI.PrimeLogOverP`. Unfolding that proposition, the theorem states:

For every real number $Y$ with $1<Y$, and for every finite set $Q$ of natural numbers, if for every $p\in Q$ one has that $p$ is prime and $(p:\mathbb R)\le Y$, then

$$
\sum_{p\in Q} \frac{\log(p)}{p} \le \log Y,
$$

where $\log$ is the real logarithm and each natural number $p$ is coerced to a real number.

Equivalently, in quantified form: for all $Y:\mathbb R$, if $1<Y$, then for all $Q:\mathrm{Finset}\ \mathbb N$, if every $p\in Q$ satisfies $p$ prime and $(p:\mathbb R)\le Y$, then the displayed sum over $Q$ is at most $\log Y$.

Proof description:

The proof fixes $Y$, its hypothesis $1<Y$, a finite set $Q$ of natural numbers, and the hypothesis that every element of $Q$ is prime and at most $Y$. It sets $N=\lfloor Y\rfloor_{\mathbb N}$.

First it records two floor facts: from $1<Y$ it obtains $1\le N$ using the natural-floor lower bound, and it obtains $(N:\mathbb R)\le Y$ using the natural-floor upper bound.

Next it compares the sum over $Q$ with the quantity $S(N)=\sum_{p\mid p\text{ prime},\ 0<p\le N}\log(p)/p$. For each $p\in Q$, the hypotheses give that $p$ is prime, $p>0$, and $p\le N$, so $p$ belongs to the filtered interval used in $S(N)$. Applying the finite-sum comparison lemma for a subset, together with nonnegativity of each term $\log(p)/p$ for natural $p$, yields

$$
\sum_{p\in Q}\frac{\log p}{p}\le S(N).
$$

Then it bounds $S(N)\le \log N$. It splits into two cases. If $63<N$, then $64\le N$, and the earlier result `PI.PrimeLogOverPWork.S_le_large` gives $S(N)\le \log N$. If $N\le 63$, then since $1\le N$, the earlier result `PI.PrimeLogOverPWork.S_le_small` gives $S(N)\le \log N$.

Finally, because $N>0$ and $(N:\mathbb R)\le Y$, monotonicity of the real logarithm gives

$$
\log N\le \log Y.
$$

Combining the three inequalities

$$
\sum_{p\in Q}\frac{\log p}{p}\le S(N),\qquad
S(N)\le \log N,\qquad
\log N\le \log Y
$$

by linear arithmetic gives the desired inequality

$$
\sum_{p\in Q}\frac{\log p}{p}\le \log Y.
$$

Thus the proof establishes `PI.PrimeLogOverP`.
