---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/LocalConditionsComposeGeneral.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

This module establishes the Chebyshev theta bound with constant \(\log 4\). The central idea is to compare an arbitrary finite sum of logarithms of primes not exceeding a nonnegative real \(Y\) with the full Chebyshev theta sum over all primes not exceeding \(Y\), and then apply the classical estimate that this full sum is at most \((\log 4)Y\).

<!-- lean: Formalism.EigenvalueLevelCeiling.chebyshev_theta_log_four -->
**Theorem 1 (Chebyshev theta bound with constant \(\log 4\)).** Let \(Y\) be a real number with \(Y\ge 0\), and let \(Q\) be a finite set of natural numbers such that every \(p\in Q\) is prime and satisfies \(p\le Y\). Then
\[
\sum_{p\in Q}\log p \le (\log 4)Y.
\]

**Proof.** Write \(\vartheta(Y)\) for the sum of \(\log p\) over all primes \(p\le Y\). For \(p\in Q\), the hypothesis says that \(p\) is prime and \(p\le Y\); since a prime is positive, \(p\) is a positive integer not exceeding \(Y\), so it is among the primes counted in \(\vartheta(Y)\). Thus \(Q\) is contained in the index set of \(\vartheta(Y)\). For every prime \(p\), \(\log p\ge 0\), so adding the remaining prime terms cannot decrease the sum. Hence
\[
\sum_{p\in Q}\log p \le \vartheta(Y).
\]
Chebyshev's theta estimate states exactly that for every real \(Y\ge 0\),
\[
\vartheta(Y)\le (\log 4)Y.
\]
The hypothesis \(Y\ge 0\) is used here. Combining the two inequalities gives the claim. The finiteness of \(Q\) makes the left-hand sum finite; the prime and size conditions place \(Q\) inside the theta index set; and the nonnegativity of \(\log p\) for primes justifies the subset comparison.
