---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/NPWDivision.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, \(K\) denotes a nontrivially normed field, assumed ultrametric when stated. The module gives two elementary norm estimates, defines a recursive polynomial quotient-remainder construction, the quotient coefficient series and remainder coefficient series formed from that construction, an iterated correction sequence, and proves a uniform gap theorem for weighted coefficients of a sequence whose weighted norms tend to zero. The central idea of the main theorem is that convergence forces the weighted coefficients eventually to be at most half of their positive supremum, while the indices attaining the supremum are bounded, so a finite maximum on the remaining interval gives a uniform factor \(\varepsilon<1\).

<!-- lean: Formalism.FN.WDiv.term_eq -->
**Lemma 1 (Weighted product identity).** Let \(K\) be a nontrivially normed field that is ultrametric. Let \(x,y:\mathbb{N}\to K\) be sequences, let \(r\in\mathbb{R}\), and let \(n,p\in\mathbb{N}\) with \(p\le n\). Then
\[
\lVert x_p y_{n-p}\rVert r^n
=
\bigl(\lVert x_p\rVert r^p\bigr)
\bigl(\lVert y_{n-p}\rVert r^{n-p}\bigr).
\]
Indeed, the norm is multiplicative, and since \(p\le n\), one has \(r^n=r^p r^{n-p}\); rearranging gives the identity.

<!-- lean: Formalism.FN.WDiv.series_bound -->
**Lemma 2 (Weighted bound for an ultrametric sum).** Let \(K\) be a nontrivially normed field that is ultrametric. Let \(u=(u_{i,j})_{i,j\ge0}\) be a double sequence in \(K\), let \(r>0\), let \(j\in\mathbb{N}\), and let \(C\in\mathbb{R}\) with \(C\ge0\). If
\[
\lVert u_{i,j}\rVert r^j \le C
\]
for every \(i\in\mathbb{N}\), then
\[
\left\lVert \sum_{i\ge0} u_{i,j}\right\rVert r^j \le C,
\]
where the sum is the topological sum in \(K\). The proof uses the following ultrametric sum bound: in an ultrametric normed field, if every term \(z_i\) satisfies \(\lVert z_i\rVert\le A\) for some nonnegative real \(A\), then \(\lVert\sum_i z_i\rVert\le A\). Here the hypothesis gives \(\lVert u_{i,j}\rVert\le C/r^j\) for every \(i\), because \(r^j>0\). Since \(C\ge0\) and \(r^j>0\), the bound \(C/r^j\) is nonnegative. Applying the ultrametric sum bound with \(A=C/r^j\) and multiplying by \(r^j\) yields the claim.

Let \(X\) be the polynomial variable, and for \(P\in K[X]\) let \([X^j]P\) denote the coefficient of \(X^j\) in \(P\).

<!-- lean: Formalism.FN.WDiv.cN -->
**Definition 1 (Normalized coefficient).** For \(G\in K[X]\), \(N\in\mathbb{N}\), and \(P\in K[X]\), define
\[
\kappa(G,N,P)=\frac{[X^N]P}{[X^N]G}\in K.
\]
Division is the field division, with the total inverse convention.

<!-- lean: Formalism.FN.WDiv.QR -->
**Definition 2 (Recursive quotient-remainder sequence).** Fix \(G\in K[X]\) and \(N\in\mathbb{N}\). Define polynomials \(Q_m,R_m\in K[X]\) for \(m\ge0\) by
\[
(Q_0,R_0)
=
\left(
\operatorname{const}\kappa(G,N,1),\,
1-\operatorname{const}\kappa(G,N,1)G
\right),
\]
and for \(m\ge0\),
\[
Q_{m+1}
=
XQ_m+\operatorname{const}\kappa(G,N,XR_m),
\qquad
R_{m+1}
=
XR_m-\operatorname{const}\kappa(G,N,XR_m)G.
\]
Here \(\operatorname{const} c\) is the constant polynomial \(c\), and \(1\) is the constant polynomial one.

<!-- lean: Formalism.FN.WDiv.Dq -->
**Definition 3 (Quotient coefficient series).** For \(G\in K[X]\), \(N\in\mathbb{N}\), and a sequence \(f:\mathbb{N}\to K\), define
\[
D_q(G,N,f)_j
=
\sum_{m\ge0} f_m\,[X^j]Q_m
\qquad (j\in\mathbb{N}),
\]
where \(Q_m\) are the first components from Definition 2, and the sum is the topological sum in \(K\).

<!-- lean: Formalism.FN.WDiv.DR -->
**Definition 4 (Remainder coefficient series).** With the same notation, define
\[
D_R(G,N,f)_j
=
\sum_{m\ge0} f_m\,[X^j]R_m
\qquad (j\in\mathbb{N}),
\]
where \(R_m\) are the second components from Definition 2, and the sum is the topological sum in \(K\).

<!-- lean: Formalism.FN.WDiv.iterF -->
**Definition 5 (Iterated correction sequence).** For two sequences \(u,v:\mathbb{N}\to K\), let \(u*v:\mathbb{N}\to K\) denote their Cauchy convolution,
\[
(u*v)_n=\sum_{k=0}^{n} u_k\,v_{n-k}
\qquad (n\in\mathbb{N}).
\]
For \(G\in K[X]\), \(N\in\mathbb{N}\), and sequences \(H,a:\mathbb{N}\to K\), define sequences \(F_i:\mathbb{N}\to K\) for \(i\ge0\) by
\[
F_0=a,
\qquad
F_{i+1}(n)
=
-\bigl(D_q(G,N,F_i)*H\bigr)_n
=
-\sum_{k=0}^{n} D_q(G,N,F_i)_k\,H_{n-k}
\quad (n,i\in\mathbb{N}).
\]

For a sequence \(g:\mathbb{N}\to K\) and a real weight \(r\), the weighted norm at index \(k\) is \(\lVert g_k\rVert r^k\). We say that \(g\) is convergent with weight \(r\), written \(\operatorname{ConvOn}(g,r)\), if
\[
\lVert g_k\rVert r^k \longrightarrow 0
\qquad (k\to\infty).
\]
The weighted supremum is
\[
\operatorname{gNorm}(g,r)
=
\sup_{k\ge0}\lVert g_k\rVert r^k,
\]
and the weighted degree is
\[
\operatorname{wdeg}(g,r)
=
\sup\bigl\{k\in\mathbb{N}:\lVert g_k\rVert r^k=\operatorname{gNorm}(g,r)\bigr\},
\]
the natural-number supremum of the set of indices at which the weighted supremum is attained.

<!-- lean: Formalism.FN.WDiv.exists_eps -->
**Theorem 1 (Uniform gap beyond the weighted degree).** Let \(K\) be a nontrivially normed field that is ultrametric. Let \(g:\mathbb{N}\to K\), let \(r>0\), and assume that \(\operatorname{ConvOn}(g,r)\) holds and that \(g\neq0\). Then there exists \(\varepsilon\in\mathbb{R}\) such that
\[
0\le\varepsilon<1
\]
and for every \(k\in\mathbb{N}\) with \(\operatorname{wdeg}(g,r)<k\),
\[
\lVert g_k\rVert r^k
\le
\varepsilon\,\operatorname{gNorm}(g,r).
\]

In the proof, set \(S=\operatorname{gNorm}(g,r)\). Since \(g\neq0\) and \(r>0\), some weighted term is positive, so \(S>0\). Because the weighted norms tend to \(0\), they are bounded, so \(S\) is finite and every weighted norm is at most \(S\). Choose \(K_0\) such that
\[
\lVert g_k\rVert r^k\le \frac{S}{2}
\qquad\text{for all }k\ge K_0.
\]
The set
\[
A=\bigl\{k\in\mathbb{N}:\lVert g_k\rVert r^k=S\bigr\}
\]
is bounded above: if \(k\in A\) and \(k\ge K_0\), then \(S\le S/2\), impossible since \(S>0\). Since \(\operatorname{wdeg}(g,r)\) is the supremum of \(A\), every \(k>\operatorname{wdeg}(g,r)\) satisfies
\[
\lVert g_k\rVert r^k<S.
\]
Now choose \(k_1\) in the nonempty finite interval
\[
\bigl[\operatorname{wdeg}(g,r)+1,\;
\max\bigl(K_0,\operatorname{wdeg}(g,r)+1\bigr)\bigr]
\]
where the weighted norm is maximal. Then \(\lVert g_{k_1}\rVert r^{k_1}<S\). Define
\[
\varepsilon
=
\max\left(
\frac{\lVert g_{k_1}\rVert r^{k_1}}{S},
\frac12
\right).
\]
Then \(0\le\varepsilon<1\). For any \(k>\operatorname{wdeg}(g,r)\), if
\[
k\le \max\bigl(K_0,\operatorname{wdeg}(g,r)+1\bigr),
\]
then \(k\ge \operatorname{wdeg}(g,r)+1\), so \(k\) lies in the finite interval, and the maximality of \(k_1\) gives
\[
\lVert g_k\rVert r^k
\le
\lVert g_{k_1}\rVert r^{k_1}
\le
\varepsilon S.
\]
If instead \(k>\max(K_0,\operatorname{wdeg}(g,r)+1)\), then \(k\ge K_0\), hence
\[
\lVert g_k\rVert r^k
\le
\frac{S}{2}
\le
\varepsilon S.
\]
This proves the required uniform bound.
