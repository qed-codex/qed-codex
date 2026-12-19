---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/MertensLogSum/PrimeLogOverPWork.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the estimate $S(n)\le \log n$ for every natural number $n\ge 64$, where
\[
S(n)=\sum_{\substack{p\le n\\ p\ \mathrm{prime}}}\frac{\log p}{p}.
\]
The central idea is to compare two lower bounds for $\log(n!)$: one coming from primes and one coming from the six composite prime powers $4,8,16,9,27,25$. The von Mangoldt function supplies the exact terms in the divisor-sum identity for $\log(n!)$; evaluating it at these prime powers gives a linear lower bound with coefficients involving $\log 2$, $\log 3$, and $\log 5$. Combining this lower bound with the Stirling-type upper bound $\log(n!)\le n\log n - n + 1 + \frac{1}{2}\log n$ ($n\ge 1$) and the elementary Chebyshev bound $\theta(n)\le 2n\log 2$ yields the desired inequality for $S(n)$.

Throughout, $\log$ denotes the natural logarithm, $\Lambda$ denotes the von Mangoldt function, and
\[
\theta(x)=\sum_{\substack{p\le x\\ p\ \mathrm{prime}}}\log p
\]
is the Chebyshev theta function. Also $S(n)$ is as defined above.

<!-- lean: PI.PrimeLogOverPWork.E -->
**Definition 1 (Exceptional set).** Let
\[
E=\{4,8,16,9,27,25\}.
\]

<!-- lean: PI.PrimeLogOverPWork.vm4 -->
**Lemma 2 (Von Mangoldt value at $4$).** $\Lambda(4)=\log 2$.

Indeed, $4=2^2$, and for a prime $p$ and an integer $m\ge 1$, one has $\Lambda(p^m)=\log p$.

<!-- lean: PI.PrimeLogOverPWork.vm8 -->
**Lemma 3 (Von Mangoldt value at $8$).** $\Lambda(8)=\log 2$.

Indeed, $8=2^3$.

<!-- lean: PI.PrimeLogOverPWork.vm16 -->
**Lemma 4 (Von Mangoldt value at $16$).** $\Lambda(16)=\log 2$.

Indeed, $16=2^4$.

<!-- lean: PI.PrimeLogOverPWork.vm9 -->
**Lemma 5 (Von Mangoldt value at $9$).** $\Lambda(9)=\log 3$.

Indeed, $9=3^2$.

<!-- lean: PI.PrimeLogOverPWork.vm27 -->
**Lemma 6 (Von Mangoldt value at $27$).** $\Lambda(27)=\log 3$.

Indeed, $27=3^3$.

<!-- lean: PI.PrimeLogOverPWork.vm25 -->
**Lemma 7 (Von Mangoldt value at $25$).** $\Lambda(25)=\log 5$.

Indeed, $25=5^2$.

<!-- lean: PI.PrimeLogOverPWork.term_ge -->
**Lemma 8 (Termwise comparison).** For all natural numbers $n$ and $d$,
\[
\Lambda(d)\left(\frac{n}{d}-1\right)
\le
\Lambda(d)\left\lfloor \frac{n}{d}\right\rfloor,
\]
where the quotient on the left is taken in the real numbers and the quotient on the right is natural-number division; at $d=0$ both quotients are read as $0$.

For $d>0$, the elementary inequality
\[
\frac{n}{d}-1\le \left\lfloor \frac{n}{d}\right\rfloor
\]
holds. Since $\Lambda(d)\ge 0$, multiplying by $\Lambda(d)$ preserves the inequality. For $d=0$, both sides vanish under the stated convention.

<!-- lean: PI.PrimeLogOverPWork.sum_E_ge -->
**Theorem 9 (Lower bound from the exceptional set).** For every natural number $n$,
\[
\log 2\left(n\frac{7}{16}-3\right)
+\log 3\left(n\frac{4}{27}-2\right)
+\log 5\left(\frac{n}{25}-1\right)
\le
\sum_{d\in E}\Lambda(d)\left\lfloor \frac{n}{d}\right\rfloor.
\]

Expanding the sum over $E$ and using Lemmas 2–7, the right-hand side is
\[
\log 2\left\lfloor \frac n4\right\rfloor
+\log 2\left\lfloor \frac n8\right\rfloor
+\log 2\left\lfloor \frac n{16}\right\rfloor
+\log 3\left\lfloor \frac n9\right\rfloor
+\log 3\left\lfloor \frac n{27}\right\rfloor
+\log 5\left\lfloor \frac n{25}\right\rfloor.
\]
Applying Lemma 8 termwise to $d=4,8,16,9,27,25$ and adding gives the result, because
\[
\frac14+\frac18+\frac1{16}=\frac7{16},
\qquad
\frac19+\frac1{27}=\frac4{27}.
\]

<!-- lean: PI.PrimeLogOverPWork.sum_primes_ge -->
**Theorem 10 (Lower bound from primes).** For every natural number $n$,
\[
nS(n)-\theta(n)
\le
\sum_{\substack{d\le n\\ d\ \mathrm{prime}}}
\Lambda(d)\left\lfloor \frac{n}{d}\right\rfloor.
\]

Writing the definitions,
\[
nS(n)-\theta(n)
=
\sum_{\substack{p\le n\\ p\ \mathrm{prime}}}
\log p\left(\frac{n}{p}-1\right).
\]
For each prime $p$, Lemma 8 gives
\[
\log p\left(\frac{n}{p}-1\right)
\le
\log p\left\lfloor \frac{n}{p}\right\rfloor,
\]
using $\Lambda(p)=\log p$. Summing over primes $p\le n$ proves the claim.

<!-- lean: PI.PrimeLogOverPWork.log_factorial_ge -->
**Theorem 11 (Lower bound for the logarithm of the factorial).** For every natural number $n\ge 27$,
\[
\begin{aligned}
&nS(n)-\theta(n)
+\log 2\left(n\frac{7}{16}-3\right)
+\log 3\left(n\frac{4}{27}-2\right)
+\log 5\left(\frac{n}{25}-1\right)\\
&\qquad\le \log(n!).
\end{aligned}
\]

Use the standard divisor-sum identity
\[
\log(n!)=\sum_{d=1}^{n}\Lambda(d)\left\lfloor \frac{n}{d}\right\rfloor.
\]
The hypothesis $n\ge 27$ ensures that every element of $E$ lies in $\{1,\dots,n\}$. The set $E$ is disjoint from the primes, since all its elements are composite. Moreover every summand $\Lambda(d)\lfloor n/d\rfloor$ is nonnegative. Hence the sum over the union of the primes $\le n$ and the set $E$ is at most the full sum over $1\le d\le n$. Adding the bounds of Theorem 10 and Theorem 9 then gives the stated inequality.

<!-- lean: PI.PrimeLogOverPWork.S_le_large -->
**Theorem 12 (Large-$n$ upper bound for the prime harmonic logarithmic sum).** For every natural number $n\ge 64$,
\[
S(n)\le \log n.
\]

Assume $n\ge 64$. Then $n\ge 27$, so Theorem 11 applies. The proof also uses the elementary Chebyshev estimate
\[
\theta(n)\le 2n\log 2,
\]
obtained by bounding the product of primes up to $n$ by $4^n$, together with the Stirling-type upper estimate for $\log(n!)$ valid for all $n\ge 1$,
\[
\log(n!)\le n\log n - n + 1 + \frac{1}{2}\log n,
\]
and the following elementary numerical estimates:
\[
0.6931471803<\log 2<0.6931471808,
\]
\[
\frac{19}{12}\log 2\le \log 3,
\qquad
\frac{51}{22}\log 2\le \log 5,
\]
and, for $n\ge 64$,
\[
\log n\le \frac n{64}-1+6\log 2,
\]
which follows from $\log x\le x-1$ applied to $x=n/64$ and from $\log 64=6\log 2$. Combining these inequalities with the lower bound of Theorem 11 and the upper estimate $\log(n!)\le n\log n - n + 1 + \frac{1}{2}\log n$ yields, by linear arithmetic for $n\ge 64$,
\[
nS(n)\le n\log n.
\]
Since $n>0$, dividing by $n$ yields $S(n)\le \log n$.
