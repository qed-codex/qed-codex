---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/SplitUnitaryGroupIso.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(R\) be a commutative ring and let \(n\) be a finite index set. The main theorem is the split unitary group isomorphism: for every \(n\times n\) matrix \(J\) over \(R\) whose determinant is a unit, the first-coordinate projection induces a group isomorphism from the unitary subgroup of \(\operatorname{GL}_n(R\times R)\) defined by \(J\) onto \(\operatorname{GL}_n(R)\). The central idea is to split pair-valued matrices into their two coordinates: the unitary condition determines the second coordinate from the first once \(J\) is inverted, and every invertible matrix over \(R\) admits a unitary lift to the product ring.

We write \(M_n(S)\) for the ring of \(n\times n\) matrices over a commutative ring \(S\), and \(\operatorname{GL}_n(S)\) for its group of invertible matrices. For a matrix \(A\), let \(A^{\mathsf T}\) be its transpose, and let \(1\) denote the identity matrix. Let \(\operatorname{pr}_1,\operatorname{pr}_2:R\times R\to R\) be the first and second coordinate projections; for a matrix over \(R\times R\), we also write \(\operatorname{pr}_1(A)\) and \(\operatorname{pr}_2(A)\) for the matrices obtained by applying these projections entrywise. For a ring endomorphism \(\sigma\) of a commutative ring \(S\), let \(c_\sigma\) act on a matrix over \(S\) by applying \(\sigma\) entrywise and then transposing. Let \(\tau:R\times R\to R\times R\) be the swap automorphism \(\tau(a,b)=(b,a)\). For \(J\in M_n(R)\), define \(\iota(J)\in M_n(R\times R)\) by \(\iota(J)_{ij}=(J_{ij},J_{ji})\). For a matrix \(K\) over a commutative ring \(S\) and a ring endomorphism \(\sigma\) of \(S\), put
\[
U(\sigma,K)=\{g\in\operatorname{GL}_n(S): c_\sigma(g)K g=K\};
\]
this is a subgroup of \(\operatorname{GL}_n(S)\). When \(S=R\times R\), \(\sigma=\tau\), and \(K=\iota(J)\), write \(U_J=U(\tau,\iota(J))\). For a ring homomorphism \(\varphi:S\to T\), let \(\operatorname{bc}_\varphi:\operatorname{GL}_n(S)\to\operatorname{GL}_n(T)\) be entrywise application of \(\varphi\).

<!-- lean: Formalism.UG.P.split_mat_ext -->
**Lemma 1 (Extensionality for pair-valued matrices).** Let \(A,B\in M_n(R\times R)\). If \(\operatorname{pr}_1(A)=\operatorname{pr}_1(B)\) and \(\operatorname{pr}_2(A)=\operatorname{pr}_2(B)\), then \(A=B\).

Proof. For each entry \((i,j)\), the two equalities give equality of the first and second coordinates of \(A_{ij}\) and \(B_{ij}\); hence \(A_{ij}=B_{ij}\) in the product ring.

<!-- lean: Formalism.UG.P.split_map_fst_mul -->
**Lemma 2 (The first coordinate projection is multiplicative).** For \(M,N\in M_n(R\times R)\),
\[
\operatorname{pr}_1(MN)=\operatorname{pr}_1(M)\operatorname{pr}_1(N).
\]

Proof. At entry \((i,j)\), both sides equal \(\sum_{k\in n}\operatorname{pr}_1(M_{ik})\operatorname{pr}_1(N_{kj})\); the sum is finite because \(n\) is finite.

<!-- lean: Formalism.UG.P.split_map_snd_mul -->
**Lemma 3 (The second coordinate projection is multiplicative).** For \(E,F\in M_n(R\times R)\),
\[
\operatorname{pr}_2(EF)=\operatorname{pr}_2(E)\operatorname{pr}_2(F).
\]

Proof. This is the same entrywise computation as in Lemma 2, using the second coordinate of the product ring.

<!-- lean: Formalism.UG.P.split_cT_fst -->
**Lemma 4 (First coordinate of the swapped transpose).** For \(G\in M_n(R\times R)\),
\[
\operatorname{pr}_1(c_\tau(G))=(\operatorname{pr}_2(G))^{\mathsf T}.
\]

Proof. The \((i,j)\)-entry of the left side is \(\operatorname{pr}_1(\tau(G_{ji}))=\operatorname{pr}_2(G_{ji})\), which is the \((i,j)\)-entry of \((\operatorname{pr}_2(G))^{\mathsf T}\).

<!-- lean: Formalism.UG.P.split_cT_snd -->
**Lemma 5 (Second coordinate of the swapped transpose).** For \(H\in M_n(R\times R)\),
\[
\operatorname{pr}_2(c_\tau(H))=(\operatorname{pr}_1(H))^{\mathsf T}.
\]

Proof. The \((i,j)\)-entry of the left side is \(\operatorname{pr}_2(\tau(H_{ji}))=\operatorname{pr}_1(H_{ji})\), which is the \((i,j)\)-entry of \((\operatorname{pr}_1(H))^{\mathsf T}\).

<!-- lean: Formalism.UG.P.splitJ_fst -->
**Lemma 6 (First coordinate of the split matrix).** For \(J\in M_n(R)\),
\[
\operatorname{pr}_1(\iota(J))=J.
\]

Proof. By definition, \(\iota(J)_{ij}=(J_{ij},J_{ji})\), whose first coordinate is \(J_{ij}\).

<!-- lean: Formalism.UG.P.splitJ_snd -->
**Lemma 7 (Second coordinate of the split matrix).** For \(J\in M_n(R)\),
\[
\operatorname{pr}_2(\iota(J))=J^{\mathsf T}.
\]

Proof. The second coordinate of \(\iota(J)_{ij}\) is \(J_{ji}\), which is the \((i,j)\)-entry of \(J^{\mathsf T}\).

<!-- lean: Formalism.UG.P.split_mem_iff -->
**Lemma 8 (Characterisation of the unitary subgroup).** For \(J\in M_n(R)\) and \(g\in\operatorname{GL}_n(R\times R)\),
\[
g\in U_J \quad\Longleftrightarrow\quad
(\operatorname{pr}_2(g))^{\mathsf T}J\,\operatorname{pr}_1(g)=J.
\]

Proof. The membership condition is \(c_\tau(g)\iota(J)g=\iota(J)\). Applying \(\operatorname{pr}_1\) to both sides and using Lemmas 2, 4, and 6 gives \((\operatorname{pr}_2(g))^{\mathsf T}J\operatorname{pr}_1(g)=J\).

Conversely, assume \((\operatorname{pr}_2(g))^{\mathsf T}J\operatorname{pr}_1(g)=J\). By Lemma 1, it suffices to compare the two coordinate projections of \(c_\tau(g)\iota(J)g\) with those of \(\iota(J)\). The first projection is exactly the assumed equality. For the second projection, Lemmas 3, 5, and 7 give \((\operatorname{pr}_1(g))^{\mathsf T}J^{\mathsf T}\operatorname{pr}_2(g)\), which equals \(J^{\mathsf T}\) by transposing the assumed equality. Hence the two matrices are equal.

<!-- lean: Formalism.UG.P.split_conj_mul -->
**Lemma 9 (Conjugated products of inverse pairs).** Let \(J\in M_n(R)\) have unit determinant, and let \(P,Q\in M_n(R)\) satisfy \(P Q=1\). Then
\[
(J P J^{-1})(J Q J^{-1})=1.
\]

Proof. Since \(\det J\) is a unit, \(J^{-1}J=1\) and \(JJ^{-1}=1\). Therefore
\[
(J P J^{-1})(J Q J^{-1})
=J P(J^{-1}J)QJ^{-1}
=J(PQ)J^{-1}
=JJ^{-1}=1.
\]
The unit-determinant hypothesis is used precisely to obtain the two inverse identities for \(J\).

<!-- lean: Formalism.UG.P.pairMat -->
**Definition 10 (Pairing of two matrices).** For any coefficient type and any index type \(n\), and matrices \(X,Y\) with entries in that coefficient type, define \(\operatorname{Pair}(X,Y)\) entrywise by
\[
\operatorname{Pair}(X,Y)_{ij}=(X_{ij},Y_{ij}).
\]
In the present commutative-ring setting this applies in particular to \(X,Y\in M_n(R)\).

<!-- lean: Formalism.UG.P.pairMat_fst -->
**Lemma 11 (First coordinate of a paired matrix).** For \(X,Y\in M_n(R)\),
\[
\operatorname{pr}_1(\operatorname{Pair}(X,Y))=X.
\]

Proof. This is immediate from the entrywise definition.

<!-- lean: Formalism.UG.P.pairMat_snd -->
**Lemma 12 (Second coordinate of a paired matrix).** For \(X,Y\in M_n(R)\),
\[
\operatorname{pr}_2(\operatorname{Pair}(X,Y))=Y.
\]

Proof. This is immediate from the entrywise definition.

<!-- lean: Formalism.UG.P.pairMat_mul_eq_one -->
**Lemma 13 (Pairing preserves invertibility).** Let \(X,Y,X',Y'\in M_n(R)\). If \(X X'=1\) and \(Y Y'=1\), then
\[
\operatorname{Pair}(X,Y)\operatorname{Pair}(X',Y')=1.
\]

Proof. Entrywise, the product is the pair of the usual matrix products \(XX'\) and \(YY'\), because multiplication in \(R\times R\) is componentwise. The finite sums over \(n\) are the same in both coordinates. Thus the product equals \(\operatorname{Pair}(1,1)\), the identity matrix over \(R\times R\).

<!-- lean: Formalism.UG.P.split_injective -->
**Lemma 14 (Injectivity of the first-coordinate map on the unitary subgroup).** Let \(J\in M_n(R)\) have unit determinant. If \(g,g'\in U_J\) and \(\operatorname{pr}_1(g)=\operatorname{pr}_1(g')\), then \(g=g'\).

Proof. Since \(g\) is invertible, \(g g^{-1}=1\). By Lemma 2,
\[
\operatorname{pr}_1(g)\operatorname{pr}_1(g^{-1})=1.
\]
Let \(A=\operatorname{pr}_1(g)=\operatorname{pr}_1(g')\). Lemma 8 gives
\[
(\operatorname{pr}_2(g))^{\mathsf T}J A=J,
\qquad
(\operatorname{pr}_2(g'))^{\mathsf T}J A=J.
\]
Right multiplying by \(\operatorname{pr}_1(g^{-1})\) yields
\[
(\operatorname{pr}_2(g))^{\mathsf T}J
=
J\operatorname{pr}_1(g^{-1})
=
(\operatorname{pr}_2(g'))^{\mathsf T}J.
\]
Since \(\det J\) is a unit, \(J\) is invertible; right multiplying by \(J^{-1}\) gives \((\operatorname{pr}_2(g))^{\mathsf T}=(\operatorname{pr}_2(g'))^{\mathsf T}\). Transposing gives \(\operatorname{pr}_2(g)=\operatorname{pr}_2(g')\). Together with the equal first projections, Lemma 1 gives equality of the underlying matrices, hence \(g=g'\). The unit-determinant hypothesis is used precisely to invert \(J\).

<!-- lean: Formalism.UG.P.split_surjective -->
**Lemma 15 (Surjectivity of the first-coordinate map onto the general linear group).** Let \(J\in M_n(R)\) have unit determinant. For every \(h\in\operatorname{GL}_n(R)\), there exists \(g\in U_J\) such that
\[
\operatorname{bc}_{\operatorname{pr}_1}(g)=h.
\]

Proof. Put \(B=J h^{-1}J^{-1}\) and \(C=J h J^{-1}\). Define
\[
g=\operatorname{Pair}(h,B^{\mathsf T}),
\qquad
g'=\operatorname{Pair}(h^{-1},C^{\mathsf T}).
\]
Lemma 9 with \(P=h\), \(Q=h^{-1}\) gives \(CB=1\), hence \(B^{\mathsf T}C^{\mathsf T}=1\). Lemma 9 with \(P=h^{-1}\), \(Q=h\) gives \(BC=1\), hence \(C^{\mathsf T}B^{\mathsf T}=1\). By Lemma 13, \(g g'=1\) and \(g'g=1\), so \(g\in\operatorname{GL}_n(R\times R)\).

To check \(g\in U_J\), Lemma 8 shows that it suffices to prove
\[
(\operatorname{pr}_2(g))^{\mathsf T}J\operatorname{pr}_1(g)=J.
\]
Here \(\operatorname{pr}_1(g)=h\) and \(\operatorname{pr}_2(g)=B^{\mathsf T}\), so the left side is
\[
B J h
=J h^{-1}J^{-1}J h
=J h^{-1}h
=J.
\]
The unit-determinant hypothesis gives \(J^{-1}J=1\), and \(h^{-1}h=1\). Finally \(\operatorname{bc}_{\operatorname{pr}_1}(g)=h\).

<!-- lean: Formalism.UG.P.split_unitary_group_iso -->
**Theorem 16 (Split unitary group isomorphism).** For every commutative ring \(R\), finite index set \(n\), and \(J\in M_n(R)\) with unit determinant, there exists a group isomorphism
\[
e:U_J\to \operatorname{GL}_n(R)
\]
such that \(e(g)=\operatorname{bc}_{\operatorname{pr}_1}(g)\) for all \(g\in U_J\). Equivalently, the first-coordinate projection induces an isomorphism \(U_J\cong \operatorname{GL}_n(R)\).

Proof. Define \(\Phi_J(g)=\operatorname{bc}_{\operatorname{pr}_1}(g)\) for \(g\in U_J\). This is a group homomorphism because the first projection is a ring homomorphism and entrywise application of a ring homomorphism preserves matrix multiplication. Lemma 14 shows that \(\Phi_J\) is injective, and Lemma 15 shows that it is surjective. Hence \(\Phi_J\) is bijective, and a bijective group homomorphism is an isomorphism. The unit-determinant hypothesis is used in both Lemma 14 and Lemma 15. Thus the split isomorphism property holds.
