---
module: "src/Formalism/MirabolicMackeyTheory/ErrSumGoodExact.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We formulate, without proof, four propositions combining a depth-sum condition on prime-weighted sums with an explicit error term: first to bound a finite sum over primes, then to bound a finite sum over height-one primes of a number field allowing an exceptional set of residue characteristics, and finally two purely real-variable inequalities that absorb lower-order terms and isolate the leading term.

All logarithms are natural logarithms. For real numbers \(t,c_\theta,c_\alpha\) and functions \(\theta,\alpha:\mathbb N\to\mathbb R\), the depth-sum condition
\[
D(t,c_\theta,c_\alpha,\theta,\alpha)
\]
means that
\[
\sum_{r\in R}\theta(r)\log r\le c_\theta
\qquad\text{and}\qquad
t\sum_{r\in R}\alpha(r)\log r\le c_\alpha
\]
for every finite set \(R\) of primes.

For real numbers \(y,x,a_1,a_2,k,t\) and functions \(\theta,\alpha:\mathbb N\to\mathbb R\), define the error term
\[
E_{y,x,a_1,a_2,k,t,\theta,\alpha}(n)=
\begin{cases}
2\left(\dfrac{a_1}{n}+k\theta(n)+t\alpha(n)+
\begin{cases}
\dfrac{a_2}{n^2},& x<n,\\[1ex]
0,& x\ge n,
\end{cases}\right)+2,& n\le y,\\[2ex]
0,& n>y,
\end{cases}
\]
where \(n\) in denominators is identified with its real image.

For a number field \(K\) and a height-one prime \(w\) of its ring of integers \(\mathcal O_K\), let \(p(w)\) be the characteristic of the residue field \(\mathcal O_K/w\). Let \(N(w)\) be the absolute norm of the prime ideal corresponding to \(w\), and set
\[
\ell(w)=\frac{\log N(w)}{[K:\mathbb Q]}.
\]
For \(a\in K^\times\), let \(v_w(a)\) be the valuation of the principal fractional ideal \(a\mathcal O_K\) at \(w\). Set
\[
\rho(w)=v_w(p(w)),
\]
viewing \(p(w)\) as an element of \(K\); in sums below \(\rho(w)\) is regarded as a real number.

<!-- lean: Formalism.EigenvalueLevelCeiling.ErrSumGoodExact -->
**Proposition 1 (Finite prime-sum error bound).** Let \(Q\) be a finite set of primes. Let \(y,x,a_1,a_2,k,t,c_\theta,c_\alpha\) be real numbers and let \(\theta,\alpha:\mathbb N\to\mathbb R\). Assume
\[
1<y,\quad 0<x,\quad 0\le a_1,\quad 0\le a_2,\quad 0\le k,\quad 0\le t,
\]
assume \(\theta(n)\ge0\) and \(\alpha(n)\ge0\) for all \(n\), and assume
\[
D(t,c_\theta,c_\alpha,\theta,\alpha).
\]
Then
\[
\sum_{q\in Q}(\log q)\,
E_{y,x,a_1,a_2,k,t,\theta,\alpha}(q)
\le
2\left(
a_1\log y
+kc_\theta
+c_\alpha
+\frac{2.04\,a_2}{x}
+(\log 4)y
\right).
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.OnSumExact -->
**Proposition 2 (Number-field sum bound with exceptional characteristics).** Let \(K\) be a number field equipped with a star-ring structure. Let \(S\) be a finite set of height-one primes of \(\mathcal O_K\). Let \(B\) be a finite set of natural numbers, and let \(\beta:\mathbb N\to\mathbb R\) satisfy \(\beta(n)\ge0\) for all \(n\). Let
\[
y,x,a_1,a_2,k,t,c_\theta,c_\alpha
\]
be real numbers, and let \(\theta,\alpha:\mathbb N\to\mathbb R\). Assume
\[
1<y,\quad 0<x,\quad 0\le a_1,\quad 0\le a_2,\quad 0\le k,\quad 0\le t,
\]
assume \(\theta(n)\ge0\) and \(\alpha(n)\ge0\) for all \(n\), and assume
\[
D(t,c_\theta,c_\alpha,\theta,\alpha).
\]
Let \(\varepsilon\) be a real-valued function on the height-one primes of \(\mathcal O_K\). Suppose that for every \(w\in S\),
\[
\varepsilon(w)\le
\begin{cases}
\beta(p(w)),& p(w)\in B,\\[1ex]
E_{y,x,a_1,a_2,k,t,\theta,\alpha}(p(w)),& p(w)\notin B.
\end{cases}
\]
Then
\[
\sum_{w\in S}\ell(w)\bigl(\rho(w)\varepsilon(w)\bigr)
\le
2\left(
a_1\log y
+kc_\theta
+c_\alpha
+\frac{2.04\,a_2}{x}
+(\log 4)y
\right)
+
\sum_{n\in B}(\log n)\beta(n).
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.AbsorbOnExact -->
**Proposition 3 (Absorption of the bad term).** Let
\[
C,C_b,L,x_e,f,m,b,k,w_s,S_e,Y,X,\mathrm{bad}
\]
be real numbers. Assume
\[
1\le C,\quad 0\le C_b,\quad 1\le L,\quad L\le x_e,\quad 1\le f,\quad 1\le m,\quad 0<b,
\]
\[
1\le k,\quad \log k\le L,\quad 0\le w_s,\quad w_s\le 2fb,\quad 0\le S_e,
\]
\[
kS_eL\le mb,\quad 1<Y,\quad \log Y\le 2L,\quad Y\le mb,\quad k\le X,
\]
and
\[
\mathrm{bad}\le C_b(fmbL).
\]
Then
\[
\begin{aligned}
&2\Bigl(
C(\log k\,mw_s+fkS_e)\log Y
+Ckw_s(C/k)
+C(mb) \\
&\qquad\qquad
+\frac{2.04(Ckw_s)}{X}
+(\log 4)Y
\Bigr)
+\mathrm{bad}+12(fmb) \\
&\le
(4C^2+25C+C_b+12)\,x_e(fmbL).
\end{aligned}
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.LeadExact -->
**Proposition 4 (Leading-term inequality).** Let
\[
C,L,f,m,b,k,w_s,S_e,Y,X
\]
be real numbers. Assume
\[
1\le C,\quad 1\le f,\quad 1\le m,\quad 0<b,\quad 1\le k,\quad 0\le w_s,
\]
\[
w_s\le 2fb,\quad 0\le S_e,\quad kS_eL\le mb,\quad 1<Y,
\]
\[
\log Y\le 2L,\quad Y\le mb,\quad k\le X.
\]
Then
\[
\begin{aligned}
&2\Bigl(
C(\log k\,mw_s+fkS_e)\log Y
+Ckw_s(C/k)
+C(mb) \\
&\qquad\qquad
+\frac{2.04(Ckw_s)}{X}
+(\log 4)Y
\Bigr) \\
&\le
4CL(\log k)mw_s
+(4C^2+17C)(fmb).
\end{aligned}
\]
