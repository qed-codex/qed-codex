---
module: "src/Formalism/PeriodIntegrals/OrbitalBoundsConclusion/PrimeLogOverP.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a prime logarithmic reciprocal sum bound: for every real number $Y>1$ and every finite set $Q$ of primes $p$ with $p\le Y$, one has
\[
\sum_{p\in Q}\frac{\log p}{p}\le \log Y .
\]
Here each natural number $p$ is regarded as a real number both in the logarithm and in the denominator. The central idea is the elementary estimate comparing the total logarithmic contribution of any finite collection of primes not exceeding $Y$ with $\log Y$.

<!-- lean: sum_log_p_over_p -->
**Theorem 1 (Prime logarithmic reciprocal sum bound).** Let $Y$ be a real number with $Y>1$. Let $Q$ be a finite set of natural numbers such that every $p\in Q$ is prime and satisfies $p\le Y$. Then
\[
\sum_{p\in Q}\frac{\log p}{p}\le \log Y .
\]

The theorem follows directly from the previously established prime logarithmic reciprocal sum bound for finite sets of primes bounded above by $Y$.
