---
module: "src/Formalism/LogVandermondeBounds/UpperPlace.lean"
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

We state, without proof, the upper-place estimate, which asserts that, under a list of ordering, separation, and placement hypotheses on real sequences \(u,v,b,w\), two auxiliary quantities are positive and an explicit logarithmic inequality holds. The central object is the quantity \(\operatorname{dTau}(k,m,p)\), formed from a parity-filtered product and a row-parity sequence \(p\) built from \(v\) and \(b\); the estimate bounds the logarithm of \(4\operatorname{dTau}(k,m,p)\) times a power of an explicit coefficient, minus the logarithm of the Vandermonde quotient \(\operatorname{dimVN}(u,k)\), by a linear expression in \(k m\).

## Auxiliary notation

For a real sequence \(q=(q_i)_{i\ge 0}\) and a natural number \(N\), define the Vandermonde product
\[
\operatorname{vandN}(q,N)=\prod_{i=0}^{N-1}\prod_{j=i+1}^{N-1}(q_i-q_j),
\]
and the Vandermonde quotient
\[
\operatorname{dimVN}(q,N)=\frac{\operatorname{vandN}(q,N)}{\prod_{i=0}^{N-1} i!}.
\]
Empty products are equal to \(1\).

For natural numbers \(h,i\), let \(\operatorname{plusSign}_h(i)\) be the truth value of the assertion that either \(i<h-1\), or \(i-(h-1)\) is even. Here subtraction is natural-number subtraction. For natural numbers \(n,r,s\), define
\[
\operatorname{nBetween}_n(r,s)=\#\{c\in\mathbb N: r<c<s \text{ and } \operatorname{plusSign}_n(c)\ne \operatorname{plusSign}_n(r)\}.
\]

For natural numbers \(\kappa,\nu\) and a real sequence \(\ell=(\ell_i)_{i\ge0}\), define
\[
\operatorname{dTau}(\kappa,\nu,\ell)
=
\frac{
\displaystyle\prod_{a=0}^{\kappa-1+\nu-1}\;
\prod_{\substack{c=a+1\\ \operatorname{plusSign}_\kappa(c)=\operatorname{plusSign}_\kappa(a)}}^{\kappa-1+\nu-1}
(\ell_a-\ell_c+\operatorname{nBetween}_\kappa(a,c))
}{
\displaystyle\left(\prod_{i=0}^{\kappa-1+\nu/2-1} i!\right)
\left(\prod_{i=0}^{\nu/2-1} i!\right)
},
\]
where \(\nu/2\) and all index subtractions are natural-number operations.

For a natural number \(L\), real sequences \(Y=(Y_i)_{i\ge0}\) and \(Z=(Z_i)_{i\ge0}\), and a natural number \(i\), define
\[
\operatorname{rowPar}(L,Y,Z,i)=
\begin{cases}
Y_i, & i<L-1,\\
-Z_{i-(L-1)}, & i\ge L-1.
\end{cases}
\]

For real numbers \(\xi,\delta,A,B\), natural numbers \(K,M\), and real sequences \(U,V,R,W\), the predicate
\[
\operatorname{PlaceData}(\xi,\delta,A,B,K,M,U,V,R,W)
\]
means that all of the following conditions hold:
\[
\begin{aligned}
&0\le V_i\le 4K\delta &&(i<K-1),\\
&V_i-V_{i+1}=4\delta &&(i+1<K-1),\\
&V_i<U_i,\quad U_{i+1}<V_i &&(i<K-1),\\
&-R_0<U_{K-1},\\
&\text{either }(U_0\le 2A\text{ and }-A\le U_{K-1})\\
&\quad\text{or }(K\cdot4\delta\le U_0-V_0,\; U_0-V_0\le(2K)\cdot4\delta,\; U_{K-1}=V_{K-2}-1/2),\\
&R_j<W_j,\quad |W_j-R_j|\le R_j/\xi &&(j<M),\\
&W_j<R_{j+1},\quad 1\le R_{j+1}-R_j &&(j+1<M),\\
&K\cdot4\delta\le R_0/\xi,\\
&W_{M-1}\le 2B.
\end{aligned}
\]

<!-- lean: Formalism.LogVandermondeBounds.StandardLattice.UpperPlace -->
**Proposition (The upper-place estimate).** For all real numbers \(\varepsilon,x\) with \(0<\varepsilon\) and \(1\le x\), all natural numbers \(k,m\), all real numbers \(\Delta,C_3\), and all real sequences \(u,v,b,w\), suppose that
\[
2\le m,\quad m\text{ is even},\quad 2\le k,\quad m\le k,\quad 1\le \Delta,\quad 1\le C_3,
\]
that
\[
\operatorname{PlaceData}(x,\Delta,x e^{x^\varepsilon},e^{x^\varepsilon},k,m,u,v,b,w)
\]
holds, and that
\[
u_i-u_j\ge 1 \quad\text{whenever } i<j<k.
\]
Set \(p_i=\operatorname{rowPar}(k,v,b,i)\), \(\tau=\operatorname{dTau}(k,m,p)\), and \(D=\operatorname{dimVN}(u,k)\). Then
\[
0<D,\qquad 0<\tau,
\]
and
\[
\log\left(4\tau\left(C_3\,(k-1+m/2)\,(m/2)\,(k-1+m)\,(v_0+b_{m-1})\right)^{(k-1+m/2)(m/2)}\right)-\log D
\le km\left(\log C_3+5\log(2k)+5x^\varepsilon+10\right),
\]
where \(m/2\), \(k-1+m/2\), and \(k-1+m\) are natural numbers viewed as real numbers.
