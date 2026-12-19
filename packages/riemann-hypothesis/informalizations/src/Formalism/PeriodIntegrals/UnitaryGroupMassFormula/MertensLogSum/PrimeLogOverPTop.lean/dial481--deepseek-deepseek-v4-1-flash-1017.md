---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/MertensLogSum/PrimeLogOverPTop.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a uniform bound for the logarithmic sum over primes: for every real \(Y>1\), the sum of \(\log p/p\) over any finite set of primes \(p\le Y\) is at most \(\log Y\). The central idea is to compare the given finite sum with the full sum over all primes up to the integer part of \(Y\), apply the standard integer prime-sum estimate, and then use monotonicity of the logarithm.

<!-- lean: PI.PrimeLogOverPWork.sum_log_div_prime_le -->
**Theorem 1 (Prime logarithmic-over-prime bound).** Let \(Y\) be a real number with \(Y>1\), and let \(Q\) be a finite set of natural numbers. Suppose every \(p\in Q\) is prime and satisfies \(p\le Y\), where \(p\) is viewed as a real number. Then
\[
\sum_{p\in Q}\frac{\log p}{p}\le \log Y.
\]
Here \(\log\) denotes the natural logarithm.

*Proof.* Put \(N=\lfloor Y\rfloor\). Since \(Y>1\), we have \(N\ge1\) and \(N\le Y\). For each \(p\in Q\), primality gives \(p>0\), and the condition \(p\le Y\) implies \(p\le N\) because \(p\) is an integer. The summands \(\log p/p\) are nonnegative. Hence the sum over \(Q\) is at most the sum over all primes \(p\le N\).

The proof invokes the integer estimate
\[
\sum_{\substack{p\le N\\ p\ \mathrm{prime}}}\frac{\log p}{p}\le \log N,
\]
which is applied in two regimes, \(N\le63\) and \(N>63\). Finally, since \(N\ge1\) and \(N\le Y\), monotonicity of the logarithm on positive reals gives \(\log N\le\log Y\). Combining the inequalities yields the claim. \(\square\)
