---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/KoszulLowersPower.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main results are that, for every signature, the underlying-matrix map from the pseudo-unitary group into complex matrices is a closed topological embedding whose image is exactly the set of pseudo-unitary matrices, and that the closed-embedding property implies local compactness of every pseudo-unitary group. The central idea is the diagonal sign matrix \(J_\varepsilon\) with entries \(\pm1\): the pseudo-unitary condition gives an explicit inverse \(J_\varepsilon A^H J_\varepsilon\) for each pseudo-unitary matrix \(A\), and this formula controls both the topology and the closedness of the group.

Fix \(n\ge 0\) and a signature \(\varepsilon\) on the \(n\)-element index set, with values true and false. Let
\[
J_\varepsilon=\operatorname{diag}(j_{\varepsilon,1},\ldots,j_{\varepsilon,n}),
\qquad
j_{\varepsilon,i}=
\begin{cases}
1,&\varepsilon(i)\text{ is true},\\
-1,&\varepsilon(i)\text{ is false}.
\end{cases}
\]
Thus \(J_\varepsilon^2=I\). For a complex \(n\times n\) matrix \(A\), write \(A^H\) for its conjugate transpose. Let
\[
\mathcal P_\varepsilon=\{A\in M_n(\mathbb C): A^H J_\varepsilon A=J_\varepsilon\}
\]
be the pseudo-unitary set. Let \(M_n(\mathbb C)^\times\) be the group of invertible complex \(n\times n\) matrices, and let \(U_\varepsilon\) be the subgroup of \(M_n(\mathbb C)^\times\) consisting of those invertible matrices whose underlying matrix lies in \(\mathcal P_\varepsilon\).

The closed-embedding property is the assertion that, for every \(n\) and \(\varepsilon\), the underlying-matrix map \(U_\varepsilon\to M_n(\mathbb C)\) is a closed topological embedding with image \(\mathcal P_\varepsilon\). The local-compactness property is the assertion that, for every \(n\) and \(\varepsilon\), the topological group \(U_\varepsilon\) is locally compact.

<!-- lean: Formalism.REAL.coeMatrixAlt -->
**Definition 1 (Underlying matrix map).** For each \(n\) and \(\varepsilon\), define
\[
\iota_\varepsilon:U_\varepsilon\longrightarrow M_n(\mathbb C)
\]
by letting \(\iota_\varepsilon(u)\) be the underlying matrix of the unit \(u\).

<!-- lean: Formalism.REAL.coeMatrix_left_inv -->
**Lemma 2 (Left inverse formula).** Let \(A\) be a complex \(n\times n\) matrix. If \(A^H J_\varepsilon A=J_\varepsilon\), then
\[
(J_\varepsilon A^H J_\varepsilon)A=I.
\]

*Proof.* Since \(J_\varepsilon\) is diagonal with entries \(\pm1\), we have \(J_\varepsilon^2=I\). Multiplying \(A^H J_\varepsilon A=J_\varepsilon\) on the left by \(J_\varepsilon\) gives
\[
(J_\varepsilon A^H J_\varepsilon)A=J_\varepsilon^2=I.
\]
Thus \(J_\varepsilon A^H J_\varepsilon\) is a left inverse of \(A\). \(\square\)

<!-- lean: Formalism.REAL.coeMatrix_inv_eq -->
**Lemma 3 (Inverse matrix formula).** Let \(u\in U_\varepsilon\). Then
\[
\iota_\varepsilon(u^{-1})=J_\varepsilon\,\iota_\varepsilon(u)^H J_\varepsilon.
\]

*Proof.* By Lemma 2 applied to \(A=\iota_\varepsilon(u)\), the matrix \(J_\varepsilon\iota_\varepsilon(u)^H J_\varepsilon\) is a left inverse of \(\iota_\varepsilon(u)\). Since \(\iota_\varepsilon(u)\) is invertible because \(u\) is a unit, this left inverse is the inverse of \(\iota_\varepsilon(u)\). Hence the underlying matrix of \(u^{-1}\) is \(J_\varepsilon\iota_\varepsilon(u)^H J_\varepsilon\). \(\square\)

<!-- lean: Formalism.REAL.continuous_coeMatrix -->
**Lemma 4 (Continuity of the underlying matrix map).** For every \(n\) and \(\varepsilon\), the map \(\iota_\varepsilon:U_\varepsilon\to M_n(\mathbb C)\) is continuous.

*Proof.* The map is the composition of the inclusion \(U_\varepsilon\hookrightarrow M_n(\mathbb C)^\times\) with the continuous forgetful map \(M_n(\mathbb C)^\times\to M_n(\mathbb C)\) from units to their underlying matrices. The matrix topology is the product topology on the entries. \(\square\)

<!-- lean: Formalism.REAL.isClosed_pseudoUnitary -->
**Lemma 5 (Closedness of the pseudo-unitary set).** For every \(n\) and \(\varepsilon\), the set \(\mathcal P_\varepsilon\) is closed in \(M_n(\mathbb C)\).

*Proof.* Define \(F_\varepsilon:M_n(\mathbb C)\to M_n(\mathbb C)\) by \(F_\varepsilon(B)=B^H J_\varepsilon B\). This map is continuous because conjugate transpose and matrix multiplication are continuous. Then
\[
\mathcal P_\varepsilon=F_\varepsilon^{-1}(\{J_\varepsilon\}).
\]
Since the matrix space is Hausdorff, the singleton \(\{J_\varepsilon\}\) is closed, so its preimage \(\mathcal P_\varepsilon\) is closed. \(\square\)

<!-- lean: Formalism.REAL.range_coeMatrix -->
**Lemma 6 (Range of the underlying matrix map).** For every \(n\) and \(\varepsilon\),
\[
\iota_\varepsilon(U_\varepsilon)=\mathcal P_\varepsilon.
\]

*Proof.* The inclusion \(\iota_\varepsilon(U_\varepsilon)\subseteq\mathcal P_\varepsilon\) is immediate from the definition of \(U_\varepsilon\). Conversely, let \(C\in\mathcal P_\varepsilon\). By Lemma 2, the matrix \(J_\varepsilon C^H J_\varepsilon\) is a left inverse of \(C\). Since \(C\) is square over the field \(\mathbb C\), this forces \(\det C\neq0\); indeed
\[
\det(J_\varepsilon C^H J_\varepsilon)\det C=\det I=1.
\]
Thus \(C\) is invertible, and \(J_\varepsilon C^H J_\varepsilon\) is its inverse. Because \(C\in\mathcal P_\varepsilon\), it represents an element of \(U_\varepsilon\), and its image under \(\iota_\varepsilon\) is \(C\). Hence \(\mathcal P_\varepsilon\subseteq\iota_\varepsilon(U_\varepsilon)\). \(\square\)

<!-- lean: Formalism.REAL.isInducing_coeMatrix -->
**Lemma 7 (Induced topology on the pseudo-unitary group).** For every \(n\) and \(\varepsilon\), the map \(\iota_\varepsilon\) is inducing: the topology on \(U_\varepsilon\) is the initial topology induced by \(\iota_\varepsilon\) from the matrix topology.

*Proof.* Consider the standard embedding of the unit group into \(M_n(\mathbb C)\times M_n(\mathbb C)\) that sends a unit to the pair consisting of its underlying matrix and the underlying matrix of its inverse; this embedding is inducing. On \(U_\varepsilon\), the composition with \(\iota_\varepsilon\) sends \(u\) to
\[
(\iota_\varepsilon(u),\iota_\varepsilon(u^{-1})).
\]
By Lemma 3, the second coordinate equals \(J_\varepsilon\iota_\varepsilon(u)^H J_\varepsilon\). The map
\[
D\longmapsto (D,J_\varepsilon D^H J_\varepsilon)
\]
is a topological embedding: it is continuous, and the first-coordinate projection is a continuous left inverse. Therefore the composite is inducing exactly when \(\iota_\varepsilon\) is. Hence \(\iota_\varepsilon\) induces the topology of \(U_\varepsilon\). \(\square\)

<!-- lean: Formalism.REAL.injective_coeMatrix -->
**Lemma 8 (Injectivity of the underlying matrix map).** For every \(n\) and \(\varepsilon\), the map \(\iota_\varepsilon\) is injective.

*Proof.* If \(\iota_\varepsilon(p)=\iota_\varepsilon(q)\), then the underlying matrices of the units \(p\) and \(q\) agree. A unit is determined by its underlying matrix, so \(p=q\). Hence the corresponding elements of \(U_\varepsilon\) are equal. \(\square\)

<!-- lean: Formalism.REAL.isClosedEmbeddingMatrix -->
**Theorem 9 (Closed embedding of pseudo-unitary groups).** The closed-embedding property holds: for every \(n\) and \(\varepsilon\), the map \(\iota_\varepsilon:U_\varepsilon\to M_n(\mathbb C)\) is a closed topological embedding, and its range is \(\mathcal P_\varepsilon\).

*Proof.* Fix \(n\) and \(\varepsilon\). Lemma 7 and Lemma 8 show that \(\iota_\varepsilon\) is a topological embedding. Lemma 5 shows that \(\mathcal P_\varepsilon\) is closed, and Lemma 6 identifies the range of \(\iota_\varepsilon\) with \(\mathcal P_\varepsilon\). Therefore the range is closed, so the topological embedding is closed. This is exactly the closed-embedding property. \(\square\)

<!-- lean: Formalism.REAL.uJLocCompact_of -->
**Theorem 10 (Local compactness of pseudo-unitary groups).** If the closed-embedding property holds, then the local-compactness property holds: for every \(n\) and \(\varepsilon\), the topological group \(U_\varepsilon\) is locally compact.

*Proof.* Assume the closed-embedding property. Fix \(n\) and \(\varepsilon\). Then \(\iota_\varepsilon\) is a closed embedding, so \(U_\varepsilon\) is homeomorphic to its range, which is a closed subset of \(M_n(\mathbb C)\). The matrix space \(M_n(\mathbb C)\) is homeomorphic to \(\mathbb C^{n^2}\), hence is locally compact because \(\mathbb C\) is locally compact and finite products of locally compact spaces are locally compact. A closed subset of a locally compact space is locally compact. Therefore \(U_\varepsilon\) is locally compact. Since \(n\) and \(\varepsilon\) were arbitrary, the local-compactness property holds. \(\square\)

Combining Theorem 9 with Theorem 10, every pseudo-unitary group \(U_\varepsilon\) is locally compact.
