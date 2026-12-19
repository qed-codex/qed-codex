---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/ConjTransposeEqOfPosDef.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The module proves a determinant identity for quotient metrics attached to a totally complex number field. The central result is the quotient-metric determinant property: for a CM subfield \(K_0\subseteq K\), a conjugation-compatible infinite place \(v_0\), a matrix \(H\) that is positive definite at every infinite place, a matrix \(P\) whose multiplication map is surjective, and a quotient metric \(XQ\), the Gram determinant of the quotient form \((P H^{-1}P^H)^{-1}\) is invariant under the star operation and maps under the embedding at \(v_0\) to the determinant of the associated complex Gram matrix. The proof is elementary: positive definiteness at \(v_0\) makes \(H\) Hermitian, a conjugation-compatible embedding commutes with conjugate transpose, inverses commute with field homomorphisms, and Gram matrices of Hermitian forms are Hermitian.

Throughout, for a field equipped with a star operation we write \(a^*\) for the star of \(a\), and for a matrix \(A=(a_{ij})\) we write \(A^H=(a_{ji}^*)\) for the conjugate transpose. For vectors \(x,y\) in a finite-dimensional coordinate space we write \(x\cdot y=\sum_i x_i y_i\). If \(v\) is an infinite place of a number field, we write \(\iota_v\) for its chosen complex embedding.

<!-- lean: Formalism.DivisionValues.R0.map_inv_field -->
**Lemma 1 (Inverses commute with field homomorphisms).** Let \(E\) and \(F\) be fields, let \(\varphi:E\to F\) be a field homomorphism, and let \(A\) be a finite square matrix over \(E\). With the total inverse convention that a singular matrix has inverse the zero matrix, the entrywise image of \(A^{-1}\) under \(\varphi\) equals the inverse of the entrywise image of \(A\):
\[
\varphi_*(A^{-1})=(\varphi_*(A))^{-1}.
\]

**Proof.** The determinant of the entrywise image is \(\varphi(\det A)\). If \(\det A\neq 0\), then \(\varphi(\det A)\neq 0\) because a field homomorphism is injective. In this case \(\varphi_*(A^{-1})\) is a two-sided inverse of \(\varphi_*(A)\), since \(\varphi\) preserves matrix multiplication and the identity matrix. If \(\det A=0\), then \(\varphi(\det A)=0\), so both \(A\) and \(\varphi_*(A)\) are singular, and both total inverses are zero. Hence the identity holds in both cases.

<!-- lean: Formalism.DivisionValues.R0.conjTranspose_map -->
**Lemma 2 (Conjugate transpose commutes with conjugation-compatible embeddings).** Let \(L\) be a field with a star operation, and let \(\sigma:L\to\mathbb C\) be a field homomorphism satisfying
\[
\sigma(a^*)=\overline{\sigma(a)}
\]
for every \(a\in L\). Then for every matrix \(B\) over \(L\),
\[
\sigma_*(B^H)=(\sigma_*(B))^H.
\]

**Proof.** For an entry \((i,j)\), the left-hand side is \(\sigma(B_{ji}^*)\), while the right-hand side is the complex conjugate of \(\sigma(B_{ji})\). These agree by the hypothesis on \(\sigma\).

<!-- lean: Formalism.DivisionValues.R0.conjTranspose_eq_of_posDef -->
**Lemma 3 (Positive definiteness at a conjugation-compatible place forces Hermitian symmetry).** Let \(M\) be a number field with a star operation, let \(u_0\) be an infinite place of \(M\) such that
\[
\iota_{u_0}(a^*)=\overline{\iota_{u_0}(a)}
\]
for every \(a\in M\), and let \(C\) be a square matrix over \(M\). If the complex matrix obtained by applying \(\iota_{u_0}\) entrywise to \(C\) is positive definite, then \(C^H=C\).

**Proof.** By Lemma 2 with \(\sigma=\iota_{u_0}\), the entrywise image of \(C^H\) is the conjugate transpose of the entrywise image of \(C\). Since the latter matrix is positive definite, it is Hermitian, so its conjugate transpose equals itself. Thus the entrywise images of \(C^H\) and \(C\) agree. The embedding \(\iota_{u_0}\) is injective, so the entries themselves agree, giving \(C^H=C\).

<!-- lean: Formalism.DivisionValues.R0.gramMat_conjTranspose -->
**Lemma 4 (Gram matrices of a Hermitian form are Hermitian).** Let \(Q\) be a field with a star operation, let \(\Lambda\) be a \(t\times t\) matrix over \(Q\) satisfying \(\Lambda^H=\Lambda\), and let \(w_1,\dots,w_m\) be vectors in \(Q^t\). Define the \(m\times m\) matrix \(G_w\) by
\[
(G_w)_{ab}=w_a^*\cdot(\Lambda w_b).
\]
Then \(G_w^H=G_w\).

**Proof.** The \((a,b)\)-entry of \(G_w^H\) is the star of
\[
w_b^*\cdot(\Lambda w_a)=\sum_i w_{b i}^*(\Lambda w_a)_i.
\]
Using that the star operation is an involution and multiplicative, this becomes
\[
\sum_i w_{b i}\,((\Lambda w_a)_i)^*.
\]
Rewriting this sum gives \(w_a^*\cdot(\Lambda^H w_b)\). Since \(\Lambda^H=\Lambda\), it equals \(w_a^*\cdot(\Lambda w_b)=(G_w)_{ab}\). Hence \(G_w^H=G_w\).

For the quotient-metric statement, let \(K\) be a totally complex number field with a star operation. A subfield \(K_0\subseteq K\) is a CM subfield if for every field homomorphism \(\tau:K\to\mathbb C\) and every \(a\in K_0\),
\[
\tau(a^*)=\overline{\tau(a)}.
\]
An infinite place \(v_0\) of \(K\) is conjugation-compatible if \(\iota_{v_0}(a^*)=\overline{\iota_{v_0}(a)}\) for every \(a\in K\).

For an \(n\times n\) matrix \(H\) over \(K\) and a \(D\times n\) matrix \(P\) over \(K\), define
\[
\operatorname{quotGram}(P,H)=(P H^{-1}P^H)^{-1},
\]
where matrix inverses are total as above. For a \(D\times D\) matrix \(\Gamma\) over \(K\) and vectors \(e_1,\dots,e_D\in K^D\), define
\[
\operatorname{gramR}(\Gamma,e)=\det\left(\sum_{i=1}^D e_{a i}^*(\Gamma e_b)_i\right)_{a,b=1}^D.
\]
For an infinite place \(v\), write \(P_v\) and \(H_v\) for the entrywise images of \(P\) and \(H\) under \(\iota_v\). A family \(XQ\) assigning to each infinite place \(v\) a \(D\times D\) complex matrix is a quotient metric for \((P,H)\) if for every \(v\),
\[
\det XQ(v)\neq 0
\]
and
\[
\bigl((XQ(v))^{-1}\bigr)^H (XQ(v))^{-1}
=
\bigl(P_v H_v^{-1}P_v^H\bigr)^{-1}.
\]
Finally, for a family \(XQ\), an infinite place \(v\), and vectors \(e_1,\dots,e_D\in K^D\), let
\[
\operatorname{gram}(XQ,v,e)_{ab}
=
\sum_{i=1}^D
\overline{\bigl((XQ(v))^{-1}\iota_v(e_a)\bigr)_i}
\bigl((XQ(v))^{-1}\iota_v(e_b)\bigr)_i,
\]
where \(\iota_v(e_a)=(\iota_v(e_{a1}),\dots,\iota_v(e_{aD}))\).

<!-- lean: Formalism.DivisionValues.gram_determinant_quotient_metric -->
**Theorem (Determinant identity for quotient metrics).** Let \(K\) be a totally complex number field with a star operation, let \(K_0\subseteq K\) be a CM subfield, and let \(v_0\) be a conjugation-compatible infinite place of \(K\). Let \(n,D\) be natural numbers, let \(H\) be an \(n\times n\) matrix over \(K\) whose entries lie in \(K_0\), and assume that for every infinite place \(v\) the complex matrix \(H_v\) is positive definite. Let \(P\) be a \(D\times n\) matrix over \(K\) whose multiplication map \(K^n\to K^D\) is surjective. Let \(XQ\) be a quotient metric for \((P,H)\), let \(e_1,\dots,e_D\) be vectors in \(K^D\), and put
\[
\Gamma=\operatorname{quotGram}(P,H).
\]
Then
\[
\bigl(\operatorname{gramR}(\Gamma,e)\bigr)^*=\operatorname{gramR}(\Gamma,e),
\]
and
\[
\iota_{v_0}\bigl(\operatorname{gramR}(\Gamma,e)\bigr)
=
\det \operatorname{gram}(XQ,v_0,e).
\]

**Proof.** Positive definiteness of \(H_{v_0}\) and Lemma 3 give \(H^H=H\). Set \(S=P H^{-1}P^H\), so \(\Gamma=S^{-1}\). Using the standard identities \((H^{-1})^H=(H^H)^{-1}\) and \((S^{-1})^H=(S^H)^{-1}\), we get \(S^H=S\) and therefore \(\Gamma^H=\Gamma\).

Let \(G\) be the matrix whose \((a,b)\)-entry is \(e_a^*\cdot(\Gamma e_b)\). Lemma 4 with \(\Lambda=\Gamma\) gives \(G^H=G\). Since \(\det(G^H)=(\det G)^*\), the equality \(G^H=G\) implies \((\det G)^*=\det G\). As \(\operatorname{gramR}(\Gamma,e)=\det G\), this proves the first conclusion.

For the second conclusion, let \(\iota=\iota_{v_0}\) and \(Y=XQ(v_0)^{-1}\). The quotient-metric identity gives
\[
Y^H Y=\bigl(P_{v_0}H_{v_0}^{-1}P_{v_0}^H\bigr)^{-1}.
\]
By Lemma 1, \(\iota\) commutes with the inverses appearing in \(S\) and \(\Gamma\), and by Lemma 2, applied to the conjugation-compatible place \(v_0\), it commutes with conjugate transpose. Hence
\[
\iota(\Gamma)=Y^H Y.
\]
For each \(a,b\), applying \(\iota\) entrywise to \(G_{ab}\) gives
\[
\iota(G_{ab})
=
\sum_{i=1}^D
\overline{\iota(e_{a i})}
\sum_{j=1}^D
\iota(\Gamma_{ij})\iota(e_{b j}).
\]
Writing \(u=\iota(e_a)\) and \(v=\iota(e_b)\), this is \(u^H(Y^H Y)v=(Yu)^H(Yv)\), which is exactly the \((a,b)\)-entry of \(\operatorname{gram}(XQ,v_0,e)\). Thus \(\iota(G)=\operatorname{gram}(XQ,v_0,e)\). Taking determinants and using that \(\iota\) commutes with determinant gives
\[
\iota(\operatorname{gramR}(\Gamma,e))
=
\det \operatorname{gram}(XQ,v_0,e),
\]
as required.
