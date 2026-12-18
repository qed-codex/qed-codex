---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/ErrSum.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves an error-sum estimate over finite sets of primes. The main result, Theorem 1, bounds a weighted sum of local error terms over an arbitrary finite set of primes by an explicit linear combination of the parameters. The central idea is to discard primes above \(Y\), expand the error term on the remaining primes, and apply five prime-sum estimates together with the nonnegativity of the coefficients \(A_1\), \(A_2\), and \(k_w\).

Fix real parameters \(Y,X_2,A_1,A_2,k_w,T,C_{\mathrm{th}},C_{\mathrm{add}}\) and functions \(\theta,\alpha:\mathbb N\to\mathbb R\). For a natural number \(p\), identified with its real image, define the error term \(E(p)\) by
$$
E(p)=2\left(\frac{A_1}{p}+k_w\theta(p)+T\alpha(p)+\mathbf{1}_{X_2<p}\frac{A_2}{p^2}\right)+2
\quad\text{for }p\le Y,
$$
and \(E(p)=0\) for \(p>Y\), where \(\mathbf{1}_{X_2<p}\) equals \(1\) if \(X_2<p\) and \(0\) otherwise. The logarithm is the natural logarithm.

The prime-sum condition is the conjunction of the following five estimates, required for every finite set \(S\) of primes:
$$
\begin{aligned}
&\text{(i)}\quad \sum_{p\in S}\frac{\log p}{p}\le \log Y
&&\text{whenever }p\le Y\text{ for all }p\in S,\\
&\text{(ii)}\quad \sum_{p\in S}\log p\le 1.02\,Y
&&\text{whenever }p\le Y\text{ for all }p\in S,\\
&\text{(iii)}\quad \sum_{p\in S}\frac{\log p}{p^2}\le \frac{2.04}{X_2}
&&\text{whenever }X_2<p\text{ for all }p\in S,\\
&\text{(iv)}\quad \sum_{p\in S}\theta(p)\log p\le C_{\mathrm{th}},\\
&\text{(v)}\quad T\sum_{p\in S}\alpha(p)\log p\le C_{\mathrm{add}}.
\end{aligned}
$$

<!-- lean: Formalism.EigenvalueLevelCeiling.error_sum_good_places -->
**Theorem 1 (Error sum over finite sets of primes).** Let \(P\) be a finite set of primes. Let \(Y,X_2,A_1,A_2,k_w,T,C_{\mathrm{th}},C_{\mathrm{add}}\) be real numbers and let \(\theta,\alpha:\mathbb N\to\mathbb R\). Assume
$$
Y>1,\quad X_2>0,\quad A_1\ge 0,\quad A_2\ge 0,\quad k_w\ge 0,\quad T\ge 0,
$$
and assume \(\theta(p)\ge 0\) and \(\alpha(p)\ge 0\) for every natural number \(p\). If the prime-sum condition holds, then
$$
\sum_{p\in P}(\log p)\,E(p)
\le
2\left(
A_1\log Y+k_wC_{\mathrm{th}}+C_{\mathrm{add}}
+\frac{2.04\,A_2}{X_2}+1.02\,Y
\right).
$$

*Proof.* Let
$$
R=\{p\in P:p\le Y\}.
$$
Since \(E(p)=0\) for \(p>Y\), the sum over \(P\) equals the sum over \(R\). For \(p\in R\), expanding \(E(p)\) and separating terms gives
$$
\sum_{p\in P}(\log p)E(p)
=
2\Big(
A_1\sum_{p\in R}\frac{\log p}{p}
+k_w\sum_{p\in R}\theta(p)\log p
+T\sum_{p\in R}\alpha(p)\log p
+A_2\sum_{p\in R'}\frac{\log p}{p^2}
+\sum_{p\in R}\log p
\Big),
$$
where
$$
R'=\{p\in R:X_2<p\}.
$$

The prime-sum condition applies as follows. Since every \(p\in R\) is prime and satisfies \(p\le Y\), estimate (i) gives
$$
\sum_{p\in R}\frac{\log p}{p}\le \log Y,
$$
and estimate (ii) gives
$$
\sum_{p\in R}\log p\le 1.02\,Y.
$$
Since every \(p\in R'\) is prime and satisfies \(X_2<p\), estimate (iii) gives
$$
\sum_{p\in R'}\frac{\log p}{p^2}\le \frac{2.04}{X_2}.
$$
Because \(R\) is a finite set of primes, estimate (iv) gives
$$
\sum_{p\in R}\theta(p)\log p\le C_{\mathrm{th}},
$$
and estimate (v) gives
$$
T\sum_{p\in R}\alpha(p)\log p\le C_{\mathrm{add}}.
$$

Using \(A_1\ge 0\), \(k_w\ge 0\), and \(A_2\ge 0\), multiply estimate (i) by \(A_1\), estimate (iv) by \(k_w\), and estimate (iii) by \(A_2\). Adding the resulting inequalities for (i), (iv), and (iii), together with (ii) and (v), yields
$$
A_1\sum_{p\in R}\frac{\log p}{p}
+k_w\sum_{p\in R}\theta(p)\log p
+T\sum_{p\in R}\alpha(p)\log p
+A_2\sum_{p\in R'}\frac{\log p}{p^2}
+\sum_{p\in R}\log p
\le
A_1\log Y+k_wC_{\mathrm{th}}+C_{\mathrm{add}}
+\frac{2.04\,A_2}{X_2}+1.02\,Y,
$$
where \(A_2(2.04/X_2)=2.04\,A_2/X_2\). Multiplying by \(2\) gives
$$
\sum_{p\in P}(\log p)E(p)
\le
2\left(
A_1\log Y+k_wC_{\mathrm{th}}+C_{\mathrm{add}}
+\frac{2.04\,A_2}{X_2}+1.02\,Y
\right).
$$
This proves the theorem. \(\square\)
