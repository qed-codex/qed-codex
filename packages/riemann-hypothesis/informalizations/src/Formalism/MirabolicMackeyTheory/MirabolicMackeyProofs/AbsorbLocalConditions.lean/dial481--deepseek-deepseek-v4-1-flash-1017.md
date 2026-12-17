---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/AbsorbLocalConditions.lean"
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

The module establishes four results. The main structural theorem derives the place-sum error estimate `OnSum` from three global assumptions: a place-to-prime sum comparison `PlaceSum`, basic ramification data `RamBasic`, and a prime-sum error estimate `ErrSumGood`. The central idea is to dominate a weighted sum over height-one places by a sum over rational primes, split those primes into a “bad” finite set and its complement, estimate the bad part by an arbitrary nonnegative error function, and estimate the good part by `ErrSumGood`.

The second main result proves the purely real inequality `AbsorbOn`, which absorbs all local positivity and size conditions into a single displayed bound by estimating every term against the common nonnegative quantity \(x_e f m b_0 L\). The module also proves nonnegativity of the auxiliary error term \(E\) and records the elementary congruence property of the integer-valued ramification weight under equality of height-one spectra.

All logarithms below are natural logarithms. The source uses totalized real operations, so a logarithm or quotient at zero is read as zero when it occurs.

## Definitions and notation

Let \(K\) be a number field with a star-ring structure, and let \(w\) range over height-one spectra of the ring of integers \(\mathcal O_K\). We use the following place invariants:
- `plc` sends \(w\) to the residue characteristic \(\operatorname{char}(\mathcal O_K / w) \in \mathbb N\);
- `ramw`, written \(r(w)\), is the integer-valued ramification index \(v_w(\texttt{plc}(w))\), where \(v_w(a)\) is the normalized \(w\)-adic valuation (the multiplicity of \(w\) in the principal fractional ideal \((a)\)); we identify \(r(w)\) with its real image whenever it appears in a real sum;
- `ellw` is \(\texttt{ellw}(w) = \texttt{plc}(w) / \sqrt{r(w)} \in \mathbb R\);
- `conjPl` sends \(w\) to the image of its prime ideal under the star-ring automorphism of \(\mathcal O_K\);
- `lw` is the normalized log-norm weight \(\texttt{lw}(w) = \log(\mathrm{N}(w)) / [K:\mathbb Q] \in \mathbb R\).

For real parameters \(Y,X_2,A_1,A_2,k_w,T\) and functions \(\theta,\alpha:\mathbb N\to\mathbb R\), define the error term
\[
E(p)=
\begin{cases}
2\left(\dfrac{A_1}{p}+k_w\theta(p)+T\alpha(p)+
\mathbf 1_{X_2<p}\dfrac{A_2}{p^2}\right)+2, & p\le Y,\\[1.2ex]
0, & p>Y,
\end{cases}
\]
where \(p\) is identified with its real cast and \(\mathbf 1_{X_2<p}\) is the indicator of \(X_2<p\).

The assumption `PlaceSum` states: for every finite set \(S\) of height-one spectra and every nonnegative function \(\Xi:\mathbb N\to\mathbb R\),
\[
\sum_{w\in S} \texttt{lw}(w)\, r(w)\, \Xi(\texttt{plc}(w))
\le
\sum_{p\in \texttt{plc}(S)} \log(p)\, \Xi(p),
\]
where \(\texttt{plc}(S)\) denotes the image of \(S\) under `plc`.

The assumption `RamBasic` states: for every \(K\) with star-ring and every height-one spectrum \(w\),
\[
\texttt{plc}(w)\text{ is prime},\qquad 1\le r(w),
\]
\[
\texttt{plc}(\texttt{conjPl}(w))=\texttt{plc}(w),\qquad
r(\texttt{conjPl}(w))=r(w),
\]
and
\[
\frac{2}{\texttt{ellw}(w)^2}
=
r(w)\frac{2}{\texttt{plc}(w)^2}.
\]

The assumption `ErrSumGood` states: for every finite set \(P\) of natural primes, all real \(Y,X_2,A_1,A_2,k_w,T,C_{\mathrm{th}},C_{\mathrm{add}}\), and all \(\theta,\alpha:\mathbb N\to\mathbb R\), if
\[
1<Y,\quad 0<X_2,\quad 0\le A_1,\quad 0\le A_2,\quad 0\le k_w,\quad 0\le T,
\]
\[
\theta(p)\ge0,\quad \alpha(p)\ge0\quad\text{for all }p,
\]
and the predicate `PrimeSums Y X2 T Cth Cadd th add` holds—meaning that for every finite set \(Q\) of rational primes,
\[
\sum_{\substack{p\in Q\\ p\le Y}} \frac{\log p}{p} \le \log Y,\qquad
\sum_{\substack{p\in Q\\ p\le Y}} \log p \le 1.02\,Y,\qquad
\sum_{\substack{p\in Q\\ p > X_2}} \frac{\log p}{p^2} \le \frac{2.04}{X_2},
\]
\[
\sum_{p\in Q} \theta(p)\log p \le C_{\mathrm{th}},\qquad
T \sum_{p\in Q} \alpha(p)\log p \le C_{\mathrm{add}},
\]
then
\[
\sum_{p\in P}\log(p)\,E(p)
\le
2\left(A_1\log Y+k_w C_{\mathrm{th}}+C_{\mathrm{add}}
+\frac{2.04A_2}{X_2}+1.02Y\right).
\]

The conclusion `OnSum` states: for every \(K\) with star-ring, every finite set \(S\) of height-one spectra, every finite set \(B\) of natural numbers, every nonnegative function \(e_b:\mathbb N\to\mathbb R\), and all parameters \(Y,X_2,A_1,A_2,k_w,T,C_{\mathrm{th}},C_{\mathrm{add}},\theta,\alpha\) satisfying the same positivity and `PrimeSums` hypotheses as in `ErrSumGood`, every function \(e\) on height-one spectra satisfying
\[
e(w)\le
\begin{cases}
e_b(\texttt{plc}(w)), & \texttt{plc}(w)\in B,\\
E(\texttt{plc}(w)), & \texttt{plc}(w)\notin B,
\end{cases}
\qquad (w\in S),
\]
obeys
\[
\sum_{w\in S}\texttt{lw}(w)\,r(w)\,e(w)
\le
2\left(A_1\log Y+k_w C_{\mathrm{th}}+C_{\mathrm{add}}
+\frac{2.04A_2}{X_2}+1.02Y\right)
+\sum_{p\in B}\log(p)\,e_b(p).
\]

Finally, `AbsorbOn` states the following real inequality. For all real
\[
C,C_b,L,x_e,f,m,b_0,\kappa,w_s,S_e,\Upsilon,\Xi_2,\beta,
\]
if
\[
1\le C,\quad 0\le C_b,\quad 1\le L,\quad L\le x_e,\quad
1\le f,\quad 1\le m,\quad 0<b_0,\quad 1\le\kappa,
\]
\[
\log\kappa\le L,\quad 0\le w_s,\quad w_s\le2fb_0,\quad
0\le S_e,\quad \kappa S_e L\le mb_0,
\]
\[
1<\Upsilon,\quad \log\Upsilon\le2L,\quad \Upsilon\le mb_0,
\quad \kappa\le\Xi_2,\quad \beta\le C_b(fmb_0L),
\]
then
\[
\begin{aligned}
&2\left(
C(\log\kappa\cdot m\cdot w_s+f\kappa S_e)\log\Upsilon
+C\kappa w_s\frac{C}{\kappa}
+C(mb_0)
+\frac{2.04(C\kappa w_s)}{\Xi_2}
+1.02\Upsilon
\right)
+\beta+12fmb_0\\
&\qquad\le
(4C^2+25C+C_b+12)\,x_e\,(fmb_0L).
\end{aligned}
\]

## Lemma 1: Nonnegativity of the error term

Assume \(0\le A_1\), \(0\le A_2\), \(0\le k_w\), \(0\le T\), and \(\theta(p)\ge0\), \(\alpha(p)\ge0\) for every \(p\). Then \(E(p)\ge0\) for every \(p\in\mathbb N\).

Indeed, if \(p>Y\), then \(E(p)=0\). If \(p\le Y\), then \(A_1/p\ge0\), \(k_w\theta(p)\ge0\), \(T\alpha(p)\ge0\), and the indicator term is either \(0\) or \(A_2/p^2\ge0\). Hence the parenthesis is nonnegative, and multiplying by \(2\) and adding \(2\) preserves nonnegativity.

## Lemma 2: Nonnegativity of the place weights

For every height-one spectrum \(w\), the imported weight \(\texttt{lw}(w)\) is nonnegative. Under `RamBasic`, also \(r(w)\ge0\). The first fact is immediate from the definition of `lw` in the ambient development, where it is a quotient of a nonnegative logarithm by a nonnegative natural cast. The second follows from the `RamBasic` inequality \(1\le r(w)\).

## Theorem 1: From `PlaceSum`, `RamBasic`, and `ErrSumGood` to `OnSum`

Assume `PlaceSum`, `RamBasic`, and `ErrSumGood`. Then `OnSum` holds.

Given the data of `OnSum`, define the nonnegative function
\[
\Xi(p)=
\begin{cases}
e_b(p), & p\in B,\\
E(p), & p\notin B.
\end{cases}
\]
It is nonnegative by the hypothesis \(e_b\ge0\) and Lemma 1. For each \(w\in S\), the assumed error bound gives
\[
e(w)\le \Xi(\texttt{plc}(w)).
\]
By Lemma 2, \(\texttt{lw}(w)\ge0\), and by `RamBasic`, \(r(w)\ge1\ge0\). Therefore
\[
\sum_{w\in S}\texttt{lw}(w)r(w)e(w)
\le
\sum_{w\in S}\texttt{lw}(w)r(w)\Xi(\texttt{plc}(w)).
\]
Applying `PlaceSum` to \(S\) and \(\Xi\) yields
\[
\sum_{w\in S}\texttt{lw}(w)r(w)\Xi(\texttt{plc}(w))
\le
\sum_{p\in\texttt{plc}(S)}\log(p)\Xi(p).
\]
Now split the prime sum over \(\texttt{plc}(S)\) into the part lying in \(B\) and the part lying outside \(B\). On the bad part, \(\Xi(p)=e_b(p)\), and since \(\log(p)\ge0\) and \(e_b\ge0\), the sum over \(\texttt{plc}(S)\cap B\) is at most the full sum \(\sum_{p\in B}\log(p)e_b(p)\). On the good part, \(\Xi(p)=E(p)\). For every \(p\in\texttt{plc}(S)\), there is \(w\in S\) with \(p=\texttt{plc}(w)\), and `RamBasic` says that \(p\) is prime. Thus \(\texttt{plc}(S)\setminus B\) is a finite set of natural primes. The hypotheses of `ErrSumGood`, including the `PrimeSums` assumption, are exactly those available in `OnSum`, so
\[
\sum_{p\in\texttt{plc}(S)\setminus B}\log(p)E(p)
\le
2\left(A_1\log Y+k_w C_{\mathrm{th}}+C_{\mathrm{add}}
+\frac{2.04A_2}{X_2}+1.02Y\right).
\]
Adding the bad and good estimates proves the `OnSum` inequality.

## Theorem 2: The absorption inequality

The assertion `AbsorbOn` holds.

Assume its hypotheses. Put
\[
Q=fmb_0L,\qquad R=x_eQ.
\]
The hypotheses \(1\le L\le x_e\), \(1\le f\), \(1\le m\), and \(0<b_0\) imply \(Q\ge0\) and \(Q\le R\). Also \(\kappa\ge1\), so \(\kappa>0\) and \(\log\kappa\ge0\); the inequality \(\kappa\le\Xi_2\) gives \(\Xi_2>0\), and \(C\ge1\) gives \(C\ge0\).

We estimate each term against \(R\). First, from \(\log\kappa\le L\) and \(w_s\le2fb_0\),
\[
\log\kappa\cdot m w_s\le 2Q.
\]
Second, from \(\kappa S_e L\le mb_0\) and \(L\ge1\),
\[
f\kappa S_e\le fmb_0.
\]
Using \(\log\Upsilon\le2L\), \(L\le x_e\), and \(x_e\ge1\), these give
\[
(\log\kappa\cdot m w_s+f\kappa S_e)\log\Upsilon\le 6R.
\]
Next, since \(\kappa>0\),
\[
C\kappa w_s\frac{C}{\kappa}=C^2w_s.
\]
Because \(w_s\le2fb_0\) and \(1\le m\), \(L x_e\ge1\), we have \(w_s\le2R\), hence
\[
C^2w_s\le2C^2R.
\]
Also \(mb_0\le R\), so
\[
C(mb_0)\le CR.
\]
Since \(0<\kappa\le\Xi_2\) and \(w_s,C\ge0\),
\[
\frac{2.04(C\kappa w_s)}{\Xi_2}\le2.04\,Cw_s\le4.08\,CR.
\]
The hypotheses \(\Upsilon\le mb_0\le R\) give
\[
1.02\Upsilon\le1.02R.
\]
The bound \(\beta\le C_b(fmb_0L)=C_bQ\) and \(Q\le R\) give
\[
\beta\le C_bR.
\]
Finally, \(12fmb_0\le12R\) because \(Lx_e\ge1\).

Let \(W\) denote the large parenthesis in the left-hand side. The estimates above yield
\[
W\le(2C^2+11.08C+1.02)R,
\]
so
\[
2W+\beta+12fmb_0
\le
(4C^2+22.16C+C_b+14.04)R.
\]
Since \(C\ge1\),
\[
22.16C+14.04\le25C+12,
\]
because \(25C+12-(22.16C+14.04)=2.84C-2.04\ge0.8>0\). Therefore
\[
2W+\beta+12fmb_0
\le
(4C^2+25C+C_b+12)R
=
(4C^2+25C+C_b+12)x_e(fmb_0L),
\]
which is exactly `AbsorbOn`.

## Proposition: Congruence of the ramification weight

Let \(K\) be a number field, and let \(w,w'\) be height-one spectra of \(\mathcal O_K\). If \(w=w'\), then \(r(w)=r(w')\). This is the elementary substitution property of the function \(r\).
