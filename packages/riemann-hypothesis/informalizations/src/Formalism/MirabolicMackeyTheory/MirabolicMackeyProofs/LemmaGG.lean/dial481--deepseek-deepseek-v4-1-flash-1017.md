---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/LemmaGG.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We establish the Mackey lattice inequality and the data-trace property, together with the abstract module-length estimates that underlie them. The central construction is an averaging operator over a finite subgroup with coefficients in the ring of integers. When the coefficient function is Mackey, this operator lands in the common eigenspace and acts there by multiplication by the subgroup order. The abstract length estimates compare the subgroup index with local indices of lattices cut out by the common eigenspace, yielding both the Mackey lattice inequality and the data-trace property.

Throughout, for a commutative ring \(R\) and an \(R\)-module \(M\), let \(\ell_R(M)\) denote the module length of \(M\), valued in the extended natural numbers \(\mathbb N_\infty=\mathbb N\cup\{\infty\}\).

## Abstract length estimates

<!-- lean: Formalism.EigenvalueLevelCeiling.gg_len_range -->
**Theorem 1 (Length bound for diagonal families).** Let \(R\) be a commutative ring, let \(Y,Q\) be \(R\)-modules, let \(I\) be a finite index set, let \(n\in R\), and for each \(i\in I\) let
\[
s_i\colon Y\to Q,\qquad t_i\colon Q\to Y
\]
be \(R\)-linear. Suppose that for all \(i,j\in I\) and all \(y\in Y\),
\[
t_i(s_j(y))=\begin{cases} n y,& i=j,\\ 0,& i\ne j.\end{cases}
\]
Then
\[
|I|\,\ell_R\bigl(\operatorname{im}(n\operatorname{id}_Y)\bigr)
\le \ell_R(Q).
\]

For the proof, form the linear map \(T\colon Q\to \prod_{i\in I}Y\), \(T(q)=(t_i q)_{i\in I}\). Its range has length at most \(\ell_R(Q)\), because the range restriction \(Q\to \operatorname{im}T\) is surjective. The diagonal relation shows that the product \(\prod_{i\in I}\operatorname{im}(n\operatorname{id}_Y)\) embeds into \(\operatorname{im}T\): given elements \(n y_i\), the vector \(\sum_j s_j(y_j)\) maps under \(T\) to \((n y_i)_i\). Since \(I\) is finite, the length of this product is \(|I|\,\ell_R(\operatorname{im}(n\operatorname{id}_Y))\).

<!-- lean: Formalism.EigenvalueLevelCeiling.gg_len_split -->
**Theorem 2 (Length decomposition for an endomorphism).** Let \(R\) be a commutative ring, let \(Y\) be an \(R\)-module, and let \(f\colon Y\to Y\) be \(R\)-linear. Then
\[
\ell_R(Y)
=
\ell_R(\operatorname{im}f)
+
\ell_R(Y/\operatorname{im}f).
\]

This follows from the exact sequence
\[
0\longrightarrow \operatorname{im}f\longrightarrow Y\longrightarrow Y/\operatorname{im}f\longrightarrow 0
\]
and the additivity of module length on exact sequences.

<!-- lean: Formalism.EigenvalueLevelCeiling.gg_core -->
**Theorem 3 (Core inequality).** Let \(R\) be a commutative ring, let \(M\) be an \(R\)-module, let \(I\) be a finite index set, and let \(n\in R\). Let
\[
A,\ A',\ C,\ B,\ B'\subseteq M
\]
be submodules, and for each \(i\in I\) let \(s_i,t_i\colon M\to M\) be \(R\)-linear. Assume:
1. \(s_i(A)\subseteq B\) and \(s_i(A')\subseteq B'\) for all \(i\);
2. \(t_i(B)\subseteq A\) and \(t_i(B')\subseteq A'\) for all \(i\);
3. for all \(i,j\in I\) and all \(a\in A\),
\[
t_i(s_j(a))=\begin{cases} n a,& i=j,\\ 0,& i\ne j;\end{cases}
\]
4. for every \(c\in C\cap A\), there exists \(a\in A\) with \(c=n a\).

Then
\[
|I|\,\ell_R\!\left(\frac{A}{A\cap A'}\right)
\le
\ell_R\!\left(\frac{B}{B\cap B'}\right)
+
|I|\,\ell_R\!\left(\frac{A}{A\cap C}\right).
\]

For the proof, the hypotheses give induced maps
\[
\bar s_i\colon \frac{A}{A\cap A'}\to \frac{B}{B\cap B'},
\qquad
\bar t_i\colon \frac{B}{B\cap B'}\to \frac{A}{A\cap A'},
\]
and condition 3 descends to
\[
\bar t_i\circ \bar s_j=\delta_{ij}n\operatorname{id}.
\]
Applying Theorem 1 to these induced maps gives
\[
|I|\,\ell_R\!\left(\operatorname{im}(n\operatorname{id}_{A/(A\cap A')})\right)
\le
\ell_R\!\left(\frac{B}{B\cap B'}\right).
\]
Theorem 2 decomposes the length of \(A/(A\cap A')\) into the length of this image plus the length of the quotient by the image. Condition 4 makes the induced map
\[
\frac{A}{A\cap C}
\longrightarrow
\frac{A/(A\cap A')}{\operatorname{im}(n\operatorname{id})}
\]
well defined; it is surjective because the two quotient maps are surjective. Hence the latter quotient has length at most \(\ell_R(A/(A\cap C))\). Combining these estimates yields the stated inequality.

## Concrete setting and the averaging operator

We now work with a number field \(K\), its ring of integers \(\mathcal O_K\), and a \(K\)-vector space \(Z\) which is also an \(\mathcal O_K\)-module, with the two scalar actions compatible. The field \(K\) is equipped with a star-ring structure. Let \(P\) be a group, let
\[
\rho\colon P\to \mathrm{GL}_K(Z)
\]
be a \(K\)-linear representation, let \(U\le P\) be a finite subgroup, and let \(\psi\colon P\to\mathcal O_K\) be a function.

A function \(\psi\colon P\to\mathcal O_K\) is Mackey for \(U\) if
\[
\psi(1)=1,
\]
if \(\psi(uu')=\psi(u)\psi(u')\) for all \(u,u'\in U\), and if for every \(h\notin U\) there exists \(u\in U\) such that \(h^{-1}uh\in U\) and
\[
\psi(h^{-1}uh)\ne \psi(u).
\]

For such data, define the common eigenspace
\[
E_{\rho,U,\psi}
=
\bigcap_{u\in U}\ker\bigl(\rho(u)-\psi(u)\operatorname{id}_Z\bigr),
\]
where \(\psi(u)\in\mathcal O_K\) is viewed in \(K\) by the natural inclusion.

<!-- lean: Formalism.EigenvalueLevelCeiling.ggE -->
**Definition (Mackey averaging operator).** The Mackey averaging operator is
\[
G_{\rho,U,\psi}
=
\sum_{u\in U}\psi(u^{-1})\rho(u)
\colon Z\to Z,
\]
where the finite sum is taken over \(U\), and \(\psi(u^{-1})\) is viewed as an element of \(K\).

<!-- lean: Formalism.EigenvalueLevelCeiling.ggE_apply -->
**Lemma (Evaluation of the averaging operator).** For every \(x\in Z\),
\[
G_{\rho,U,\psi}(x)
=
\sum_{u\in U}\psi(u^{-1})\rho(u)x.
\]

This is the defining sum applied to \(x\).

<!-- lean: Formalism.EigenvalueLevelCeiling.gg_mem_eig -->
**Lemma (Membership in the common eigenspace).** For \(z\in Z\), one has
\[
z\in E_{\rho,U,\psi}
\quad\Longleftrightarrow\quad
\rho(u)z=\psi(u)z
\text{ for every }u\in U.
\]

Indeed, \(E_{\rho,U,\psi}\) is the intersection over \(u\in U\) of the kernels of \(\rho(u)-\psi(u)\operatorname{id}_Z\), and an element lies in the kernel exactly when \(\rho(u)z=\psi(u)z\).

<!-- lean: Formalism.EigenvalueLevelCeiling.ggE_mem_eig -->
**Theorem 4 (The averaging operator lands in the common eigenspace).** Assume \(\psi\) is Mackey for \(U\). Then for every \(x\in Z\),
\[
G_{\rho,U,\psi}(x)\in E_{\rho,U,\psi}.
\]

For \(u_0\in U\), compute
\[
\rho(u_0)G_{\rho,U,\psi}(x)
=
\sum_{u\in U}\psi(u^{-1})\rho(u_0u)x.
\]
Reindexing the sum by \(v=u_0u\) gives
\[
\rho(u_0)G_{\rho,U,\psi}(x)
=
\sum_{v\in U}\psi(v^{-1}u_0)\rho(v)x.
\]
Since \(v^{-1},u_0\in U\), multiplicativity of \(\psi\) on \(U\) gives \(\psi(v^{-1}u_0)=\psi(v^{-1})\psi(u_0)\). Hence
\[
\rho(u_0)G_{\rho,U,\psi}(x)
=
\psi(u_0)G_{\rho,U,\psi}(x).
\]
By the previous lemma, this is exactly the condition that \(G_{\rho,U,\psi}(x)\) lies in \(E_{\rho,U,\psi}\).

<!-- lean: Formalism.EigenvalueLevelCeiling.ggE_eig -->
**Theorem 5 (Action on the common eigenspace).** Assume \(\psi\) is Mackey for \(U\). If \(z\in E_{\rho,U,\psi}\), then
\[
G_{\rho,U,\psi}(z)=|U|\,z,
\]
where \(|U|\) is viewed as an element of \(K\).

For each \(u\in U\), the eigenvector condition gives \(\rho(u)z=\psi(u)z\). Hence
\[
\psi(u^{-1})\rho(u)z
=
\psi(u^{-1})\psi(u)z
=
z,
\]
using multiplicativity on \(U\) and \(\psi(1)=1\). Summing over the \(|U|\) elements of \(U\) gives the claim.

<!-- lean: Formalism.EigenvalueLevelCeiling.ggE_stable -->
**Theorem 6 (Stability of invariant submodules).** Let \(L\subseteq Z\) be an \(\mathcal O_K\)-submodule. Suppose that for every \(g\in P\),
\[
\rho(g)(L)\subseteq L.
\]
Then for every \(x\in L\),
\[
G_{\rho,U,\psi}(x)\in L.
\]

Each summand is \(\psi(u^{-1})\rho(u)x\). Since \(x\in L\) and \(L\) is stable under \(\rho(u)\), we have \(\rho(u)x\in L\). Since \(L\) is an \(\mathcal O_K\)-module and \(\psi(u^{-1})\in\mathcal O_K\), the scalar multiple also lies in \(L\). The sum of these terms lies in \(L\).

## Localization and local indices

For a commutative ring \(R\), a prime ideal \(\mathfrak p\) of \(R\), an \(R\)-module \(M\), and a submodule \(X\subseteq M\), define the localization of \(X\) at \(\mathfrak p\) by
\[
X_{\mathfrak p}
=
\{\,x\in M\mid \exists s\notin\mathfrak p,\ s x\in X\,\}.
\]
For an extended natural number \(m\in\mathbb N_\infty\), write \(m_{\mathrm{fin}}\in\mathbb N\) for its finite part, defined by \(n_{\mathrm{fin}}=n\) for \(n\in\mathbb N\) and \(\infty_{\mathrm{fin}}=0\). For a height-one prime \(w\) of \(\mathcal O_K\) (with underlying prime ideal \(\mathfrak p_w\), abbreviated by subscript \(w\) on localizations) and \(\mathcal O_K\)-submodules \(A,B\subseteq Z\), define
\[
\lambda_w(A,B)
=
\left(
\ell_{\mathcal O_K}\!\left(
\frac{A_w}{A_w\cap B_w}
\right)\right)_{\mathrm{fin}} \in \mathbb N.
\]
Define the local index
\[
\operatorname{lix}_w(A,B)
=
\lambda_w(A,A\cap B)
-
\lambda_w(B,A\cap B) \in \mathbb Z.
\]
For \(a\in K\), let \(v_w(a)\in\mathbb Z\) be the exponent of \(\mathfrak p_w\) in the prime-ideal factorization of the principal fractional ideal \(a\mathcal O_K\) (with \(v_w(0)=0\)). For \(a\in K\) and an \(\mathcal O_K\)-submodule \(B\subseteq Z\), write \(aB=\{a x:x\in B\}\) for the image of \(B\) under multiplication by \(a\).

<!-- lean: Formalism.EigenvalueLevelCeiling.mapsTo_locP -->
**Lemma 7 (Localization preserves maps between submodules).** Let \(R\) be a commutative ring, let \(M\) be an \(R\)-module, let \(\mathfrak p\) be a prime ideal of \(R\), let \(f\colon M\to M\) be \(R\)-linear, and let \(X,Y\subseteq M\) be submodules. If \(f(X)\subseteq Y\), then
\[
f(X_{\mathfrak p})\subseteq Y_{\mathfrak p}.
\]

If \(x\in X_{\mathfrak p}\), then there exists \(s\notin\mathfrak p\) with \(s x\in X\). Applying \(f\) and using linearity gives \(s f(x)=f(s x)\in Y\), so \(f(x)\in Y_{\mathfrak p}\).

<!-- lean: Formalism.EigenvalueLevelCeiling.gg_lix_of_le -->
**Lemma 8 (Local index simplifies under containment).** Let \(w\) be a height-one prime of \(\mathcal O_K\), and let \(A,B\subseteq Z\) be \(\mathcal O_K\)-submodules. If \(B\subseteq A\), then
\[
\operatorname{lix}_w(A,B)=\lambda_w(A,B).
\]

By definition,
\[
\operatorname{lix}_w(A,B)
=
\lambda_w(A,A\cap B)
-
\lambda_w(B,A\cap B).
\]
The containment \(B\subseteq A\) gives \(A\cap B=B\). The second term is \(\lambda_w(B,B)\), the length of the zero quotient, hence zero. The first term is \(\lambda_w(A,B)\). Therefore \(\operatorname{lix}_w(A,B)=\lambda_w(A,B)\).

## Lattices and the Mackey lattice inequality

For a \(K\)-subspace \(W\subseteq Z\) and an \(\mathcal O_K\)-submodule \(A\subseteq Z\), say that \(A\) is a lattice in \(W\) if \(A\) is finitely generated as an \(\mathcal O_K\)-module and the \(K\)-span of \(A\) is \(W\). For a \(K\)-subspace \(W\) and an \(\mathcal O_K\)-submodule \(B\subseteq Z\), write
\[
\operatorname{cut}(W,B)=W\cap B.
\]

<!-- lean: Formalism.EigenvalueLevelCeiling.gg_isLatIn_cut -->
**Lemma 9 (Intersecting a lattice with a subspace gives a lattice).** Assume \(Z\) is finite-dimensional over \(K\). Let \(W\subseteq Z\) be a \(K\)-subspace and let \(B\subseteq Z\) be an \(\mathcal O_K\)-submodule. If \(B\) is a lattice in \(Z\), then \(W\cap B\) is a lattice in \(W\).

Finite generation follows from the fact that \(\mathcal O_K\) is noetherian and \(B\) is finitely generated: the preimage of \(W\cap B\) under the inclusion \(B\hookrightarrow Z\) is a submodule of the finitely generated noetherian \(\mathcal O_K\)-module \(B\), hence is finitely generated, and its image under \(B\hookrightarrow Z\) is \(W\cap B\). For the span, since \(B\) is a lattice in \(Z\), every \(z\in W\) has a nonzero \(d\in\mathcal O_K\) with \(d z\in B\) after clearing denominators in a finite \(K\)-linear expression for \(z\) in terms of \(B\); then \(d z\in W\cap B\), so \(z=d^{-1}(d z)\) lies in the \(K\)-span of \(W\cap B\). Thus the \(K\)-span of \(W\cap B\) is all of \(W\).

The scale-inclusion property is the following proposition. For every number field \(K\) with a star-ring structure, every finite-dimensional compatible \(\mathcal O_K\)-module \(Z\), every height-one prime \(w\) of \(\mathcal O_K\), every \(K\)-subspace \(W\subseteq Z\), every pair of \(\mathcal O_K\)-lattices \(A,B\) in \(W\), and every nonzero \(a\in K\), the submodule \(aB\) is again a lattice in \(W\), and
\[
\operatorname{lix}_w(A,aB)
=
\operatorname{lix}_w(A,B)
+
\dim_K W\cdot v_w(a).
\]

The Mackey lattice inequality is the following proposition. For every number field \(K\) with a star-ring structure, every finite-dimensional compatible \(\mathcal O_K\)-module \(Z\), every height-one prime \(w\) of \(\mathcal O_K\), every finite group \(P\), every representation \(\rho\colon P\to\mathrm{GL}_K(Z)\), every subgroup \(U\le P\), every Mackey function \(\psi\colon P\to\mathcal O_K\) for \(U\), and every pair of \(\mathcal O_K\)-lattices \(B,B'\) in \(Z\) with \(B'\subseteq B\), both stable under all \(\rho(g)\), one has
\[
[P:U]\,
\operatorname{lix}_w
\bigl(
\operatorname{cut}(E_{\rho,U,\psi},B),
\operatorname{cut}(E_{\rho,U,\psi},B')
\bigr)
\le
\operatorname{lix}_w(B,B')
+
\dim_K Z\cdot v_w(|U|),
\]
where \(|U|\) is the cardinality of \(U\), viewed as a natural number and then as an element of \(K\).

<!-- lean: Formalism.EigenvalueLevelCeiling.lemmaGG_of -->
**Theorem 10 (The scale-inclusion property implies the Mackey lattice inequality).** If the scale-inclusion property holds, then the Mackey lattice inequality holds.

Put \(E=E_{\rho,U,\psi}\). Choose representatives \(\dot i\) of the cosets of \(U\) in \(P\), indexed by the finite set \(I\). For \(i\in I\), define
\[
s_i=\rho(\dot i),
\qquad
t_i=G_{\rho,U,\psi}\circ \rho(\dot i)^{-1},
\]
viewed as \(\mathcal O_K\)-linear endomorphisms by restriction of scalars. The Mackey property gives, for \(a\in E\),
\[
t_i(s_j(a))=
\begin{cases}
|U|a,& i=j,\\
0,& i\ne j.
\end{cases}
\]
Localize at \(w\). Apply the core inequality of Theorem 3 with
\[
A=(E\cap B)_w,
\quad
A'=(E\cap B')_w,
\quad
C=(|U|(E\cap B))_w,
\]
and with \(B_w\) and \(B'_w\) in place of the target submodules. The \(P\)-stability of \(B\) and \(B'\), together with Theorem 6 (stability under \(G_{\rho,U,\psi}\)) and Theorem 4 (the range of \(G_{\rho,U,\psi}\) lies in \(E\)), verify the required mapping conditions after localization via Lemma 7. The scaling condition in the core inequality follows by clearing the localization denominator: if \(c\in C\), then for some \(s\notin\mathfrak p_w\), \(s c=|U|y\) with \(y\in E\cap B\); then \(c=|U|(s^{-1}y)\) and \(s^{-1}y\in A\). The scale-inclusion property gives
\[
\operatorname{lix}_w(E\cap B,|U|(E\cap B))
=
\dim_K E\cdot v_w(|U|),
\]
because \(\operatorname{lix}_w(E\cap B,E\cap B)=0\). Using \(B'\subseteq B\) (and hence \(E\cap B'\subseteq E\cap B\)) and \(|U|(E\cap B)\subseteq E\cap B\), Lemma 8 identifies the local indices in the core inequality with the corresponding \(\lambda_w\)'s. The proof also establishes the dimension bound
\[
[P:U]\,
\dim_K E
\le
\dim_K Z,
\]
by using the orthogonality furnished by the Mackey property to show that the map \((a_i)_{i\in I}\mapsto \sum_{i\in I}\rho(\dot i)a_i\) from the product of \([P:U]\) copies of \(E\) to \(Z\) is injective. Since \(v_w(|U|)\ge0\), this bound converts the term \([P:U]\dim_K E\cdot v_w(|U|)\) into \(\dim_K Z\cdot v_w(|U|)\). Combining these estimates yields the Mackey lattice inequality.

<!-- lean: Formalism.EigenvalueLevelCeiling.good_index_GG -->
**Theorem 11 (Mackey lattice inequality).** The Mackey lattice inequality holds.

This follows from Theorem 10 together with the scale-inclusion property.

## The data-trace property

<!-- lean: Formalism.EigenvalueLevelCeiling.data_trace -->
**Theorem 12 (Data trace identity).** The data-trace property holds. Let \(K\) be a number field with a star-ring structure, let \(Z\) be a compatible \(\mathcal O_K\)-module and \(K\)-vector space, let \(H\) be a finite group, let \(\rho_H\colon H\to\mathrm{GL}_K(Z)\) be a representation, let \(\psi_H\colon H\to\mathcal O_K\) be a monoid homomorphism, and let \(X\) be a finite \(H\)-set whose action is free: if \(h\cdot x=x\) for some \(h\in H\) and \(x\in X\), then \(h=1\). Let
\[
\Theta\colon \mathcal O_K^X\to Z
\]
be \(\mathcal O_K\)-linear, where \(\mathcal O_K^X\) is the \(\mathcal O_K\)-module of functions \(X\to\mathcal O_K\), and assume the equivariance
\[
\rho_H(h)\bigl(\Theta(\varphi)\bigr)
=
\Theta\bigl(x\mapsto \varphi(h^{-1}\cdot x)\bigr)
\]
for all \(h\in H\) and all functions \(\varphi\colon X\to\mathcal O_K\). If \(z\in Z\) lies in the range of \(\Theta\) and satisfies
\[
\rho_H(h)z=\psi_H(h)z
\qquad\text{for all }h\in H,
\]
then
\[
|H|\,z
\]
lies in the \(\mathcal O_K\)-submodule spanned by the vectors \(\Theta(\Phi_{x_0})\) for \(x_0\in X\), where
\[
\Phi_{x_0}(x)
=
\sum_{\substack{h\in H\\ x=h^{-1}\cdot x_0}}
\psi_H(h).
\]
Here \(|H|\) is viewed as an element of \(K\).

Write \(z=\Theta(\varphi)\). Define
\[
\varphi'(x)=\sum_{h\in H}\psi_H(h^{-1})\varphi(h^{-1}\cdot x).
\]
For each \(h\in H\), the eigenvector condition and equivariance give
\[
\Theta(\varphi)=\psi_H(h^{-1})\Theta\bigl(x\mapsto \varphi(h^{-1}\cdot x)\bigr).
\]
Summing over \(h\in H\) yields
\[
|H|\,\Theta(\varphi)=\Theta(\varphi').
\]
One checks that
\[
\varphi'(h_0^{-1}\cdot x)=\psi_H(h_0)\varphi'(x)
\]
for all \(h_0\in H\) and \(x\in X\), by reindexing the defining sum via left multiplication \(h\mapsto h_0 h\) (since \(h^{-1}\cdot(h_0^{-1}\cdot x)=(h_0 h)^{-1}\cdot x\)) and using multiplicativity of \(\psi_H\). Decomposing \(\varphi'\) over the orbits of \(H\) on \(X\), and using the freeness of the action to make the relevant sums have at most one nonzero term, expresses \(\varphi'\) as
\[
\varphi'=\sum_{\omega\in\Omega}\varphi'(x_\omega)\,\Phi_{x_\omega},
\]
where \(\Omega\) is the set of orbits and \(x_\omega\) is a chosen representative of \(\omega\). Applying \(\Theta\) gives
\[
|H|z=\Theta(\varphi')=\sum_{\omega\in\Omega}\varphi'(x_\omega)\,\Theta(\Phi_{x_\omega}),
\]
which is an \(\mathcal O_K\)-linear combination of the displayed spanning vectors. Hence \(|H|z\) lies in the stated \(\mathcal O_K\)-span.
