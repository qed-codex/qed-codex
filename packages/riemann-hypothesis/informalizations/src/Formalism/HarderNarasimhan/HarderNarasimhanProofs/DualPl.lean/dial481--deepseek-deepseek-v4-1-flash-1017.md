---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/DualPl.lean"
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

The module develops the duality theory of Harder–Narasimhan polygons for Hermitian lattices over a totally complex number field. Its main theorem is the **dual polygon identity**: for a finite-dimensional \(K\)-vector space \(V\), a finite basis \(b\) of \(V\), a family of invertible complex matrices \(X_v\) at the infinite places of \(K\), and a finitely generated full \(\mathcal O_K\)-lattice \(A\subseteq V\), the integral dual lattice \(A^*=\operatorname{dualLat}(A)\) is again finitely generated and full in the dual space; its height is reciprocal to that of \(A\), its size function is reciprocal, its smallest size is the reciprocal of the largest size of \(A\), its largest size is the reciprocal of the smallest size of \(A\), and the double dual recovers \(A\). The central idea is to compare the integral dual with the trace dual through the different ideal, and to relate the real lattice dual of the realization to the realization of the trace-dual lattice via the sign-change operator on the real and imaginary coordinates of each complex embedding.

No external papers or blog posts are named in the module.

## Notation and standing conventions

Let \(K\) be a number field with ring of integers \(\mathcal O_K\), discriminant \(d_K\), and different ideal \(\mathfrak D_K\). Let \(P\) be the set of infinite places of \(K\); for \(v\in P\), let \(\tau_v:K\to\mathbb C\) be a chosen embedding at \(v\). Put \(n_\infty=|P|\). When \(K\) is totally complex, every place has two conjugate embeddings and \([K:\mathbb Q]=2n_\infty\).

For a nonzero ideal \(\mathfrak a\subseteq\mathcal O_K\), write \(|\mathcal O_K/\mathfrak a|\) for its absolute norm.

Let \(V\) be a \(K\)-vector space with a compatible \(\mathcal O_K\)-module structure. A submodule is an \(\mathcal O_K\)-submodule unless otherwise stated. It is called full if its \(K\)-linear span is all of \(V\), and finitely generated if it is finitely generated as an \(\mathcal O_K\)-module. Let \(I\) be a finite index set, let \(b=(b_i)_{i\in I}\) be a \(K\)-basis of \(V\), and let \(X=(X_v)_{v\in P}\) be a family of complex matrices \(X_v\in \mathrm{GL}_I(\mathbb C)\). Write \(b^\vee=(b_i^\vee)\) for the dual basis of \(V^*\), and define the dual frame
\[
\check X_v=(X_v^{\mathsf T})^{-1}.
\]

For \(x\in V\), define
\[
\operatorname{vecAt}_b(v,x)_i=\tau_v\bigl(\text{the }b_i\text{-coordinate of }x\bigr),
\qquad
\operatorname{fcoord}_{b,X}(v,x)=X_v^{-1}\operatorname{vecAt}_b(v,x).
\]
The realization is the additive map
\[
\rho_{b,X}:V\longrightarrow E:=\mathbb R^{P\times I\times\{0,1\}},
\]
whose \((v,i,0)\)-coordinate is \(\Re\operatorname{fcoord}_{b,X}(v,x)_i\) and whose \((v,i,1)\)-coordinate is \(\Im\operatorname{fcoord}_{b,X}(v,x)_i\). The Euclidean inner product on \(E\) is the usual real inner product.

For a realization \(\rho:V\to E\) and an \(\mathcal O_K\)-submodule \(N\subseteq V\), write
\[
\operatorname{zl}(\rho,N)=\{\rho(x):x\in N\}\subseteq E
\]
for the image integer lattice. For an integer lattice \(L\subseteq E\), define
\[
\operatorname{dualZ}(L)=
\mathbb R\text{-span}(L)\cap
\{y\in E:\langle y,x\rangle\in\mathbb Z\text{ for all }x\in L\}.
\]
For an \(\mathcal O_K\)-submodule \(A\subseteq V\), define
\[
\operatorname{dualLat}(A)=\{f\in V^*: f(A)\subseteq \mathcal O_K\}.
\]
A submodule \(N\subseteq A\) is called saturated in \(A\) with respect to \(\rho\) if \(N\subseteq A\) and \(\operatorname{zl}(\rho,N)\) is saturated in \(\operatorname{zl}(\rho,A)\), meaning that whenever \(x\in\operatorname{zl}(\rho,A)\) lies in the real span of \(\operatorname{zl}(\rho,N)\), then \(x\in\operatorname{zl}(\rho,N)\).

For an integer lattice \(L\) with a \(\mathbb Z\)-basis \(e_1,\dots,e_r\), its covolume is
\[
\operatorname{covol}(L)=\sqrt{\det(\langle e_i,e_j\rangle)}.
\]
Its degree is \(\deg(L)=-\log\operatorname{covol}(L)\), and its slope is \(\deg(L)/\operatorname{rk}_{\mathbb Z}(L)\). For a realization \(\rho\), write
\[
\deg_\rho(N)=\deg(\operatorname{zl}(\rho,N)),
\qquad
\operatorname{rk}_\rho(N)=\operatorname{rk}_{\mathbb Z}(\operatorname{zl}(\rho,N)),
\]
and write \(\operatorname{rkK}(N)=\dim_K(K\cdot N)\).

For a submodule \(A\subseteq V\), define
\[
\operatorname{muMax}_\rho(A)
=\sup\{\operatorname{slope}_\rho(N):0\neq N\subseteq A\},
\]
and \(\operatorname{muMin}_\rho(A)\) as the infimum of the slopes of the quotients \(\operatorname{zl}(\rho,A)/\operatorname{zl}(\rho,N)\), where \(N\) is saturated in \(A\) and \(N\neq A\). Define
\[
\operatorname{ht}_{b,X}(A)
=2^{n_\infty\operatorname{rkK}(A)}
 |d_K|^{-\operatorname{rkK}(A)/2}
 \operatorname{covol}(\operatorname{zl}(\rho_{b,X},A)),
\]
and
\[
\operatorname{size}_{b,X}(A)
=\operatorname{ht}_{b,X}(A)^{1/(2n_\infty\operatorname{rkK}(A))}.
\]
The least size \(\operatorname{leastSize}_{b,X}(B)\) is the infimum of \(\operatorname{size}_{b,X}(R)\) over nonzero \(R\subseteq B\). The largest size \(\operatorname{largestSize}_{b,X}(A)\) is the supremum of quotient sizes over proper saturated submodules of \(A\); the quotient height uses the orthogonal projection quotient of integer lattices, with the same formula as above with \(\operatorname{rkK}(A)-\operatorname{rkK}(N)\) in place of \(\operatorname{rkK}(A)\).

<!-- lean: Formalism.HN.DualPolygon.cE -->
**Definition 1 (Sign-change operator).** Define the real-linear involution \(\Sigma:E\to E\) by
\[
(\Sigma w)_{(v,i,j)}=
\begin{cases}
w_{(v,i,j)},&j=0,\\
-w_{(v,i,j)},&j=1.
\end{cases}
\]

<!-- lean: Formalism.HN.DualPolygon.cE_apply -->
**Lemma 1.1.** For \(w\in E\) and \(p=(v,i,j)\in P\times I\times\{0,1\}\),
\[
(\Sigma w)_p=(1\text{ if }j=0,\;-1\text{ if }j=1)\,w_p.
\]
This is immediate from the definition.

<!-- lean: Formalism.HN.DualPolygon.tdualLat -->
**Definition 2 (Trace dual lattice).** For an \(\mathcal O_K\)-submodule \(A\subseteq V\), let
\[
A^{\mathrm{tr}}
=\{f\in V^*:\operatorname{tr}_{K/\mathbb Q}(f(x))\in\mathbb Z
\text{ for every }x\in A\}.
\]
This is an \(\mathcal O_K\)-submodule of \(V^*\).

<!-- lean: Formalism.HN.DualPolygon.annO -->
**Definition 3 (Annihilator).** For an \(\mathcal O_K\)-submodule \(N\subseteq V\),
\[
\operatorname{Ann}(N)=\{f\in V^*:f(x)=0\text{ for all }x\in N\}.
\]
It is an \(\mathcal O_K\)-submodule of \(V^*\).

## Basic identities for realizations and dual lattices

<!-- lean: Formalism.HN.DualPolygon.ident_trace_eq -->
**Lemma 4.** Assume \(K\) is totally complex. For \(a\in K\),
\[
\operatorname{tr}_{K/\mathbb Q}(a)
=\sum_{v\in P}2\,\Re(\tau_v(a)),
\]
where the left side is viewed as a real number.

Indeed, the trace is the sum over all complex embeddings. Since \(K\) is totally complex, the embeddings occur in conjugate pairs, and the real parts of a conjugate pair are equal; hence each infinite place contributes twice the real part.

<!-- lean: Formalism.HN.DualPolygon.cE_cE -->
**Lemma 5.** The operator \(\Sigma\) is an involution:
\[
\Sigma(\Sigma w)=w
\qquad(w\in E).
\]
This follows because the sign factor is \(\pm1\) and squares to \(1\).

<!-- lean: Formalism.HN.DualPolygon.inner_cE -->
**Lemma 6.** The operator \(\Sigma\) is an isometry:
\[
\langle \Sigma w,\Sigma w'\rangle=\langle w,w'\rangle
\qquad(w,w'\in E).
\]
Each summand is multiplied by the square of a sign, hence is unchanged.

<!-- lean: Formalism.HN.DualPolygon.ident_fcoord_dual -->
**Lemma 7.** Let \(b\) be a \(K\)-basis of \(V\), let \(X_v\) be invertible for every \(v\), and let \(\check X_v=(X_v^{\mathsf T})^{-1}\). For \(v\in P\) and \(f\in V^*\),
\[
\operatorname{fcoord}_{b^\vee,\check X}(v,f)
=X_v^{\mathsf T}
\begin{pmatrix}
\tau_v(f(b_i))
\end{pmatrix}_{i\in I}.
\]
This is a direct computation: the coordinates of \(f\) in the dual basis are \(f(b_i)\), and the dual frame is the inverse transpose.

<!-- lean: Formalism.HN.DualPolygon.ident_sum_fcoord -->
**Lemma 8.** With the hypotheses of Lemma 7, for \(v\in P\), \(f\in V^*\), and \(x\in V\),
\[
\sum_{i\in I}
\operatorname{fcoord}_{b^\vee,\check X}(v,f)_i\,
\operatorname{fcoord}_{b,X}(v,x)_i
=\tau_v(f(x)).
\]
The proof multiplies the transpose matrix formula by \(X_v^{-1}\operatorname{vecAt}_b(v,x)\), uses \(X_vX_v^{-1}=1\), and expands \(x\) in the basis \(b\).

<!-- lean: Formalism.HN.DualPolygon.inner_realize_alt -->
**Lemma 9.** Assume \(K\) is totally complex. For \(x\in V\) and \(f\in V^*\),
\[
\left\langle \rho_{b,X}(x),\,2\Sigma \rho_{b^\vee,\check X}(f)\right\rangle
=
\operatorname{tr}_{K/\mathbb Q}(f(x)),
\]
where the trace is viewed as a real number.

Expand the real inner product over the infinite places and the two real coordinates. The sign operator \(\Sigma\) changes the sign of the imaginary coordinate, so the coordinate pairing becomes \(2\Re(\tau_v(f(x)))\). Lemma 8 identifies the coordinate sum with \(\tau_v(f(x))\), and Lemma 4 gives the trace formula.

<!-- lean: Formalism.HN.DualPolygon.ident_mem_zl -->
**Lemma 10.** For a realization \(\rho:V\to E\), an \(\mathcal O_K\)-submodule \(N\subseteq V\), and \(w\in E\),
\[
w\in \operatorname{zl}(\rho,N)
\iff
\exists x\in N,\ \rho(x)=w.
\]
This is the definition of the image lattice.

<!-- lean: Formalism.HN.DualPolygon.span_zl_top -->
**Lemma 11.** Assume \(K\) is totally complex, \(b\) is a finite \(K\)-basis of \(V\), \(X_v\) is invertible for every \(v\), and \(N\subseteq V\) is finitely generated and full. Then
\[
\mathbb R\text{-span}\bigl(\operatorname{zl}(\rho_{b,X},N)\bigr)=E.
\]
By the standard place-lattice comparison, the integer lattice \(\operatorname{zl}(\rho_{b,X},N)\) is discrete and has \(\mathbb Z\)-rank \([K:\mathbb Q]\dim_K V\), which equals \(\dim_\mathbb R E\). Hence its real span is all of \(E\). The fullness of \(N\) is used to identify \(\dim_K(K\cdot N)\) with \(\dim_K V\), and total complexity is used in the rank comparison.

<!-- lean: Formalism.HN.DualPolygon.ident_inner_span_eq_zero -->
**Lemma 12.** Let \(S\subseteq E\) and \(z\in E\). If \(\langle u,z\rangle=0\) for every \(u\in S\), then \(\langle u,z\rangle=0\) for every \(u\) in the real span of \(S\).
This follows by induction on finite real linear combinations, using additivity and real homogeneity of the inner product.

<!-- lean: Formalism.HN.DualPolygon.ident_inner_spanZ_eq_zero -->
**Lemma 13.** Let \(S\subseteq E\) and \(z\in E\). If \(\langle u,z\rangle=0\) for every \(u\in S\), then \(\langle u,z\rangle=0\) for every \(u\) in the integer span of \(S\).
The proof is the same as Lemma 12; an integer coefficient is viewed as a real scalar.

<!-- lean: Formalism.HN.DualPolygon.dualZ_zl_eq -->
**Lemma 14.** Assume \(K\) is totally complex. Let \(A\subseteq V\) be finitely generated and full, and let \(N\subseteq V\) be arbitrary. With \(\rho=\rho_{b,X}\) and \(\rho'=\rho_{b^\vee,\check X}\),
\[
\operatorname{dualZ}(\operatorname{zl}(\rho,A))
\cap
\bigl(\mathbb R\text{-span}(\operatorname{zl}(\rho,N))\bigr)^\perp
=
(2\Sigma)\bigl(
\operatorname{zl}(\rho',A^{\mathrm{tr}}\cap \operatorname{Ann}(N))
\bigr),
\]
where the intersection on the left is taken inside the integer lattice, and \(2\Sigma\) maps the integer lattice by the real-linear map \(2\Sigma\).

For the forward inclusion, an element \(y\) of the left side satisfies \(\langle \rho(a),y\rangle\in\mathbb Z\) for all \(a\in A\). Choosing a \(K\)-basis of \(A\) and an integral basis of \(\mathcal O_K\), one solves linear trace equations to find \(f\in A^{\mathrm{tr}}\) with \(y=2\Sigma\rho'(f)\). Orthogonality to \(\operatorname{zl}(\rho,N)\) forces \(f(N)=0\). The reverse inclusion follows from Lemma 9: if \(f\in A^{\mathrm{tr}}\cap\operatorname{Ann}(N)\), then \(2\Sigma\rho'(f)\) is integral on \(\operatorname{zl}(\rho,A)\) and orthogonal to \(\operatorname{zl}(\rho,N)\).

<!-- lean: Formalism.HN.DualPolygon.dualZ_inf_orth -->
**Lemma 15.** Let \(E\) be finite-dimensional over \(\mathbb R\) with an inner product, and let \(S\subseteq L\) be integer lattices. Then
\[
\operatorname{dualZ}(L)\cap
\bigl(\mathbb R\text{-span}(S)\bigr)^\perp
=
\operatorname{dualZ}\bigl(\operatorname{quot}(L,S)\bigr),
\]
where \(\operatorname{quot}(L,S)\) is the image of \(L\) under orthogonal projection onto the orthogonal complement of \(\mathbb R\text{-span}(S)\).

The proof uses the orthogonal projection onto that complement. An element in the left side projects to itself and lies in the dual of the quotient; conversely, an element of the dual of the quotient pulls back along the projection and is orthogonal to the span of \(S\).

<!-- lean: Formalism.HN.DualPolygon.covol_map_scaled -->
**Lemma 16.** Let \(E\) be finite-dimensional real inner product space, let \(\varphi:E\to E\) be real-linear, and let \(\lambda>0\). Assume
\[
\langle \varphi x,\varphi y\rangle
=\lambda^2\langle x,y\rangle
\qquad(x,y\in E).
\]
If \(M\subseteq E\) is an integer lattice with the discrete topology, then
\[
\operatorname{covol}(\varphi(M))
=\lambda^{\operatorname{rk}_{\mathbb Z}(M)}
\operatorname{covol}(M),
\]
the rank is unchanged, and \(\varphi(M)\) is again discrete.

The scaling condition forces \(\varphi\) to be injective. The Gram matrix of a \(\mathbb Z\)-basis of \(M\) is multiplied by \(\lambda^2\), so its determinant is multiplied by \(\lambda^{2r}\), where \(r=\operatorname{rk}_{\mathbb Z}(M)\). Taking square roots gives the covolume formula. The rank is unchanged because \(\varphi\) identifies \(M\) with its image as an abelian group.

## The different ideal and the integral dual

<!-- lean: Formalism.HN.DualPolygon.misc_mem_dual_one -->
**Lemma 17.** For \(t\in K\),
\[
t\in \operatorname{dual}_{\mathbb Z}\bigl(\mathcal O_K\bigr)
\iff
\forall s\in\mathcal O_K,\ \exists z\in\mathbb Z,\ 
\operatorname{tr}_{K/\mathbb Q}(ts)=z.
\]
Here the left side is the trace dual of the unit fractional ideal. This is exactly the definition of the fractional-ideal dual.

<!-- lean: Formalism.HN.DualPolygon.misc_diff_mul -->
**Lemma 18.** In the group of fractional ideals of \(K\),
\[
\mathfrak D_K\cdot
\operatorname{dual}_{\mathbb Z}\bigl(\mathcal O_K\bigr)
=1.
\]
This is the standard relation between the different ideal and the inverse of the trace dual of the ring of integers.

<!-- lean: Formalism.HN.DualPolygon.dual_inf_ann_eq -->
**Lemma 19.** For \(\mathcal O_K\)-submodules \(A,N\subseteq V\),
\[
\operatorname{dualLat}(A)\cap\operatorname{Ann}(N)
=
\mathfrak D_K\cdot
\bigl(A^{\mathrm{tr}}\cap\operatorname{Ann}(N)\bigr).
\]
The proof uses Lemma 17 and Lemma 18: the trace dual of \(\mathcal O_K\) is the inverse different \(\mathfrak D_K^{-1}\), so \(\mathfrak D_K\cdot\mathfrak D_K^{-1}=\mathcal O_K\). Writing \(1=\sum_i r_i\eta_i\) with \(r_i\in\mathfrak D_K\) and \(\eta_i\in\mathfrak D_K^{-1}\), any \(f\in\operatorname{dualLat}(A)\cap\operatorname{Ann}(N)\) decomposes as \(f=\sum_i r_i(\eta_i f)\) with each \(\eta_i f\in A^{\mathrm{tr}}\cap\operatorname{Ann}(N)\), giving \(f\in\mathfrak D_K\cdot(A^{\mathrm{tr}}\cap\operatorname{Ann}(N))\). Conversely, any finite sum \(\sum_i r_i g_i\) with \(r_i\in\mathfrak D_K\) and \(g_i\in A^{\mathrm{tr}}\cap\operatorname{Ann}(N)\) lies in \(\operatorname{dualLat}(A)\cap\operatorname{Ann}(N)\) because \(\mathfrak D_K\cdot\mathfrak D_K^{-1}=\mathcal O_K\) and \(\operatorname{Ann}(N)\) is an \(\mathcal O_K\)-submodule.

## Twisting by ideals and index formulas

<!-- lean: Formalism.HN.DualPolygon.twist_span_smul -->
**Lemma 20.** Let \(Y\subseteq W\) be an \(\mathcal O_K\)-submodule of a finite-dimensional \(K\)-vector space \(W\), and let \(\mathfrak a\subseteq\mathcal O_K\) be a nonzero ideal. Then
\[
K\text{-span}(\mathfrak a Y)=K\text{-span}(Y).
\]
The inclusion \(\mathfrak a Y\subseteq Y\) gives one direction. For the reverse, choose \(0\neq \alpha\in\mathfrak a\). For \(y\in Y\), \(\alpha y\in\mathfrak a Y\), hence \(y=\alpha^{-1}(\alpha y)\) lies in the \(K\)-span of \(\mathfrak a Y\).

<!-- lean: Formalism.HN.DualPolygon.twist_prime_le -->
**Lemma 21.** Let \(Y\subseteq W\) be finitely generated, let \(\mathfrak p\subseteq\mathcal O_K\) be a nonzero maximal ideal, and let \(r=\dim_K K\text{-span}(Y)\). Then
\[
[Y:\mathfrak p Y]
\le |\mathcal O_K/\mathfrak p|^r.
\]
The quotient \(Y/\mathfrak p Y\) is a vector space over the finite residue field \(\mathcal O_K/\mathfrak p\). Its dimension is at most \(r\), so its cardinality is at most \(|\mathcal O_K/\mathfrak p|^r\). This cardinality is the index.

<!-- lean: Formalism.HN.DualPolygon.twist_le -->
**Lemma 22.** Let \(\mathfrak b\subseteq\mathcal O_K\) be a nonzero ideal and let \(Y\subseteq W\) be finitely generated. Then
\[
[Y:\mathfrak b Y]
\le |\mathcal O_K/\mathfrak b|^{r},
\qquad
r=\dim_K K\text{-span}(Y).
\]
The proof is by unique factorization of ideals. For a prime factor, use Lemma 21; multiplicativity of the index under products of ideals and Lemma 20 give the general case.

<!-- lean: Formalism.HN.DualPolygon.twist_torsionFree -->
**Lemma 23.** Every \(K\)-vector space, regarded as an additive group, is torsion-free.
If \(n y=0\) for a positive integer \(n\) and \(y\in W\), then \((n\cdot 1_K)y=0\). Since \(n\cdot 1_K\neq 0\) in characteristic zero, \(y=0\).

<!-- lean: Formalism.HN.DualPolygon.twist_finrank_int -->
**Lemma 24.** Assume \(K\) carries its conjugation structure and \(Y\subseteq W\) is finitely generated. Then
\[
\operatorname{rk}_{\mathbb Z}(Y)
=
[K:\mathbb Q]\dim_K\bigl(K\text{-span}(Y)\bigr).
\]
Choose the trivial matrix family \(X_v=1\) and use the place-lattice comparison: the realization identifies \(Y\) with a discrete integer lattice whose rank is \([K:\mathbb Q]\) times the \(K\)-dimension of its span.

<!-- lean: Formalism.HN.DualPolygon.twist_int -->
**Lemma 25.** Let \(Y\subseteq W\) be finitely generated, let \(m\) be a positive integer, and let \((m)\subseteq\mathcal O_K\) be the principal ideal generated by \(m\). Then
\[
[Y:(m)Y]=m^{\operatorname{rk}_{\mathbb Z}(Y)}.
\]
Multiplication by \(m\) identifies \(Y\) with \((m)Y\) as abelian groups, and on a free \(\mathbb Z\)-module of rank \(r\) its determinant has absolute value \(m^r\). This determinant is the index.

<!-- lean: Formalism.HN.DualPolygon.twist_absNorm_nat -->
**Lemma 26.** For a natural number \(m\in\mathbb N\),
\[
|\mathcal O_K/(m)|
=m^{[K:\mathbb Q]}.
\]
This is the formula for the absolute norm of a principal ideal generated by an integer.

<!-- lean: Formalism.HN.DualPolygon.twist_index -->
**Lemma 27.** Assume \(K\) is totally complex and carries its conjugation structure. Let \(Y\subseteq W\) be finitely generated and let \(\mathfrak b\subseteq\mathcal O_K\) be nonzero. Then
\[
[Y:\mathfrak b Y]
=
|\mathcal O_K/\mathfrak b|^{\dim_K K\text{-span}(Y)}.
\]
The inequality of Lemma 22 gives one bound. Let \(m=|\mathcal O_K/\mathfrak b|\). Since \(m\in\mathfrak b\), choose an ideal \(\mathfrak c\) with \(\mathfrak b\mathfrak c=(m)\). Then \(\mathfrak c\neq0\). Lemma 25 gives the index of \(mY\), and Lemma 24 gives
\[
[Y:mY]=m^{[K:\mathbb Q]r},
\qquad r=\dim_K K\text{-span}(Y).
\]
Because \(mY=\mathfrak c\mathfrak b Y\subseteq \mathfrak b Y\subseteq Y\), multiplicativity of the relative index gives
\[
[Y:mY]=[Y:\mathfrak b Y]\,[\mathfrak b Y:\mathfrak c\mathfrak b Y].
\]
By Lemma 22 applied to \(\mathfrak b\) and \(Y\),
\[
[Y:\mathfrak b Y]\le |\mathcal O_K/\mathfrak b|^r=m^r.
\]
By Lemma 22 applied to \(\mathfrak c\) and \(\mathfrak b Y\), together with Lemma 20 to identify \(K\text{-span}(\mathfrak b Y)=K\text{-span}(Y)\),
\[
[\mathfrak b Y:\mathfrak c\mathfrak b Y]\le |\mathcal O_K/\mathfrak c|^r.
\]
The product of these two upper bounds is
\[
(m|\mathcal O_K/\mathfrak c|)^r
=
|\mathcal O_K/(m)|^r
=
(m^{[K:\mathbb Q]})^r
=
m^{[K:\mathbb Q]r},
\]
where the middle equality uses Lemma 26. This equals \([Y:mY]\). Hence both inequalities are equalities, and in particular
\[
[Y:\mathfrak b Y]=m^r=|\mathcal O_K/\mathfrak b|^{\dim_K K\text{-span}(Y)}.
\]

## Dual frames, bases inside lattices, and dual lattices

<!-- lean: Formalism.HN.DualPolygon.dualFrame_unit -->
**Lemma 28.** If \(\det X_v\) is invertible for every \(v\), then \(\det \check X_v\) is invertible for every \(v\).
Indeed, \(\check X_v=(X_v^{\mathsf T})^{-1}\), so its determinant is \((\det X_v)^{-1}\).

<!-- lean: Formalism.HN.DualPolygon.dualFrame_dualFrame -->
**Lemma 29.** If every \(X_v\) is invertible, then
\[
\check{\check X}=X.
\]
This follows by taking inverse and transpose twice.

<!-- lean: Formalism.HN.DualPolygon.exists_basis_in -->
**Lemma 30.** Let \(V\) be finite-dimensional over \(K\), and let \(A\subseteq V\) be full. Then there exist \(n\) and a \(K\)-basis \(e_1,\dots,e_n\) of \(V\) such that \(e_i\in A\) for every \(i\).
Choose a maximal \(K\)-linearly independent subset of \(A\). Since \(A\) is full, it is a basis.

<!-- lean: Formalism.HN.DualPolygon.exists_int_smul_mem -->
**Lemma 31.** Let \(e_1,\dots,e_n\) be a \(K\)-basis of \(V\) contained in \(A\). For every \(w\in V\), there exists a nonzero integer \(c\) such that \(cw\in A\).
Write \(w=\sum a_i e_i\) with \(a_i\in K\). Since the \(a_i\) are algebraic over \(\mathbb Q\), there is a nonzero integer \(c\) with \(ca_i\in\mathcal O_K\) for all \(i\). Then \(cw=\sum (ca_i)e_i\in A\), because \(A\) is an \(\mathcal O_K\)-module and contains the \(e_i\).

<!-- lean: Formalism.HN.DualPolygon.dualLat_le_span -->
**Lemma 32.** If \(e_1,\dots,e_n\) is a \(K\)-basis of \(V\) contained in \(A\), then
\[
\operatorname{dualLat}(A)
\subseteq
\mathcal O_K\text{-span}\{e_1^\vee,\dots,e_n^\vee\}.
\]
For \(f\in\operatorname{dualLat}(A)\), each \(f(e_i)\in\mathcal O_K\). Expanding \(f\) in the dual basis gives \(f=\sum_i f(e_i)e_i^\vee\), so it lies in the stated span.

<!-- lean: Formalism.HN.DualPolygon.dualLat_fg -->
**Lemma 33.** If \(V\) is finite-dimensional over \(K\) and \(A\subseteq V\) is full, then \(\operatorname{dualLat}(A)\) is finitely generated as an \(\mathcal O_K\)-module.
By Lemma 30 choose a basis contained in \(A\). Lemma 32 embeds the dual lattice into a finitely generated free \(\mathcal O_K\)-module. Since \(\mathcal O_K\) is Noetherian, every submodule of a finitely generated module is finitely generated.

<!-- lean: Formalism.HN.DualPolygon.dualLat_span -->
**Lemma 34.** If \(V\) is finite-dimensional over \(K\), \(A\) is finitely generated, and \(A\) is full, then \(\operatorname{dualLat}(A)\) spans \(V^*\) over \(K\).
Choose a basis \(e_1,\dots,e_n\) of \(V\) contained in \(A\). Using the standard denominator-clearing property for lattices, there is a nonzero integer \(y\) such that \(y e_i^\vee\in\operatorname{dualLat}(A)\) for all \(i\). Since \(e_i^\vee=y^{-1}(y e_i^\vee)\), the dual basis lies in the \(K\)-span of \(\operatorname{dualLat}(A)\).

## The key covolume identity

<!-- lean: Formalism.HN.DualPolygon.eq_mul_of_log_eq_add -->
**Lemma 34a.** Let \(a,b,c\in\mathbb R\) satisfy \(a>0\), \(b>0\), \(c>0\), and
\[
\log a = \log b + \log c.
\]
Then \(a = bc\).

Rewrite the right-hand side as \(\log(bc)\) using \(b\neq 0\) and \(c\neq 0\). Since both \(a\) and \(bc\) are positive and \(\log\) is injective on \((0,\infty)\), it follows that \(a=bc\).

<!-- lean: Formalism.HN.DualPolygon.key_lemma -->
**Lemma 35 (Key lemma).** Assume \(K\) is totally complex. Let \(b\) be a finite \(K\)-basis of \(V\), let \(X_v\) be invertible for every \(v\), and let \(A\subseteq V\) be finitely generated and full. Let \(N\subseteq A\) be saturated in \(A\) with respect to \(\rho_{b,X}\). Put
\[
R=\operatorname{dualLat}(A)\cap\operatorname{Ann}(N).
\]
Then
\[
\operatorname{rkK}(R)+\operatorname{rkK}(N)=\dim_K V,
\]
and
\[
\begin{aligned}
&\operatorname{covol}\bigl(\operatorname{zl}(\rho_{b^\vee,\check X},R)\bigr)
\operatorname{covol}\bigl(\operatorname{zl}(\rho_{b,X},A)\bigr)
2^{[K:\mathbb Q]\operatorname{rkK}(R)}\\
&\qquad
=
|d_K|^{\operatorname{rkK}(R)}
\operatorname{covol}\bigl(\operatorname{zl}(\rho_{b,X},N)\bigr).
\end{aligned}
\]

The proof compares the two dual descriptions of the same lattice. Let \(A^{\mathrm{tr}}\) be the trace dual and put \(R^{\mathrm{tr}}=A^{\mathrm{tr}}\cap\operatorname{Ann}(N)\). Lemma 19 gives \(R=\mathfrak D_K R^{\mathrm{tr}}\). Lemma 14 identifies
\[
\operatorname{dualZ}(\operatorname{zl}(\rho_{b,X},A))\cap
\bigl(\mathbb R\text{-span}(\operatorname{zl}(\rho_{b,X},N))\bigr)^\perp
=
(2\Sigma)\bigl(\operatorname{zl}(\rho_{b^\vee,\check X},R^{\mathrm{tr}})\bigr).
\]
Lemma 15 identifies the left side with the dual of the quotient lattice
\[
Q=\operatorname{quot}\bigl(\operatorname{zl}(\rho_{b,X},A),\operatorname{zl}(\rho_{b,X},N)\bigr).
\]
Since \(N\) is saturated in \(A\), the quotient is discrete. The covolume of the dual quotient is the reciprocal of the covolume of the quotient, and the quotient covolume factors as
\[
\operatorname{covol}(\operatorname{zl}(\rho_{b,X},A))
=
\operatorname{covol}(\operatorname{zl}(\rho_{b,X},N))\,
\operatorname{covol}(Q).
\]
The relative index \([R^{\mathrm{tr}}:R]\) is computed by Lemma 27 and equals
\[
|\mathcal O_K/\mathfrak D_K|^{\operatorname{rkK}(R^{\mathrm{tr}})}
=
|d_K|^{\operatorname{rkK}(R)}.
\]
The reciprocal scaling \(\frac12\Sigma\) carries \(\operatorname{dualZ}(Q)\) to \(\operatorname{zl}(\rho_{b^\vee,\check X},R^{\mathrm{tr}})\). By Lemma 16, whose scaling factor is applied to a lattice of rank \([K:\mathbb Q]\operatorname{rkK}(R^{\mathrm{tr}})\), the covolume of \(\operatorname{zl}(\rho_{b^\vee,\check X},R^{\mathrm{tr}})\) is
\[
\left(\frac12\right)^{[K:\mathbb Q]\operatorname{rkK}(R^{\mathrm{tr}})}
\operatorname{covol}(\operatorname{dualZ}(Q)).
\]
Equivalently, the scaling \(2\Sigma\) multiplies covolumes by \(2^{[K:\mathbb Q]\operatorname{rkK}(R^{\mathrm{tr}})}\), not by \(2^{\dim E}\) in general. Combining these identities gives the displayed formula. The rank equality follows by comparing the \(\mathbb Z\)-ranks in the quotient duality, using \([K:\mathbb Q]\operatorname{rkK}(R)+[K:\mathbb Q]\operatorname{rkK}(N)=[K:\mathbb Q]\dim_K V\).

<!-- lean: Formalism.HN.DualPolygon.rpow_neg_half_nat_pow -->
**Lemma 36.** For \(D>0\) and \(k\in\mathbb N\),
\[
D^{-k/2}=\bigl(D^{-1/2}\bigr)^k.
\]
This is the power law for positive real bases.

<!-- lean: Formalism.HN.DualPolygon.rpow_neg_half_sq_mul -->
**Lemma 37.** For \(D>0\),
\[
\bigl(D^{-1/2}\bigr)^2D=1.
\]
Again this follows from the power laws for positive real bases.

<!-- lean: Formalism.HN.DualPolygon.ht_alg -->
**Lemma 38.** Let \(f,r,j\in\mathbb N\), \(D,u,\alpha,\beta,\gamma\in\mathbb R\). Assume
\[
u^2D=1,
\qquad
\alpha\beta\,2^{2fr}=D^r\gamma.
\]
Then
\[
2^{fr}u^r\alpha\,
\bigl(2^{f(r+j)}u^{r+j}\beta\bigr)
=
2^{fj}u^j\gamma.
\]
The proof rewrites the left side using \(u^{2r}=(u^2)^r\) and \(2^{2fr}\), then substitutes \(u^2D=1\) and the second assumed identity.

<!-- lean: Formalism.HN.DualPolygon.ht_dual_ann -->
**Lemma 39.** Assume \(K\) is totally complex. Let \(A\subseteq V\) be finitely generated and full, and let \(N\subseteq A\) be saturated in \(A\). Then
\[
\operatorname{ht}_{b^\vee,\check X}\bigl(\operatorname{dualLat}(A)\cap\operatorname{Ann}(N)\bigr)
\,
\operatorname{ht}_{b,X}(A)
=
\operatorname{ht}_{b,X}(N).
\]
Unfold the height formula and use Lemma 35. The rank equality in Lemma 35 replaces \(\operatorname{rkK}(R)+\operatorname{rkK}(N)\) by \(\dim_K V\). Since \(K\) is totally complex, \([K:\mathbb Q]=2n_\infty\), and the powers of \(2\) and \(|d_K|\) combine as in Lemma 38.

<!-- lean: Formalism.HN.DualPolygon.ht_bot -->
**Lemma 40.** For the zero submodule,
\[
\operatorname{ht}_{b,X}(0)=1.
\]
The realization of the zero submodule is the zero lattice, whose covolume is \(1\), and its rank is \(0\).

<!-- lean: Formalism.HN.DualPolygon.annO_bot -->
**Lemma 41.** The annihilator of the zero submodule is the whole dual space:
\[
\operatorname{Ann}(0)=V^*.
\]
Every linear functional vanishes on the zero vector.

<!-- lean: Formalism.HN.DualPolygon.ht_dual -->
**Lemma 42.** Assume \(K\) is totally complex. Let \(A\subseteq V\) be finitely generated and full. Then
\[
\operatorname{ht}_{b^\vee,\check X}\bigl(\operatorname{dualLat}(A)\bigr)
\,
\operatorname{ht}_{b,X}(A)
=
1.
\]
Apply Lemma 39 with \(N=0\), which is saturated in \(A\). Lemma 41 gives \(\operatorname{Ann}(0)=V^*\), and Lemma 40 gives \(\operatorname{ht}(0)=1\).

<!-- lean: Formalism.HN.DualPolygon.rkK_dualLat -->
**Lemma 43.** If \(A\subseteq V\) is finitely generated and full, then
\[
\operatorname{rkK}(\operatorname{dualLat}(A))=\dim_K V.
\]
Lemma 34 shows that \(\operatorname{dualLat}(A)\) spans \(V^*\) over \(K\). Hence its \(K\)-dimension is \(\dim_K V^*=\dim_K V\).

## Double duality and saturation

<!-- lean: Formalism.HN.DualPolygon.realize_eval -->
**Lemma 44.** Assume \(K\) is totally complex. For \(x\in V\),
\[
\rho_{b^{\vee\vee},\check{\check X}}\bigl(\operatorname{eval}(x)\bigr)
=
\rho_{b,X}(x),
\]
where \(\operatorname{eval}:V\to V^{**}\) is the canonical evaluation map.
Lemma 29 gives \(\check{\check X}=X\). The coordinate vector of \(\operatorname{eval}(x)\) in the double dual basis is the same as the coordinate vector of \(x\) in \(b\), so the realizations agree.

<!-- lean: Formalism.HN.DualPolygon.dual_dual -->
**Lemma 45.** Assume \(K\) is totally complex. Let \(A\subseteq V\) be finitely generated and full. Then
\[
\operatorname{eval}^{-1}\bigl(\operatorname{dualLat}(\operatorname{dualLat}(A))\bigr)=A.
\]
The inclusion \(A\subseteq \operatorname{eval}^{-1}(\operatorname{dualLat}(\operatorname{dualLat}(A)))\) is immediate from the definition of the dual lattice. For the reverse inclusion, compare the heights and ranks of \(A\) and its double predual. Lemma 44 identifies the realizations, and Lemma 42 applied twice shows that the corresponding lattices have the same covolume and the same rank. The index is therefore \(1\), so the inclusion is an equality.

<!-- lean: Formalism.HN.DualPolygon.sat_exists -->
**Lemma 46.** Assume \(K\) is totally complex. Let \(A\subseteq V\) be finitely generated, and let \(N\subseteq A\). Then there exists \(N'\subseteq V\) such that
\[
N\subseteq N'\subseteq A,\qquad
N'\text{ is saturated in }A,
\]
and
\[
\operatorname{rk}_{\rho_{b,X}}(N')
=
\operatorname{rk}_{\rho_{b,X}}(N),
\qquad
\deg_{\rho_{b,X}}(N)
\le
\deg_{\rho_{b,X}}(N').
\]
This is the real saturation theorem for a discrete integer lattice and a sublattice: a sublattice can be enlarged to a saturated sublattice of the same rank without decreasing the degree. It is applied after transporting \(N\) to \(\operatorname{zl}(\rho_{b,X},N)\) inside \(\operatorname{zl}(\rho_{b,X},A)\).

<!-- lean: Formalism.HN.DualPolygon.sat_of_ann -->
**Lemma 47.** Assume \(K\) is totally complex. Let \(A\subseteq V\) be finitely generated and full, and let \(R\subseteq\operatorname{dualLat}(A)\). Then there exists a saturated \(N\subseteq A\) such that
\[
R\subseteq \operatorname{dualLat}(A)\cap\operatorname{Ann}(N),
\qquad
\operatorname{rkK}(R)+\operatorname{rkK}(N)=\dim_K V.
\]
Let \(C\) be the dual coannihilator of \(R\) in \(V\), and let \(N=A\cap C\). Then \(N\) is saturated in \(A\). The rank formula is the standard duality identity
\[
\operatorname{rkK}(R)+\dim_K C=\dim_K V,
\]
and \(\operatorname{rkK}(N)=\dim_K C\). By definition of \(C\) as the dual coannihilator of \(R\), every functional in \(R\) vanishes on \(C\), hence on \(N\). Together with the hypothesis \(R\subseteq\operatorname{dualLat}(A)\), this gives \(R\subseteq\operatorname{dualLat}(A)\cap\operatorname{Ann}(N)\).

<!-- lean: Formalism.HN.DualPolygon.deg_R -->
**Lemma 48.** Assume \(K\) is totally complex. Let \(A\subseteq V\) be finitely generated and full, and let \(N\subseteq A\) be saturated. Put
\[
R=\operatorname{dualLat}(A)\cap\operatorname{Ann}(N).
\]
Then
\[
\deg_{\rho_{b^\vee,\check X}}(R)
=
\deg_{\rho_{b,X}}(N)-\deg_{\rho_{b,X}}(A)
+
\left(\log 2-\frac{\log |d_K|}{[K:\mathbb Q]}\right)
\operatorname{rk}_{\rho_{b^\vee,\check X}}(R),
\]
and
\[
\operatorname{rk}_{\rho_{b^\vee,\check X}}(R)
=
\operatorname{rk}_{\rho_{b,X}}(A)-\operatorname{rk}_{\rho_{b,X}}(N).
\]
Take logarithms in Lemma 35 and use \(\deg=-\log\operatorname{covol}\). The rank equality follows from the rank equality in Lemma 35 together with the place-lattice comparison.

<!-- lean: Formalism.HN.DualPolygon.corr_R -->
**Lemma 49.** Assume \(K\) is totally complex. Let \(A\subseteq V\) be finitely generated and full, and let \(R\subseteq\operatorname{dualLat}(A)\). Then there exists a saturated \(N\subseteq A\) such that
\[
\operatorname{rk}_{\rho_{b^\vee,\check X}}(R)
=
\operatorname{rk}_{\rho_{b^\vee,\check X}}
\bigl(\operatorname{dualLat}(A)\cap\operatorname{Ann}(N)\bigr),
\]
and
\[
\deg_{\rho_{b^\vee,\check X}}(R)
\le
\deg_{\rho_{b^\vee,\check X}}
\bigl(\operatorname{dualLat}(A)\cap\operatorname{Ann}(N)\bigr).
\]
Use Lemma 47 to obtain a saturated \(N\subseteq A\) with \(R\subseteq \operatorname{dualLat}(A)\cap\operatorname{Ann}(N)\) and \(\operatorname{rkK}(R)+\operatorname{rkK}(N)=\dim_K V\). Lemma 35 applied to \(N\) gives \(\operatorname{rkK}(\operatorname{dualLat}(A)\cap\operatorname{Ann}(N))+\operatorname{rkK}(N)=\dim_K V\), so \(\operatorname{rkK}(R)=\operatorname{rkK}(\operatorname{dualLat}(A)\cap\operatorname{Ann}(N))\). Multiplying by \([K:\mathbb Q]\) via the place-lattice structure theorem gives the stated equality of \(\rho_{b^\vee,\check X}\)-ranks. Since \(R\subseteq \operatorname{dualLat}(A)\cap\operatorname{Ann}(N)\subseteq \operatorname{dualLat}(A)\) and the two submodules have equal \(\rho_{b^\vee,\check X}\)-rank, the rank-monotone degree inequality from the basic saturation properties applied to the lattice \(\operatorname{dualLat}(A)\) yields \(\deg_{\rho_{b^\vee,\check X}}(R)\le \deg_{\rho_{b^\vee,\check X}}(\operatorname{dualLat}(A)\cap\operatorname{Ann}(N))\).

<!-- lean: Formalism.HN.DualPolygon.dual_ne_bot -->
**Lemma 50.** Assume \(K\) is totally complex. If \(A\subseteq V\) is finitely generated, full, and nonzero, then
\[
\operatorname{dualLat}(A)\neq 0.
\]
If the dual lattice were zero, its \(K\)-rank would be \(0\). But Lemma 43 gives \(\operatorname{rkK}(\operatorname{dualLat}(A))=\dim_K V\), and \(\dim_K V>0\) because \(A\neq0\) and \(A\) is full.

<!-- lean: Formalism.HN.DualPolygon.deg_dual -->
**Lemma 51.** Assume \(K\) is totally complex. Let \(A\subseteq V\) be finitely generated and full. Then
\[
\deg_{\rho_{b^\vee,\check X}}(\operatorname{dualLat}(A))
=
-\deg_{\rho_{b,X}}(A)
+
\left(\log 2-\frac{\log |d_K|}{[K:\mathbb Q]}\right)
\operatorname{rk}_{\rho_{b,X}}(A),
\]
and
\[
\operatorname{rk}_{\rho_{b^\vee,\check X}}(\operatorname{dualLat}(A))
=
\operatorname{rk}_{\rho_{b,X}}(A).
\]
Apply Lemma 48 with \(N=0\). Lemma 41 gives \(\operatorname{Ann}(0)=V^*\), and the zero lattice has degree \(0\) and rank \(0\).

<!-- lean: Formalism.HN.DualPolygon.key_one -->
**Lemma 52.** Assume \(K\) is totally complex. Let \(A\subseteq V\) be finitely generated and full, and let \(\theta\in\mathbb R\). Write
\[
c_2=\log 2-\frac{\log |d_K|}{[K:\mathbb Q]}.
\]
Then the following are equivalent:
\[
\forall R\subseteq\operatorname{dualLat}(A),\quad
\deg_{\rho_{b^\vee,\check X}}(R)
\le
\theta\,\operatorname{rk}_{\rho_{b^\vee,\check X}}(R),
\]
and
\[
\forall N\subseteq A,\quad
(c_2-\theta)
\bigl(\operatorname{rk}_{\rho_{b,X}}(A)-\operatorname{rk}_{\rho_{b,X}}(N)\bigr)
\le
\deg_{\rho_{b,X}}(A)-\deg_{\rho_{b,X}}(N).
\]
For the forward implication, enlarge a given \(N\subseteq A\) to a saturated \(N'\) using Lemma 46, apply the dual inequality to \(R=\operatorname{dualLat}(A)\cap\operatorname{Ann}(N')\), and use Lemma 48. For the reverse implication, use Lemma 49 to replace an arbitrary \(R\) by an intersection \(\operatorname{dualLat}(A)\cap\operatorname{Ann}(N)\) with no smaller degree and the same rank, then apply the assumed inequality to \(N\).

<!-- lean: Formalism.HN.DualPolygon.key_two -->
**Lemma 53.** Assume \(K\) is totally complex. Let \(A\subseteq V\) be finitely generated and full, and let \(\theta\in\mathbb R\). With \(c_2=\log 2-\log |d_K|/[K:\mathbb Q]\), the following are equivalent:
\[
\forall R\subseteq\operatorname{dualLat}(A),\quad
(c_2-\theta)
\bigl(
\operatorname{rk}_{\rho_{b^\vee,\check X}}(\operatorname{dualLat}(A))
-
\operatorname{rk}_{\rho_{b^\vee,\check X}}(R)
\bigr)
\le
\deg_{\rho_{b^\vee,\check X}}(\operatorname{dualLat}(A))
-
\deg_{\rho_{b^\vee,\check X}}(R),
\]
and
\[
\forall N\subseteq A,\quad
\deg_{\rho_{b,X}}(N)
\le
\theta\,\operatorname{rk}_{\rho_{b,X}}(N).
\]
The proof is analogous to Lemma 52, using Lemma 51 to express the degree and rank of the dual lattice, Lemma 46 to saturate submodules, and Lemma 48 to compare the two sides.

<!-- lean: Formalism.HN.DualPolygon.mu_dual -->
**Lemma 54.** Assume \(K\) is totally complex. Let \(A\subseteq V\) be finitely generated, full, and nonzero. With \(c_2=\log 2-\log |d_K|/[K:\mathbb Q]\),
\[
\operatorname{muMax}_{\rho_{b^\vee,\check X}}(\operatorname{dualLat}(A))
=
c_2-\operatorname{muMin}_{\rho_{b,X}}(A),
\]
and
\[
\operatorname{muMin}_{\rho_{b^\vee,\check X}}(\operatorname{dualLat}(A))
=
c_2-\operatorname{muMax}_{\rho_{b,X}}(A).
\]
The proof uses the slope characterization of \(\operatorname{muMax}\) and \(\operatorname{muMin}\) together with Lemmas 52 and 53. Lemma 52 converts a uniform upper bound on all slopes of dual sublattices into the corresponding lower bound for sublattices of \(A\); Lemma 53 converts the dual quotient inequalities into the opposite bound. Taking the least upper and greatest lower bounds gives the displayed formulas.

## The dual polygon identity

<!-- lean: Formalism.HN.dual_polygon_identity -->
**Theorem 55 (Dual polygon identity).** Assume \(K\) is a totally complex number field with its conjugation structure. Let \(V\) be a finite-dimensional \(K\)-vector space with a compatible \(\mathcal O_K\)-module structure, let \(b\) be a finite \(K\)-basis of \(V\), and let \(X_v\in\mathrm{GL}_I(\mathbb C)\) for every infinite place \(v\). Let \(A\subseteq V\) be a finitely generated full \(\mathcal O_K\)-submodule. Then:
1. \(\operatorname{dualLat}(A)\) is finitely generated.
2. \(\operatorname{dualLat}(A)\) is full in \(V^*\).
3. \(\operatorname{ht}_{b^\vee,\check X}(\operatorname{dualLat}(A))
   =1/\operatorname{ht}_{b,X}(A)\).
4. \(\operatorname{size}_{b^\vee,\check X}(\operatorname{dualLat}(A))
   =1/\operatorname{size}_{b,X}(A)\).
5. \(\operatorname{leastSize}_{b^\vee,\check X}(\operatorname{dualLat}(A))
   =1/\operatorname{largestSize}_{b,X}(A)\).
6. \(\operatorname{largestSize}_{b^\vee,\check X}(\operatorname{dualLat}(A))
   =1/\operatorname{leastSize}_{b,X}(A)\).
7. Under the canonical evaluation map \(V\to V^{**}\),
   \[
   \operatorname{eval}^{-1}\bigl(\operatorname{dualLat}(\operatorname{dualLat}(A))\bigr)=A.
   \]

Part 1 is Lemma 33, part 2 is Lemma 34, part 3 is Lemma 42, and part 7 is Lemma 45. Part 4 follows from part 3 together with Lemma 43, since the size function is the height raised to the reciprocal of twice \(n_\infty\) times the \(K\)-rank, and the \(K\)-rank of the dual lattice equals that of \(A\). Parts 5 and 6 follow from Lemma 54 and the standard maximal-slope description of the largest and smallest sizes. When \(A=0\), both sides in parts 5 and 6 are interpreted by the usual zero conventions, and the equalities reduce to \(0=0\).
