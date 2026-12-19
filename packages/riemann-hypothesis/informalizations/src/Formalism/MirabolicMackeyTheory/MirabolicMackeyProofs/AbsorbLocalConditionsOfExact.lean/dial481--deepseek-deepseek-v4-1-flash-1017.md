---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/AbsorbLocalConditionsOfExact.lean"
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

We establish five results in the analytic bookkeeping used for eigenvalue level ceilings. The central mechanism is to split an error sum over height-one primes into a bad part, controlled by a prescribed function on a finite set of rational primes, and a good part, controlled by an explicit error function. A place-sum estimate converts the sum over places into a sum over residue characteristics; a ramification-basic estimate supplies primality and lower bounds for ramification indices; the good part is bounded by the error-sum condition, which is itself proved from three finite prime-sum bounds. The final result absorbs all local hypotheses into a single linear inequality.

The main statements are: the three prime-sum bounds; the error-sum condition over good places; the derivation of the on-sum condition from the place-sum, ramification-basic, and error-sum conditions; the on-sum condition itself; and the absorption of local conditions.

## Prime-sum bounds

<!-- lean: Formalism.EigenvalueLevelCeiling.primeBoundsExact -->
**Theorem 1 (Prime-sum bounds).** Let \(Y,X_2\in\mathbb R\) satisfy \(1<Y\) and \(0<X_2\). Then:

1. For every finite set \(Q\) of natural numbers such that every \(p\in Q\) is prime and \(p\le Y\),
\[
\sum_{p\in Q}\frac{\log p}{p}\le \log Y.
\]

2. For every finite set \(Q\) of natural numbers such that every \(p\in Q\) is prime and \(p\le Y\),
\[
\sum_{p\in Q}\log p\le (\log 4)Y.
\]

3. For every finite set \(Q\) of natural numbers such that every \(p\in Q\) is prime and \(X_2<p\),
\[
\sum_{p\in Q}\frac{\log p}{p^2}\le \frac{2.04}{X_2}.
\]

The proof consists of applying the three corresponding finite prime-sum estimates: the upper bound for \(\sum_{p\le Y}(\log p)/p\), Chebyshev's estimate \(\sum_{p\le Y}\log p\le(\log 4)Y\), and the tail bound for \(\sum_{p>X_2}(\log p)/p^2\). The assumptions \(1<Y\) and \(0<X_2\) are exactly the positivity hypotheses required by those estimates.

## Error sums over good places

For a finite set \(P\) of primes, real parameters \(Y,X_2,A_1,A_2,\kappa,T,C_{\mathrm{th}},C_{\mathrm{add}}\), and functions \(\theta,\eta:\mathbb N\to\mathbb R\), the depth-sum bounds are the following two assertions:
\[
\sum_{p\in Q}\theta(p)\log p\le C_{\mathrm{th}},
\qquad
T\sum_{p\in Q}\eta(p)\log p\le C_{\mathrm{add}},
\]
for every finite set \(Q\) of primes.

Define the error function
\[
\mathcal E_{Y,X_2,A_1,A_2,\kappa,T,\theta,\eta}(p)
=
\begin{cases}
\displaystyle
2\left(\frac{A_1}{p}+\kappa\theta(p)+T\eta(p)
+\mathbf 1_{X_2<p}\frac{A_2}{p^2}\right)+2,
& p\le Y,\\[1.2em]
0,& p>Y,
\end{cases}
\]
where \(p\) is regarded as a real number in the comparisons and in the denominators.

The error-sum condition asserts that whenever \(P\) is a finite set of primes and
\[
1<Y,\quad 0<X_2,\quad A_1,A_2,\kappa,T\ge0,
\]
and \(\theta,\eta\ge0\) satisfy the depth-sum bounds, one has
\[
\sum_{p\in P}\log p\,\mathcal E_{Y,X_2,A_1,A_2,\kappa,T,\theta,\eta}(p)
\le
2\left(
A_1\log Y+\kappa C_{\mathrm{th}}+C_{\mathrm{add}}
+\frac{2.04A_2}{X_2}+(\log4)Y
\right).
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.error_sum_good_places_exact -->
**Theorem 2 (Error sum over good places).** The error-sum condition holds.

Indeed, fix a finite set \(P\) of primes and parameters satisfying the hypotheses. Since \(\mathcal E(p)=0\) for \(p>Y\), only primes \(p\le Y\) contribute. Expanding the definition gives
\[
\begin{aligned}
\sum_{p\in P}\log p\,\mathcal E(p)
&=
2A_1\sum_{\substack{p\in P\\p\le Y}}\frac{\log p}{p}
+2\kappa\sum_{\substack{p\in P\\p\le Y}}\theta(p)\log p\\
&\quad
+2T\sum_{\substack{p\in P\\p\le Y}}\eta(p)\log p
+2A_2\sum_{\substack{p\in P\\X_2<p\le Y}}\frac{\log p}{p^2}\\
&\quad
+2\sum_{\substack{p\in P\\p\le Y}}\log p.
\end{aligned}
\]
By Theorem 1, the first sum is at most \(\log Y\), the fourth is at most \(2.04/X_2\), and the last is at most \((\log4)Y\). By the depth-sum bounds, \(\sum_{p\in P,\,p\le Y}\theta(p)\log p\le C_{\mathrm{th}}\) and \(T\sum_{p\in P,\,p\le Y}\eta(p)\log p\le C_{\mathrm{add}}\). Multiplying the first, second, and fourth inequalities by the nonnegative coefficients \(2A_1\), \(2\kappa\), and \(2A_2\) respectively, multiplying the third and fifth by \(2\), and adding yields the asserted bound. The nonnegativity of \(A_1,A_2,\kappa\) is used here to preserve the inequalities after multiplication.

## Place sums, ramification-basic estimates, and on-sum estimates

Let \(K\) be a number field with a star-ring structure, let \(\mathcal O_K\) be its ring of integers, and let \(\mathcal H_K\) be the set of height-one primes of \(\mathcal O_K\), i.e. the nonzero prime ideals. For \(w\in\mathcal H_K\), let \(\pi(w)\) be the characteristic of the residue field \(\mathcal O_K/w\). Let \(N(w)\) be the absolute norm of the ideal \(w\), and set
\[
l(w)=\frac{\log N(w)}{[K:\mathbb Q]}.
\]
Let \(v_w\) be the exponent of \(w\) in the principal fractional ideal generated by a nonzero element. Define
\[
r(w)=v_w(\pi(w)),
\]
so that \(r(w)\) is the ramification index of the rational prime \(\pi(w)\) at \(w\). Let \(\sigma\) be the automorphism of \(\mathcal O_K\) induced by the star-ring automorphism, and write \(\overline w=\sigma(w)\). Finally set
\[
\ell(w)=\frac{\pi(w)}{\sqrt{r(w)}}.
\]

The place-sum condition asserts that for every such \(K\), every finite set \(S\subseteq\mathcal H_K\), and every function \(F:\mathbb N\to\mathbb R\) with \(F\ge0\),
\[
\sum_{w\in S} l(w)\,r(w)\,F(\pi(w))
\le
\sum_{p\in \pi(S)}\log p\,F(p),
\]
where \(\pi(S)=\{\pi(w):w\in S\}\).

The ramification-basic condition asserts that for every such \(K\) and every \(w\in\mathcal H_K\), the number \(\pi(w)\) is prime, \(r(w)\ge1\), and
\[
\pi(\overline w)=\pi(w),\qquad
r(\overline w)=r(w),\qquad
\frac{2}{\ell(w)^2}
=
r(w)\frac{2}{\pi(w)^2}.
\]

The on-sum condition asserts the following. Let \(K\) be a number field with a star-ring structure, let \(S\subseteq\mathcal H_K\) be finite, let \(B\subseteq\mathbb N\) be finite, and let \(\beta:\mathbb N\to\mathbb R\) satisfy \(\beta\ge0\). Let
\[
1<Y,\quad 0<X_2,\quad A_1,A_2,\kappa,T\ge0,
\]
and let \(\theta,\eta\ge0\) satisfy the depth-sum bounds. If \(\varepsilon\) is a real-valued function on \(\mathcal H_K\) such that for every \(w\in S\),
\[
\varepsilon(w)\le
\begin{cases}
\beta(\pi(w)),& \pi(w)\in B,\\
\mathcal E_{Y,X_2,A_1,A_2,\kappa,T,\theta,\eta}(\pi(w)),& \pi(w)\notin B,
\end{cases}
\]
then
\[
\sum_{w\in S} l(w)\,r(w)\,\varepsilon(w)
\le
2\left(
A_1\log Y+\kappa C_{\mathrm{th}}+C_{\mathrm{add}}
+\frac{2.04A_2}{X_2}+(\log4)Y
\right)
+
\sum_{p\in B}\log p\,\beta(p).
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.onSumExact_of -->
**Theorem 3 (From place and error estimates to the on-sum estimate).** If the place-sum condition, the ramification-basic condition, and the error-sum condition all hold, then the on-sum condition holds.

Fix the data in the on-sum condition and define
\[
F(p)=
\begin{cases}
\beta(p),& p\in B,\\
\mathcal E_{Y,X_2,A_1,A_2,\kappa,T,\theta,\eta}(p),& p\notin B.
\end{cases}
\]
The function \(F\) is nonnegative: \(\beta\ge0\) by hypothesis, and \(\mathcal E\ge0\) because \(A_1,A_2,\kappa,T,\theta,\eta\) are nonnegative and \(p\ge0\). For \(w\in S\), the quantity \(l(w)\) is nonnegative because \(N(w)\ge1\) and \([K:\mathbb Q]>0\), and \(r(w)\ge1\) by the ramification-basic condition. Since \(\varepsilon(w)\le F(\pi(w))\), we obtain
\[
\sum_{w\in S}l(w)r(w)\varepsilon(w)
\le
\sum_{w\in S}l(w)r(w)F(\pi(w)).
\]
The place-sum condition applied to \(F\) gives
\[
\sum_{w\in S}l(w)r(w)F(\pi(w))
\le
\sum_{p\in\pi(S)}\log p\,F(p).
\]
Split the right-hand sum over \(\pi(S)\) into the part with \(p\in B\) and the part with \(p\notin B\). The bad part is at most
\[
\sum_{p\in B}\log p\,\beta(p),
\]
because \(\pi(S)\cap B\subseteq B\), \(\beta\ge0\), and \(\log p\ge0\). The good part is bounded by the error-sum condition applied to the finite set of primes \(\pi(S)\setminus B\); this uses \(1<Y\), \(0<X_2\), the nonnegativity hypotheses, and the depth-sum bounds. The primality of the elements of \(\pi(S)\setminus B\) is supplied by the ramification-basic condition. Adding the two estimates gives the on-sum bound.

<!-- lean: Formalism.EigenvalueLevelCeiling.local_sum_exact -->
**Theorem 4 (Local on-sum estimate).** The on-sum condition holds.

Both the place-sum condition and the ramification-basic condition hold unconditionally for every number field \(K\) with a star-ring structure. Applying Theorem 3 to these two estimates and to the error-sum condition of Theorem 2 yields the on-sum condition.

## Absorption of local conditions

The absorption condition asserts the following. For all real numbers
\[
C,C_b,L,x,f,m,b,k,\omega,\Xi,Y,X_2,D
\]
satisfying
\[
\begin{gathered}
1\le C,\quad 0\le C_b,\quad 1\le L,\quad L\le x,\quad 1\le f,\quad 1\le m,\quad 0<b,\quad 1\le k,\\
\log k\le L,\quad 0\le\omega,\quad \omega\le2fb,\quad 0\le\Xi,\quad k\Xi L\le mb,\\
1<Y,\quad \log Y\le2L,\quad Y\le mb,\quad k\le X_2,\quad D\le C_b f m b L,
\end{gathered}
\]
one has
\[
\begin{aligned}
&2\Big(
C\big((\log k)m\omega+f k\Xi\big)\log Y
+C k\omega\frac{C}{k}
+C m b
+\frac{2.04Ck\omega}{X_2}
+(\log4)Y
\Big)
+D+12fmb\\
&\qquad\qquad\le
\big(4C^2+25C+C_b+12\big)x\,fmbL.
\end{aligned}
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.absorb_local_conditions_exact -->
**Theorem 5 (Absorption of local conditions).** The absorption condition holds.

Fix the data satisfying the hypotheses. Let
\[
M=
2\Big(
C\big((\log k)m\omega+f k\Xi\big)\log Y
+C k\omega\frac{C}{k}
+C m b
+\frac{2.04Ck\omega}{X_2}
+(\log4)Y
\Big)
+12fmb.
\]
A preliminary estimate, using \(1\le C\), \(1\le f\), \(1\le m\), \(0<b\), \(1\le k\), \(0\le\omega\), \(\omega\le2fb\), \(0\le\Xi\), \(k\Xi L\le mb\), \(1<Y\), \(\log Y\le2L\), \(Y\le mb\), \(k\le X_2\), and the numerical bound \(\log4<1.3863\), gives
\[
M\le 4CL\big((\log k)m\omega\big)+\big(4C^2+17C+12\big)fmb.
\]
Using \(\log k\le L\), \(\omega\le2fb\), and \(L\le x\), we obtain
\[
4CL\big((\log k)m\omega\big)\le 8C x f m b L.
\]
Since \(xL\ge1\) and \(fmb\ge0\),
\[
\big(4C^2+17C+12\big)fmb
\le
\big(4C^2+17C+12\big)x f m b L.
\]
Finally, \(D\le C_b f m b L\) and \(x\ge1\) give
\[
D\le C_b x f m b L.
\]
Adding these three inequalities yields
\[
M+D\le \big(4C^2+25C+C_b+12\big)x f m b L,
\]
which is precisely the absorption inequality.
