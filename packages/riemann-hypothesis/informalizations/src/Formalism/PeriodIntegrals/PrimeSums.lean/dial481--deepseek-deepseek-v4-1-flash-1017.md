---
module: "src/Formalism/PeriodIntegrals/PrimeSums.lean"
declarations: ["PI.PrimeLogOverP", "PI.ThetaBound", "PI.PrimeLogOverPSqTail"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bf9846c8f14eebd50cee9d7e5c88382473e09933bb8a3b0ea2c12874deaf6995", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module opens the namespace `PI`. It has no ambient variables, hypotheses, notation declarations, structures, classes, or universe parameters. The three declarations are closed, `Prop`-valued definitions, each with no explicit arguments. They use real numbers, natural numbers, finite subsets of natural numbers, real logarithms, and finite sums. No declaration is marked noncomputable in the source. The only concrete types involved are `ℝ`, `ℕ`, and `Finset ℕ`; no declaration is universe-polymorphic or requires a type to lie in `Type` rather than an arbitrary universe.

## D1. `PI.PrimeLogOverP`

This defines the proposition that for every real number $Y$ with $1<Y$, and every finite set $Q$ of natural numbers such that every $p\in Q$ is prime and $p\le Y$ when $p$ is viewed as a real number, one has

$$
\sum_{p\in Q}\frac{\log p}{p}\le \log Y .
$$

Here $p$ in the denominator is the real coercion of the natural number $p$, and the sum is the finite sum over $Q$. There are no further assumptions, in particular no nonemptiness assumption on $Q$.

## D2. `PI.ThetaBound`

This defines the proposition that for every real number $Y$ with $1<Y$, and every finite set $Q$ of natural numbers such that every $p\in Q$ is prime and $p\le Y$ when $p$ is viewed as a real number, one has

$$
\sum_{p\in Q}\log p\le 1.02\,Y .
$$

The sum is over the finite set $Q$, and the logarithm is the real logarithm of the coerced natural number $p$. There are no further assumptions on $Q$.

## D3. `PI.PrimeLogOverPSqTail`

This defines the proposition that for every real number $X$ with $0<X$, and every finite set $Q$ of natural numbers such that every $p\in Q$ is prime and $X<p$ when $p$ is viewed as a real number, one has

$$
\sum_{p\in Q}\frac{\log p}{p^{2}}\le \frac{2.04}{X}.
$$

Here $p^{2}$ is the square of the real coercion of the natural number $p$, and the sum is the finite sum over $Q$. There are no further assumptions on $Q$.
