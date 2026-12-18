---
module: "src/Formalism/PeriodIntegrals/OrbitalBoundsConclusion/PrimeLogOverPSqTail.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a uniform tail bound for the sum of \(\log p/p^2\) over primes larger than a positive parameter \(X\). For every positive real \(X\), the contribution of any finite set \(Q\) of primes exceeding \(X\) is at most \(2.04/X\). The proof reduces the assertion directly to an earlier auxiliary tail estimate from the prime-sum development.

<!-- lean: prime_log_over_sq_tail -->
**Theorem 1 (Prime logarithmic square tail estimate).** Let \(X\) be a positive real number and let \(Q\) be a finite set of natural numbers. If every \(p\in Q\) is prime and satisfies \(p>X\), then
\[
\sum_{p\in Q}\frac{\log p}{p^{2}}\le \frac{2.04}{X},
\]
where \(\log\) is the natural logarithm and each natural number \(p\) is identified with its image in \(\mathbb R\).

*Proof.* Fix \(X>0\), a finite set \(Q\), and the condition that every \(p\in Q\) is prime with \(p>X\). The auxiliary tail estimate from the prime-sum development, applied to these data, gives exactly the displayed inequality. \(\square\)
