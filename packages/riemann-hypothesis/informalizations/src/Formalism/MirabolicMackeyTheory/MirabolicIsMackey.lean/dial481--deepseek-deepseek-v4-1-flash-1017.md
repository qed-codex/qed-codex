---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicIsMackey.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We assemble a sequence of quantitative theorems in the local and global theory of mirabolic Mackey pairs, lattice indices, and ramified places. The central objects are a number field with involution, its ring of integers, height-one primes, local indices of lattices, Mackey pairs in finite groups, and a collection of numerical estimates that combine into a global export inequality. We prove the full-index estimate directly from monotonicity and scaling, derive the composite local, global-sum, and export estimates from the constituent results, and record the supporting local, trace, ramification, and numerical theorems.

Throughout, \(K\) is a number field with involution, \(\mathcal O_K\) its ring of integers, and \(w\) a height-one prime of \(\mathcal O_K\). We write \(\bar w\) for the conjugate prime under the involution. For \(a\in K^\times\), \(v_w(a)\in\mathbb Z\) is the exponent of \(w\) in the principal fractional ideal \((a)\). For a positive integer \(u\), we also write \(v_w(u)\) for \(v_w(u\cdot 1)\). We write \(c_w=\operatorname{plc}(w)\) for the residue characteristic of \(w\), and
\[
r_w=\operatorname{ramw}(w)=v_w(c_w).
\]
We set
\[
\ell_w=\operatorname{ellw}(w)=\frac{c_w}{\sqrt{r_w}},\qquad
\lambda_w=\operatorname{lw}(w)=\frac{\log |\mathcal O_K/w|}{[K:\mathbb Q]}.
\]
All logarithms are natural.

For \(\mathcal O_K\)-submodules \(A,B\) of a \(K\)-vector space \(Z\), let \(\operatorname{loclen}_w(A,B)\in\mathbb N\) be the \(\mathcal O_K\)-module length of the quotient of the localization \(A_w\) of \(A\) at \(w\) by \(A_w\cap B_w\) (with the convention that this length is set to \(0\) if the quotient does not have finite length). Define the local index
\[
\operatorname{lix}_w(A,B)
=
\operatorname{loclen}_w(A,A\cap B)
-
\operatorname{loclen}_w(B,A\cap B).
\]
For a \(K\)-subspace \(W\le Z\), put
\[
\operatorname{cut}_W(A)=A\cap W,
\]
where \(W\) is regarded as an \(\mathcal O_K\)-module by restriction of scalars. For \(a\in K\), let \(aA=\operatorname{sc}_a(A)\) be the image of \(A\) under multiplication by \(a\). A lattice in \(W\) is a finitely generated \(\mathcal O_K\)-submodule \(A\subseteq Z\) whose \(K\)-span is \(W\); we write \(A\in\operatorname{Lat}(W)\). For matrix spaces \(K^d\), we write \(\operatorname{idx}_w(A,B)=\operatorname{lix}_w(A,B)\). For a matrix \(\theta\), \(\theta L=\operatorname{matLat}(\theta,L)\) denotes the image of \(L\) under the linear map given by multiplication by \(\theta\).

Let \(P\) be a group and \(A\) a monoid. A pair \((U,\chi)\), with \(U\le P\) and \(\chi:P\to A\), is Mackey if \(\chi(1)=1\), \(\chi|_U\) is multiplicative, and for every \(h\notin U\) there is \(u\in U\) such that \(h^{-1}uh\in U\) and \(\chi(h^{-1}uh)\ne \chi(u)\). For a representation \(\rho\) of \(P\) on a \(K\)-vector space \(Z\), define
\[
\operatorname{eig}(\rho,U,\chi)
=
\bigcap_{u\in U}\ker\bigl(\rho(u)-\chi(u)I\bigr).
\]

For a finite field \(k\), a matrix in \(\mathrm{GL}_{n+1}(k)\) is mirabolic if its last row is the last standard basis vector. A matrix is unipotent upper triangular if all diagonal entries are \(1\) and all entries below the diagonal are \(0\). For such a matrix \(u\), write
\[
s(u)=\sum_{i=0}^{n-1}u_{i,i+1}
\]
for the sum of its superdiagonal entries.

For real parameters \(Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}}\) and functions \(\mathrm{th},\mathrm{add}:\mathbb N\to\mathbb R\), the prime-sum hypothesis \(\operatorname{PrimeSums}(Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}},\mathrm{th},\mathrm{add})\) means that for every finite set \(Q\) of primes,
\[
\sum_{q\in Q}\frac{\log q}{q}\le \log Y
\quad (q\le Y),
\]
\[
\sum_{q\in Q}\log q\le 1.02\,Y
\quad (q\le Y),
\]
\[
\sum_{q\in Q,\ q>X_2}\frac{\log q}{q^2}\le \frac{2.04}{X_2},
\]
\[
\sum_{q\in Q}\mathrm{th}(q)\log q\le C_{\mathrm{th}},
\qquad
T\sum_{q\in Q}\mathrm{add}(q)\log q\le C_{\mathrm{add}}.
\]
Define, for a prime \(q\) and real parameter \(\kappa\),
\[
\operatorname{errGood}(Y,X_2,A_1,A_2,\kappa,T,\mathrm{th},\mathrm{add},q)
=
\begin{cases}
2\left(\dfrac{A_1}{q}+\kappa\,\mathrm{th}(q)+T\,\mathrm{add}(q)
+\begin{cases}\dfrac{A_2}{q^2},&q>X_2,\\[2mm]0,&q\le X_2\end{cases}\right)+2,
&q\le Y,\\[4mm]
0,&q>Y.
\end{cases}
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.idxMono -->
**Theorem 1 (Monotonicity of the local index).** Let \(Z\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(w\) be a height-one prime, let \(W\le Z\) be a \(K\)-subspace, and let \(A,B,B'\in\operatorname{Lat}(W)\). If \(B\subseteq B'\), then
\[
\operatorname{lix}_w(A,B')\le \operatorname{lix}_w(A,B).
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.idxScaleIn -->
**Theorem 2 (Scaling formula for the local index).** Let \(Z\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(w\) be a height-one prime, let \(W\le Z\) be a \(K\)-subspace, and let \(A,B\in\operatorname{Lat}(W)\). For every \(a\in K^\times\), the submodule \(aB\) is a lattice in \(W\), and
\[
\operatorname{lix}_w(A,aB)
=
\operatorname{lix}_w(A,B)+\dim_K(W)\,v_w(a).
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.idxCutLe -->
**Theorem 3 (Truncation inequality).** Let \(Z\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(w\) be a height-one prime, let \(W'\le W\le Z\) be \(K\)-subspaces, and let \(A,B\in\operatorname{Lat}(W)\) with \(B\subseteq A\). Then \(\operatorname{cut}_{W'}(A)\in\operatorname{Lat}(W')\), and
\[
0
\le
\operatorname{lix}_w\bigl(\operatorname{cut}_{W'}A,\operatorname{cut}_{W'}B\bigr)
\le
\operatorname{lix}_w(A,B).
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.idxTransport -->
**Theorem 4 (Transport of the index under an injective linear map).** Let \(Z\) be a \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(d\in\mathbb N\), and let \(\varphi:K^d\to Z\) be an injective \(K\)-linear map. For all \(\mathcal O_K\)-submodules \(A,B\subseteq K^d\),
\[
\operatorname{lix}_w(\varphi(A),\varphi(B))
=
\operatorname{idx}_w(A,B).
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.latInter -->
**Theorem 5 (Intersection with a scaled lattice is a lattice).** Let \(Z\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(w\) be a height-one prime, and let \(A,B\in\operatorname{Lat}(Z)\). For every \(a\in K^\times\), the submodule \(A\cap aB\) is a lattice in \(Z\).

<!-- lean: Formalism.EigenvalueLevelCeiling.threeForms -->
**Theorem 6 (Three equivalent forms of the index bound).** Let \(Z\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(w\) be a height-one prime, and let \(A,B\in\operatorname{Lat}(Z)\) with \(B\subseteq A\). Let \(a\in K^\times\), \(E\in\mathbb N\), \(r\in\mathbb R\), and assume \(v_w(a)=E\). Then the following are equivalent:
\[
\forall W\le Z,\qquad
\operatorname{lix}_w(\operatorname{cut}_W A,\operatorname{cut}_W B)
\le
E\dim_K(W)+r,
\]
and
\[
\operatorname{lix}_w(A,A\cap a^{-1}B)\le r.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.threeFormsSum -->
**Theorem 7 (Additive form of the three-form identity).** Let \(Z\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(w\) be a height-one prime, and let \(A,B\in\operatorname{Lat}(Z)\) with \(B\subseteq A\). Let \(a\in K^\times\) with \(v_w(a)\ge 0\). Then
\[
\operatorname{lix}_w(aA+B,B)
=
\operatorname{lix}_w(A,A\cap a^{-1}B),
\]
where \(aA+B\) denotes the sum of the submodules \(aA\) and \(B\).

<!-- lean: Formalism.EigenvalueLevelCeiling.idxFull -->
**Theorem 8 (Full index estimate).** Let \(Z\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(w\) be a height-one prime, and let \(M,\mathrm{Th},\mathrm{ThK}\in\operatorname{Lat}(Z)\) with \(\mathrm{Th}\subseteq M\). Let \(\sigma\in K^\times\) with \(\mathrm{Th}\subseteq \sigma\,\mathrm{ThK}\). Suppose \(E,r\in\mathbb R\) satisfy
\[
\operatorname{lix}_w(M,\mathrm{Th})
\le
\dim_K(Z)\,E+r.
\]
Then
\[
\operatorname{lix}_w(M,\mathrm{ThK})
\le
\dim_K(Z)\bigl(E-v_w(\sigma)\bigr)+r.
\]

**Proof.** Applying Theorem 2 with \(W=Z\) to the lattices \(M,\mathrm{ThK}\in\operatorname{Lat}(Z)\) and the nonzero scalar \(\sigma\in K^\times\) shows that \(\sigma\,\mathrm{ThK}\) is a lattice in \(Z\) and
\[
\operatorname{lix}_w(M,\sigma\,\mathrm{ThK})
=
\operatorname{lix}_w(M,\mathrm{ThK})+\dim_K(Z)\,v_w(\sigma).
\]
Since \(\mathrm{Th}\subseteq \sigma\,\mathrm{ThK}\), Theorem 1 (monotonicity of the local index on \(W=Z\)) yields
\[
\operatorname{lix}_w(M,\sigma\,\mathrm{ThK})\le \operatorname{lix}_w(M,\mathrm{Th}).
\]
Combining these two relations with the hypothesis \(\operatorname{lix}_w(M,\mathrm{Th})\le \dim_K(Z)\,E+r\) gives
\[
\operatorname{lix}_w(M,\mathrm{ThK})+\dim_K(Z)\,v_w(\sigma)
\le
\dim_K(Z)\,E+r,
\]
and subtracting \(\dim_K(Z)\,v_w(\sigma)\) from both sides yields the claimed inequality. \(\square\)

<!-- lean: Formalism.EigenvalueLevelCeiling.idxPsiGood -->
**Theorem 9 (Psi-good index estimate).** Let \(Z\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(w\) be a height-one prime, and let \(Z_\psi,V_0\le Z\) be \(K\)-subspaces. Let \(M,\mathrm{Th},\mathrm{ThK},\mathrm{Th}_0\) be \(\mathcal O_K\)-submodules of \(Z\). Assume \(M,\mathrm{Th},\mathrm{ThK}\) are lattices in \(Z\), that \(\mathrm{Th}\subseteq M\), that \(\mathrm{Th}_0\) is finitely generated, and that \(\mathrm{Th}_0\subseteq Z_\psi\). Let \(\sigma\in K^\times\) with \(\mathrm{Th}\subseteq\sigma\mathrm{ThK}\). Let \(u\in\mathbb N^\times\) and assume
\[
u\,\operatorname{cut}_{Z_\psi}(\mathrm{ThK})\subseteq \mathrm{Th}_0.
\]
Let \(a\in K^\times\), \(E\in\mathbb N\), \(r\in\mathbb R\), and assume \(v_w(a)=E\) and
\[
\operatorname{lix}_w(M,M\cap a^{-1}\mathrm{Th})\le r.
\]
Let \(\delta\in\mathbb N^\times\) and assume
\[
\delta\,\operatorname{lix}_w\bigl(\operatorname{cut}_{Z_\psi}M,
\operatorname{cut}_{Z_\psi}(M\cap a^{-1}\mathrm{Th})\bigr)
\le
\operatorname{lix}_w(M,M\cap a^{-1}\mathrm{Th})
+\dim_K(Z)\,v_w(u).
\]
Then \(\operatorname{cut}_{V_0}(\mathrm{Th}_0)\) is a lattice in \(Z_\psi\cap V_0\), and
\[
\begin{aligned}
&\operatorname{lix}_w\bigl(\operatorname{cut}_{Z_\psi\cap V_0}M,
\operatorname{cut}_{V_0}\mathrm{Th}_0\bigr)\\
&\qquad\le
\bigl(E-v_w(\sigma)+v_w(u)\bigr)\dim_K(Z_\psi\cap V_0)
+
\frac{r+\dim_K(Z)\,v_w(u)}{\delta}.
\end{aligned}
\]

This follows by combining monotonicity (Theorem 1), scaling (Theorem 2), truncation (Theorem 3), and lattice intersection (Theorem 5).

<!-- lean: Formalism.EigenvalueLevelCeiling.orthOfMackey -->
**Theorem 10 (Orthogonality of Mackey eigenvectors).** Let \(Z\) be a \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(P\) be a finite group, let \(\rho\) be a representation of \(P\) on \(Z\), let \(U\le P\), and let \(\chi:P\to\mathcal O_K\) such that \((U,\chi)\) is Mackey. For \(h\notin U\) and \(z\in\operatorname{eig}(\rho,U,\chi)\),
\[
\sum_{u\in U}\chi(u^{-1})\,\rho(u)\rho(h)z=0,
\]
where \(\chi(u^{-1})\) acts on \(Z\) by scalar multiplication through \(\mathcal O_K\subseteq K\).

<!-- lean: Formalism.EigenvalueLevelCeiling.lemmaGG -->
**Theorem 11 (Good-index estimate for Mackey-fixed lattices).** Let \(Z\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(w\) be a height-one prime, let \(P\) be a finite group, let \(\rho\) be a representation of \(P\) on \(Z\), let \(U\le P\), and let \(\chi:P\to\mathcal O_K\) with \((U,\chi)\) Mackey. Let \(B,B'\) be lattices in \(Z\) with \(B'\subseteq B\), and assume both are stable under \(\rho(P)\). Then
\[
[P:U]\,\operatorname{lix}_w\bigl(\operatorname{cut}_{E}B,
\operatorname{cut}_{E}B'\bigr)
\le
\operatorname{lix}_w(B,B')+\dim_K(Z)\,v_w(|U|),
\]
where \(E=\operatorname{eig}(\rho,U,\chi)\), \([P:U]\) is the index of \(U\) in \(P\), and \(|U|\) is the cardinality of \(U\).

<!-- lean: Formalism.EigenvalueLevelCeiling.mackeyProd -->
**Theorem 12 (Mackey pairs multiply).** Let \(\iota\) be a finite index set, let \(A\) be a commutative monoid, and for each \(v\in\iota\) let \(P_v\) be a group, \(U_v\le P_v\), and \(\chi_v:P_v\to A\). If every \((U_v,\chi_v)\) is Mackey, then
\[
\Bigl(\prod_{v\in\iota}U_v,\; h\mapsto\prod_{v\in\iota}\chi_v(h_v)\Bigr)
\]
is a Mackey pair in \(\prod_{v\in\iota}P_v\).

<!-- lean: Formalism.EigenvalueLevelCeiling.mirabolicMackey -->
**Theorem 13 (Mirabolic Mackey conjugation lemma).** Let \(k\) be a finite field, \(A\) a commutative monoid, \(n\in\mathbb N\), and \(\psi:k\to A\) a nontrivial additive character. If \(h\in\mathrm{GL}_{n+1}(k)\) is mirabolic but not unipotent upper triangular, then there exists \(u\in\mathrm{GL}_{n+1}(k)\) such that \(u\) is unipotent upper triangular, \(h^{-1}uh\) is also unipotent upper triangular, and
\[
\psi(s(h^{-1}uh))\ne \psi(s(u)).
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.mirabolicIsMackey -->
**Theorem 14 (Mirabolic subgroup is Mackey).** Let \(k\) be a finite field, \(A\) a commutative monoid, \(n\in\mathbb N\), and \(\psi:k\to A\) a nontrivial additive character. Let \(P\le\mathrm{GL}_{n+1}(k)\) be the subgroup of mirabolic matrices, and let \(U\le P\) be the subgroup of unipotent upper triangular matrices. Then
\[
\bigl(U,\;h\mapsto \psi(s(h))\bigr)
\]
is a Mackey pair.

<!-- lean: Formalism.EigenvalueLevelCeiling.dataTrace -->
**Theorem 15 (Trace formula for Mackey-invariant vectors).** Let \(Z\) be a \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(U\) be a finite group, let \(\rho\) be a representation of \(U\) on \(Z\), and let \(\omega:U\to\mathcal O_K\) be a multiplicative character. Let \(X\) be a finite \(U\)-set whose action is free. Let \(\Theta:\mathcal O_K^X\to Z\) be an \(\mathcal O_K\)-linear map satisfying
\[
\Theta(\phi\circ u^{-1})=\rho(u)\Theta(\phi)
\]
for all \(u\in U\) and \(\phi:X\to\mathcal O_K\). If \(z\in Z\) lies in the image of \(\Theta\) and \(\rho(u)z=\omega(u)z\) for all \(u\in U\), then \(|U|z\) lies in the \(\mathcal O_K\)-span of the vectors
\[
\Theta\Bigl(x\mapsto \sum_{u\in U}\mathbf 1_{x=u^{-1}x_0}\,\omega(u)\Bigr),
\qquad x_0\in X.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.lengthRamified -->
**Theorem 16 (Length under a totally ramified extension of discrete valuation rings).** Let \(O,O'\) be discrete valuation rings, with \(O'\) a flat \(O\)-algebra, and let \(e\in\mathbb N\). If the maximal ideals satisfy
\[
\mathfrak m_O O'=\mathfrak m_{O'}^e,
\]
then for every finite-length \(O\)-module \(M\),
\[
\operatorname{length}_{O'}(O'\otimes_O M)
=
e\,\operatorname{length}_O(M).
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.onLocal -->
**Theorem 17 (Local assembly estimate).** Let \(Z\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, let \(w\) be a height-one prime, let \(P\) be a finite group, let \(\rho\) be a representation of \(P\) on \(Z\), let \(U\le P\), and let \(\chi:P\to\mathcal O_K\) with \((U,\chi)\) Mackey. Let \(V_0\le Z\) be a \(K\)-subspace and let \(e:Z\to Z\) be a \(K\)-linear idempotent with \(e\circ e=e\) and \(e(Z)=V_0\). Let \(M,\mathrm{Th},\mathrm{ThK},\mathrm{Th}_0,X_3,X_4\) be \(\mathcal O_K\)-submodules of \(Z\). Assume \(M,\mathrm{Th},\mathrm{ThK}\) are lattices in \(Z\), that \(\mathrm{Th}\subseteq M\), that \(\mathrm{Th}_0\) is finitely generated, and that
\[
\mathrm{Th}_0\subseteq\operatorname{eig}(\rho,U,\chi).
\]
Assume \(M\) and \(\mathrm{Th}\) are stable under \(\rho(P)\). Let \(\sigma\in K^\times\) with \(\mathrm{Th}\subseteq\sigma\mathrm{ThK}\), and assume
\[
|U|\,\operatorname{cut}_{\operatorname{eig}(\rho,U,\chi)}(\mathrm{ThK})
\subseteq \mathrm{Th}_0.
\]
Let \(a\in K^\times\), \(E\in\mathbb N\), \(r\in\mathbb R\), and assume \(v_w(a)=E\) and
\[
\forall W\le Z,\qquad
\operatorname{lix}_w(\operatorname{cut}_W M,\operatorname{cut}_W\mathrm{Th})
\le
E\dim_K(W)+r.
\]
Assume \(e(\mathrm{Th}_0)\), \(X_3\), and \(X_4\) are lattices in \(\operatorname{eig}(\rho,U,\chi)\cap V_0\), with \(X_3\subseteq X_4\). For every \(\varepsilon\in\mathbb R\) satisfying
\[
\operatorname{lix}_w\bigl(\operatorname{cut}_{\operatorname{eig}(\rho,U,\chi)\cap V_0}M,X_3\bigr)
\le
\operatorname{lix}_w\bigl(\operatorname{cut}_{\operatorname{eig}(\rho,U,\chi)\cap V_0}M,e(\mathrm{Th}_0)\bigr)+\varepsilon,
\]
for every \(d\in\mathbb N\), every injective \(K\)-linear map \(\varphi:K^d\to Z\) with \(\varphi(K^d)=\operatorname{eig}(\rho,U,\chi)\cap V_0\), and all \(\mathcal O_K\)-submodules \(M_j,T_j\subseteq K^d\) satisfying
\[
\varphi(M_j)=\operatorname{cut}_{\operatorname{eig}(\rho,U,\chi)\cap V_0}M,
\qquad
\varphi(T_j)=X_4,
\]
the local index inequality
\[
\operatorname{idx}_w(M_j,T_j)
\le
\bigl(E-v_w(\sigma)+v_w(|U|)\bigr)d
+\frac{r+\dim_K(Z)\,v_w(|U|)}{[P:U]}+\varepsilon
\]
holds.

This follows by assembling monotonicity (Theorem 1), truncation (Theorem 3), transport along \(\varphi\) (Theorem 4), lattice intersection (Theorem 5), the three-form equivalence (Theorem 6), the psi-good index estimate (Theorem 9), and the Mackey good-index estimate (Theorem 11).

<!-- lean: Formalism.EigenvalueLevelCeiling.ramBasic -->
**Theorem 18 (Basic invariants of a ramified place).** For every height-one prime \(w\),
\[
c_w\ \text{is prime},\qquad
r_w\ge 1,
\]
\[
c_{\bar w}=c_w,\qquad
r_{\bar w}=r_w,
\]
and
\[
\frac{2}{\ell_w^2}
=
r_w\,\frac{2}{c_w^2}.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.placeSum -->
**Theorem 19 (Place sum inequality).** For every finite set \(S\) of height-one primes and every nonnegative function \(X:\mathbb N\to\mathbb R\),
\[
\sum_{w\in S}\lambda_w\,r_w\,X(c_w)
\le
\sum_{q\in c(S)}\log q\,X(q),
\]
where \(c(S)\) is the image of \(S\) under \(w\mapsto c_w\).

<!-- lean: Formalism.EigenvalueLevelCeiling.depthCases -->
**Theorem 20 (Depth-case inequalities).** For all real \(e,e_c,F\), the following hold:
1. For every real \(a\), if \(e\le F+a+1\) and \(e_c\le F+a+1\), then
\[
e+e_c-2F\le 2a+2.
\]
2. If \(e=0\), \(e_c=0\), and \(F\ge 0\), then
\[
e+e_c-2F\le 0.
\]
3. For all real \(s,T,\beta\), if \(e\le s+T+1\), \(e_c\le s+T+1\), and \(-2\beta\le F\le 0\), then
\[
e+e_c-2F\le 2(s+T+1)+4\beta.
\]
4. For all real \(s,T\), if \(e\le s+T+1\), \(e_c\le s+T+1\), and \(F=0\), then
\[
e+e_c-2F\le 2s+2T+2.
\]
5. For all real \(T,n,n_c,g_2\), if \(e\le 2T-n\), \(e_c\le 2T-n_c\), and \(n+n_c=-2F\), then
\[
e+e_c-2F+2g_2\le 4T+2g_2.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.normaliserPair -->
**Theorem 21 (Normaliser pair identity).** For \(\pi\in K^\times\) and \(D_p,D_m\in\mathbb N\),
\[
v_w\bigl((\pi^*)^{D_p}\pi^{D_m}\bigr)
+
v_{\bar w}\bigl((\pi^*)^{D_p}\pi^{D_m}\bigr)
=
(D_p+D_m)\,v_w(\pi\pi^*),
\]
where \(\pi^*\) is the image of \(\pi\) under the involution.

<!-- lean: Formalism.EigenvalueLevelCeiling.levelPair -->
**Theorem 22 (Level-pair inequalities).** Let \(e_n,e_{n,c},T,v_s,v_{s,c},n,n_c,f_{rn},D_p,D_m,F\) be real numbers satisfying
\[
e_n\le T+1,\qquad e_{n,c}\le T+1,\qquad T\ge 1,\qquad f_{rn}\ge 0,
\]
\[
v_s=n+f_{rn},\qquad v_{s,c}=n_c+f_{rn},
\]
\[
n+n_c=D_p+D_m,\qquad F=-\frac{D_p+D_m}{2}.
\]
Then
\[
e_n-v_s\le 2T-n,\qquad
e_{n,c}-v_{s,c}\le 2T-n_c,
\]
\[
n+n_c=-2F,\qquad
(e_n-v_s)+(e_{n,c}-v_{s,c})-2F\le 4T.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.shareNum -->
**Theorem 23 (Share numerical estimate).** Let \(d_K,d_0,d,U_{\mathrm{sh}},\delta_q,e_p,y,\delta\in\mathbb R\) satisfy \(U_{\mathrm{sh}}>0\), \(\delta_q>0\), \(d_K,d_0\ge 0\), \(0\le e_p\le y\le 1/8\), and \(0\le \delta\le 1/4\). Assume
\[
(1-e_p)d_K\le U_{\mathrm{sh}} d_0,\qquad
(1-y)U_{\mathrm{sh}}\le \delta_q,\qquad
(1-\delta)d_0\le d.
\]
Then
\[
\frac{d_K}{\delta_q}\le 2d.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.unipNum -->
**Theorem 24 (Unipotent numerical estimate).** Let \(f,r,d,d_K,\delta_q\in\mathbb R\) satisfy \(f\ge 0\), \(r\ge 1\), \(d\ge 0\), and
\[
\frac{d_K}{\delta_q}\le 3d.
\]
Then
\[
\frac{f\,r(r-1)}{2}\left(d+\frac{d_K}{\delta_q}\right)
\le
2f r^2 d.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.budgetNum -->
**Theorem 25 (Budget numerical estimate).** Let \(d_K,\delta_q,D,B\in\mathbb R\) satisfy \(\delta_q>0\), \(D>0\), \(B\ge 0\), and
\[
\frac{d_K}{\delta_q}\le 3D.
\]
Then
\[
\frac{4d_K B}{\delta_q D}\le 12B.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.errSumGood -->
**Theorem 26 (Sum of good-place errors).** Let \(\mathrm{PI}\) be a finite set of primes. Let \(Y,X_2,A_1,A_2,\kappa,T,C_{\mathrm{th}},C_{\mathrm{add}}\in\mathbb R\) satisfy \(Y>1\), \(X_2>0\), \(A_1,A_2,\kappa,T\ge 0\), and let \(\mathrm{th},\mathrm{add}:\mathbb N\to\mathbb R\) be nonnegative. Assume
\[
\operatorname{PrimeSums}(Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}},\mathrm{th},\mathrm{add}).
\]
Then
\[
\sum_{q\in\mathrm{PI}}\log q\;\operatorname{errGood}(Y,X_2,A_1,A_2,\kappa,T,\mathrm{th},\mathrm{add},q)
\le
2\left(
A_1\log Y+\kappa C_{\mathrm{th}}+C_{\mathrm{add}}
+\frac{2.04 A_2}{X_2}+1.02Y
\right).
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.onSum -->
**Theorem 27 (Global error sum).** Let \(S\) be a finite set of height-one primes, let \(\mathrm{Bad}\subseteq\mathbb N\) be finite, and let \(e_b:\mathbb N\to\mathbb R_{\ge 0}\). Let \(Y,X_2,A_1,A_2,\kappa,T,C_{\mathrm{th}},C_{\mathrm{add}}\in\mathbb R\) satisfy \(Y>1\), \(X_2>0\), \(A_1,A_2,\kappa,T\ge 0\), and let \(\mathrm{th},\mathrm{add}:\mathbb N\to\mathbb R\) be nonnegative with
\[
\operatorname{PrimeSums}(Y,X_2,T,C_{\mathrm{th}},C_{\mathrm{add}},\mathrm{th},\mathrm{add}).
\]
Let \(\mathrm{errl}\) be a real-valued function on height-one primes such that for every \(w\in S\),
\[
\mathrm{errl}(w)
\le
\begin{cases}
e_b(c_w),&c_w\in\mathrm{Bad},\\
\operatorname{errGood}(Y,X_2,A_1,A_2,\kappa,T,\mathrm{th},\mathrm{add},c_w),&
c_w\notin\mathrm{Bad}.
\end{cases}
\]
Then
\[
\begin{aligned}
\sum_{w\in S}\lambda_w r_w \mathrm{errl}(w)
&\le
2\left(
A_1\log Y+\kappa C_{\mathrm{th}}+C_{\mathrm{add}}
+\frac{2.04 A_2}{X_2}+1.02Y
\right)\\
&\qquad
+\sum_{q\in\mathrm{Bad}}\log q\;e_b(q).
\end{aligned}
\]

This follows by combining the place-sum inequality (Theorem 19), the basic ramification invariants (Theorem 18), and the good-place error sum (Theorem 26).

<!-- lean: Formalism.EigenvalueLevelCeiling.absorbOn -->
**Theorem 28 (Absorption of local conditions).** Let \(C,C_b,L,x_e,f,m,b,k,w_s,S_e,Y,X_2,\mathrm{bad}\) be real numbers satisfying
\[
C\ge 1,\quad C_b\ge 0,\quad L\ge 1,\quad L\le x_e,
\]
\[
f\ge 1,\quad m\ge 1,\quad b>0,\quad k\ge 1,\quad \log k\le L,
\]
\[
0\le w_s\le 2fb,\quad S_e\ge 0,\quad kS_eL\le mb,
\]
\[
Y>1,\quad \log Y\le 2L,\quad Y\le mb,\quad k\le X_2,\quad
\mathrm{bad}\le C_b f m b L.
\]
Then
\[
\begin{aligned}
&2\Bigl(
C\bigl((\log k)m\,w_s+f k S_e\bigr)\log Y
+(C k w_s)\frac{C}{k}
+C m b
+\frac{2.04 C k w_s}{X_2}
+1.02Y
\Bigr)\\
&\qquad
+\mathrm{bad}+12 f m b
\\
&\qquad\le
(4C^2+25C+C_b+12)\,x_e\,f m b L.
\end{aligned}
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.unitChange -->
**Theorem 29 (Unit change identity).** Let \(\rho>0\) and \(\delta>0\). For all real \(x,y,d,r,k,\varepsilon\),
\[
(x+y)d+\frac{r+ky}{\delta}+\varepsilon
=
\rho\left(
\left(\frac{x}{\rho}+\frac{y}{\rho}\right)d
+\frac{\frac{r}{\rho}+k\frac{y}{\rho}}{\delta}
+\frac{\varepsilon}{\rho}
\right).
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.onExport -->
**Theorem 30 (Global export estimate).** Let \(K\) be a number field with involution, let \(\mathcal H_K\) denote the set of all height-one primes of \(\mathcal O_K\), let \(D\in\mathbb N\) with \(D>0\), let \(\mu\) assign a parameter to each \(w\in\mathcal H_K\), let \(J\) be a finite set, and let \(d_j=D\) for all \(j\in J\). For each \(j\in J\), let \(M_j\) be an \(\mathcal O_K\)-submodule of \(K^{d_j}\), let \(T_j(\mu_w)\) be an \(\mathcal O_K\)-submodule of \(K^{d_j}\), and let \(\theta_j(\mu_w)\) be a \(d_j\times d_j\) matrix over \(K\). Let \(S\subseteq\mathcal H_K\) be a finite set of height-one primes. Let
\[
e_0,r_0,\varepsilon_0,F_0,\mathrm{errl},J_x:\mathcal H_K\times J\to\mathbb R,
\qquad
vU_0,g_q:\mathcal H_K\to\mathbb R,
\]
and let \(dK_j,EA_j,Rb_j,EJ_j\) be real numbers for \(j\in J\). Let \(\delta_q>0\) and \(E_3\in\mathbb R\). Assume:
1. For every \(w\in S\) and \(j\in J\),
\[
\operatorname{idx}_w(M_j,\theta_j(\mu_w)T_j(\mu_w))
\le
r_w\left(
(e_0(w,j)+vU_0(w))d_j
+\frac{r_0(w,j)+dK_j\,vU_0(w)}{\delta_q}
+\varepsilon_0(w,j)
\right).
\]
2. For every \(w\in S\) and \(j\in J\),
\[
\operatorname{idx}_{\bar w}(M_j,\theta_j(\mu_w)T_j(\mu_w))
\le
r_{\bar w}\left(
(e_0(\bar w,j)+vU_0(\bar w))d_j
+\frac{r_0(\bar w,j)+dK_j\,vU_0(\bar w)}{\delta_q}
+\varepsilon_0(\bar w,j)
\right),
\]
where the matrix \(\theta_j(\mu_w)\) and the submodule \(T_j(\mu_w)\) use the parameter at \(w\), not at \(\bar w\).
3. For every \(j\in J\),
\[
\frac{dK_j}{\delta_q}\le 3D.
\]
4. For every \(w\in S\),
\[
vU_0(w)\ge 0,\qquad
vU_0(\bar w)=vU_0(w),\qquad
4vU_0(w)\le g_q(w).
\]
5. For every \(w\in S\) and \(j\in J\),
\[
e_0(w,j)+e_0(\bar w,j)-2F_0(w,j)+2g_q(w)\le \mathrm{errl}(w,j).
\]
6. For every \(w\in S\),
\[
\sum_{j\in J}\bigl(\varepsilon_0(w,j)+\varepsilon_0(\bar w,j)\bigr)
\le
\frac{1}{c_w^2}.
\]
7. For every \(j\in J\),
\[
\sum_{w\in S}\lambda_w r_w \mathrm{errl}(w,j)\le EA_j.
\]
8. For every \(j\in J\) and every finite set \(S'\) of height-one primes,
\[
\sum_{w\in S'}\lambda_w r_w r_0(w,j)\le Rb_j.
\]
9. For every \(j\in J\),
\[
\sum_{w\in S}\lambda_w J_x(w,j)\le EJ_j.
\]
10.
\[
\sum_{w\in S}\lambda_w r_w\frac{2}{c_w^2}\le E_3.
\]
Then the following three conclusions hold.

First, for every \(w\in S\),
\[
\begin{aligned}
&\sum_{j\in J}\Bigl(
\operatorname{idx}_w(M_j,\theta_j(\mu_w)T_j(\mu_w))
+
\operatorname{idx}_{\bar w}(M_j,\theta_j(\mu_w)T_j(\mu_w))
\Bigr)\\
&\qquad\le
\left(
\sum_{j\in J}\left(
2r_w F_0(w,j)
+r_w\left(
\mathrm{errl}(w,j)
+\frac{r_0(w,j)+r_0(\bar w,j)}{\delta_q D}
\right)
\right)
+\frac{2}{\ell_w^2}
\right)D.
\end{aligned}
\]
Second, for every \(j\in J\),
\[
\begin{aligned}
&\sum_{w\in S}\lambda_w\left[
r_w\left(
\mathrm{errl}(w,j)
+\frac{r_0(w,j)+r_0(\bar w,j)}{\delta_q D}
\right)
+J_x(w,j)
\right]\\
&\qquad\le
EA_j+\frac{2Rb_j}{\delta_q D}+EJ_j.
\end{aligned}
\]
Third,
\[
\sum_{w\in S}\lambda_w\frac{2}{\ell_w^2}\le E_3.
\]

This follows from the basic ramification invariants (Theorem 18, using \(r_{\bar w}=r_w\) and \(2/\ell_w^2=r_w(2/c_w^2)\)) together with algebraic combination of the ten local and summed hypotheses.
