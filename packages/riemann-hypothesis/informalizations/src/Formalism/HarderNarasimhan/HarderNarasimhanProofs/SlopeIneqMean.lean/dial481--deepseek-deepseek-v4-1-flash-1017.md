---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneqMean.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result of this module is the unconditional mean slope inequality for totally complex number fields: the proposition \(\operatorname{SlopeIneqMean}\) holds. The central idea is to prove the conditional implication “twisting invariance + place-lattice structure + abstract slope inequality \(\Longrightarrow\) mean slope inequality,” and then supply the three inputs from previously established parts of the development. The module also contains local lemmas identifying the realization of a Hermitian lattice with its complex place coordinates and controlling the resulting place-wise operator norms.

Throughout, \(K\) is a number field equipped with a star-ring structure. Let \(\operatorname{Pl}(K)\) be its set of infinite places, and for \(v\in\operatorname{Pl}(K)\) let \(v:K\to\mathbb C\) also denote its representative field embedding \(K\hookrightarrow\mathbb C\). We say \(K\) is totally complex if every infinite place of \(K\) is complex (equivalently, \(K\) has no real embedding). Let \(n_{\mathrm{Pl}}=|\operatorname{Pl}(K)|\). Let \(\mathcal O_K\) be the ring of integers, \(\Delta_K\) its discriminant, and \(d_K=[K:\mathbb Q]\).

## 1. Realization and place-wise norms

Let \(V\) be a \(K\)-vector space with finite basis \(b=(b_i)_{i\in\iota}\), where \(\iota\) is a finite index set. Let \(X=(X_v)_{v\in\operatorname{Pl}(K)}\) be a family of complex \(\iota\times\iota\) matrices. For \(x=\sum_{i\in\iota}a_i b_i\), define the complex coordinate vector
\[
\operatorname{vec}_{b,v}(x)=(v(a_i))_{i\in\iota},
\]
and set
\[
\xi_{b,X,v}(x)=X_v^{-1}\operatorname{vec}_{b,v}(x),
\]
where \(X_v^{-1}\) denotes the matrix inverse operation used in the definition of the coordinate map (the usual inverse when \(X_v\) is invertible).

The realization \(\mathcal R_{b,X}(x)\) is the element of the real Euclidean space on \(\operatorname{Pl}(K)\times\iota\times\{0,1\}\) whose coordinates are
\[
\mathcal R_{b,X}(x)(v,i,0)=\Re\bigl(\xi_{b,X,v}(x)_i\bigr),\qquad
\mathcal R_{b,X}(x)(v,i,1)=\Im\bigl(\xi_{b,X,v}(x)_i\bigr).
\]
For a complex vector \(u=(u_j)_{j\in\kappa}\), put
\[
\operatorname{cn}(u)=\Bigl(\sum_{j\in\kappa}|u_j|^2\Bigr)^{1/2}.
\]
Define the place-wise norm
\[
\nu_{b,X,v}(x)=\operatorname{cn}\bigl(\xi_{b,X,v}(x)\bigr).
\]
For a \(K\)-linear map \(\phi:V\to W\), with \(W\) having basis \(b'=(b'_j)_{j\in\kappa}\), let \(T\) be the matrix of \(\phi\) relative to \(b,b'\), and let \(T^{(v)}\) be its entrywise image under the embedding \(v\). Define
\[
Q_v=(X'_v)^{-1}T^{(v)}X_v.
\]
Thus \(Q_v\) acts by first applying \(X_v\), then \(T^{(v)}\), then \((X'_v)^{-1}\). This is a \(\kappa\times\iota\) complex matrix, acting from \(\mathbb C^\iota\) to \(\mathbb C^\kappa\). Let
\[
\operatorname{op}_{b,X,b',X',v}(\phi)=\lVert Q_v\rVert_{\mathrm{op}}
\]
be the operator norm of the continuous \(\mathbb C\)-linear map \(\mathbb C^\iota\to\mathbb C^\kappa\) given by matrix multiplication by \(Q_v\), where \(\mathbb C^\iota\) and \(\mathbb C^\kappa\) carry their standard Euclidean norms.

<!-- lean: Formalism.HN.PlaceOperatorNorms.realize_apply0 -->
**Lemma 1 (Real part of the realization).** For every \(x\in V\), \(v\in\operatorname{Pl}(K)\), and \(i\in\iota\),
\[
\mathcal R_{b,X}(x)(v,i,0)=\Re\bigl(\xi_{b,X,v}(x)_i\bigr).
\]

This follows directly from the definition of the realization.

<!-- lean: Formalism.HN.PlaceOperatorNorms.realize_apply1 -->
**Lemma 2 (Imaginary part of the realization).** For every \(x\in V\), \(v\in\operatorname{Pl}(K)\), and \(i\in\iota\),
\[
\mathcal R_{b,X}(x)(v,i,1)=\Im\bigl(\xi_{b,X,v}(x)_i\bigr).
\]

Again this follows directly from the definition of the realization.

<!-- lean: Formalism.HN.PlaceOperatorNorms.norm_sq_realize -->
**Lemma 3 (Squared norm of the realization).** For every \(x\in V\),
\[
\lVert \mathcal R_{b,X}(x)\rVert^2
=
\sum_{v\in\operatorname{Pl}(K)}\nu_{b,X,v}(x)^2.
\]

Expanding the Euclidean norm over the coordinates \((v,i,0)\) and \((v,i,1)\), and using \(|z|^2=(\Re z)^2+(\Im z)^2\), gives the sum over \(v\) of the squared Euclidean norms of the vectors \(\xi_{b,X,v}(x)\).

<!-- lean: Formalism.HN.PlaceOperatorNorms.cnorm_eq -->
**Lemma 4 (The auxiliary norm is the Euclidean norm).** For every finite index set \(\kappa\) and every \(u\in\mathbb C^\kappa\),
\[
\operatorname{cn}(u)=\lVert u\rVert_2,
\]
the usual Euclidean norm on the complex coordinate space.

This is exactly the definition of \(\operatorname{cn}\).

<!-- lean: Formalism.HN.PlaceOperatorNorms.fcoord_map -->
**Lemma 5 (Change of coordinates under a linear map).** Assume that \(X_v\) is invertible for every \(v\in\operatorname{Pl}(K)\). For every \(K\)-linear map \(\phi:V\to W\), every \(v\in\operatorname{Pl}(K)\), and every \(x\in V\),
\[
\xi_{b',X',v}(\phi x)=Q_v\,\xi_{b,X,v}(x),
\]
where \(Q_v=(X'_v)^{-1}T^{(v)}X_v\).

Proof. The coordinates of \(\phi x\) in the basis \(b'\), after applying the embedding \(v\), are obtained by applying the embedded matrix \(T^{(v)}\) to \(\operatorname{vec}_{b,v}(x)\):
\[
\operatorname{vec}_{b',v}(\phi x)=T^{(v)}\operatorname{vec}_{b,v}(x).
\]
Since \(X_v\) is invertible, \(\operatorname{vec}_{b,v}(x)=X_v\xi_{b,X,v}(x)\). Therefore, starting with \(\xi_{b,X,v}(x)\), first multiply by \(X_v\) to obtain \(\operatorname{vec}_{b,v}(x)\), then apply \(T^{(v)}\) to obtain \(\operatorname{vec}_{b',v}(\phi x)\), and finally multiply by \((X'_v)^{-1}\) to obtain \(\xi_{b',X',v}(\phi x)\). Thus
\[
\xi_{b',X',v}(\phi x)=(X'_v)^{-1}T^{(v)}X_v\,\xi_{b,X,v}(x)=Q_v\xi_{b,X,v}(x).
\]

<!-- lean: Formalism.HN.PlaceOperatorNorms.normAt_map_le -->
**Lemma 6 (Place-wise norm bound for a linear map).** Assume that \(X_v\) is invertible for every \(v\in\operatorname{Pl}(K)\). For every \(K\)-linear map \(\phi:V\to W\), every \(v\in\operatorname{Pl}(K)\), and every \(x\in V\),
\[
\nu_{b',X',v}(\phi x)
\le
\operatorname{op}_{b,X,b',X',v}(\phi)\,
\nu_{b,X,v}(x).
\]

Proof. By Lemma 5,
\[
\xi_{b',X',v}(\phi x)=Q_v\xi_{b,X,v}(x).
\]
Taking Euclidean norms and using the defining property of the operator norm gives
\[
\lVert Q_v\xi_{b,X,v}(x)\rVert
\le
\lVert Q_v\rVert_{\mathrm{op}}
\lVert \xi_{b,X,v}(x)\rVert.
\]
The left-hand side is \(\nu_{b',X',v}(\phi x)\), and the right-hand side is \(\operatorname{op}_{b,X,b',X',v}(\phi)\nu_{b,X,v}(x)\).

<!-- lean: Formalism.HN.PlaceOperatorNorms.opNormAt_smul -->
**Lemma 7 (Effect of positive scaling).** Assume that \(X'_v\) is invertible for every \(v\in\operatorname{Pl}(K)\). Let \(c:\operatorname{Pl}(K)\to\mathbb R\) satisfy \(c(v)>0\) for all \(v\), and define \(X^c_w=c(w)X'_w\). Then for every \(v\in\operatorname{Pl}(K)\) and every \(K\)-linear map \(\phi:V\to W\),
\[
\operatorname{op}_{b,X,b',X^c,v}(\phi)
=
c(v)^{-1}\operatorname{op}_{b,X,b',X',v}(\phi).
\]

Proof. For the scaled family \(X^c\), the matrix \(Q_v(X^c)\) is obtained by replacing \(X'_v\) with \(c(v)X'_v\) in \(Q_v\):
\[
Q_v(X^c)
=
(c(v)X'_v)^{-1}T^{(v)}X_v
=
c(v)^{-1}(X'_v)^{-1}T^{(v)}X_v
=
c(v)^{-1}Q_v(X').
\]
Since \(c(v)>0\), the scalar \(c(v)^{-1}\) is positive, and the operator norm scales by that positive scalar. The invertibility of \(X'_v\) justifies the identity for the inverse of the scaled matrix.

<!-- lean: Formalism.HN.PlaceOperatorNorms.opNormAt_pos -->
**Lemma 8 (Strict positivity of the place-wise operator norm).** Assume that \(X_v\) and \(X'_v\) are invertible for every \(v\in\operatorname{Pl}(K)\). If \(\phi:V\to W\) is a nonzero \(K\)-linear map, then for every \(v\in\operatorname{Pl}(K)\),
\[
\operatorname{op}_{b,X,b',X',v}(\phi)>0.
\]

Proof. Suppose that the operator norm were zero. Then the continuous \(\mathbb C\)-linear map given by multiplication by \(Q_v\) is zero, so \(Q_v=0\). Since \(X_v\) and \(X'_v\) are invertible,
\[
T^{(v)}=X'_v Q_v X_v^{-1}=0.
\]
The place embedding \(v:K\to\mathbb C\) is injective, so \(T=0\). But \(T\) is the matrix of \(\phi\) relative to the bases \(b,b'\), hence \(\phi=0\), contradicting the hypothesis \(\phi\ne0\). Thus the operator norm is strictly positive.

## 2. Slope-theoretic quantities

Let \(E\) be a finite-dimensional real inner product space. For a \(\mathbb Z\)-submodule \(N\le E\), define its rank
\[
r(N)=\dim_{\mathbb Z}N.
\]
If \(N\) is discrete, choose a \(\mathbb Z\)-basis \(e_1,\dots,e_r\) of \(N\) and set
\[
\operatorname{covol}(N)=\sqrt{\det\bigl(\langle e_i,e_j\rangle\bigr)_{i,j=1}^r};
\]
if \(N\) is not discrete, set \(\operatorname{covol}(N)=0\). Define the degree and slope by
\[
\deg(N)=-\log\operatorname{covol}(N),\qquad
\mu(N)=\frac{\deg(N)}{r(N)}.
\]
For an additive monoid homomorphism \(\rho:P\to E\) and an \(R\)-submodule \(L\le P\), put
\[
z_\rho(L)=\rho(L)\subseteq E
\]
viewed as a \(\mathbb Z\)-submodule, and write
\[
r_\rho(L)=r(z_\rho(L)),\qquad
\mu(\rho,L)=\mu(z_\rho(L)).
\]
The map \(\rho\) is called a lattice map on \(L\) if \(\rho|_L\) is injective and \(z_\rho(L)\) is discrete in \(E\). We write \(\operatorname{IsLat}(\rho,L)\) for this condition.

For \(\mathbb Z\)-submodules \(N\le L\le E\), say that \(N\) is saturated in \(L\) if every \(x\in L\) lying in the real span of \(N\) already belongs to \(N\). Let \(q(L,N)\) be the image of \(L\) under the orthogonal projection onto the orthogonal complement of the real span of \(N\); this is a \(\mathbb Z\)-submodule of \(E\). Define
\[
\mu_{\max}(\rho,L)
=
\sup\{\mu(\rho,S):S\le L,\ S\ne0\},
\]
and
\[
\mu_{\min}(\rho,L)
=
\inf\{\mu(q(z_\rho(L),z_\rho(S))):
S\le L,\ S\ne L,\ z_\rho(S)\text{ is saturated in }z_\rho(L)\}.
\]
For a real parameter \(\theta\), define
\[
\operatorname{step}(\rho,L,\theta)
=
\sup\{S\le L:S\ne0,\ \theta\le\mu_{\min}(\rho,S)\},
\]
where the supremum is taken in the lattice of \(R\)-submodules of \(P\).

Now return to the number field setting. For an \(\mathcal O_K\)-submodule \(A\le V\), let
\[
r_K(A)=\dim_K(KA),
\]
where \(KA\) is the \(K\)-span of \(A\) in \(V\). Define
\[
\mu^{\mathrm{def}}(b,X,A)
=
2\mu(\mathcal R_{b,X},A)-\log2+\frac{\log|\Delta_K|}{d_K},
\]
\[
\mu^{\mathrm{def}}_{\max}(b,X,A)
=
2\mu_{\max}(\mathcal R_{b,X},A)-\log2+\frac{\log|\Delta_K|}{d_K},
\]
\[
\mu^{\mathrm{def}}_{\min}(b,X,A)
=
2\mu_{\min}(\mathcal R_{b,X},A)-\log2+\frac{\log|\Delta_K|}{d_K}.
\]
Define the height
\[
\mathrm{ht}(b,X,A)
=
2^{n_{\mathrm{Pl}}r_K(A)}
|\Delta_K|^{-r_K(A)/2}
\operatorname{covol}\bigl(z_{\mathcal R_{b,X}}(A)\bigr).
\]
For a \(K\)-linear map \(\phi:V\to W\), define
\[
\mathrm{htMap}(b,X,b',X',\phi)
=
\frac1{n_{\mathrm{Pl}}}
\sum_{v\in\operatorname{Pl}(K)}
\log\bigl(\operatorname{op}_{b,X,b',X',v}(\phi)^2\bigr).
\]

The place-lattice property \(\operatorname{PlLat}\) is the proposition asserting that for every \(K\), every finite-dimensional \(K\)-vector space \(V\) equipped with a compatible \(\mathcal O_K\)-module structure, every finite basis \(b\) of \(V\), every family \(X=(X_v)\) of complex matrices with \(X_v\) invertible for all \(v\), and every finitely generated \(\mathcal O_K\)-submodule \(A\le V\), the map \(\mathcal R_{b,X}\) is a lattice map on \(A\), and one has
\[
r_{\mathcal R_{b,X}}(A)=d_K r_K(A),
\]
and
\[
\mathrm{ht}(b,X,A)>0.
\]

The twist property \(\operatorname{Twist}\) is the proposition asserting the following. Let \(K\) be totally complex. Let \(V\) be a \(K\)-vector space with a compatible \(\mathcal O_K\)-module structure, let \(b\) be a finite basis, and let \(X=(X_v)\) be a family of complex matrices with \(X_v\) invertible for every \(v\). Let \(c:\operatorname{Pl}(K)\to\mathbb R\) satisfy \(c(v)>0\) for all \(v\), and set \(X^c_v=c(v)X_v\). Put
\[
t=\frac1{n_{\mathrm{Pl}}}\sum_{v\in\operatorname{Pl}(K)}\log c(v).
\]
For every finitely generated \(\mathcal O_K\)-submodule \(L\le V\):
- if \(L\ne0\), then
\[
\mu(\mathcal R_{b,X^c},L)=\mu(\mathcal R_{b,X},L)+t,
\]
\[
\mu_{\max}(\mathcal R_{b,X^c},L)=\mu_{\max}(\mathcal R_{b,X},L)+t,
\qquad
\mu_{\min}(\mathcal R_{b,X^c},L)=\mu_{\min}(\mathcal R_{b,X},L)+t,
\]
and
\[
\mu^{\mathrm{def}}(b,X^c,L)=\mu^{\mathrm{def}}(b,X,L)+2t,
\]
\[
\mu^{\mathrm{def}}_{\max}(b,X^c,L)=\mu^{\mathrm{def}}_{\max}(b,X,L)+2t,
\qquad
\mu^{\mathrm{def}}_{\min}(b,X^c,L)=\mu^{\mathrm{def}}_{\min}(b,X,L)+2t;
\]
- for every real \(\theta\),
\[
\operatorname{step}(\mathcal R_{b,X^c},L,\theta+t)
=
\operatorname{step}(\mathcal R_{b,X},L,\theta).
\]

The abstract slope inequality \(\operatorname{SlopeIneq}\) is the proposition asserting the following. Let \(R\) be a ring, let \(P,Q\) be \(R\)-modules, let \(E,F\) be finite-dimensional real inner product spaces, and let \(\rho:P\to E\), \(\rho':Q\to F\) be additive monoid homomorphisms. Let \(L\le P\), \(M\le Q\) be \(R\)-submodules, and assume \(\operatorname{IsLat}(\rho,L)\) and \(\operatorname{IsLat}(\rho',M)\). Let \(\phi:L\to M\) be \(R\)-linear, let \(C>0\), and suppose
\[
\lVert \rho'(\phi(x))\rVert\le C\lVert \rho(x)\rVert
\]
for all \(x\in L\), where \(\phi(x)\in M\subseteq Q\) is regarded in \(Q\). Then:
- if \(\phi\ne0\), then
\[
\mu_{\min}(\rho,L)-\log C\le \mu_{\min}(\rho',\operatorname{im}\phi)
\]
and
\[
\mu_{\min}(\rho,L)\le \mu_{\max}(\rho',M)+\log C;
\]
- if \(\phi\) is injective and \(L\ne0\), then
\[
\mu_{\max}(\rho,L)\le \mu_{\max}(\rho',M)+\log C.
\]
Here \(\operatorname{im}\phi\) is the image submodule of \(M\).

The mean slope inequality \(\operatorname{SlopeIneqMean}\) is the proposition asserting the following. Let \(K\) be a totally complex number field with a star-ring structure. Let \(V,W\) be \(K\)-vector spaces equipped with compatible \(\mathcal O_K\)-module structures, let \(b,b'\) be finite bases, and let \(X,X'\) be families of complex matrices with \(X_v\) and \(X'_v\) invertible for all \(v\). Let \(\phi:V\to W\) be \(K\)-linear, and let \(A\le V\) be a finitely generated \(\mathcal O_K\)-submodule such that \(\phi(A)\ne0\), where \(\phi(A)\) denotes the image of \(A\) under the \(\mathcal O_K\)-linear map obtained by restricting scalars from \(K\) to \(\mathcal O_K\). Set \(A'=\phi(A)\). Then
\[
\mu^{\mathrm{def}}_{\min}(b,X,A)-\mathrm{htMap}(b,X,b',X',\phi)
\le
\mu^{\mathrm{def}}_{\min}(b',X',A').
\]
Moreover, for every finitely generated \(\mathcal O_K\)-submodule \(B\le W\) with \(A'\le B\),
\[
\mu^{\mathrm{def}}_{\min}(b,X,A)
\le
\mu^{\mathrm{def}}_{\max}(b',X',B)+\mathrm{htMap}(b,X,b',X',\phi),
\]
and if \(\phi\) is injective on \(A\), then
\[
\mu^{\mathrm{def}}_{\max}(b,X,A)
\le
\mu^{\mathrm{def}}_{\max}(b',X',B)+\mathrm{htMap}(b,X,b',X',\phi).
\]

<!-- lean: Formalism.HN.slopeIneqMean_of -->
**Theorem 9 (Conditional mean slope inequality).** Assume the twist property, the place-lattice property, and the abstract slope inequality. Then the mean slope inequality holds.

Proof. Let \(K,V,W,\iota,\kappa,b,X,b',X',\phi,A\) be as in the statement of the mean slope inequality. Put \(\rho=\mathcal R_{b,X}\), \(\rho'=\mathcal R_{b',X'}\), and \(A'=\phi(A)\). Since \(A'\ne0\), we have \(A\ne0\) and \(\phi\ne0\). By Lemma 8, for every \(v\in\operatorname{Pl}(K)\),
\[
\operatorname{op}_{b,X,b',X',v}(\phi)>0.
\]
Since \(K\) is totally complex, \(n_{\mathrm{Pl}}>0\). Set
\[
s=\frac12\mathrm{htMap}(b,X,b',X',\phi)
=
\frac1{n_{\mathrm{Pl}}}\sum_{v\in\operatorname{Pl}(K)}
\log\operatorname{op}_{b,X,b',X',v}(\phi).
\]
The second equality uses \(\operatorname{op}_{b,X,b',X',v}(\phi)>0\) to rewrite \(\log(\operatorname{op}^2)=2\log\operatorname{op}\). Define
\[
c(v)=\operatorname{op}_{b,X,b',X',v}(\phi)e^{-s}>0,
\]
and set \(X''_v=c(v)X'_v\). The matrix \(X''_v\) is invertible because \(c(v)>0\) and \(X'_v\) is invertible. Also
\[
\frac1{n_{\mathrm{Pl}}}\sum_{v\in\operatorname{Pl}(K)}\log c(v)=0.
\]
Indeed, \(\log c(v)=\log\operatorname{op}_{b,X,b',X',v}(\phi)-s\), and summing over \(v\) gives \(\sum_v\log c(v)=n_{\mathrm{Pl}}s-n_{\mathrm{Pl}}s=0\). By the twist property applied to \(X'\) and the positive function \(c\), whose twist parameter is \(0\), for every nonzero finitely generated \(\mathcal O_K\)-submodule \(B\le W\),
\[
\mu_{\min}(\mathcal R_{b',X''},B)=\mu_{\min}(\rho',B),
\qquad
\mu_{\max}(\mathcal R_{b',X''},B)=\mu_{\max}(\rho',B).
\]

For every \(v\), Lemma 7 gives
\[
\operatorname{op}_{b,X,b',X'',v}(\phi)=e^s,
\]
because \(c(v)^{-1}\operatorname{op}_{b,X,b',X',v}(\phi)=e^s\). Then Lemma 6 gives
\[
\nu_{b',X'',v}(\phi x)\le e^s\nu_{b,X,v}(x)
\]
for every \(x\in V\). Squaring and summing over \(v\), using Lemma 3, yields
\[
\lVert \mathcal R_{b',X''}(\phi x)\rVert
\le
e^s\lVert \mathcal R_{b,X}(x)\rVert,
\]
where the final inequality uses \(e^s>0\) to take square roots.

Now fix a finitely generated \(\mathcal O_K\)-submodule \(B\le W\) with \(A'\le B\). The submodule \(A'\) is finitely generated because \(A\) is finitely generated and \(\phi\) is \(\mathcal O_K\)-linear, and \(B\ne0\) because \(A'\ne0\) and \(A'\le B\). The place-lattice property gives \(\operatorname{IsLat}(\rho,A)\) and \(\operatorname{IsLat}(\mathcal R_{b',X''},B)\). Define \(\psi:A\to B\) by \(\psi(x)=\phi(x)\). This is \(\mathcal O_K\)-linear because \(\phi\) is \(K\)-linear and \(A'\le B\). It is nonzero because \(A'\ne0\). The bound above applies to \(\psi\). Applying the abstract slope inequality with constant \(C=e^s\) gives
\[
\mu_{\min}(\rho,A)-s\le \mu_{\min}(\mathcal R_{b',X''},A'),
\]
\[
\mu_{\min}(\rho,A)\le \mu_{\max}(\mathcal R_{b',X''},B)+s,
\]
and, if \(\phi\) is injective on \(A\),
\[
\mu_{\max}(\rho,A)\le \mu_{\max}(\mathcal R_{b',X''},B)+s.
\]
Here the image of \(\psi\) is \(A'\). Replacing \(\mathcal R_{b',X''}\) by \(\rho'=\mathcal R_{b',X'}\) using the twist equalities for the nonzero finitely generated submodules \(A'\) and \(B\), multiplying by \(2\), and using \(\mathrm{htMap}=2s\) together with the definitions of the \(\mu^{\mathrm{def}}\) quantities gives exactly the three inequalities in the mean slope inequality. This proves the theorem.

<!-- lean: Formalism.HN.slope_inequality_mean -->
**Theorem 10 (Mean slope inequality).** The mean slope inequality holds for every totally complex number field.

Proof. By Theorem 9, it suffices to establish the twist property, the place-lattice property, and the abstract slope inequality. These are supplied by previously established parts of the development: the twist property follows from the covolume rescaling formula, the place-lattice structure, and the shift invariance of the slope, maximum, minimum, and step functions under adding a constant, which also gives the \(\mu^{\mathrm{def}}\) equalities by their definitions; the place-lattice property is the place-lattice structure theorem; and the abstract slope inequality is the general slope inequality. Applying Theorem 9 gives the mean slope inequality unconditionally.
