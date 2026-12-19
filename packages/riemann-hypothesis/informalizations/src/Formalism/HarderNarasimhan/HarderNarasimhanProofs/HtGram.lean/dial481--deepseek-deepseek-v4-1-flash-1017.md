---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/HtGram.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central result of this module is the implication from a place-lattice structure property to the height–Gram determinant property for totally complex number fields, followed by the unconditional height–Gram determinant theorem obtained from the known place-lattice structure theorem. The main idea is to realize a finite-dimensional \(K\)-vector space into a real Euclidean space using all infinite places and complex coordinate matrices, then compute covolumes of integral lattices through Gram matrices, determinant factorizations, and the discriminant formula for a totally complex number field.

Throughout, \(K\) is a number field with a star-ring structure when needed, \(\mathcal O_K\) is its ring of integers, \(\mathrm{InfPlace}(K)\) is the set of infinite places of \(K\), and \(v:K\to\mathbb C\) denotes the chosen complex embedding of the infinite place \(v\). For a finite set \(I\), a basis \(b=(b_i)_{i\in I}\) of a \(K\)-vector space \(V\), and a family \(X=(X_v)_{v\in\mathrm{InfPlace}(K)}\) of complex \(I\times I\) matrices, write \(c_i(x)\) for the coordinates of \(x\in V\) in the basis \(b\), and put
\[
w_v(x)_i=v(c_i(x)).
\]
The coordinate map is
\[
F_v(x)=X_v^{-1}w_v(x)\in\mathbb C^I,
\]
and the realization \(\rho_{b,X}:V\to \mathbb R^{\mathrm{InfPlace}(K)\times I\times\{0,1\}}\) is defined by
\[
\rho_{b,X}(x)(v,i,0)=\Re F_v(x)_i,\qquad
\rho_{b,X}(x)(v,i,1)=\Im F_v(x)_i.
\]
The pairing used below is
\[
M_v(x,y)=\sum_{i\in I}\overline{F_v(x)_i}\,F_v(y)_i.
\]

<!-- lean: Formalism.HN.HeightGram.realize_apply0 -->
**Theorem 1 (Real coordinate).** Let \(K\) be a number field with a star-ring structure, let \(V\) be a \(K\)-vector space with a finite basis \(b\) indexed by \(I\), let \(X_v\) be a complex \(I\times I\) matrix for each infinite place \(v\), and let \(x\in V\). For every infinite place \(v\) and every \(i\in I\),
\[
\rho_{b,X}(x)(v,i,0)=\Re F_v(x)_i.
\]
This is immediate from the definition of the realization as the real part of the coordinate vector \(F_v(x)\).

<!-- lean: Formalism.HN.HeightGram.realize_apply1 -->
**Theorem 2 (Imaginary coordinate).** In the same setting,
\[
\rho_{b,X}(x)(v,i,1)=\Im F_v(x)_i.
\]
This is immediate from the definition of the realization as the imaginary part of the coordinate vector \(F_v(x)\).

<!-- lean: Formalism.HN.HeightGram.realize_injective -->
**Theorem 3 (Injectivity of the realization).** Assume \(X_v\) is invertible for every infinite place \(v\). Then \(\rho_{b,X}\) is injective.

Indeed, suppose \(\rho_{b,X}(x)=0\). The number-field hypothesis supplies at least one infinite place \(v\). By Theorems 1 and 2, \(F_v(x)=0\). Since \(X_v\) is invertible, \(w_v(x)=X_vF_v(x)=0\). The coordinates \(c_i(x)\) therefore satisfy \(v(c_i(x))=0\) for all \(i\). The embedding \(v\) is injective on \(K\), so every \(c_i(x)=0\), and hence \(x=0\). Thus the kernel is trivial. The invertibility of \(X_v\) is used exactly at the step \(w_v(x)=X_vF_v(x)\).

<!-- lean: Formalism.HN.HeightGram.fcoord_smul -->
**Theorem 4 (Scaling of the coordinate map).** For \(\alpha\in K\) and \(x\in V\),
\[
F_v(\alpha x)=\alpha_v F_v(x),
\]
where \(\alpha_v=v(\alpha)\).

If \(x=\sum_i c_i b_i\), then \(\alpha x=\sum_i \alpha c_i b_i\), so \(w_v(\alpha x)=\alpha_v w_v(x)\) because \(v\) is a ring homomorphism. Multiplying by the fixed matrix \(X_v^{-1}\) gives the claim.

<!-- lean: Formalism.HN.HeightGram.inner_realize -->
**Theorem 5 (Inner product after realization).** For \(x,y\in V\),
\[
\bigl\langle \rho_{b,X}(x),\rho_{b,X}(y)\bigr\rangle_{\mathbb R}
=\sum_{v\in\mathrm{InfPlace}(K)}\Re M_v(x,y).
\]
For each \(v,i\), the real inner product of the two coordinate pairs \((\Re F_v(x)_i,\Im F_v(x)_i)\) and \((\Re F_v(y)_i,\Im F_v(y)_i)\) equals
\[
\Re F_v(x)_i\Re F_v(y)_i+\Im F_v(x)_i\Im F_v(y)_i
=\Re\bigl(\overline{F_v(x)_i}F_v(y)_i\bigr).
\]
Summing over \(i\) and then over \(v\) gives the formula.

<!-- lean: Formalism.HN.HeightGram.majAt_smul -->
**Theorem 6 (Scaling of the pairing).** For \(\alpha,\beta\in K\) and \(x,y\in V\),
\[
M_v(\alpha x,\beta y)=\overline{\alpha_v}\,\beta_v\,M_v(x,y).
\]
By Theorem 4, \(F_v(\alpha x)=\alpha_vF_v(x)\) and \(F_v(\beta y)=\beta_vF_v(y)\). Therefore
\[
M_v(\alpha x,\beta y)
=\sum_i \overline{\alpha_vF_v(x)_i}\,\beta_vF_v(y)_i
=\overline{\alpha_v}\beta_v\sum_i\overline{F_v(x)_i}F_v(y)_i.
\]

For a finite index set \(T\), a complex \(T\times T\) matrix \(Q\) is realified as follows. Let \(\operatorname{rf}(Q)\) be the real matrix indexed by \(\{0,1\}\times T\) with block form
\[
\operatorname{rf}(Q)=
\begin{pmatrix}
\Re Q & -\Im Q\\
\Im Q & \Re Q
\end{pmatrix}.
\]

<!-- lean: Formalism.HN.HeightGram.realif -->
**Definition 7 (Realification).** The realification of \(Q\) is the real matrix on \(\{0,1\}\times T\) whose entries are
\[
\operatorname{rf}(Q)_{(r,i),(s,j)}=
\begin{cases}
\Re Q_{ij},&r=0,\ s=0,\\
-\Im Q_{ij},&r=0,\ s=1,\\
\Im Q_{ij},&r=1,\ s=0,\\
\Re Q_{ij},&r=1,\ s=1.
\end{cases}
\]

<!-- lean: Formalism.HN.HeightGram.det_realif -->
**Theorem 8 (Determinant of the realification).** For a complex \(T\times T\) matrix \(Q\),
\[
\det(\operatorname{rf}(Q))=\operatorname{ns}(\det Q),
\]
where \(\operatorname{ns}(z)=|z|^2=\Re(z)^2+\Im(z)^2\).

After reindexing \(T\sqcup T\), the complexification of \(\operatorname{rf}(Q)\) is
\[
\begin{pmatrix}
\Re Q&-\Im Q\\
\Im Q&\Re Q
\end{pmatrix}.
\]
Over \(\mathbb C\), this matrix is similar to
\[
\begin{pmatrix}
Q&0\\
0&\overline Q
\end{pmatrix}
\]
using the invertible change of basis with blocks involving \(i\) and \(-i\). Hence
\[
\det(\operatorname{rf}(Q))=\det Q\cdot\det\overline Q
=\det Q\,\overline{\det Q}=|\det Q|^2.
\]

Next let \(P,S\) be finite sets, let \(m\) be a natural number, let \(\lambda:P\to S\to\mathbb C\), and let \(C_p\) be a complex \(m\times m\) matrix for each \(p\in P\). Define the real matrix \(M_{\lambda,C}\) on \(S\times\{0,\ldots,m-1\}\) by
\[
(M_{\lambda,C})_{(s,a),(t,b)}
=\sum_{p\in P}\Re\bigl(\overline{\lambda(p,s)}\lambda(p,t)(C_p)_{ab}\bigr).
\]

<!-- lean: Formalism.HN.HeightGram.gmat -->
**Definition 9 (Gram matrix \(M_{\lambda,C}\)).** The matrix \(M_{\lambda,C}\) is the real matrix with entries
\[
(M_{\lambda,C})_{(s,a),(t,b)}
=\sum_{p\in P}\Re\bigl(\overline{\lambda(p,s)}\lambda(p,t)(C_p)_{ab}\bigr).
\]

Let \(\epsilon:S\to P\times\{0,1\}\) be a bijection. Define the real matrix \(A_{\lambda,\epsilon}\) on \(P\times\{0,1\}\) by
\[
(A_{\lambda,\epsilon})_{(p,r),q}=
\begin{cases}
\Re\lambda(p,\epsilon^{-1}(q)),&r=0,\\
\Im\lambda(p,\epsilon^{-1}(q)),&r=1.
\end{cases}
\]

<!-- lean: Formalism.HN.HeightGram.amat -->
**Definition 10 (The matrix \(A_{\lambda,\epsilon}\)).** The matrix \(A_{\lambda,\epsilon}\) is the real matrix on \(P\times\{0,1\}\) whose entries are the real or imaginary parts of \(\lambda(p,\epsilon^{-1}(q))\), according to the second coordinate \(r\) of the row.

Define the real matrix \(B_C\) on \((P\times\{0,1\})\times\{0,\ldots,m-1\}\) by
\[
(B_C)_{((p,r),a),((q,s),b)}=
\begin{cases}
\operatorname{rf}(C_p)_{(r,a),(s,b)},&p=q,\\
0,&p\ne q.
\end{cases}
\]

<!-- lean: Formalism.HN.HeightGram.bmat -->
**Definition 11 (The block matrix \(B_C\)).** The matrix \(B_C\) is the block-diagonal real matrix whose \(p\)-th block is \(\operatorname{rf}(C_p)\), indexed by \(\{0,1\}\times\{0,\ldots,m-1\}\).

<!-- lean: Formalism.HN.HeightGram.det_bmat -->
**Theorem 12 (Determinant of \(B_C\)).** For finite \(P\),
\[
\det B_C=\prod_{p\in P}\operatorname{ns}(\det C_p).
\]
After reindexing the block-diagonal matrix to the order \((P,\{0,1\}\times\{0,\ldots,m-1\})\), its determinant is the product of the determinants of the blocks \(\operatorname{rf}(C_p)\). Theorem 8 gives \(\det(\operatorname{rf}(C_p))=\operatorname{ns}(\det C_p)\).

<!-- lean: Formalism.HN.HeightGram.gmat_eq -->
**Theorem 13 (Factorization of the reindexed Gram matrix).** Let \(\epsilon:S\to P\times\{0,1\}\) be a bijection, and put
\[
A=A_{\lambda,\epsilon}\otimes I_m.
\]
Then the matrix \(M_{\lambda,C}\), reindexed by \(\epsilon^{-1}\) on the \(S\)-factor and by the identity on \(\{0,\ldots,m-1\}\), equals
\[
A^{\mathsf T}B_C A.
\]
Expanding the entries of \(A^{\mathsf T}B_CA\), the sum over \(P\) and the two real/imaginary components reconstructs
\[
\Re\bigl(\overline{\lambda(p,s)}\lambda(p,t)(C_p)_{ab}\bigr).
\]
Thus the reindexed matrix is exactly \(M_{\lambda,C}\).

<!-- lean: Formalism.HN.HeightGram.det_gmat -->
**Theorem 14 (Determinant of \(M_{\lambda,C}\)).** For finite \(P,S\),
\[
\det M_{\lambda,C}
=(\det A_{\lambda,\epsilon})^{2m}
\prod_{p\in P}\operatorname{ns}(\det C_p).
\]
By Theorem 13, the determinant is unchanged by reindexing, and
\[
\det(A^{\mathsf T}B_CA)=\det(A)^2\det(B_C).
\]
Since \(A=A_{\lambda,\epsilon}\otimes I_m\), one has
\[
\det(A)=\det(A_{\lambda,\epsilon})^m,
\]
so \(\det(A)^2=\det(A_{\lambda,\epsilon})^{2m}\). Theorem 12 gives the product over \(\operatorname{ns}(\det C_p)\).

A totally complex number field is one for which every infinite place is complex.

<!-- lean: Formalism.HN.HeightGram.isEmpty_real -->
**Theorem 15 (No real infinite places).** If \(K\) is totally complex, then there is no real infinite place of \(K\).

Indeed, total complex means every infinite place is complex. A real place and a complex place are mutually exclusive, so the subtype of real infinite places is empty.

Let \(\mathrm{Ind}_K\) denote the index set of the mixed embedding of \(K\). For a general number field it decomposes into real places and complex places. When \(K\) is totally complex, there are no real places, and each complex place contributes two real coordinates (the real and imaginary parts of its chosen complex embedding).

<!-- lean: Formalism.HN.HeightGram.idxE -->
**Definition 16 (Index equivalence for a totally complex field).** For a totally complex number field \(K\), define the bijection
\[
\iota_K:\mathrm{Ind}_K\longrightarrow \mathrm{InfPlace}(K)\times\{0,1\}
\]
by dropping the empty real-place summand and identifying the pair \((w,j)\) for each complex infinite place \(w\) and \(j\in\{0,1\}\) with \((w,j)\in\mathrm{InfPlace}(K)\times\{0,1\}\).

Let \((\omega_m)_{m\in M_K}\) be a \(\mathbb Z\)-basis of \(\mathcal O_K\).

<!-- lean: Formalism.HN.HeightGram.lamK -->
**Definition 17 (The integral-basis evaluation).** For \(v\in\mathrm{InfPlace}(K)\) and \(m\in M_K\),
\[
\lambda_K(v,m)=v(\omega_m)\in\mathbb C.
\]

<!-- lean: Formalism.HN.HeightGram.abs_det_amat -->
**Theorem 18 (Absolute determinant of the integral-basis matrix).** Let \(K\) be totally complex and let \(\eta:M_K\to\mathrm{InfPlace}(K)\times\{0,1\}\) be a bijection. Then
\[
\bigl|\det A_{\lambda_K,\eta}\bigr|
=2^{-r_{2,K}}\sqrt{|\Delta_K|},
\]
where \(r_{2,K}\) is the number of complex infinite places of \(K\) and \(\Delta_K\) is the discriminant of \(K\).

The matrix \(A_{\lambda_K,\eta}\) is, after reindexing, the matrix of the integral basis in the standard mixed-embedding basis. Its determinant has absolute value equal to the covolume of \(\mathcal O_K\) in the mixed embedding. The classical discriminant formula for a number field gives this covolume as
\[
2^{-r_{2,K}}\sqrt{|\Delta_K|}.
\]
The total-complex hypothesis is used to identify the mixed-embedding index set with \(\mathrm{InfPlace}(K)\times\{0,1\}\) and to eliminate real-place factors.

For an additive map \(\rho:V\to E\) and an \(\mathcal O_K\)-submodule \(N\subseteq V\), let
\[
\mathrm{zl}_\rho(N)=\rho(N)\subseteq E
\]
regarded as a \(\mathbb Z\)-submodule. Also define
\[
\operatorname{rk}_K(L)=\dim_K(KL),
\]
where \(KL\) is the \(K\)-linear span of \(L\) in \(V\).

<!-- lean: Formalism.HN.HeightGram.zl_span_eq -->
**Theorem 19 (Integral span of a rational span).** Let \(K\) be a number field, let \(V\) be a \(K\)-vector space with a compatible \(\mathcal O_K\)-module structure, let \(E\) be a finite-dimensional real inner product space, and let \(\rho:V\to E\) be an additive homomorphism. For a finite index set \(I'\) and a family \((e_i)_{i\in I'}\) of elements of \(V\),
\[
\mathrm{zl}_\rho\!\left(\operatorname{span}_{\mathcal O_K}\{e_i:i\in I'\}\right)
=
\operatorname{span}_{\mathbb Z}\bigl\{\rho(\omega_m e_i):m\in M_K,\ i\in I'\bigr\}.
\]
Since \((\omega_m)\) is a \(\mathbb Z\)-basis of \(\mathcal O_K\), the \(\mathcal O_K\)-span of the \(e_i\) is the \(\mathbb Z\)-span of the products \(\omega_m e_i\). Applying the additive map \(\rho\) commutes with taking spans, giving the equality.

<!-- lean: Formalism.HN.HeightGram.linIndep_int -->
**Theorem 20 (Integral linear independence).** In the setting of Theorem 19, assume \(\rho\) is injective and the family \((e_i)_{i\in I'}\) is \(K\)-linearly independent. Then the family
\[
\bigl(\rho(\omega_m e_i)\bigr)_{m\in M_K,\ i\in I'}
\]
is \(\mathbb Z\)-linearly independent.

The integral basis \((\omega_m)\) is \(\mathbb Z\)-linearly independent. Because the \(e_i\) are \(K\)-linearly independent, the family \(\omega_m e_i\) is \(\mathbb Z\)-linearly independent. An injective additive map preserves linear independence, so applying \(\rho\) preserves it.

<!-- lean: Formalism.HN.HeightGram.zl_mono -->
**Theorem 21 (Monotonicity of integral image).** If \(N\subseteq L\) are \(\mathcal O_K\)-submodules of \(V\), then
\[
\mathrm{zl}_\rho(N)\subseteq \mathrm{zl}_\rho(L).
\]
This is immediate because \(\rho(N)\subseteq\rho(L)\).

<!-- lean: Formalism.HN.HeightGram.rkK_span -->
**Theorem 22 (Rank of a span).** Let \(e:\{0,\ldots,j-1\}\to V\) be \(K\)-linearly independent. Then
\[
\operatorname{rk}_K\!\left(\operatorname{span}_{\mathcal O_K}\{e_0,\ldots,e_{j-1}\}\right)=j.
\]
The \(K\)-span of the \(\mathcal O_K\)-span of the \(e_a\) is the same as the \(K\)-span of the \(e_a\). By \(K\)-linear independence, that span has dimension \(j\).

For a lattice \(\Lambda\) in a real inner product space, let \(\operatorname{covol}(\Lambda)\) denote the volume of a fundamental parallelepiped. For a finite-dimensional \(K\)-vector space \(V\) with basis \(b\), family \(X\) of complex matrices, and \(\mathcal O_K\)-submodule \(L\subseteq V\), define the height
\[
h_{b,X}(L)
=
\operatorname{covol}\!\left(\mathrm{zl}_{\rho_{b,X}}(L)\right)
\cdot
2^{\,r_K\operatorname{rk}_K(L)}
\cdot
|\Delta_K|^{-\operatorname{rk}_K(L)/2},
\]
where \(r_K=|\mathrm{InfPlace}(K)|\). Here \(\rho_{b,X}\) is the realization defined above.

The place-lattice structure property \(\mathrm{PlLat}\) asserts the following. For every number field \(K\) with a star-ring structure, every finite-dimensional \(K\)-vector space \(V\) with a compatible \(\mathcal O_K\)-module structure, every finite \(K\)-basis \(b\), every family \(X=(X_v)\) of invertible complex matrices indexed by infinite places, and every finitely generated \(\mathcal O_K\)-submodule \(L\subseteq V\), the image \(\rho_{b,X}(L)\) is a lattice in the real Euclidean space; its real rank equals \([K:\mathbb Q]\operatorname{rk}_K(L)\); and \(h_{b,X}(L)>0\).

The height–Gram determinant property \(\mathrm{HtGram}\) asserts the following. For every totally complex number field \(K\), every finite-dimensional \(K\)-vector space \(V\) with a compatible \(\mathcal O_K\)-module structure, every finite \(K\)-basis \(b\), every family \(X=(X_v)\) of invertible complex matrices indexed by infinite places, every natural number \(j\), and every \(K\)-linearly independent family \(e:\{0,\ldots,j-1\}\to V\), set
\[
N=\operatorname{span}_{\mathcal O_K}\{e_0,\ldots,e_{j-1}\}.
\]
Then
\[
h_{b,X}(N)=\prod_{v\in\mathrm{InfPlace}(K)}\Re\det\Gamma_v(e),
\]
where \(\Gamma_v(e)\) is the \(j\times j\) complex matrix with entries \(M_v(e_a,e_c)\). Moreover, for every finitely generated \(\mathcal O_K\)-submodule \(L\subseteq V\) with \(N\subseteq L\) and \(\operatorname{rk}_K(L)=j\),
\[
h_{b,X}(L)\,[L:N]=h_{b,X}(N),
\]
where \([L:N]\) is the index of \(N\) in \(L\) as additive groups.

<!-- lean: Formalism.HN.HeightGram.factor_one -->
**Lemma 23 (Normalization cancellation).** For natural numbers \(r,s\) and a positive real number \(D\),
\[
2^{rs}D^{-s/2}\left(\left(\frac12\right)^r\sqrt D\right)^s=1.
\]
Since \(D>0\), \(\sqrt D=D^{1/2}\). The product becomes
\[
2^{rs}D^{-s/2}2^{-rs}D^{s/2}=1.
\]

<!-- lean: Formalism.HN.HeightGram.norm_det_gramPl -->
**Lemma 24 (Determinant of the Gram matrix is nonnegative real).** In the setting above, for every infinite place \(v\) and finite family \(e:\{0,\ldots,j-1\}\to V\),
\[
\left\|\det\Gamma_v(e)\right\|=\Re\det\Gamma_v(e).
\]
Let \(B\) be the \(I\times\{0,\ldots,j-1\}\) complex matrix with \(B_{i,a}=F_v(e_a)_i\). Then
\[
\Gamma_v(e)=B^\dagger B.
\]
Hence \(\Gamma_v(e)\) is positive semidefinite, so its determinant is a nonnegative real number. Therefore its complex norm equals its real part.

<!-- lean: Formalism.HN.htGram_of -->
**Theorem 25 (From place-lattice structure to height–Gram).** If \(\mathrm{PlLat}\) holds, then \(\mathrm{HtGram}\) holds.

Assume \(\mathrm{PlLat}\). Let \(K\) be totally complex, let \(V,b,X\) be as above, let \(j\) be a natural number, and let \(e:\{0,\ldots,j-1\}\to V\) be \(K\)-linearly independent. Put
\[
N=\operatorname{span}_{\mathcal O_K}\{e_0,\ldots,e_{j-1}\}.
\]
The finiteness of the family \(e\) makes \(N\) finitely generated. By \(\mathrm{PlLat}\) applied to \(N\), the image \(\rho_{b,X}(N)\) is a lattice and its rank satisfies the stated rank formula. By Theorem 22,
\[
\operatorname{rk}_K(N)=j.
\]
By Theorem 3, \(\rho_{b,X}\) is injective because each \(X_v\) is invertible. By Theorems 19 and 20, the family
\[
p=(\omega_m,a)\longmapsto \rho_{b,X}(\omega_m e_a)
\]
is a \(\mathbb Z\)-basis of \(\mathrm{zl}_{\rho_{b,X}}(N)\).

The Gram matrix of this basis is \(M_{\lambda_K,\Gamma}\), where \(\Gamma_v=\Gamma_v(e)\). Indeed, its \((m,a),(n,c)\) entry is
\[
\bigl\langle \rho(\omega_m e_a),\rho(\omega_n e_c)\bigr\rangle
=
\sum_{v}\Re\bigl(\overline{v(\omega_m)}v(\omega_n)M_v(e_a,e_c)\bigr),
\]
which is exactly the defining formula for \(M_{\lambda_K,\Gamma}\). Therefore the covolume of \(\mathrm{zl}(N)\) is the square root of the determinant of this Gram matrix. By Theorem 14,
\[
\det M_{\lambda_K,\Gamma}
=
(\det A_{\lambda_K,\eta})^{2j}
\prod_{v}\operatorname{ns}(\det\Gamma_v(e)),
\]
where \(\eta\) is any bijection between the integral basis index set \(M_K\) and \(\mathrm{InfPlace}(K)\times\{0,1\}\); such a bijection exists because \(K\) is totally complex, so \(|M_K|=\operatorname{rk}_{\mathbb Z}(\mathcal O_K)=[K:\mathbb Q]=2r_{2,K}=2|\mathrm{InfPlace}(K)|\). Hence
\[
\operatorname{covol}(\mathrm{zl}(N))
=
|\det A_{\lambda_K,\eta}|^j
\prod_v\|\det\Gamma_v(e)\|.
\]
Theorem 18 gives
\[
|\det A_{\lambda_K,\eta}|
=
2^{-r_{2,K}}\sqrt{|\Delta_K|}.
\]
Because \(K\) is totally complex, \(r_K=r_{2,K}\). Lemma 24 replaces \(\|\det\Gamma_v(e)\|\) by \(\Re\det\Gamma_v(e)\). Substituting into the height formula, Lemma 23 with \(r=r_{2,K}\), \(s=j\), and \(D=|\Delta_K|\) cancels the normalization and yields
\[
h_{b,X}(N)=\prod_v\Re\det\Gamma_v(e).
\]

For the second assertion, let \(L\) be a finitely generated \(\mathcal O_K\)-submodule with \(N\subseteq L\) and \(\operatorname{rk}_K(L)=j\). Applying \(\mathrm{PlLat}\) to \(L\) gives that \(\rho_{b,X}(L)\) is a lattice and that its real rank equals \([K:\mathbb Q]j\). The image of \(N\) has the same real rank by the same rank formula. Theorem 21 gives
\[
\mathrm{zl}_{\rho_{b,X}}(N)\subseteq \mathrm{zl}_{\rho_{b,X}}(L).
\]
For nested lattices of equal rank, covolumes satisfy
\[
\operatorname{covol}(\mathrm{zl}(N))
=
[\mathrm{zl}(L):\mathrm{zl}(N)]
\operatorname{covol}(\mathrm{zl}(L)).
\]
Since \(\rho_{b,X}\) is injective, the relative index of the image lattices equals the relative index \([L:N]\) of the \(\mathcal O_K\)-submodules as additive groups. The height normalization depends only on \(\operatorname{rk}_K\), and both ranks are equal to \(j\), so the covolume-index relation gives
\[
h_{b,X}(L)\,[L:N]=h_{b,X}(N).
\]
Thus \(\mathrm{HtGram}\) holds.

<!-- lean: Formalism.HN.height_gram_determinant -->
**Theorem 26 (Height–Gram determinant theorem).** The property \(\mathrm{HtGram}\) holds.

The previously established place-lattice structure theorem supplies \(\mathrm{PlLat}\). Applying Theorem 25 to that property yields \(\mathrm{HtGram}\).
