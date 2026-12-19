---
module: "src/Formalism/LogFactorialBounds/LogFactorialProofs/PrimeSum.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes elementary estimates relating factorials, logarithms, and sums over primes. The central idea is to bound the exponent of a prime in a factorial from below by a division quotient, combine these prime-power divisibilities into a single divisibility of \(N!\) by a product over primes \(r\le N\), and then take logarithms. The resulting estimate, together with the factorial bound \(s!\le s^s\) and the standard primorial bound \(P(M)\le4^M\), yields the prime reciprocal logarithmic estimate \(\sum_{t\le M}\log t/t\le\log M+\log4\) for \(M\ge1\). All logarithms are natural logarithms; the real logarithm in this development uses the convention \(\log0=0\).

<!-- lean: Formalism.LogFactorialBounds.div_le_factorization_factorial -->
**Lemma 1 (Division bound for the prime exponent in a factorial).** Let \(p\) be a prime and let \(m\) be a natural number. Then
\[
\left\lfloor \frac{m}{p}\right\rfloor \le v_p(m!),
\]
where \(v_p(m!)\) denotes the exponent of \(p\) in the prime factorization of \(m!\).

Proof. If \(m<p\), then \(\lfloor m/p\rfloor=0\), so the inequality is immediate. Suppose \(m\ge p\). By Legendre’s formula,
\[
v_p(m!)=\sum_{i\ge1}\left\lfloor \frac{m}{p^i}\right\rfloor,
\]
with only finitely many nonzero terms. Since \(m\ge p\), the term with \(i=1\) is present. All summands are nonnegative, so the whole sum is at least the \(i=1\) summand, namely \(\lfloor m/p\rfloor\). Hence \(\lfloor m/p\rfloor\le v_p(m!)\).

<!-- lean: Formalism.LogFactorialBounds.sum_div_mul_log_le_log_factorial -->
**Theorem 2 (Logarithmic sum over primes bounded by the log-factorial).** For every natural number \(N\),
\[
\sum_{\substack{r\le N\\ r\ \mathrm{prime}}} \left\lfloor \frac{N}{r}\right\rfloor \log r \le \log(N!).
\]

Proof. We first note that for any finite set \(S\) of primes,
\[
\prod_{r\in S} r^{\lfloor N/r\rfloor}\mid N!.
\]
Indeed, for each \(r\in S\), Lemma 1 gives \(\lfloor N/r\rfloor\le v_r(N!)\), so \(r^{\lfloor N/r\rfloor}\mid N!\). Distinct prime powers are pairwise coprime, so their product divides \(N!\). Taking \(S\) to be the set of primes \(r\le N\), we obtain
\[
\prod_{\substack{r\le N\\ r\ \mathrm{prime}}} r^{\lfloor N/r\rfloor}\mid N!.
\]
The product is positive, as is \(N!\), so the divisibility implies
\[
\prod_{\substack{r\le N\\ r\ \mathrm{prime}}} r^{\lfloor N/r\rfloor}\le N!.
\]
Applying the increasing function \(\log\) on positive reals gives
\[
\log\left(\prod_{\substack{r\le N\\ r\ \mathrm{prime}}} r^{\lfloor N/r\rfloor}\right)\le \log(N!).
\]
The logarithm of the product expands as
\[
\sum_{\substack{r\le N\\ r\ \mathrm{prime}}} \left\lfloor \frac{N}{r}\right\rfloor \log r,
\]
which is the desired inequality.

<!-- lean: Formalism.LogFactorialBounds.log_factorial_le -->
**Lemma 3 (Logarithm of a factorial is at most \(s\log s\)).** For every natural number \(s\),
\[
\log(s!)\le s\log s,
\]
with the convention \(\log0=0\) when \(s=0\).

Proof. If \(s=0\), both sides are \(0\). If \(s>0\), each factor \(1,2,\dots,s\) is at most \(s\), so \(s!\le s^s\). Since \(s!>0\), the increasing property of \(\log\) on positive reals gives
\[
\log(s!)\le \log(s^s)=s\log s.
\]

<!-- lean: Formalism.LogFactorialBounds.sum_primesLE_log_div_le -->
**Theorem 4 (Logarithmic prime reciprocal bound).** For every natural number \(M\) with \(M\ge1\),
\[
\sum_{\substack{t\le M\\ t\ \mathrm{prime}}} \frac{\log t}{t}\le \log M+\log4.
\]

Proof. Let
\[
P(M)=\prod_{\substack{t\le M\\ t\ \mathrm{prime}}} t
\]
be the primorial. We use the standard bound \(P(M)\le4^M\) and the positivity \(P(M)>0\). Taking logarithms gives
\[
\sum_{\substack{t\le M\\ t\ \mathrm{prime}}} \log t\le M\log4. \tag{1}
\]
For each prime \(t\le M\), since \(M/t\le\lfloor M/t\rfloor+1\) and \(\log t\ge0\),
\[
M\frac{\log t}{t}=\frac{M}{t}\log t
\le \left(\left\lfloor\frac{M}{t}\right\rfloor+1\right)\log t
= \left\lfloor\frac{M}{t}\right\rfloor\log t+\log t.
\]
Summing over primes \(t\le M\) yields
\[
M\sum_{\substack{t\le M\\ t\ \mathrm{prime}}} \frac{\log t}{t}
\le
\sum_{\substack{t\le M\\ t\ \mathrm{prime}}} \left\lfloor\frac{M}{t}\right\rfloor\log t
+
\sum_{\substack{t\le M\\ t\ \mathrm{prime}}} \log t.
\]
By Theorem 2, the first sum on the right is at most \(\log(M!)\). By (1), the second sum is at most \(M\log4\). By Lemma 3, \(\log(M!)\le M\log M\). Therefore
\[
M\sum_{\substack{t\le M\\ t\ \mathrm{prime}}} \frac{\log t}{t}
\le M\log M+M\log4
= M(\log M+\log4).
\]
Since \(M\ge1\), we have \(M>0\), and dividing by \(M\) gives
\[
\sum_{\substack{t\le M\\ t\ \mathrm{prime}}} \frac{\log t}{t}\le \log M+\log4.
\]
