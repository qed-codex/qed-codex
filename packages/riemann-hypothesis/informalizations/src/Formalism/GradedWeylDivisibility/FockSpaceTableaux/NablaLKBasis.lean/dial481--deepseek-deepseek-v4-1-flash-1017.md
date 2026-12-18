---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/NablaLKBasis.lean"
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

The module proves two results about weight bases of dual Weyl modules for polynomial rings with \(k\) rows and \(n\) columns of variables. The first says that extending scalars from a commutative domain \(R\) to a field \(K\) turns a weight basis of the dual Weyl module over \(R\) into a \(K\)-spanning family for the corresponding dual Weyl module over \(K\). The second says that, assuming a row-action composition law and a semistandard basis property, the “nabla lower-key basis” property holds: after an invertible row change of variables over \(K\), a weight basis remains linearly independent and still spans the dual Weyl module.

The central idea is that the dual Weyl module is cut out by column-weight homogeneity and certain column-addition invariance conditions, and these conditions are preserved by row actions. Thus an invertible row action is an automorphism of the ambient polynomial ring that preserves the dual Weyl module, so it transfers spanning and linear-independence statements.

## Setup and terminology

Let \(R\) be a commutative ring, often a domain, and let \(K\) be a field with an \(R\)-algebra structure \(R\to K\). Fix natural numbers \(k,n\) and a weight vector
\[
\nu:\{1,\dots,n\}\to \mathbb N .
\]
Consider the polynomial ring in variables \(x_{r,j}\) with \(r\in\{1,\dots,k\}\) and \(j\in\{1,\dots,n\}\). A polynomial \(f\in R[x_{r,j}]\) is weighted homogeneous of column degree \(\nu\) (in the column-weight-\(\nu\) homogeneous part) if every monomial \(\prod_{r,j}x_{r,j}^{m(r,j)}\) occurring in \(f\) with nonzero coefficient satisfies \(\sum_{r=1}^k m(r,j)=\nu(j)\) for all \(j\in\{1,\dots,n\}\); similarly, \(f\) is weighted homogeneous with respect to the row grading with row weight \(\mu:\{1,\dots,k\}\to\mathbb N\) if every monomial occurring in \(f\) with nonzero coefficient satisfies \(\sum_{j=1}^n m(r,j)=\mu(r)\) for all \(r\in\{1,\dots,k\}\). For a coefficient ring \(R\), write \(\mathcal D_R(\nu)\) for the dual Weyl submodule of \(R[x_{r,j}]\) with highest weight \(\nu\). Concretely, it is the intersection of the column-weight-\(\nu\) homogeneous part with the common kernel of the linear maps \(C_{l,j}-\varepsilon\) for all \(l<j\), where, adjoining one extra variable \(z\), the map \(C_{l,j}:R[x_{r,j}]\to R[x_{r,j},z]\) is the \(R\)-algebra homomorphism sending \(x_{r,j}\mapsto x_{r,j}+z\,x_{r,l}\) and \(x_{r,t}\mapsto x_{r,t}\) for \(t\ne j\), and \(\varepsilon\) is the inclusion of \(R[x_{r,j}]\) into \(R[x_{r,j},z]\).

For a matrix \(A=(a_{r,s})\) over a coefficient ring, let \(\rho_A\) denote the row action on polynomials: it is the algebra endomorphism sending
\[
x_{r,j}\longmapsto \sum_{s=1}^{k} a_{r,s}x_{s,j}
\]
and fixing coefficients. The row-action composition law says that for all matrices \(G,H\),
\[
\rho_G\circ \rho_H=\rho_{H G},
\]
where composition is read in the usual way: apply \(\rho_H\) first, then \(\rho_G\).

A family \(b_i\) indexed by a set \(I\) is a weight basis for \(\mathcal D_R(\nu)\) with weights \(\mu_i:\{1,\dots,k\}\to\mathbb N\) if it is \(R\)-linearly independent, its \(R\)-span is \(\mathcal D_R(\nu)\), and each \(b_i\) is weighted homogeneous with respect to the row grading with row weight \(\mu_i\).

To state the semistandard basis property precisely, order the variable indices in column-major order via \(\kappa(r,j)=(r-1)+k(j-1)\in\{0,\dots,kn-1\}\), and let the column-lex monomial order \(\preceq\) compare exponent vectors \(m:\{1,\dots,k\}\times\{1,\dots,n\}\to\mathbb N\) lexicographically after reindexing by \(\kappa\). An exponent vector \(m\) is interlaced if for every adjacent pair of columns \(j=l+1\) and every row \(a\in\{1,\dots,k\}\),
\[
\sum_{b\le a} m(b,j)\le \sum_{b<a} m(b,l).
\]
Let \(\operatorname{SS}_{k,n,\nu}\) be the set of interlaced exponent vectors \(m\) whose column sums satisfy \(\sum_{r=1}^k m(r,j)=\nu(j)\) for all \(j\); for \(m\in\operatorname{SS}_{k,n,\nu}\), write \(\operatorname{rowWt}(m)(r)=\sum_{j=1}^n m(r,j)\). For a shape \(s=(s_1,\dots,s_M)\) with \(0\le s_i\le n\) and maps \(I_i:\{1,\dots,s_i\}\to\{1,\dots,k\}\), the shape degree is \((\operatorname{shapeDeg}(s))_j=|\{i:j\le s_i\}|\) and the bideterminant is \(B_R(s,I)=\prod_{i=1}^M \det(x_{I_i(p),q})_{1\le p,q\le s_i}\in R[x_{r,j}]\). The semistandard basis property asserts that for every commutative domain \(R\) and every \(k,n,\nu\), there exists a family \((b_m)_{m\in\operatorname{SS}_{k,n,\nu}}\) in \(R[x_{r,j}]\) that is a weight basis for \(\mathcal D_R(\nu)\) with row weights \(\mu_m=\operatorname{rowWt}(m)\) such that each \(b_m\) has column-lex leading exponent \(m\) with leading coefficient \(1\) and equals \(B_R(s,I)\) for some \(M\), shape \(s\) of degree \(\operatorname{shapeDeg}(s)=\nu\), and strictly increasing maps \(I_i\). The nabla lower-key basis property asserts that for every commutative domain \(R\), every field \(K\) with injective structure map \(R\to K\), every weight basis \(b_i\) of \(\mathcal D_R(\nu)\), and every invertible matrix \(G\) over \(K\), the transformed family
\[
c_i=\rho_{G^{-1}}\bigl(\operatorname{map}_R^K(b_i)\bigr)
\]
is \(K\)-linearly independent and \(K\)-spans \(\mathcal D_K(\nu)\). Here \(\operatorname{map}_R^K\) is coefficient extension along \(R\to K\).

## Base change of a weight basis

<!-- lean: Formalism.GradedWeylDivisibility.span_map_weightBasis_eq_dualWeyl -->
**Theorem 1 (Base change of a weight basis).** Let \(R\) be a commutative domain, let \(K\) be a field with an \(R\)-algebra structure, and fix \(k,n,\nu\). Let \(b_i\) be a weight basis for \(\mathcal D_R(\nu)\) with weights \(\mu_i\). Then
\[
\operatorname{span}_K\bigl\{\operatorname{map}_R^K(b_i)\bigr\}=\mathcal D_K(\nu).
\]

**Proof.** First, each \(b_i\) lies in \(\mathcal D_R(\nu)\), since \(\mathcal D_R(\nu)\) is the \(R\)-span of the family \(b_i\). Coefficient extension along \(R\to K\) sends \(\mathcal D_R(\nu)\) into \(\mathcal D_K(\nu)\): column-weight homogeneity and the column-addition kernel conditions are stable under extending coefficients. Hence every \(\operatorname{map}_R^K(b_i)\) lies in \(\mathcal D_K(\nu)\), so the \(K\)-span of these elements is contained in \(\mathcal D_K(\nu)\).

Conversely, over the field \(K\), the dual Weyl module \(\mathcal D_K(\nu)\) is spanned by bideterminants whose shape has degree \(\nu\). Consider one such bideterminant \(B_K(\mathbf s,\sigma)\) over \(K\). Coefficient extension commutes with formation of bideterminants, so \(B_K(\mathbf s,\sigma)\) is the image under \(\operatorname{map}_R^K\) of the corresponding bideterminant \(B_R(\mathbf s,\sigma)\) over \(R\). Because the shape \(\mathbf s\) has degree \(\nu\), the bideterminant \(B_R(\mathbf s,\sigma)\) belongs to \(\mathcal D_R(\nu)\). Since the \(R\)-span of the \(b_i\) is all of \(\mathcal D_R(\nu)\), we may write
\[
B_R(\mathbf s,\sigma)=\sum_i r_i b_i
\]
with coefficients \(r_i\in R\). Applying coefficient extension gives
\[
B_K(\mathbf s,\sigma)=\sum_i \overline{r_i}\,\operatorname{map}_R^K(b_i),
\]
where \(\overline{r_i}\) is the image of \(r_i\) in \(K\). Thus \(B_K(\mathbf s,\sigma)\) lies in the \(K\)-span of the \(\operatorname{map}_R^K(b_i)\). Since these bideterminants span \(\mathcal D_K(\nu)\), the reverse inclusion follows. Therefore the two submodules are equal. \(\square\)

## The nabla lower-key basis property

<!-- lean: Formalism.GradedWeylDivisibility.nablaLKBasis_of -->
**Theorem 2 (Nabla lower-key basis).** Assume the row-action composition law and the semistandard basis property. Then the nabla lower-key basis property holds. Explicitly, for every commutative domain \(R\), every field \(K\) with injective structure map \(R\to K\), every \(k,n,\nu\), every weight basis \(b_i\) of \(\mathcal D_R(\nu)\), and every invertible matrix \(G\) over \(K\), the family
\[
c_i=\rho_{G^{-1}}\bigl(\operatorname{map}_R^K(b_i)\bigr)
\]
is \(K\)-linearly independent and
\[
\operatorname{span}_K\{c_i\}=\mathcal D_K(\nu).
\]

**Proof.** First we show that every row action preserves \(\mathcal D_K(\nu)\). Let \(A\) be any matrix over \(K\). The action \(\rho_A\) sends each variable \(x_{r,j}\) to a linear combination of variables \(x_{s,j}\) in the same column \(j\). Therefore it preserves the total degree in each column, so it preserves column-weight homogeneity with weight \(\nu\).

It also preserves the column-addition kernel conditions. For each \(l<j\), let \(C_{l,j}\) be the column-addition comparison map and let \(\varepsilon\) be the inclusion of the original variables into the polynomial ring with one extra variable. Define an auxiliary endomorphism \(A'\) on that larger polynomial ring by fixing the extra variable and applying \(\rho_A\) to the original variables. Both \(C_{l,j}\circ \rho_A\) and \(A'\circ C_{l,j}\) are algebra homomorphisms, and on each variable they agree because row action only mixes rows while column addition only involves columns \(l\) and \(j\). Hence
\[
C_{l,j}\circ \rho_A=A'\circ C_{l,j}.
\]
Similarly,
\[
\varepsilon\circ \rho_A=A'\circ \varepsilon.
\]
If \(P\in\mathcal D_K(\nu)\), then \(C_{l,j}(P)=\varepsilon(P)\). Applying \(\rho_A\) and using the two commutation identities gives
\[
C_{l,j}(\rho_A P)
=A'(C_{l,j}P)
=A'(\varepsilon P)
=\varepsilon(\rho_A P).
\]
Thus \(\rho_A P\) satisfies the same kernel conditions. Therefore \(\rho_A\) maps \(\mathcal D_K(\nu)\) into itself.

Next, because \(R\) is a domain and \(R\to K\) is injective, the standard base-change lemma for linear independence applies: the \(R\)-linear independence of the weight basis \(b_i\) implies that the extended family \(\operatorname{map}_R^K(b_i)\) is \(K\)-linearly independent.

The matrix \(G\) is invertible. By the row-action composition law,
\[
\rho_G\circ \rho_{G^{-1}}
=\rho_{G^{-1}G}
=\mathrm{id},
\qquad
\rho_{G^{-1}}\circ \rho_G
=\rho_{G G^{-1}}
=\mathrm{id}.
\]
Thus \(\rho_{G^{-1}}\) is an automorphism of the \(K\)-polynomial ring, with inverse \(\rho_G\). Since automorphisms preserve linear independence, the family
\[
c_i=\rho_{G^{-1}}\bigl(\operatorname{map}_R^K(b_i)\bigr)
\]
is \(K\)-linearly independent.

It remains to identify its span. By Theorem 1,
\[
\operatorname{span}_K\bigl\{\operatorname{map}_R^K(b_i)\bigr\}
=\mathcal D_K(\nu).
\]
Applying the automorphism \(\rho_{G^{-1}}\) gives
\[
\operatorname{span}_K\{c_i\}
=\rho_{G^{-1}}\bigl(\mathcal D_K(\nu)\bigr).
\]
We already know that \(\rho_{G^{-1}}\) maps \(\mathcal D_K(\nu)\) into itself, and \(\rho_G\) also maps \(\mathcal D_K(\nu)\) into itself. Hence for every \(P\in\mathcal D_K(\nu)\),
\[
P=\rho_{G^{-1}}(\rho_G P)
\]
with \(\rho_G P\in\mathcal D_K(\nu)\), so \(\rho_{G^{-1}}\) maps \(\mathcal D_K(\nu)\) onto itself. Therefore
\[
\operatorname{span}_K\{c_i\}=\mathcal D_K(\nu).
\]
This proves both linear independence and the claimed span equality. \(\square\)
