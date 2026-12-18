---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/MertensLogSum/LogFactorialEqSumLog.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops elementary analytic estimates around the logarithm of a factorial and prime reciprocal-logarithm sums. The central idea is to convert factorials into sums of logarithms, expand each logarithm using the von Mangoldt function, compare integer quotients with real quotients, and translate power inequalities into logarithmic inequalities. The main results are the von Mangoldt expansion of \(\log(n!)\) and the Stirling upper bound for \(\log(n!)\); the remaining statements are monotonicity and auxiliary estimates.

<!-- lean: PI.PrimeLogOverPWork.S -->
**Definition 1 (Prime reciprocal-logarithm sum).** For a natural number \(n\), define
\[
S(n)=\sum_{\substack{p\in\mathbb N\\0<p\le n\\ p\ \text{prime}}}\frac{\log p}{p}.
\]
Here \(\log\) is the natural logarithm, and the sum over an empty range is \(0\).

<!-- lean: PI.PrimeLogOverPWork.S_mono -->
**Lemma 1 (Monotonicity of the prime reciprocal-logarithm sum).** If \(m\le n\) are natural numbers, then
\[
S(m)\le S(n).
\]

Proof. The primes \(p\) with \(0<p\le m\) form a subset of the primes \(p\) with \(0<p\le n\). Every summand \(\log p/p\) is nonnegative for prime \(p\), because \(p\ge 2\) and \(\log p\ge 0\). Hence the larger sum is at least the smaller one.

<!-- lean: PI.PrimeLogOverPWork.log_factorial_eq_sum_log -->
**Lemma 2 (Logarithm of a factorial as a sum of logarithms).** For every natural number \(n\),
\[
\log(n!)=\sum_{j=1}^{n}\log j.
\]

Proof. For \(n=0\), both sides are \(0\). If the identity holds for \(n\), then
\[
\log((n+1)!)=\log((n+1)n!)=\log(n+1)+\log(n!),
\]
where positivity of \(n+1\) and \(n!\) justifies the logarithm product rule. Substituting the induction hypothesis gives the identity for \(n+1\).

<!-- lean: PI.PrimeLogOverPWork.log_factorial_eq -->
**Theorem 1 (von Mangoldt expansion of the logarithm of a factorial).** Let \(\Lambda\) denote the von Mangoldt function. For every natural number \(n\),
\[
\log(n!)=\sum_{d=1}^{n}\Lambda(d)\left\lfloor\frac{n}{d}\right\rfloor.
\]

Proof. By Lemma 2, \(\log(n!)=\sum_{k=1}^{n}\log k\). For each \(1\le k\le n\), the von Mangoldt divisor identity gives
\[
\log k=\sum_{d\mid k}\Lambda(d).
\]
Thus
\[
\log(n!)=\sum_{k=1}^{n}\sum_{\substack{d\mid k\\1\le d\le n}}\Lambda(d).
\]
All sums are finite, so the order of summation may be interchanged. For a fixed \(1\le d\le n\), the number of multiples \(k\le n\) of \(d\) is exactly \(\lfloor n/d\rfloor\). Therefore
\[
\log(n!)=\sum_{d=1}^{n}\Lambda(d)\left\lfloor\frac{n}{d}\right\rfloor.
\]

<!-- lean: PI.PrimeLogOverPWork.log_factorial_le -->
**Theorem 2 (Stirling upper bound for the logarithm of a factorial).** For every natural number \(n\ge 1\),
\[
\log(n!)\le n\log n-n+1+\frac12\log n.
\]

Proof. Write \(n=k+1\), so \(n\ge 1\). Consider Stirling’s sequence
\[
w_u=\frac{u!}{\sqrt u\,(u/e)^u}\qquad(u\ge 1),
\]
where \(e\) is Euler’s number. This sequence is nonincreasing, hence \(w_n\le w_1=e\). Taking logarithms gives
\[
\log w_n
=\log(n!)-\frac12\log n-n\log n+n
\le \log e=1.
\]
The hypothesis \(n\ge 1\) ensures that \(n>0\), so \(\sqrt n\) and \(\log n\) are defined and the formula for \(\log w_n\) is valid. Rearranging the inequality yields
\[
\log(n!)\le n\log n-n+1+\frac12\log n.
\]

<!-- lean: PI.PrimeLogOverPWork.div_sub_one_le -->
**Lemma 3 (Lower bound for the integer quotient).** For all natural numbers \(n\) and \(d\) with \(d>0\),
\[
\frac{n}{d}-1\le \left\lfloor\frac{n}{d}\right\rfloor.
\]
The formal statement also includes \(d=0\), where the inequality is trivial under the convention that the real quotient is \(0\).

Proof. For \(d>0\), write \(n=qd+r\) with \(q=\lfloor n/d\rfloor\) and \(0\le r<d\). Then
\[
\frac{n}{d}=q+\frac{r}{d}<q+1,
\]
so \(\frac{n}{d}-1<q\). Since \(q\) is an integer, this implies \(\frac{n}{d}-1\le q\).

<!-- lean: PI.PrimeLogOverPWork.log_le_of_pow_le -->
**Lemma 4 (Logarithm upper bound from a power inequality).** Let \(p,a,b\) be natural numbers with \(p>0\) and \(b>0\). If
\[
p^b\le 2^a,
\]
then
\[
\log p\le \frac{a}{b}\log 2.
\]

Proof. The hypothesis \(p>0\) makes \(p^b\) positive, and \(2^a\) is positive. Applying the increasing logarithm to \(p^b\le 2^a\) gives
\[
b\log p\le a\log 2.
\]
Since \(b>0\), division by \(b\) yields the claim.

<!-- lean: PI.PrimeLogOverPWork.le_log_of_pow_le -->
**Lemma 5 (Logarithm lower bound from a power inequality).** Let \(p,a,b\) be natural numbers with \(b>0\). If
\[
2^a\le p^b,
\]
then
\[
\frac{a}{b}\log 2\le \log p.
\]

Proof. The inequality forces \(p>0\): if \(p=0\), then \(p^b=0\), while \(2^a\ge 1\), a contradiction. Thus both \(2^a\) and \(p^b\) are positive. Applying the increasing logarithm gives
\[
a\log 2\le b\log p.
\]
Since \(b>0\), division by \(b\) yields
\[
\frac{a}{b}\log 2\le \log p.
\]
