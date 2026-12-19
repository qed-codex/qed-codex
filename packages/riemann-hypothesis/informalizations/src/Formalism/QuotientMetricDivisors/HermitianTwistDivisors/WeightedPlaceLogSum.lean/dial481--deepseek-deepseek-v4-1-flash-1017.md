---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/WeightedPlaceLogSum.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves five results. The main scalar estimate is the proposition \(\mathrm{LPrimeBound}\), proved by the theorem \(\operatorname{WeightedPlaceLogSum}\). The second main result proves the proposition \(\mathrm{PrimeLogSum}\). The module also proves a finite averaging lemma and nonnegativity of the place weight \(\operatorname{lw}\) and of the valuation \(\operatorname{vw}\) at all natural integers.

All logarithms below are real logarithms. For a number field \(K\), let \(\mathcal O_K\) be its ring of integers, and let a height-one prime \(w\) of \(\mathcal O_K\) correspond to a nonzero prime ideal \(\mathfrak p_w\subset\mathcal O_K\) with absolute norm \(N(\mathfrak p_w)=\#(\mathcal O_K/\mathfrak p_w)\). Define
\[
\operatorname{lw}(w)
=
\frac{\log N(\mathfrak p_w)}{[K:\mathbb Q]},
\]
where \([K:\mathbb Q]\) is the \(\mathbb Q\)-dimension of \(K\). For \(a\in K\), define \(\operatorname{vw}(w,a)\in\mathbb Z\) to be the exponent of \(\mathfrak p_w\) in the unique prime-ideal factorization of the principal fractional ideal \(a\mathcal O_K\) when \(a\neq 0\), and set \(\operatorname{vw}(w,0)=0\).

The proposition \(\mathrm{PrimeLogSum}\) asserts that for every real \(Y\ge 1\) and every finite set \(S\) of natural numbers such that each \(p\in S\) is prime and \(p\le Y\),
\[
\sum_{p\in S}\frac{\log p}{p}\le \log Y+\log 4.
\]

The proposition \(\mathrm{LPrimeBound}\) asserts the following. For all real numbers
\[
x,\ell,\beta,\alpha,\rho,\Lambda,\gamma,\eta,\Lambda',C_\gamma,C_\eta,
\]
if
\[
1\le x,\quad 0\le \ell,\quad \beta=e^\ell,\quad \alpha=x\beta,\quad
1\le \rho,\quad \Lambda=\log(\alpha\rho),
\]
\[
0<\gamma,\quad \log\gamma\le C_\gamma\ell,\quad
0<\eta,\quad \log\eta\le C_\eta\log x,
\]
\[
0\le C_\gamma,\quad 0\le C_\eta,\quad
\Lambda'=\log(((\beta\rho)\gamma)\eta),
\]
then
\[
\Lambda'\le ((1+C_\gamma)+C_\eta)\Lambda
\qquad\text{and}\qquad
\ell\le \Lambda.
\]

<!-- lean: Formalism.DivisionValues.place_log_sum.mean_le -->
**Lemma 1 (Finite average bound).** Let \(X\) be a finite nonempty set, let \(f:X\to\mathbb R\), and let \(M\in\mathbb R\). If \(f(x)\le M\) for every \(x\in X\), then
\[
\frac{\sum_{x\in X} f(x)}{|X|}\le M.
\]

Proof. Since \(X\) is nonempty, \(|X|>0\). Multiplying the desired inequality by the positive number \(|X|\) reduces it to
\[
\sum_{x\in X} f(x)\le M|X|.
\]
This follows termwise from \(f(x)\le M\), because \(\sum_{x\in X} M=M|X|\).

<!-- lean: Formalism.DivisionValues.WeightedPlaceLogSum -->
**Theorem 2 (Weighted logarithmic bound for a product of parameters).** The proposition \(\mathrm{LPrimeBound}\) holds.

Proof. Assume the hypotheses listed in the definition of \(\mathrm{LPrimeBound}\). From \(1\le x\) and \(1\le \rho\) we get \(x>0\), \(\rho>0\), \(\log x\ge0\), and \(\log\rho\ge0\). From \(\beta=e^\ell\) we get \(\beta>0\) and \(\log\beta=\ell\). Hence
\[
\Lambda=\log(\alpha\rho)=\log x+\ell+\log\rho,
\]
and, using \(0<\gamma\) and \(0<\eta\),
\[
\Lambda'=\log(((\beta\rho)\gamma)\eta)
=\ell+\log\rho+\log\gamma+\log\eta.
\]
The inequality \(\ell\le\Lambda\) follows immediately from \(\log x\ge0\) and \(\log\rho\ge0\).

For the first inequality, subtract \(\Lambda'\) from \(((1+C_\gamma)+C_\eta)\Lambda\). Using the two displayed identities, this difference equals
\[
\log x+(C_\gamma\ell-\log\gamma)+C_\gamma\log x+C_\gamma\log\rho
+(C_\eta\log x-\log\eta)+C_\eta\ell+C_\eta\log\rho.
\]
The hypotheses \(\log\gamma\le C_\gamma\ell\) and \(\log\eta\le C_\eta\log x\), together with \(C_\gamma\ge0\), \(C_\eta\ge0\), \(\ell\ge0\), \(\log x\ge0\), and \(\log\rho\ge0\), show that every term is nonnegative: \(C_\gamma\ell-\log\gamma\ge0\) and \(C_\eta\log x-\log\eta\ge0\), and all other summands are nonnegative. Therefore
\[
\Lambda'\le ((1+C_\gamma)+C_\eta)\Lambda.
\]
This proves \(\mathrm{LPrimeBound}\).

<!-- lean: Formalism.DivisionValues.prime_log_sum_bound -->
**Theorem 3 (Bound for the sum of logarithms of primes divided by the primes).** The proposition \(\mathrm{PrimeLogSum}\) holds.

Proof. Let \(Y\ge1\), and let \(S\) be a finite set of natural numbers such that each \(p\in S\) is prime and \(p\le Y\). Put \(N=\lfloor Y\rfloor\), and for each natural number \(m\) let \(\mathcal P_{\le m}=\{p\in\mathbb N : p\text{ is prime and } p\le m\}\). Since \(Y\ge1\), we have \(N\ge1\). For \(p\in S\), primality and \(p\le Y\) imply \(p\le N\), so \(p\in\mathcal P_{\le N}\) and hence \(S\subseteq\mathcal P_{\le N}\). For every \(p\in\mathcal P_{\le N}\), \(p\) is prime, so \(p>0\) and \(\log p\ge0\); therefore the summand \(\log p/p\) is nonnegative. Hence
\[
\sum_{p\in S}\frac{\log p}{p}
\le
\sum_{p\in\mathcal P_{\le N}}\frac{\log p}{p}.
\]
By the prime-sum bound for natural numbers \(m\ge1\),
\[
\sum_{p\in\mathcal P_{\le m}}\frac{\log p}{p}
\le
\log m+\log 4.
\]
Applying this estimate to \(N\) gives
\[
\sum_{p\in\mathcal P_{\le N}}\frac{\log p}{p}
\le
\log N+\log 4.
\]
Thus our sum is at most \(\log N+\log4\). Since \(N\le Y\) and \(N>0\), monotonicity of the logarithm gives \(\log N\le\log Y\). Therefore
\[
\sum_{p\in S}\frac{\log p}{p}\le \log Y+\log4,
\]
as required.

<!-- lean: Formalism.DivisionValues.place_log_sum.lw_nonneg -->
**Lemma 4 (Nonnegativity of the place logarithmic weight).** For every number field \(K\) and every height-one prime \(w\) of \(\mathcal O_K\),
\[
0\le \operatorname{lw}(w).
\]

Proof. The numerator \(\log N(\mathfrak p_w)\) is nonnegative because \(N(\mathfrak p_w)\) is a positive natural number and the real logarithm is nonnegative on positive natural numbers. The denominator \([K:\mathbb Q]\) is a positive natural number regarded as a real number, hence is positive. Therefore the quotient \(\operatorname{lw}(w)\) is nonnegative.

<!-- lean: Formalism.DivisionValues.place_log_sum.vw_nat_nonneg -->
**Lemma 5 (Nonnegativity of valuations of natural integers).** For every number field \(K\), every height-one prime \(w\) of \(\mathcal O_K\), and every \(n\in\mathbb N\),
\[
0\le \operatorname{vw}(w,n),
\]
where \(n\) is viewed as an element of \(K\).

Proof. Let \(n\in\mathbb N\). The natural number \(n\), viewed in \(K\), equals the image in \(K\) of the element \(n\in\mathcal O_K\). Consequently, the principal fractional ideal \(n\mathcal O_K\) is the integral ideal \((n)\) of \(\mathcal O_K\) viewed as a fractional ideal. Since the \(\mathfrak p_w\)-adic valuation of any integral ideal is nonnegative (with the convention \(\operatorname{vw}(w,0)=0\)), it follows that \(\operatorname{vw}(w,n)\ge0\).
