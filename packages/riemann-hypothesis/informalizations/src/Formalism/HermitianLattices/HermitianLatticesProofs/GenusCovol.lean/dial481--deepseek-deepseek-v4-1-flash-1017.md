---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/GenusCovol.lean"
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

The module proves the genus-invariance of covolumes for Hermitian lattices over the ring of integers of a number field. The central result is the proposition `GenusCovol`: if \(K\) is a number field, \(V\) is a finite-dimensional \(K\)-vector space, \(h\) is a positive definite Hermitian form, and \(M\) lies in the genus of an \(\mathcal O_K\)-lattice \(L\), then any trace-compatible Euclidean realization of these lattices has the same covolume for \(L\) and \(M\).

The proof has two layers. First, it develops purely algebraic facts about localizations of submodules, relative indices, and a local-to-global index-transfer lemma. Second, it uses integrality of algebraic integers to define the trace-dual lattice, proves a dual-basis/covolume-square identity, compares dual lattices locally at primes, and finally cancels a common nonzero index to obtain equality of covolumes.

## Relative indices and localized submodules

Let \(R\) be a commutative ring and \(W\) an \(R\)-module. For additive subgroups \(A,B\le W\), let \(\operatorname{ri}(A,B)\) denote the relative index, equal to the cardinality of \((A+B)/A\), interpreted as \(0\) when this cardinality is infinite. Thus if \(A\le B\), then \(\operatorname{ri}(A,B)=[B:A]\).

For a multiplicative submonoid \(S\subseteq R\) and an \(R\)-submodule \(L\le W\), define
\[
L_S=\{w\in W:\ \exists s\in S,\ sw\in L\}.
\]
This is an \(R\)-submodule, the \(S\)-localized enlargement of \(L\). The following elementary facts are established.

1. \(w\in L_S\) if and only if there exists \(s\in S\) with \(sw\in L\).
2. \(L\subseteq L_S\).
3. If \(L\subseteq M\), then \(L_S\subseteq M_S\).
4. \((L_S)_S=L_S\). The stated inclusion \((L_S)_S\subseteq L_S\) follows from multiplying denominators; the reverse inclusion is immediate from \(L\subseteq L_S\).
5. If \(Y\le W\) satisfies \(Y\subseteq X_{P^c}\) for every maximal ideal \(P\subset R\), where \(P^c=R\setminus P\), then \(Y\subseteq X\). Indeed, if \(y\in Y\setminus X\), the annihilator ideal \(\{r\in R: ry\in X\}\) is proper; extending it to a maximal ideal \(P\) contradicts \(y\in X_{P^c}\).

A pigeonhole lemma is also proved. Suppose \(\operatorname{ri}(X,Y)\ne0\), so the relative index is finite. Then for every \(r\in R\) and \(z\in Y\), there exist natural numbers \(m,k\) with \(k>0\) such that
\[
r^m z-r^{m+k}z\in X.
\]
The proof considers the infinite sequence of powers \(r^n z\) in the finite quotient \(Y/(X\cap Y)\) and applies pigeonhole.

From this pigeonhole lemma, two localization estimates follow. For any submonoid \(S\subseteq R\), if \(\operatorname{ri}(X,Y)\ne0\), then
\[
Y_S\subseteq Y+X_S.
\]
If \(P,Q\subset R\) are prime ideals, \(a\in P\setminus Q\), and \(\operatorname{ri}(X,Y)\ne0\), then
\[
Y_{Q^c}\subseteq (Y\cap X_{P^c})_{Q^c}.
\]
The second estimate uses the pigeonhole lemma with the element \(a\), together with the observation that \(1-a^k\in P^c\) when \(a\in P\).

Next, suppose \(X\subseteq Y\) and \(\operatorname{ri}(X,Y)\ne0\). Then
\[
\operatorname{ri}(Y\cap X_S,Y)=\operatorname{ri}(X_S,Y_S).
\]
Indeed, the first localization estimate gives \(Y_S=X_S+Y\), and the equality is the standard relative-index identity for the pair \(Y\cap X_S\subseteq Y\) and \(X_S\subseteq X_S+Y\).

A useful localization invariance is: if \(X\subseteq Z\subseteq X_S\), then
\[
Z_S=X_S.
\]
The inclusion \(Z_S\subseteq X_S\) follows from \(Z\subseteq X_S\) and idempotence of localization; the reverse follows from \(X\subseteq Z\).

The main algebraic input is the following local index-transfer lemma. Let \(n\ge0\). Let \(X\subseteq Y\) and \(X'\subseteq Y'\) be submodules with
\[
\operatorname{ri}(X,Y)=n,\qquad n\ne0,\qquad \operatorname{ri}(X',Y')\ne0.
\]
Assume that for every maximal ideal \(P\subset R\) there is an injective additive homomorphism \(f_P:W\to W\) such that
\[
f_P(X_{P^c})=X'_{P^c},\qquad f_P(Y_{P^c})=Y'_{P^c}.
\]
Then
\[
\operatorname{ri}(X',Y')=n.
\]
The proof is by strong induction on \(n\). If \(Y\subseteq X_{P^c}\) for every maximal \(P\), the separation lemma gives \(Y\subseteq X\), hence \(X=Y\) and similarly \(X'=Y'\), so both indices are \(1\). Otherwise choose a maximal \(P\) with \(Y\not\subseteq X_{P^c}\), and set
\[
Z=Y\cap X_{P^c},\qquad Z'=Y'\cap X'_{P^c}.
\]
Then \(X\subseteq Z\subseteq Y\). The index \(\operatorname{ri}(Z,Y)\) is strictly larger than \(1\), so multiplicativity of relative indices gives \(\operatorname{ri}(X,Z)<n\). The induction hypothesis applies to the pair \((X,Z)\) and \((X',Z')\). The local maps are constructed as follows: at the chosen prime \(P\), the original map \(f_P\) maps \(X_{P^c}\) onto \(X'_{P^c}\) and also \(Z_{P^c}=X_{P^c}\) onto \(Z'_{P^c}=X'_{P^c}\); at any other maximal ideal \(Q\), the second localization estimate shows that \(Z_{Q^c}=Y_{Q^c}\) and \(Z'_{Q^c}=Y'_{Q^c}\), so the map \(f_Q\) carries \((X_{Q^c},Z_{Q^c})\) to \((X'_{Q^c},Z'_{Q^c})\). The peel identity then identifies \(\operatorname{ri}(Z,Y)\) with \(\operatorname{ri}(X_{P^c},Y_{P^c})\), and similarly after transferring along the injective map. Combining these equalities with multiplicativity gives the claim.

## Integrality and the trace-dual lattice

Now let \(K\) be a number field with ring of integers \(\mathcal O_K\), equipped with a star-ring structure. Two elementary integrality facts are used.

First, for every \(r\in\mathcal O_K\), the star of the image of \(r\) in \(K\) again lies in the image of \(\mathcal O_K\). Equivalently,
\[
\operatorname{star}(\operatorname{alg}(r))\in \operatorname{alg}(\mathcal O_K),
\]
where \(\operatorname{alg}:\mathcal O_K\to K\) is the structure map. This holds because the star of an algebraic integer is again an algebraic integer.

Second, the structure map \(\mathcal O_K\to K\) is injective. Thus \(\mathcal O_K\) may be identified with its image in \(K\).

Let \(V\) be a \(K\)-vector space with an \(\mathcal O_K\)-module structure compatible with \(K\) via a scalar tower. Let
\[
h:V\times V\to K
\]
be a form that is conjugate-linear in the first variable and \(K\)-linear in the second. For an \(\mathcal O_K\)-submodule \(L\subseteq V\), define the trace-dual lattice
\[
\mathcal D_h(L)=\left\{y\in V:\ \forall x\in L,\ \operatorname{Tr}_{K/\mathbb Q}(h(x,y))\in\mathbb Z\right\}.
\]
This is an \(\mathcal O_K\)-submodule. Additivity is immediate. For scalar stability, if \(r\in\mathcal O_K\) and \(y\in\mathcal D_h(L)\), then for \(x\in L\) one moves \(r\) from the second argument to the first argument using conjugate-linearity; this replaces \(r\) by its star. The integrality fact above ensures that the starred element is still in \(\mathcal O_K\), so the required trace remains an integer. The construction is also invariant under equality of the form and the lattice: if \(h=h'\) and \(L=L'\), then \(\mathcal D_h(L)=\mathcal D_{h'}(L')\).

## Automorphisms, localization, and additive images

Let \(g:V\to V\) be a \(K\)-linear automorphism. For an \(\mathcal O_K\)-submodule \(Z\subseteq V\), let \(g(Z)\) denote its image under \(g\), regarded as an \(\mathcal O_K\)-submodule using the scalar tower. The following facts are established.

If \(S\subseteq T\) are submonoids of \(\mathcal O_K\), then
\[
(Z_S)_T=Z_T.
\]
The inclusion \((Z_S)_T\subseteq Z_T\) follows by multiplying denominators; the reverse follows from \(Z\subseteq Z_S\) and monotonicity.

For any submonoid \(S\subseteq\mathcal O_K\),
\[
g(Z_S)=(gZ)_S.
\]
This holds because \(g\) is \(K\)-linear and therefore commutes with the \(\mathcal O_K\)-scalar action.

For submodules \(A,B\subseteq V\),
\[
g(A\cap B)=gA\cap gB,
\]
since \(g\) is a bijection. Also,
\[
g(g^{-1}Z)=Z.
\]
Finally, if \(g(X)=Y\) as \(\mathcal O_K\)-submodules, then the image of the underlying additive subgroup of \(X\) under \(g\) is exactly the underlying additive subgroup of \(Y\). This is the bridge used later when passing from submodule images to additive relative indices.

## Local comparison of dual lattices

Let \(h\) be as above, and let \(\operatorname{Isom}(h)\) be the subgroup of \(K\)-linear automorphisms \(g\) satisfying
\[
h(gx,gy)=h(x,y)\qquad\text{for all }x,y\in V.
\]
For a prime ideal \(P\subset\mathcal O_K\), write \(P^c=\mathcal O_K\setminus P\). Let \(\sigma:\mathcal O_K\to\mathcal O_K\) be the involution induced by the star operation on \(K\) (using the injectivity and star-integrality of \(\mathcal O_K\hookrightarrow K\)), and let \(H_P\subseteq P^c\) be the Hermitian complement submonoid `hcompl`, generated by those \(s\in\mathcal O_K\) such that \(s\notin P\) and \(\sigma(s)\notin P\). The genus localization is \(\operatorname{loc}_P(L)=L_{H_P}\); by construction, \(\sigma(H_P)\subseteq H_P\subseteq P^c\).

The key local dual comparison is as follows. Let \(g\in\operatorname{Isom}(h)\), let \(P\) be a prime ideal, and let \(L,M\subseteq V\) be \(\mathcal O_K\)-submodules with \(M\) finitely generated. If
\[
M\subseteq g(\operatorname{loc}_P(L)),
\]
then
\[
g\bigl((\mathcal D_h(L))_{P^c}\bigr)\subseteq (\mathcal D_h(M))_{P^c}.
\]
The proof uses a finite generating set \(F\) of \(M\). For each generator \(m\in F\), the inclusion gives an element \(t_m\in H_P\) such that \(t_m\cdot g^{-1}m\in L\). Taking the product
\[
T=\prod_{m\in F} t_m
\]
gives a single multiplier \(T\in H_P\) with
\[
T\cdot g^{-1}(M)\subseteq L.
\]
Since \(H_P\) is \(\sigma\)-stable and contained in \(P^c\), we have \(\sigma(T)\in H_P\subseteq P^c\). This starred multiplier compensates for the conjugate-linear first argument.

Now take an element \(x\in g((\mathcal D_h(L))_{P^c})\). Then \(g^{-1}x\in(\mathcal D_h(L))_{P^c}\), so choose a further denominator \(s\in P^c\) with
\[
s\cdot g^{-1}x\in \mathcal D_h(L).
\]
For \(m\in M\), we have \(T\cdot g^{-1}m\in L\). Applying the defining integrality condition of the dual lattice to \(T\cdot g^{-1}m\in L\) and \(s\cdot g^{-1}x\in\mathcal D_h(L)\) gives an integer \(z\) such that
\[
\operatorname{Tr}_{K/\mathbb Q}\bigl(h(T\cdot g^{-1}m,\ s\cdot g^{-1}x)\bigr)=z.
\]
Using \(g\in\operatorname{Isom}(h)\) and the defining property of \(\sigma(T)\), this integer equals
\[
\operatorname{Tr}_{K/\mathbb Q}\bigl(h(m,\ (\sigma(T)s)\cdot x)\bigr).
\]
Thus \((\sigma(T)s)\cdot x\in\mathcal D_h(M)\). Since \(\sigma(T)s\in P^c\), it follows that \(x\in(\mathcal D_h(M))_{P^c}\). Hence the desired localization inclusion holds.

From this comparison, the local equality theorem follows. Let \(L,M\) be finitely generated \(\mathcal O_K\)-submodules, let \(P\) be prime, let \(g\in\operatorname{Isom}(h)\), and suppose
\[
g(\operatorname{loc}_P(L))=\operatorname{loc}_P(M).
\]
Then both equalities hold:
\[
g(L_{P^c})=M_{P^c},
\]
and
\[
g\bigl((\mathcal D_h(L))_{P^c}\bigr)=(\mathcal D_h(M))_{P^c}.
\]
The first equality uses the identity \((Z_S)_T=Z_T\) and the commutation of \(g\) with localization. The second follows by applying the local dual comparison in both directions: once with \(g\), \(L\), and \(M\), and once with \(g^{-1}\), \(M\), and \(L\), using that \(g^{-1}\) is also an isometry. The finiteness of \(L\) and \(M\) is used to apply the local dual comparison in both directions.

## Dual bases and the covolume-square identity

Let \(N\in\mathbb N\), and let
\[
\iota:V\to \mathbb R^N
\]
be an additive map. For an \(\mathcal O_K\)-submodule \(A\subseteq V\), let \(\iota_*(A)\subseteq \mathbb R^N\) be the image of the underlying additive subgroup of \(A\), regarded as a \(\mathbb Z\)-submodule. If \(A\subseteq B\), then \(\iota_*(A)\subseteq\iota_*(B)\). If \(\iota\) is injective, then relative indices are preserved:
\[
\operatorname{ri}(\iota_*(A),\iota_*(B))=\operatorname{ri}(A,B).
\]
This follows directly because an injective additive homomorphism identifies the relevant quotients.

Assume now that
\[
\langle \iota x,\iota y\rangle
=
\operatorname{Tr}_{K/\mathbb Q}(h(x,y))
\]
for all \(x,y\in V\), where the rational trace is regarded as a real number. Let \(M\subseteq V\) be an \(\mathcal O_K\)-submodule such that \(\iota_*(M)\) is discrete and is a full \(\mathbb Z\)-lattice in \(\mathbb R^N\). For a discrete full \(\mathbb Z\)-lattice \(\Lambda\subset\mathbb R^N\), let \(\operatorname{cov}(\Lambda)\) denote its covolume (`ZLattice.covolume`), i.e., the Lebesgue volume of a fundamental domain of \(\Lambda\) in \(\mathbb R^N\) (equivalently, \(\sqrt{\det(\langle b_i,b_j\rangle)}\) for any \(\mathbb Z\)-basis \((b_i)\) of \(\Lambda\)). Then there exists a real basis \(b\) of \(\mathbb R^N\) such that
\[
\iota_*(\mathcal D_h(M))=\operatorname{span}_{\mathbb Z}\{b\},
\]
and
\[
\operatorname{cov}(\iota_*(M))\cdot
\operatorname{cov}(\operatorname{span}_{\mathbb Z}\{b\})=1.
\]
The proof chooses a \(\mathbb Z\)-basis of \(\Lambda=\iota_*(M)\), lifts its elements to \(m_i\in M\), and forms the Gram matrix \(G\) with entries \(\operatorname{Tr}_{K/\mathbb Q}(h(m_i,m_j))\). The trace-inner-product compatibility identifies \(G\) with the Euclidean Gram matrix of the lifted basis. The inverse matrix \(G^{-1}\) produces elements \(y_i\in V\) satisfying
\[
\operatorname{Tr}_{K/\mathbb Q}(h(m_k,y_i))=\delta_{ki}.
\]
Thus the \(y_i\) lie in the dual lattice and their images form the dual real basis. The covolume product follows from the Gram determinant formula for covolumes.

Now suppose in addition that \(h\) is positive definite in the trace sense:
\[
x\ne0\implies \operatorname{Tr}_{K/\mathbb Q}(h(x,x))>0.
\]
Let \(A\subseteq V\) be an \(\mathcal O_K\)-submodule such that \(\iota_*(A)\) is discrete and is a full \(\mathbb Z\)-lattice. Let \(D\) be a positive integer such that
\[
D A\subseteq \mathcal D_h(A).
\]
Then
\[
\operatorname{ri}(A\cap\mathcal D_h(A),A)\ne0,
\]
\[
\operatorname{ri}(A\cap\mathcal D_h(A),\mathcal D_h(A))\ne0,
\]
and
\[
\operatorname{cov}(\iota_*(A))^2\cdot
\operatorname{ri}(A\cap\mathcal D_h(A),A)
=
\operatorname{ri}(A\cap\mathcal D_h(A),\mathcal D_h(A)).
\]
Here the relative indices are natural numbers cast to real numbers. The positivity of the trace form implies that \(\iota\) is injective: if \(\iota x=0\) with \(x\ne0\), then the trace of \(h(x,x)\) would be both positive and zero. The inclusion \(D A\subseteq \mathcal D_h(A)\) with \(D>0\) implies that the intersection \(A\cap\mathcal D_h(A)\) has finite index in both \(A\) and \(\mathcal D_h(A)\) and is itself a full \(\mathbb Z\)-lattice. Applying the covolume quotient formula for nested lattices to the triple
\[
A\cap\mathcal D_h(A)\subseteq A,\qquad
A\cap\mathcal D_h(A)\subseteq \mathcal D_h(A),
\]
and using the dual-basis product identity gives the displayed square relation.

## The genus covolume theorem

The main theorem is the proposition `GenusCovol`. Let \(K\) be a number field with a star-ring structure, let \(V\) be a finite-dimensional \(K\)-vector space with a compatible \(\mathcal O_K\)-module structure, and let
\[
h:V\times V\to K
\]
be a Hermitian form: conjugate-linear in the first variable, \(K\)-linear in the second, symmetric, and positive definite in the trace sense
\[
x\ne0\implies \operatorname{Tr}_{K/\mathbb Q}(h(x,x))>0.
\]
Let \(N\in\mathbb N\), let \(\iota:V\to\mathbb R^N\) be additive, and assume
\[
\langle \iota x,\iota y\rangle
=
\operatorname{Tr}_{K/\mathbb Q}(h(x,y))
\]
for all \(x,y\in V\), with the trace regarded as real. Let \(L\subseteq V\) be an \(\mathcal O_K\)-lattice in \(V\) (meaning a finitely generated \(\mathcal O_K\)-submodule spanning \(V\) over \(K\), i.e. `Submodule.IsLattice K L`), and let \(M\) belong to the genus `genus h L` (meaning \(M\) is an \(\mathcal O_K\)-lattice such that for every maximal ideal \(P\subset\mathcal O_K\), there exists \(g_P\in\operatorname{Isom}(h)\) with \(g_P(\operatorname{loc}_P(L))=\operatorname{loc}_P(M)\)). Assume that \(\iota_*(L)\) and \(\iota_*(M)\) are discrete full \(\mathbb Z\)-lattices in \(\mathbb R^N\) (in the sense of `IsZLattice`, spanning \(\mathbb R^N\) over \(\mathbb R\)). Then
\[
\operatorname{cov}(\iota_*(M))=\operatorname{cov}(\iota_*(L)).
\]

The proof proceeds as follows. Membership \(M\in\text{\texttt{genus h L}}\) gives that \(M\) is also a \(K\)-lattice and that for every maximal ideal \(P\subset\mathcal O_K\) there is an isometry \(g_P\in\operatorname{Isom}(h)\) satisfying
\[
g_P(\operatorname{loc}_P(L))=\operatorname{loc}_P(M).
\]
The local equality theorem then yields, for every maximal \(P\),
\[
g_P(L_{P^c})=M_{P^c},
\qquad
g_P\bigl((\mathcal D_h(L))_{P^c}\bigr)=(\mathcal D_h(M))_{P^c}.
\]
The scaling lemma `genusScale` provides a positive integer \(d\) such that for every lattice \(A\) in the genus of \(L\), one has \(h(x,y)\in d^{-1}\mathcal O_K\) for all \(x,y\in A\), and hence
\[
dA\subseteq \mathcal D_h(A).
\]
In particular, the covolume-square identity applies to both \(A=L\) and \(A=M\) with the same positive integer \(d\). Let
\[
A_L=L\cap\mathcal D_h(L),\qquad
A_M=M\cap\mathcal D_h(M).
\]
The square identity gives
\[
\operatorname{cov}(\iota_*(L))^2\operatorname{ri}(A_L,L)
=
\operatorname{ri}(A_L,\mathcal D_h(L)),
\]
and
\[
\operatorname{cov}(\iota_*(M))^2\operatorname{ri}(A_M,M)
=
\operatorname{ri}(A_M,\mathcal D_h(M)).
\]
To compare the indices, one uses the local index-transfer lemma. For each maximal ideal \(P\), the isometry \(g_P\) maps the \(P^c\)-localization of \(L\) onto that of \(M\), and the \(P^c\)-localization of \(\mathcal D_h(L)\) onto that of \(\mathcal D_h(M)\). Taking intersections of these two local equalities, using the identity \((A\cap B)_{P^c}=A_{P^c}\cap B_{P^c}\) and the fact that \(g_P\) preserves intersections, gives
\[
g_P\bigl((L\cap\mathcal D_h(L))_{P^c}\bigr)
=
(M\cap\mathcal D_h(M))_{P^c}.
\]
The additive-image lemma converts these submodule equalities into equalities of additive subgroups. The index-transfer lemma then gives
\[
\operatorname{ri}(A_M,M)=\operatorname{ri}(A_L,L),
\qquad
\operatorname{ri}(A_M,\mathcal D_h(M))
=
\operatorname{ri}(A_L,\mathcal D_h(L)).
\]
Substituting these equalities into the two square identities yields
\[
\operatorname{cov}(\iota_*(M))^2\operatorname{ri}(A_L,L)
=
\operatorname{cov}(\iota_*(L))^2\operatorname{ri}(A_L,L).
\]
The square identity for \(L\) also shows that \(\operatorname{ri}(A_L,L)\ne0\), so this common positive factor may be cancelled. Hence
\[
\operatorname{cov}(\iota_*(M))^2=\operatorname{cov}(\iota_*(L))^2.
\]
Both covolumes are positive, so finally
\[
\operatorname{cov}(\iota_*(M))=\operatorname{cov}(\iota_*(L)).
\]
This proves the genus-invariance of covolumes.
