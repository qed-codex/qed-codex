---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/PrimeLogarithmTail/SumLogBlock.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves elementary real-variable estimates for sums of logarithms of primes in dyadic intervals and for weighted tails over odd primes. The central ingredients are the divisibility of the central binomial coefficient \(\binom{2n}{n}\) by the product of primes in \((n,2n]\), the standard bound \(\binom{2n}{n}\le 4^n\), and telescoping comparisons with the decreasing weight \(G(n)=1/(n(n-1))\). The main conclusions are a dyadic prime-log bound, a weighted prime-tail estimate, and an odd-prime square-tail estimate. All logarithms are natural logarithms.

**Auxiliary functions.** For integers \(n\ge 2\), define
\[
G(n)=\frac{1}{n(n-1)},\qquad H(n)=\frac{1}{n-1}+\frac{1}{n}.
\]
The values at \(0\) and \(1\) are immaterial; every use below has argument at least \(2\).

**Lemma 1 (Telescoping identity).** Let \(F\) be a real-valued sequence on the natural numbers, and let \(a\le b\) be natural numbers. Then
\[
\sum_{i=a}^{b-1}\bigl(F(i)-F(i+1)\bigr)=F(a)-F(b).
\]
This is proved by induction on \(b\ge a\); the case \(a=b\) is the empty sum, and the successor step adds one more difference.

**Lemma 2 (Monotonicity of the weight).** For every integer \(t\ge 2\),
\[
G(t)-G(t+1)\ge 0.
\]
Indeed, \(G(t)=1/(t(t-1))\) and \(G(t+1)=1/((t+1)t)\), while \(t(t-1)\le t(t+1)\) and both denominators are positive.

**Lemma 3 (Multiplying the weight difference).** For every integer \(t\ge 2\),
\[
\bigl(G(t)-G(t+1)\bigr)t=H(t)-H(t+1).
\]
Both sides equal
\[
\frac{1}{t-1}-\frac{1}{t+1}.
\]

**Lemma 4 (Dyadic prime-log estimate).** For every natural number \(n\),
\[
\sum_{\substack{p\ \mathrm{prime}\\ n<p\le 2n}}\log p\le n\log 4.
\]
For \(n=0\) the sum is empty and the claim is trivial. For \(n\ge 1\), let \(P_n\) be the product of the primes \(p\) with \(n<p\le 2n\). Each such prime divides \(\binom{2n}{n}\), so their product divides \(\binom{2n}{n}\). Hence
\[
P_n\le \binom{2n}{n}\le 4^n,
\]
using the standard bound \(\binom{2n}{n}\le 4^n\). Taking logarithms gives the desired inequality.

**Lemma 5 (Numerical bound for \(\log 4\)).** One has
\[
\log 4<1.3863.
\]
This follows from \(\log 4=2\log 2\) and the standard numerical estimate \(\log 2<0.69315\).

**Lemma 6 (Pointwise comparison for odd integers).** Let \(s\ge 1\), and let \(u\ge 2s+1\) be an odd integer. Then
\[
\frac{3-\frac{1}{2s+1}}{u^2}\le G\!\left(\frac{u+1}{2}\right)-G(u).
\]
Write \(u=2j+1\). Then \(j\ge s\ge 1\) and \((u+1)/2=j+1\). A direct calculation gives
\[
G(j+1)-G(2j+1)-\frac{3-\frac{1}{2j+1}}{(2j+1)^2}
=
\frac{6j+2}{(2j+1)^3\,4j(j+1)}\ge 0.
\]
Since \(j\ge s\), we have \(3-\frac{1}{2s+1}\le 3-\frac{1}{2j+1}\), and the claim follows.

**Theorem 7 (Weighted prime-tail estimate).** Let \(r\ge 1\), and let \(Q\) be a finite set of natural numbers such that every \(q\in Q\) is prime and \(q\ge 2r+1\). Then
\[
\sum_{q\in Q}\log q\left(G\!\left(\frac{q+1}{2}\right)-G(q)\right)
\le
\log 4\left(\frac1r+\frac1{r+1}\right).
\]
Choose an integer \(M\) larger than \(r+1\) and larger than every element of \(Q\). Since each \(q\in Q\) is a prime at least \(2r+1\ge 3\), each \(q\) is odd, so \((q+1)/2\) is an integer. By Lemma 1,
\[
G\!\left(\frac{q+1}{2}\right)-G(q)
=
\sum_{m=(q+1)/2}^{q-1}\bigl(G(m)-G(m+1)\bigr).
\]
After substituting this and interchanging the finite sums, the left-hand side becomes
\[
\sum_{m=r+1}^{M-1}\bigl(G(m)-G(m+1)\bigr)
\sum_{\substack{q\in Q\\ (q+1)/2\le m<q}}\log q.
\]
For fixed \(m\), every \(q\) in the inner sum satisfies \(m<q\le 2m\), so the inner sum is at most the sum of \(\log p\) over all primes \(p\) with \(m<p\le 2m\). By Lemma 4 this is at most \(m\log 4\). Since \(m\ge r+1\ge 2\), Lemma 2 gives \(G(m)-G(m+1)\ge 0\), and Lemma 3 gives
\[
\bigl(G(m)-G(m+1)\bigr)m=H(m)-H(m+1).
\]
Thus the whole sum is at most
\[
\log 4\sum_{m=r+1}^{M-1}\bigl(H(m)-H(m+1)\bigr)
=
\log 4\bigl(H(r+1)-H(M)\bigr).
\]
Because \(M\ge 3\), we have \(H(M)\ge 0\), so this is at most \(\log 4\,H(r+1)\). Finally,
\[
H(r+1)=\frac1r+\frac1{r+1}.
\]

**Theorem 8 (Odd-prime square-tail estimate).** Let \(k\ge 3\), and let \(R\) be a finite set of natural numbers such that every \(p\in R\) is prime and \(p\ge 2k+1\). Then
\[
\sum_{p\in R}\frac{\log p}{p^2}\le \frac{2.04}{2k+1}.
\]
Set
\[
C=3-\frac{1}{2k+1}.
\]
Since \(k\ge 3\), we have \(C>0\). Every \(p\in R\) is an odd prime at least \(2k+1\), so Lemma 6 applied with \(s=k\) and \(u=p\) gives
\[
\frac{C}{p^2}\le G\!\left(\frac{p+1}{2}\right)-G(p).
\]
Multiplying by \(\log p\ge 0\) and summing over \(p\in R\) yields
\[
\sum_{p\in R}\frac{\log p}{p^2}
\le
\frac{1}{C}
\sum_{p\in R}\log p\left(G\!\left(\frac{p+1}{2}\right)-G(p)\right).
\]
By Theorem 7 with \(r=k\) and \(Q=R\),
\[
\sum_{p\in R}\frac{\log p}{p^2}
\le
\frac{\log 4}{C}\left(\frac1k+\frac1{k+1}\right).
\]
Now \(C=(6k+2)/(2k+1)\), so
\[
\frac{\log 4}{C}\left(\frac1k+\frac1{k+1}\right)
=
\log 4\cdot
\frac{(2k+1)^2}{k(k+1)(6k+2)}.
\]
Using Lemma 5, it is enough to verify
\[
1.3863(2k+1)^3\le 2.04\,k(k+1)(6k+2)
\]
for \(k\ge 3\). Writing \(k=3+z\) with \(z\ge 0\), the difference between the right-hand side and the left-hand side equals
\[
1.1496z^3+10.0308z^2+24.9078z+14.0991,
\]
which is nonnegative. Dividing by the positive quantity \((2k+1)k(k+1)(6k+2)\) gives the claimed bound.
