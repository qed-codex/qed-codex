---
module: "src/Formalism/LocalToGlobal/BesselHermitianTheta/TiedSmooth.lean"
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

This module introduces a class of smooth automorphic functions for an arithmetic datum, a Hermitian space, and a family of complex ring homomorphisms. The central construction is a family of differential operators on the arithmetic group: one first lifts selected matrix components to group elements, differentiates along one-parameter subgroups coming from the matrix exponential, complexifies these derivatives, and then packages the resulting operators into a “Gelfand” operator used to express finite z-finiteness. The main results are the projection theorems for the smooth automorphic predicate: every smooth automorphic function is automorphic, and it satisfies the stated smoothness, finite z-finiteness, and polynomial growth properties. The module also defines a theta smoothness condition identifying the image of a theta evaluation map with these smooth automorphic functions.

## Setup and notation

Fix an arithmetic datum \(\mathfrak{D}\) with totally real field \(F\), CM extension \(E/F\), CM involution \(\sigma=\mathfrak{D}.sp.cm.sig\) on \(E\), adele ring \(A_F=A_\infty(F)\times A_{F,f}\) (with infinite adele ring \(A_\infty(F)\) and finite adele ring \(A_{F,f}\)), and complex embeddings \(\tau_E(\tau):E\to\mathbb{C}\) indexed by a finite set \(\mathcal{T}\). Fix also a family of ring homomorphisms
\[
\theta=(\theta_\tau)_{\tau\in\mathcal{T}}, \qquad \theta_\tau : A_\infty(F)\otimes_F E \to \mathbb{C},
\]
and a Hermitian space \(V\) of rank \(r\) with \(r\times r\) Gram matrix \(V.\mathrm{gram}\in M_r(E)\). Let \(\mathcal{G}=\mathrm{GA}(\mathfrak{D},V)\) be the adelic unitary group of \(V\) (the subgroup of \(GL_r(A_F\otimes_F E)\) preserving \(V.\mathrm{gram}\) with respect to \(\mathrm{id}_{A_F}\otimes\sigma\)), and let \(\mathcal{H}=\mathrm{GinfC}(V)\subseteq \mathcal{G}\) be the infinite-adelic kernel (the kernel of the finite-adelic projection \(\mathcal{G}\to GL_r(A_{F,f}\otimes_F E)\)). For \(\tau\in\mathcal{T}\), let
\[
Q_\tau=\operatorname{gramAt}(\mathfrak{D},V,\tau)\in M_r(\mathbb{C})
\]
be the \(\tau\)-component Gram matrix of \(V\) (the entrywise image of \(V.\mathrm{gram}\) under \(\tau_E(\tau):E\to\mathbb{C}\)). For \(g\in\mathcal{G}\), let
\[
M_\tau(g)=\operatorname{infMat}\bigl(\mathfrak{D}.sp.cm.sig,V.gram,\theta_\tau,g\bigr)\in M_r(\mathbb{C})
\]
be the \(\tau\)-component matrix of \(g\), obtained by applying \(\theta_\tau\) entrywise to the infinite-adelic matrix of \(g\). Write \(Z^*\) for the conjugate transpose of a matrix \(Z\), and \(I_r\) for the identity matrix. An infinite family \(\theta=(\theta_\tau)_{\tau\in\mathcal T}\) is called admissible (`IsInfFam`) if for every \(\tau\in\mathcal T\), \(\theta_\tau(1\otimes x)=\tau_E(\tau)(x)\) for all \(x\in E\) and \(a\mapsto\theta_\tau(a\otimes 1)\) is continuous on \(A_\infty(F)\).

## The \(\tau\)-coordinate lift

For \(\tau\in\mathcal{T}\) and a matrix \(Z\in M_r(\mathbb{C})\), the \(\tau\)-coordinate lift is a group element
\[
a_\tau(Z)\in\mathcal{G}.
\]
It is defined by classical choice as follows. If there exists \(h\in\mathcal{H}\) such that
\[
M_\tau(h)=Z
\qquad\text{and}\qquad
M_{\tau'}(h)=I_r
\quad\text{for all }\tau'\ne\tau,
\]
then \(a_\tau(Z)\) is any such \(h\). If no such \(h\) exists, then \(a_\tau(Z)\) is the identity element of \(\mathcal{G}\). Thus \(a_\tau\) is a choice of a lift of the \(\tau\)-component with all other components set to the identity, wherever such a lift exists; it is not asserted to be unique or multiplicative.

## Infinitesimal directions and one-parameter subgroups

For \(\tau\in\mathcal{T}\), define the set of infinitesimal directions
\[
\mathfrak{l}_\tau(V)
=
\left\{
Y\in M_r(\mathbb{C})
\;\middle|\;
Y^*Q_\tau+Q_\tau Y=0
\right\}.
\]
These are the matrices used to form one-parameter subgroups. For \(Y\in M_r(\mathbb{C})\) and \(t\in\mathbb{R}\), define
\[
\operatorname{oneP}_\tau(Y,t)
=
a_\tau\bigl(\exp(tY)\bigr)\in\mathcal{G},
\]
where \(\exp\) is the matrix exponential. The definition makes sense for every matrix \(Y\); the smoothness and growth conditions below restrict to \(Y\in\mathfrak{l}_\tau(V)\).

## Derivatives and the conjugation map

For a function \(\phi:\mathcal{G}\to\mathbb{C}\), \(\tau\in\mathcal{T}\), and \(Y\in M_r(\mathbb{C})\), define the real directional derivative
\[
(\partial_{\tau,Y}\phi)(g)
=
\frac{d}{dt}\Big|_{t=0}
\phi\bigl(g\,\operatorname{oneP}_\tau(Y,t)\bigr),
\qquad g\in\mathcal{G}.
\]
This is the derivative at the identity in the direction \(Y\), translated to \(g\) on the right.

Next define the conjugation map
\[
\kappa_\tau(Z)
=
-Q_\tau^{-1}Z^*Q_\tau,
\qquad Z\in M_r(\mathbb{C}),
\]
where \(Q_\tau^{-1}\) denotes the matrix inverse of \(Q_\tau\).

For a complex matrix \(Z\), set
\[
A_\tau(Z)=\frac12\bigl(Z+\kappa_\tau(Z)\bigr),
\qquad
B_\tau(Z)=\frac{1}{2i}\bigl(Z-\kappa_\tau(Z)\bigr),
\]
where \(i\) is the imaginary unit. The complexified derivative is
\[
(\partial^C_{\tau,Z}\phi)(g)
=
(\partial_{\tau,A_\tau(Z)}\phi)(g)
+
i\,(\partial_{\tau,B_\tau(Z)}\phi)(g).
\]
Thus \(\partial^C_{\tau,Z}\) is a complex-linear combination of two real directional derivatives.

## The operator \(\Gamma_{\tau,k}\) and the size function

For \(k\ge 0\), let \(E_{ij}\) denote the elementary matrix with \(1\) in the \((i,j)\)-entry and \(0\) elsewhere. For \(\tau\in\mathcal{T}\) and \(k\ge 0\), define the operator
\[
\Gamma_{\tau,k}\phi
=
\sum_{\alpha}
\partial^C_{\tau,E_{\alpha(0)\alpha(1)}}
\Bigl(
\partial^C_{\tau,E_{\alpha(1)\alpha(2)}}
\Bigl(
\cdots
\partial^C_{\tau,E_{\alpha(k)\alpha(0)}}\phi
\cdots
\Bigr)
\Bigr),
\]
where the sum runs over all functions
\[
\alpha:\mathbb{Z}/(k+1)\mathbb{Z}\to\{1,\dots,r\},
\]
and the indices are taken cyclically, so the last edge is \(\alpha(k)\to\alpha(0)\). In other words, \(\Gamma_{\tau,k}\) is the sum over all cyclic sequences of length \(k+1\) of the \((k+1)\)-fold iterated complexified derivatives along the corresponding elementary matrices. The operator from the first edge is outermost, and the operator from the last edge is applied first to \(\phi\).

For \(g\in\mathcal{G}\), define the real-valued size function
\[
\lVert g\rVert_{\theta,V}
=
\sum_{\tau\in\mathcal{T}}
\sum_{i,j=1}^{r}
\left(
\lvert M_\tau(g)_{ij}\rvert
+
\lvert M_\tau(g^{-1})_{ij}\rvert
\right).
\]
It measures all \(\tau\)-components of both \(g\) and \(g^{-1}\).

## Smooth automorphic functions

A function \(\phi:\mathcal{G}\to\mathbb{C}\) is called smooth automorphic for \(\theta\) and \(V\) if it satisfies the following four conditions.

1. **Automorphy.** The function \(\phi\) is an automorphic function for \(V\) (satisfying `IsAutFun`: left-invariant under the rational points, right-invariant under an open finite-adelic level subgroup, and continuous).

2. **Smoothness.** For every \(k\ge 0\), every \(k\)-tuple \((\tau_1,\dots,\tau_k)\in\mathcal{T}^k\), every \(k\)-tuple
\[
Y_i\in\mathfrak{l}_{\tau_i}(V),
\]
and every \(g\in\mathcal{G}\), the function
\[
(t_1,\dots,t_k)
\mapsto
\phi\Bigl(
g\prod_{i=1}^{k}\operatorname{oneP}_{\tau_i}(Y_i,t_i)
\Bigr)
\]
is \(C^\infty\) on \(\mathbb{R}^k\). The product is taken in the order \(i=1,\dots,k\). For \(k=0\), this says that the constant function \(t\mapsto \phi(g)\) on \(\mathbb{R}^0\) is smooth.

3. **Finite z-finiteness.** There exists a finite-dimensional complex linear subspace
\[
W\subseteq \{\text{functions }\mathcal{G}\to\mathbb{C}\}
\]
such that \(\phi\in W\) and, for every \(\tau\in\mathcal{T}\), every \(k\ge 0\), and every \(f\in W\),
\[
\Gamma_{\tau,k}f\in W.
\]
Thus \(W\) is a finite-dimensional complex space containing \(\phi\) and stable under all the operators \(\Gamma_{\tau,k}\).

4. **Growth.** There exists an integer \(N\ge 0\) such that for every finite list
\[
l=\bigl((\tau_1,Y_1),\dots,(\tau_m,Y_m)\bigr)
\]
with \(Y_j\in\mathfrak{l}_{\tau_j}(V)\) for all \(j\), and for every \(x\in\mathcal{G}\), there exists a real constant \(K\) such that for all \(g\in\mathcal{H}\),
\[
\left\lvert
\bigl(
\partial_{\tau_1,Y_1}
\partial_{\tau_2,Y_2}
\cdots
\partial_{\tau_m,Y_m}
\phi
\bigr)(xg)
\right\rvert
\le
K\,\lVert g\rVert_{\theta,V}^{N}.
\]
Here the operator from the first pair \((\tau_1,Y_1)\) is outermost, and the operator from the last pair \((\tau_m,Y_m)\) is applied first to \(\phi\). The exponent \(N\) is independent of the list \(l\), of \(x\), and of \(g\); the constant \(K\) may depend on \(l\), on \(x\), and on \(\phi\).

The predicate “smooth automorphic” is a structure extending the automorphy predicate. Its three analytic fields are exactly the smoothness, finite z-finiteness, and growth conditions above.

## Projection theorems

The module records the three analytic fields and the forgetful automorphy field as theorems.

**Forgetful projection.** If \(\phi\) is smooth automorphic for \(\theta\) and \(V\), then \(\phi\) is automorphic for \(V\). This is immediate from the fact that the smooth automorphic structure extends the automorphy predicate.

**Smoothness projection.** If \(\phi\) is smooth automorphic for \(\theta\) and \(V\), then for every \(k\ge 0\), every \(k\)-tuple \((\tau_1,\dots,\tau_k)\in\mathcal{T}^k\), every \(k\)-tuple \(Y_i\in\mathfrak{l}_{\tau_i}(V)\), and every \(g\in\mathcal{G}\), the function
\[
(t_1,\dots,t_k)
\mapsto
\phi\Bigl(
g\prod_{i=1}^{k}\operatorname{oneP}_{\tau_i}(Y_i,t_i)
\Bigr)
\]
is \(C^\infty\) on \(\mathbb{R}^k\). The proof is exactly the smoothness field of the smooth automorphic structure; the hypothesis \(Y_i\in\mathfrak{l}_{\tau_i}(V)\) is used to restrict to the intended infinitesimal directions.

**Finite z-finiteness projection.** If \(\phi\) is smooth automorphic for \(\theta\) and \(V\), then there exists a finite-dimensional complex linear subspace \(W\) of functions \(\mathcal{G}\to\mathbb{C}\) such that \(\phi\in W\) and, for every \(\tau\in\mathcal{T}\), every \(k\ge 0\), and every \(f\in W\),
\[
\Gamma_{\tau,k}f\in W.
\]
The proof is exactly the z-finiteness field of the smooth automorphic structure.

**Growth projection.** If \(\phi\) is smooth automorphic for \(\theta\) and \(V\), then there exists \(N\ge 0\) such that for every finite list \(l=((\tau_1,Y_1),\dots,(\tau_m,Y_m))\) with \(Y_j\in\mathfrak{l}_{\tau_j}(V)\), and for every \(x\in\mathcal{G}\), there exists a real constant \(K\) such that for all \(g\in\mathcal{H}\),
\[
\left\lvert
\bigl(
\partial_{\tau_1,Y_1}
\partial_{\tau_2,Y_2}
\cdots
\partial_{\tau_m,Y_m}
\phi
\bigr)(xg)
\right\rvert
\le
K\,\lVert g\rVert_{\theta,V}^{N}.
\]
The proof is exactly the growth field of the smooth automorphic structure; the condition \(Y_j\in\mathfrak{l}_{\tau_j}(V)\) is used to restrict the list to allowed derivative directions.

## The theta smoothness condition

Let \(\mathcal{X}\) be a theta space and let \(\Xi\) be a tied theta datum over \(\mathcal{X}\). Thus \(\Xi\) provides, for each Hermitian space \(V\), a complex-linear evaluation map
\[
\operatorname{ev}_V:\mathcal{X}.AF(V)\to \{\text{functions }\mathcal{G}\to\mathbb{C}\}.
\]
The theta smoothness condition for \(\Xi\) is the following. There exists an admissible infinite family \(\theta\) of ring homomorphisms, and every admissible infinite family \(\theta\) has the property that for every Hermitian space \(V\) satisfying the signature condition, the image of \(\operatorname{ev}_V\) is exactly the set of smooth automorphic functions for \(\theta\) and \(V\):
\[
\operatorname{range}(\operatorname{ev}_V)
=
\{\phi:\mathcal{G}\to\mathbb{C}\mid \phi\text{ is smooth automorphic for }\theta,V\}.
\]
In words, the condition says: there is at least one admissible infinite family \(\theta\), and for every such family and every signature-compatible Hermitian space \(V\), the evaluation map from the theta space onto functions on \(\mathcal{G}\) has image precisely the smooth automorphic functions for \(\theta\) and \(V\). The family \(\theta\) is the same for all \(V\) in the condition.
