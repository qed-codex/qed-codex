---
module: "src/Formalism/HarderNarasimhan/StatementPl.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the normalized height, size, local operator norm, and \(\mu\)-invariants for Hermitian lattices over a number field, and then states eight named assertions describing their expected behavior. The central normalization uses the number of infinite places and the logarithm of the absolute discriminant. The module itself only states these assertions; it contains no proofs of them.

Throughout, \(K\) is a number field equipped with its star structure, \(\mathcal O_K\) is its ring of integers, \(d_K\) is its discriminant, and \(\operatorname{InfinitePlace}(K)\) is its set of infinite places; \(K\) is totally complex if every infinite place of \(K\) is complex (i.e., \(K\) has no real embedding). For a finite index set \(\iota\), a \(K\)-vector space \(V\) with an \(\mathcal O_K\)-module structure, a \(K\)-basis \(b=(b_i)_{i\in\iota}\), and a family of complex matrices \(X_v=(X_{v,ij})_{i,j\in\iota}\) indexed by infinite places, write \(x=\sum_j z_j b_j\) and define
\[
y_{v,i}(x)=\sum_{j\in\iota} (X_v^{-1})_{ij}\,v(z_j)\in\mathbb C,
\]
where \(v\) denotes the chosen complex embedding representing the place. The additive map \(\operatorname{realize}(b,X):V\to E\) takes values in the Euclidean space \(E=\mathbb R^{\operatorname{InfinitePlace}(K)\times\iota\times\{0,1\}}\) by sending \(x\) to the coordinates \(\Re y_{v,i}(x)\) and \(\Im y_{v,i}(x)\). For \(v\in\operatorname{InfinitePlace}(K)\) and \(x,y\in V\), set
\[
\operatorname{majAt}(b,X,v,x,y)=\sum_{i\in\iota}\overline{y_{v,i}(x)}\,y_{v,i}(y).
\]
For an integer lattice \(M\) in a finite-dimensional real inner product space, \(\operatorname{covol}(M)\) is the square root of the determinant of its Gram matrix when \(M\) is discrete, and \(0\) otherwise. For an additive hom \(\rho:V\to E\) and an \(\mathcal O_K\)-submodule \(N\le V\), \(\operatorname{zl}(\rho,N)\) is the integer lattice \(\rho(N)\subset E\). The \(\mathbb Z\)-rank of an integer lattice \(M\) is written \(\operatorname{rank}_{\mathbb Z}(M)=\dim_{\mathbb Z}M\), its degree is \(\deg(M)=-\log\operatorname{covol}(M)\), and its slope is
\[
\operatorname{slope}_{\mathbb Z}(M)=\frac{\deg(M)}{\operatorname{rank}_{\mathbb Z}(M)}.
\]
For an additive hom \(\rho\) and submodule \(N\), write \(\operatorname{slope}(\rho,N)=\operatorname{slope}_{\mathbb Z}(\operatorname{zl}(\rho,N))\). For integer lattices \(M,N\subset E\), \(\operatorname{quot}(M,N)\) is the image of \(M\) under orthogonal projection onto the real orthogonal complement of the real span of \(N\). A sublattice \(N\le L\) in \(E\) is saturated if \(L\cap\operatorname{span}_{\mathbb R} N=N\); for an additive hom \(\rho\), an \(\mathcal O_K\)-submodule \(N\le L\) is saturated in \(L\) with respect to \(\rho\) when \(\operatorname{zl}(\rho,N)\) is saturated in \(\operatorname{zl}(\rho,L)\). We write
\[
\mu_{\max}(\rho,L)=\sup\{\operatorname{slope}(\rho,N):N\le L,\ N\ne 0\},
\]
and
\[
\mu_{\min}(\rho,L)=\inf\{\operatorname{slope}_{\mathbb Z}(\operatorname{quot}(\operatorname{zl}(\rho,L),\operatorname{zl}(\rho,N))):N\le L\text{ saturated},\ N\ne L\}.
\]
For a threshold \(\theta\in\mathbb R\),
\[
\operatorname{hnStep}(\rho,L,\theta)=\sup\{N\le L:N\ne 0,\ \theta\le\mu_{\min}(\rho,N)\},
\]
the supremum being taken in the lattice of \(\mathcal O_K\)-submodules. Finally, a submodule \(L\) is a lattice for \(\rho\) if \(\rho\) is injective on \(L\) and \(\operatorname{zl}(\rho,L)\) is discrete.

<!-- lean: Formalism.HN.nPl -->
**Definition 1 (Number of infinite places).** For a number field \(K\), let \(n_{\mathrm{Pl}}(K)\) be the cardinality of \(\operatorname{InfinitePlace}(K)\).

<!-- lean: Formalism.HN.logDisc -->
**Definition 2 (Logarithm of the discriminant).** For a number field \(K\), let
\[
\log\operatorname{Disc}(K)=\log |d_K|.
\]

<!-- lean: Formalism.HN.rkK -->
**Definition 3 (\(K\)-rank of a lattice).** For an \(\mathcal O_K\)-submodule \(L\le V\), define
\[
\operatorname{rk}_K(L)=\dim_K(K L),
\]
where \(K L\) is the \(K\)-linear span of \(L\) in \(V\).

<!-- lean: Formalism.HN.ht -->
**Definition 4 (Height).** For a basis \(b\), matrices \(X\), and an \(\mathcal O_K\)-submodule \(L\le V\), set
\[
H(b,X,L)=2^{\,n_{\mathrm{Pl}}(K)\operatorname{rk}_K(L)}
|d_K|^{-\operatorname{rk}_K(L)/2}
\operatorname{covol}\!\left(\operatorname{zl}(\operatorname{realize}(b,X),L)\right).
\]

<!-- lean: Formalism.HN.size -->
**Definition 5 (Size).** For the same data, define
\[
\operatorname{size}(b,X,L)=
H(b,X,L)^{\,1/(2\,n_{\mathrm{Pl}}(K)\operatorname{rk}_K(L))}.
\]

<!-- lean: Formalism.HN.htQ -->
**Definition 6 (Quotient height).** For \(\mathcal O_K\)-submodules \(L\) and \(S\) of \(V\), put \(\rho=\operatorname{realize}(b,X)\) and
\[
H_Q(b,X,L,S)=
2^{\,n_{\mathrm{Pl}}(K)(\operatorname{rk}_K(L)-\operatorname{rk}_K(S))}
|d_K|^{-(\operatorname{rk}_K(L)-\operatorname{rk}_K(S))/2}
\operatorname{covol}\!\left(\operatorname{quot}(\operatorname{zl}(\rho,L),\operatorname{zl}(\rho,S))\right).
\]

<!-- lean: Formalism.HN.sizeQ -->
**Definition 7 (Quotient size).** For \(\mathcal O_K\)-submodules \(L\) and \(S\) of \(V\), define
\[
\operatorname{size}_Q(b,X,L,S)=
H_Q(b,X,L,S)^{\,1/(2\,n_{\mathrm{Pl}}(K)(\operatorname{rk}_K(L)-\operatorname{rk}_K(S)))}.
\]

<!-- lean: Formalism.HN.leastSize -->
**Definition 8 (Least size).** For an \(\mathcal O_K\)-submodule \(B\le V\), define
\[
\operatorname{leastSize}(b,X,B)=
\inf\{\operatorname{size}(b,X,N):N\le B,\ N\ne 0\}.
\]

<!-- lean: Formalism.HN.largestSize -->
**Definition 9 (Largest quotient size).** For an \(\mathcal O_K\)-submodule \(A\le V\), with \(\rho=\operatorname{realize}(b,X)\), define
\[
\operatorname{largestSize}(b,X,A)=
\sup\{\operatorname{size}_Q(b,X,A,S):
S\text{ saturated in }A\text{ with respect to }\rho,\ S\ne A\}.
\]

<!-- lean: Formalism.HN.gramPl -->
**Definition 10 (Local Gram matrix).** For \(v\in\operatorname{InfinitePlace}(K)\), a natural number \(j\), and a tuple \(e=(e_0,\dots,e_{j-1})\) in \(V\), let \(\operatorname{Gram}_{b,X,v}(e)\) be the \(j\times j\) complex matrix with entries
\[
\operatorname{Gram}_{b,X,v}(e)_{a,c}=
\operatorname{majAt}(b,X,v,e_a,e_c).
\]

<!-- lean: Formalism.HN.opNormAt -->
**Definition 11 (Local operator norm).** For \(K\)-vector spaces \(V\) and \(W\), let \(b\) be a \(K\)-basis of \(V\), \(X\) a family of complex matrices indexed by \(\iota\), \(\kappa\) a finite index set, \(b'\) a \(K\)-basis of \(W\), and \(X'\) a family of complex matrices indexed by \(\kappa\). For a \(K\)-linear map \(\phi:V\to W\), let \(M\) be its matrix in the bases \(b,b'\). For each infinite place \(v\), let \(M_v\) be the matrix obtained by applying the embedding \(v\) to the entries of \(M\), and set
\[
A_v=(X'_v)^{-1}M_v X_v.
\]
Then \(\operatorname{opNormAt}(b,X,b',X',v,\phi)\) is the operator norm of the linear map \(\mathbb C^\iota\to\mathbb C^\kappa\) given by \(A_v\), with respect to the Euclidean norms.

<!-- lean: Formalism.HN.htMap -->
**Definition 12 (Height of a map).** For \(\phi:V\to W\), define
\[
\operatorname{htMap}(b,X,b',X',\phi)=
\frac1{n_{\mathrm{Pl}}(K)}\sum_{v\in\operatorname{InfinitePlace}(K)}
\log\!\left(\operatorname{opNormAt}(b,X,b',X',v,\phi)^2\right).
\]

<!-- lean: Formalism.HN.muDef -->
**Definition 13 (Normalized slope \(\mu\)).** For an \(\mathcal O_K\)-submodule \(L\le V\), define
\[
\mu_{\mathrm{def}}(b,X,L)=
2\operatorname{slope}(\operatorname{realize}(b,X),L)
-\log 2+\frac{\log |d_K|}{[K:\mathbb Q]}.
\]

<!-- lean: Formalism.HN.muMaxDef -->
**Definition 14 (Normalized maximal slope).** Define
\[
\mu_{\max,\mathrm{def}}(b,X,L)=
2\mu_{\max}(\operatorname{realize}(b,X),L)
-\log 2+\frac{\log |d_K|}{[K:\mathbb Q]}.
\]

<!-- lean: Formalism.HN.muMinDef -->
**Definition 15 (Normalized minimal slope).** Define
\[
\mu_{\min,\mathrm{def}}(b,X,L)=
2\mu_{\min}(\operatorname{realize}(b,X),L)
-\log 2+\frac{\log |d_K|}{[K:\mathbb Q]}.
\]

<!-- lean: Formalism.HN.PlLat -->
**Definition 16 (The lattice property assertion).** For every number field \(K\) with its star structure, every \(K\)-vector space \(V\) with compatible \(\mathcal O_K\)-module structure, every finite index set \(\iota\) with a \(K\)-basis \(b\), every family \(X_v\) of complex matrices with \(\det X_v\ne0\) for all \(v\), and every finitely generated \(\mathcal O_K\)-submodule \(L\le V\), the following hold:
1. \(\operatorname{realize}(b,X)\) is injective on \(L\), and \(\operatorname{zl}(\operatorname{realize}(b,X),L)\) is discrete;
2. \(\operatorname{rank}_{\mathbb Z}(\operatorname{zl}(\operatorname{realize}(b,X),L))=[K:\mathbb Q]\operatorname{rk}_K(L)\);
3. \(H(b,X,L)>0\).

<!-- lean: Formalism.HN.HtGram -->
**Definition 17 (Height–Gram identity assertion).** Assume \(K\) is totally complex. Let \(b\) be a \(K\)-basis of \(V\), let \(X_v\) have nonzero determinant for all \(v\), let \(j\) be a natural number, and let \(e:\{0,\dots,j-1\}\to V\) be linearly independent over \(K\). Put \(L_e=\sum_i\mathcal O_K e_i\). Then
\[
H(b,X,L_e)=
\prod_{v\in\operatorname{InfinitePlace}(K)}
\Re\det\bigl(\operatorname{Gram}_{b,X,v}(e)\bigr).
\]
Moreover, for every finitely generated \(\mathcal O_K\)-submodule \(L\le V\) with \(L_e\le L\) and \(\operatorname{rk}_K(L)=j\),
\[
H(b,X,L)\cdot [L:L_e]_{\mathrm{rel}}=H(b,X,L_e),
\]
where \([L:L_e]_{\mathrm{rel}}\) is the relative index of the additive subgroup of \(L_e\) inside that of \(L\).

<!-- lean: Formalism.HN.SizeMu -->
**Definition 18 (Size–\(\mu\) relation assertion).** Assume \(K\) is totally complex. Let \(b\) be a \(K\)-basis of \(V\), let \(X_v\) have nonzero determinant for all \(v\), and put
\[
\gamma=\frac{\log 2}{2}-\frac{\log |d_K|}{2[K:\mathbb Q]}.
\]
For every finitely generated nonzero \(\mathcal O_K\)-submodule \(L\le V\), with \(\rho=\operatorname{realize}(b,X)\), the following hold:
1. \(\operatorname{size}(b,X,L)=\exp(\gamma-\operatorname{slope}(\rho,L))\).
2. \(\mu_{\mathrm{def}}(b,X,L)=-2\log(\operatorname{size}(b,X,L))\).
3. For every saturated proper \(S\le L\) with respect to \(\rho\),
\[
\operatorname{size}_Q(b,X,L,S)=
\exp\!\left(\gamma-\operatorname{slope}_{\mathbb Z}
\bigl(\operatorname{quot}(\operatorname{zl}(\rho,L),\operatorname{zl}(\rho,S))\bigr)\right).
\]
4. \(\operatorname{leastSize}(b,X,L)=\exp(\gamma-\mu_{\max}(\rho,L))\).
5. \(\operatorname{largestSize}(b,X,L)=\exp(\gamma-\mu_{\min}(\rho,L))\).
6. For every finitely generated \(L'\le V\) with \(L\le L'\) and \(\operatorname{rk}_K(L')=\operatorname{rk}_K(L)\),
\[
H(b,X,L')\le H(b,X,L).
\]

<!-- lean: Formalism.HN.HtImage -->
**Definition 19 (Height under a linear map assertion).** Assume \(K\) is totally complex. Let \(b,X\) and \(b',X'\) be data on \(V\) and \(W\) as above, with all matrices \(X_v\) and \(X'_v\) having nonzero determinant. Let \(\phi:V\to W\) be \(K\)-linear and let \(A\le V\) be a finitely generated \(\mathcal O_K\)-submodule. Write \(\rho=\operatorname{realize}(b,X)\). Then:
1. \(A\cap\ker\phi\) is saturated in \(A\) with respect to \(\rho\).
2. With \(\phi(A)\) the image of \(A\) under the \(\mathcal O_K\)-linear restriction of \(\phi\),
\[
H(b',X',\phi(A))
\le
\left(\prod_{v\in\operatorname{InfinitePlace}(K)}
\operatorname{opNormAt}(b,X,b',X',v,\phi)^{2\operatorname{rk}_K(\phi(A))}\right)
H_Q(b,X,A,A\cap\ker\phi).
\]

<!-- lean: Formalism.HN.SizeIneq -->
**Definition 20 (Size inequality assertion).** Assume \(K\) is totally complex. Let \(b,X\) and \(b',X'\) have all matrices \(X_v,X'_v\) with nonzero determinant. Let \(\phi:V\to W\) be \(K\)-linear, and let \(A\le V\), \(B\le W\) be finitely generated \(\mathcal O_K\)-submodules. If \(\phi(A)\le B\) and \(\phi(A)\ne0\), then
\[
\frac{\operatorname{leastSize}(b',X',B)}
{\operatorname{largestSize}(b,X,A)}
\le
\left(\prod_{v\in\operatorname{InfinitePlace}(K)}
\operatorname{opNormAt}(b,X,b',X',v,\phi)\right)^{1/n_{\mathrm{Pl}}(K)}.
\]

<!-- lean: Formalism.HN.Twist -->
**Definition 21 (Twisting assertion).** Assume \(K\) is totally complex. Let \(b\) be a \(K\)-basis of \(V\), let \(X_v\) have nonzero determinant for all \(v\), and let \(c_v>0\) for all infinite places \(v\). Put \(X'_v=c_v X_v\) and
\[
t=\frac1{n_{\mathrm{Pl}}(K)}\sum_{v\in\operatorname{InfinitePlace}(K)}\log c_v.
\]
Then for every finitely generated \(\mathcal O_K\)-submodule \(L\le V\):
1. If \(L\ne0\), then
\[
\operatorname{slope}(\operatorname{realize}(b,X'),L)=
\operatorname{slope}(\operatorname{realize}(b,X),L)+t.
\]
2. If \(L\ne0\), then
\[
\mu_{\max}(\operatorname{realize}(b,X'),L)=\mu_{\max}(\operatorname{realize}(b,X),L)+t,
\]
and
\[
\mu_{\min}(\operatorname{realize}(b,X'),L)=\mu_{\min}(\operatorname{realize}(b,X),L)+t.
\]
3. If \(L\ne0\), then
\[
\mu_{\mathrm{def}}(b,X',L)=\mu_{\mathrm{def}}(b,X,L)+2t,
\]
and the analogous identities hold for \(\mu_{\max,\mathrm{def}}\) and \(\mu_{\min,\mathrm{def}}\) with the same additive term \(2t\).
4. For every \(\theta\in\mathbb R\),
\[
\operatorname{hnStep}(\operatorname{realize}(b,X'),L,\theta+t)=
\operatorname{hnStep}(\operatorname{realize}(b,X),L,\theta).
\]

<!-- lean: Formalism.HN.SlopeIneqMean -->
**Definition 22 (Slope inequality with mean assertion).** Assume \(K\) is totally complex. Let \(b,X\) and \(b',X'\) have all matrices \(X_v,X'_v\) with nonzero determinant. Let \(\phi:V\to W\) be \(K\)-linear and let \(A\le V\) be a finitely generated \(\mathcal O_K\)-submodule with \(\phi(A)\ne0\). Then
\[
\mu_{\min,\mathrm{def}}(b,X,A)-\operatorname{htMap}(b,X,b',X',\phi)
\le
\mu_{\min,\mathrm{def}}(b',X',\phi(A)).
\]
For every finitely generated \(\mathcal O_K\)-submodule \(B\le W\) with \(\phi(A)\le B\),
\[
\mu_{\min,\mathrm{def}}(b,X,A)
\le
\mu_{\max,\mathrm{def}}(b',X',B)+\operatorname{htMap}(b,X,b',X',\phi),
\]
and if \(\phi\) is injective on \(A\), then
\[
\mu_{\max,\mathrm{def}}(b,X,A)
\le
\mu_{\max,\mathrm{def}}(b',X',B)+\operatorname{htMap}(b,X,b',X',\phi).
\]

<!-- lean: Formalism.HN.RescaleCovol -->
**Definition 23 (Covolume under rescaling assertion).** Assume \(K\) is totally complex. Let \(b\) be a \(K\)-basis of \(V\), let \(X_v\) have nonzero determinant for all \(v\), and let \(c_v>0\) for all infinite places \(v\). Put \(X'_v=c_v X_v\). For every finitely generated \(\mathcal O_K\)-submodule \(N\le V\),
\[
\operatorname{covol}\!\left(\operatorname{zl}(\operatorname{realize}(b,X'),N)\right)
=
\left(\prod_{v\in\operatorname{InfinitePlace}(K)}c_v\right)^{-2\operatorname{rk}_K(N)}
\operatorname{covol}\!\left(\operatorname{zl}(\operatorname{realize}(b,X),N)\right).
\]
