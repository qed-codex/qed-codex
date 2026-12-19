---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/SemiabelianSchemes/AbelianSchemeQuotients/QSurjective.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the chart combinatorics and the basic torus-extension coordinate packaging for a split extension \(E\) of an abelian scheme \(B\) over a scheme \(S\) by a split torus with character group \(X\). The central construction chooses a \(\mathbb Z\)-basis of \(X\), forms a product chart index set from the line-bundle charts of the rigidified line bundles \(O_{b_k}\), defines the associated chart open \(C_j\), and proves the elementary inclusion \(C_j\subseteq U^k_{j(k)}\). The module then constructs character units on the split torus, introduces torus-extension coordinate data for a quotient group scheme \(G\to B\), defines the property that such a coordinate datum exists, and defines the weight of a section with respect to the coordinate trivialization. The only proved assertion is the chart inclusion; the other declarations are definitions or structures.

We use the following notation. For an open subset \(U\) of a scheme \(T\), \(\Gamma(T,U)\) denotes its ring of sections and \(\Gamma(T,U)^\times\) its group of units. If \(V\subseteq U\), restriction of unit sections is denoted by \((-)|_{V}\). If \(f:Y\to T\) is a morphism and \(U\subseteq T\) is open, pullback of unit sections along \(f\) to \(f^{-1}U\) is denoted by \(f^*\).

A split extension \(E\) over \(S\) supplies an abelian scheme \(B\) over \(S\), a finitely generated free abelian group \(X\), and, for each \(\chi\in X\), a rigidified line bundle \(O_\chi\) on \(B\). A line-bundle datum on a scheme consists of an index set \(I\), open subsets \(U_i\subseteq B\), and transition units \(g_{i,i'}\in \Gamma(B,U_i\cap U_{i'})^\times\) satisfying the line-bundle condition. A rigidification is a generating section datum of the pullback of the line bundle along the identity section \(e_B:S\to B\). For each index \(i\), the component of this section datum is a unit on the corresponding preimage open.

The split torus associated to \(S\) and \(X\) is
\[
T = T_{S,X} = S \times_{\operatorname{Spec}\mathbb Z} \operatorname{Spec}\mathbb Z[X],
\]
where \(\mathbb Z[X]\) is the group ring of the additive group \(X\). It is a group scheme over \(S\). For a group scheme \(G\) over \(S\), we write \(e_G:S\to G\) for its identity section.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.basis -->
**Definition 1 (Chosen integral basis).** Let \(E\) be a split extension over \(S\). Since \(X\) is finite free as a \(\mathbb Z\)-module, choose a \(\mathbb Z\)-basis \((b_k)_{k\in K}\) of \(X\). This basis is fixed for the rest of the construction.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.ChartIdx -->
**Definition 2 (Product chart index set).** For each \(k\in K\), let \(I_k\) be the index set of the open cover in the line-bundle datum underlying \(O_{b_k}\). For \(i\in I_k\), write \(U^k_i\subseteq B\) for the corresponding open subset and \(g^k_{i,i'}\in\Gamma(B,U^k_i\cap U^k_{i'})^\times\) for the transition unit. The chart index set is
\[
J=\prod_{k\in K} I_k.
\]
Thus an element \(j\in J\) is a choice, for every basis character \(b_k\), of a chart index \(j(k)\in I_k\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.chart -->
**Definition 3 (Chart open).** For \(j\in J\), the associated chart open is
\[
C_j=\bigcap_{k\in K} U^k_{j(k)}\subseteq B.
\]

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.chart_le -->
**Lemma 4 (Chart lies in each component chart).** For every \(j\in J\) and every \(k\in K\),
\[
C_j\subseteq U^k_{j(k)}.
\]
This follows immediately because \(C_j\) is defined as the intersection of the opens \(U^k_{j(k)}\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.charUnit -->
**Definition 5 (Character unit on the split torus).** Let \(S\) be a scheme, let \(X\) be an abelian group, and let \(\chi\in X\). In the group ring \(\mathbb Z[X]\), the monomial \(Y^\chi\) is a unit. Transport this monomial unit to a global unit on \(\operatorname{Spec}\mathbb Z[X]\) via the affine identification, pull it back along the projection \(T\to\operatorname{Spec}\mathbb Z[X]\) from the split torus, and restrict it to the whole of \(T\). The resulting global unit
\[
u_{S,X}(\chi) \in \Gamma(T, T)^\times
\]
is the character unit associated to \(\chi\).

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.GtDatum -->
**Definition 6 (Torus-extension coordinate datum).** Let \(E\) be a split extension over \(S\) with abelian scheme \(B\), character group \(X\), and rigidified line bundles \(O_\chi\). Let \(G\) be a group scheme over \(S\). A *torus-extension coordinate datum* \(D\) for \(G\) over \(E\) consists of the following data.

- A morphism \(q:G\to B\) over \(S\) and a morphism \(\iota:T\to G\) over \(S\), both morphisms of group objects.
- The morphism \(q\) is flat, surjective, and affine.
- The square
\[
\begin{array}{ccc}
T & \xrightarrow{\iota} & G\\
\downarrow & & \downarrow q\\
S & \xrightarrow{e_B} & B
\end{array}
\]
is Cartesian, where the left vertical arrow is the structure morphism \(T\to S\) and \(e_B\) is the identity section of \(B\). Thus \(\iota\) identifies \(T\) with the kernel of \(q\).
- For every \(j\in J\) and \(k\in K\), a unit
\[
u_{j,k}\in\Gamma(G,q^{-1}C_j)^\times.
\]
- Coordinate triviality: for every \(j\in J\) and every affine open \(V\subseteq B\) with \(V\subseteq C_j\), the \(\Gamma(B,V)\)-algebra homomorphism
\[
\Gamma(B,V)[X]\longrightarrow \Gamma(G,q^{-1}V)
\]
that is \(q^*\) on coefficients and sends the basis monomial \(Y^{b_k}\) to the restriction of \(u_{j,k}\) to \(q^{-1}V\) is bijective.
- Transition law: for \(j,j'\in J\) and \(k\in K\), after restricting both sides to \(q^{-1}(C_j\cap C_{j'})\),
\[
u_{j',k}
=
q^*\bigl(g^k_{j(k),j'(k)}\bigr)\,u_{j,k},
\]
where \(g^k_{j(k),j'(k)}\) is first restricted to \(C_j\cap C_{j'}\).
- Torus action: let \(T\times_S G\to G\), \((t,g)\mapsto \iota(t)g\), be left multiplication by \(T\). For every \(j\), this action maps \(T\times_S q^{-1}C_j\) into \(q^{-1}C_j\).
- Weight law: for every \(j\in J\) and \(k\in K\), on \(T\times_S q^{-1}C_j\), the pullback of \(u_{j,k}\) under the action equals
\[
\operatorname{pr}_T^*\bigl(u_{S,X}(b_k)\bigr)\,
\operatorname{pr}_G^*(u_{j,k}),
\]
where \(\operatorname{pr}_T\) and \(\operatorname{pr}_G\) are the two projections from \(T\times_S G\).
- Identity normalization: for every \(j\in J\) and \(k\in K\), on
\[
e_G^{-1}(q^{-1}C_j)\cap e_B^{-1}\bigl(U^k_{j(k)}\bigr),
\]
one has
\[
e_G^*(u_{j,k})\cdot r_{k,j(k)}=1,
\]
where \(r_{k,j(k)}\) is the component of the rigid generating section of \(O_{b_k}\) on \(e_B^{-1}U^k_{j(k)}\), and \(e_G:S\to G\) is the identity section.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.IsGt -->
**Definition 7 (Torus-extension coordinate property).** For a split extension \(E\) over \(S\) and a group scheme \(G\) over \(S\), we say that \(G\) has the *torus-extension coordinate property* relative to \(E\) if there exists a torus-extension coordinate datum for \(G\) over \(E\). This is a proposition, not an additional structure.

<!-- lean: ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.GtDatum.weight -->
**Definition 8 (Weight of a section).** Let \(D\) be a torus-extension coordinate datum for \(G\) over \(E\). Fix \(j\in J\), an affine open \(V\subseteq B\) with \(V\subseteq C_j\), a character \(\chi\in X\), and a section \(s\in\Gamma(G,q^{-1}V)\). The coordinate bijection from Definition 6 gives a unique finitely supported expression
\[
s=\sum_{\psi\in X} a_\psi Y^\psi,
\qquad a_\psi\in\Gamma(B,V).
\]
The weight of \(s\) at \(\chi\) is
\[
w_D(j,V,\chi,s)=a_\chi\in\Gamma(B,V).
\]
Equivalently, it is obtained by applying the inverse of the coordinate bijection and taking the coefficient of \(\chi\).
