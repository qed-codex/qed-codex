---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/CsCovol.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the proposition **CovolOfDual**: for a number field \(K\), a finite-dimensional \(K\)-vector space \(V\) equipped with a conjugate-linear form \(h\), and an additive embedding \(\iota:V\to \mathbb R^N\) that realizes the trace pairing as the Euclidean inner product, the covolumes of all integral lattices \(M\subseteq V\) whose \(h\)-dual is scaled into \(M\) by a fixed nonzero integral element are uniformly bounded. The central idea is to express the squared covolume as the determinant of a Gram matrix, then use an integral column relation forced by the scaling of the dual to bound that determinant.

We use the following notation. For a number field \(K\), let \(\mathcal O_K\) be its ring of integers and \(\Delta_K\) its discriminant. For a conjugate-linear map \(h:V\to \operatorname{Hom}_K(V,K)\), write \(h(x,y)\) for the value of \(h(x)\) at \(y\). For an \(\mathcal O_K\)-submodule \(M\subseteq V\), define its \(h\)-dual by
\[
M^\vee_h=\{x\in V:h(y,x)\in \mathcal O_K\text{ for every }y\in M\}.
\]
For an additive homomorphism \(\iota:V\to W\) and an \(\mathcal O_K\)-submodule \(M\subseteq V\), let \(\iota(M)_{\mathbb Z}\) be the \(\mathbb Z\)-submodule of \(W\) consisting of all \(\iota(y)\) with \(y\in M\).

<!-- lean: Formalism.UG.P.csCovol_sq_eq_det_gram -->
**Lemma 1 (Covolume squared equals Gram determinant).** Let \(N\) be a natural number, and let \(L\subseteq \mathbb R^N\) be a discrete \(\mathbb Z\)-submodule whose \(\mathbb R\)-span is all of \(\mathbb R^N\) (a full-rank \(\mathbb Z\)-lattice in \(\mathbb R^N\)). Let \(b_1,\dots,b_N\) be a \(\mathbb Z\)-basis of \(L\). Then
\[
\operatorname{covol}(L)^2=\det\bigl((\langle b_i,b_j\rangle)_{i,j=1}^N\bigr),
\]
where \(\operatorname{covol}(L)\) is taken with respect to Lebesgue volume on \(\mathbb R^N\).

Proof. Choose an orthonormal basis of the ambient Euclidean space. The standard change-of-basis formula for covolume gives \(\operatorname{covol}(L)=|\det A|\operatorname{vol}(F)\), where \(A\) is the matrix of the basis \(b_1,\dots,b_N\) in the orthonormal basis and \(F\) is the fundamental domain of the standard lattice. The standard fundamental domain has volume \(1\). The Gram matrix of the \(b_i\) is \(A^T A\), so its determinant is \(\det(A)^2\). Hence the squared covolume equals the Gram determinant.

<!-- lean: Formalism.UG.P.csCovol_det_le -->
**Lemma 2 (Determinant inequality for rational Gram matrices).** Let \(A\) be an \(N\times N\) rational matrix with \(\det A>0\). Let \(d\) be a nonzero integer and let \(P\) be an \(N\times N\) integer matrix. If
\[
A\,P=d\,I_N
\]
where \(P\) is viewed as a rational matrix, then
\[
\det A\le |d|^N.
\]

Proof. Taking determinants gives \(\det A\cdot \det P=d^N\). Since \(d\neq0\), \(\det P\neq0\); because \(P\) has integer entries, \(|\det P|\ge1\). Since \(\det A>0\), we get
\[
\det A=\frac{|d|^N}{|\det P|}\le |d|^N.
\]

<!-- lean: Formalism.UG.P.csCovol_int_mult -->
**Lemma 3 (Nonzero integral multiple in a principal ideal).** Let \(F\) be a number field and let \(u\in\mathcal O_F\) be nonzero. Then there exist a nonzero integer \(r\) and an element \(c\in\mathcal O_F\) such that
\[
r\cdot 1_{\mathcal O_F}=c\,u.
\]
In other words, the principal ideal \((u)\) contains a nonzero integer multiple of \(1\).

Proof. The integer norm \(N_{\mathbb Z}^{\mathcal O_F}(u)\) is a nonzero integer and is divisible by \(u\) in \(\mathcal O_F\). Taking \(r\) to be this integer norm gives the claim.

<!-- lean: Formalism.UG.P.csCovol_discr_mul -->
**Lemma 4 (Discriminant times a trace-integral element is integral).** Let \(L\) be a number field and let \(z\in L\). Suppose that for every \(a\in\mathcal O_L\), the trace \(\operatorname{Tr}_{L/\mathbb Q}(a z)\) is an integer, i.e. lies in the image of \(\mathbb Z\) in \(\mathbb Q\). Then
\[
\Delta_L z\in \mathcal O_L,
\]
where \(\Delta_L\) is the discriminant of \(L\).

Proof. The hypothesis says that \(z\) lies in the \(\mathbb Z\)-trace dual of \(\mathcal O_L\). The standard trace-dual integrality theorem states that if a finitely generated \(\mathbb Z\)-module with an integral basis has trace dual containing \(z\), then \(\Delta_L z\) is integral. Since \(\mathcal O_L\) contains an integral basis, the conclusion follows.

<!-- lean: Formalism.UG.P.csCovol_mem_zmap -->
**Lemma 5 (Membership in the image lattice).** Let \(K\) be a number field with a star-ring structure, let \(V\) be an additive group with compatible \(K\)- and \(\mathcal O_K\)-module structures, let \(N\) be a natural number, let \(\iota:V\to\mathbb R^N\) be an additive homomorphism, let \(M\subseteq V\) be an \(\mathcal O_K\)-submodule, and let \(v\in\mathbb R^N\). Then
\[
v\in \iota(M)_{\mathbb Z}\quad\Longleftrightarrow\quad \exists y\in M,\ \iota(y)=v.
\]

Proof. This is immediate from the definition of \(\iota(M)_{\mathbb Z}\) as the image of \(M\) under \(\iota\).

<!-- lean: Formalism.UG.P.csCovol_expand -->
**Lemma 6 (Integer expansion for the trace pairing).** Let \(K\) be a number field with a star-ring structure, let \(V\) be a compatible \(K\)- and \(\mathcal O_K\)-module, and let \(h:V\to\operatorname{Hom}_K(V,K)\) be conjugate-linear. Let \(\iota:V\to\mathbb R^N\) be additive and satisfy
\[
\langle \iota(x),\iota(y)\rangle
=
\operatorname{Tr}_{K/\mathbb Q}(h(x,y))
\]
for all \(x,y\in V\), with the trace regarded as a real number. Let \(M\subseteq V\) be an \(\mathcal O_K\)-submodule, let \(b_1,\dots,b_N\) be a \(\mathbb Z\)-basis of \(\iota(M)_{\mathbb Z}\), and let \(m_1,\dots,m_N\in V\) satisfy \(\iota(m_i)=b_i\). If \(z\in M\), then there exist integers \(a_1,\dots,a_N\) such that for every \(w\in V\),
\[
\operatorname{Tr}_{K/\mathbb Q}(h(w,z))
=
\sum_{j=1}^N a_j\operatorname{Tr}_{K/\mathbb Q}(h(w,m_j)),
\]
and also
\[
\operatorname{Tr}_{K/\mathbb Q}(h(z,w))
=
\sum_{j=1}^N a_j\operatorname{Tr}_{K/\mathbb Q}(h(m_j,w)).
\]

Proof. Since \(\iota(z)\in\iota(M)_{\mathbb Z}\), write \(\iota(z)=\sum_{j=1}^N a_j b_j\) with \(a_j\in\mathbb Z\). Taking the inner product with \(\iota(w)\) and using the trace-inner product identity gives the first formula. Taking the inner product of \(\iota(z)\) with \(\iota(w)\) and using the same identity gives the second formula.

<!-- lean: Formalism.UG.P.csCovol_column -->
**Lemma 7 (Integral column relation).** Keep the notation and hypotheses of Lemma 6. Let \(e\in\mathcal O_K\), and suppose that for every \(x\in M^\vee_h\) one has \(e x\in M\). Let \(n\in\mathbb Z\) and \(c\in\mathcal O_K\) satisfy
\[
n\cdot 1_{\mathcal O_K}=c\,e.
\]
Let \(G\) be the rational \(N\times N\) matrix with entries
\[
G_{ik}=\operatorname{Tr}_{K/\mathbb Q}(h(m_i,m_k)),
\]
and assume \(\det G\neq0\). Then for each \(j\in\{1,\dots,N\}\) there exist integers \(a_1,\dots,a_N\) such that, over \(\mathbb Q\),
\[
G
\begin{pmatrix}
a_1\\
\vdots\\
a_N
\end{pmatrix}
=
n\Delta_K\,e_j,
\]
where \(e_j\) is the \(j\)-th standard basis vector.

Proof. Since \(G\) is invertible, solve \(G v=e_j\) over \(\mathbb Q\) and set \(x=\sum_k v_k m_k\). For \(w\in M\) and \(a\in\mathcal O_K\), let \(a^\star\) be the conjugate of \(a\), so that \(a^\star w\in M\). Lemma 6 applied to \(a^\star w\), together with \(G v=e_j\), shows that \(\operatorname{Tr}_{K/\mathbb Q}(a\,h(w,x))\) is an integer for every \(a\in\mathcal O_K\). By Lemma 4, \(\Delta_K h(w,x)\in\mathcal O_K\). Hence \(\Delta_K x\in M^\vee_h\). The dual-scaling hypothesis gives \(e\Delta_K x\in M\), and the relation \(n\cdot1=c e\) gives \(n\Delta_K x\in M\). Applying Lemma 6 to \(z=n\Delta_K x\) and evaluating against \(m_i\) gives the displayed column relation.

<!-- lean: Formalism.UG.P.covolume_of_dual_holds -->
**Theorem 8 (Uniform covolume bound for scaled dual lattices).** Let \(K\) be a number field with a star-ring structure \(a\mapsto a^\star\), let \(V\) be a finite-dimensional \(K\)-vector space with compatible \(\mathcal O_K\)-module structure, and let \(h:V\to\operatorname{Hom}_K(V,K)\) be conjugate-linear. Assume \(h\) is Hermitian-symmetric (\(h(y,x)=h(x,y)^\star\) for all \(x,y\in V\)) and that
\[
\operatorname{Tr}_{K/\mathbb Q}(h(x,x))>0
\]
for every nonzero \(x\in V\). Let \(N\) be a natural number and let \(\iota:V\to\mathbb R^N\) be additive such that
\[
\langle \iota(x),\iota(y)\rangle
=
\operatorname{Tr}_{K/\mathbb Q}(h(x,y))
\]
for all \(x,y\in V\). For every nonzero \(e\in\mathcal O_K\) there exists a real constant \(C\) such that for every \(\mathcal O_K\)-submodule \(M\subseteq V\) that is a \(K\)-lattice in \(V\) (finitely generated over \(\mathcal O_K\) and spanning \(V\) over \(K\)) and satisfies
\[
e\,M^\vee_h\subseteq M,
\]
if \(\iota(M)_{\mathbb Z}\) is a discrete \(\mathbb Z\)-submodule whose \(\mathbb R\)-span is all of \(\mathbb R^N\), then
\[
\operatorname{covol}(\iota(M)_{\mathbb Z})\le C.
\]
In fact, if \(n\) is a nonzero integer and \(c\in\mathcal O_K\) satisfy \(n\cdot1=c e\), the proof gives \(C=|n\Delta_K|^N\). Thus the proposition CovolOfDual holds.

Proof. Fix nonzero \(e\in\mathcal O_K\). Lemma 3 gives a nonzero integer \(n\) and \(c\in\mathcal O_K\) with \(n\cdot1=c e\). Put \(D=n\Delta_K\); since \(n\neq0\) and \(\Delta_K\neq0\), we have \(D\neq0\). Let \(M\) satisfy the stated hypotheses. By Lemma 5 and the real \(\mathbb Z\)-lattice condition, \(\iota(M)_{\mathbb Z}\) has rank \(N\). Choose a \(\mathbb Z\)-basis \(b_1,\dots,b_N\), and for each \(i\) choose \(m_i\in M\) with \(\iota(m_i)=b_i\), again by Lemma 5. Define
\[
G_{ik}=\operatorname{Tr}_{K/\mathbb Q}(h(m_i,m_k)).
\]
Lemma 1 and the trace-inner product identity give
\[
\operatorname{covol}(\iota(M)_{\mathbb Z})^2=\det G
\]
as real numbers. Since the covolume is positive, \(\det G>0\). Lemma 7, applied with the above \(e,n,c\) and with \(j=1,\dots,N\), produces integer column vectors whose columns form an integer matrix \(P\) satisfying
\[
G\,P=D\,I_N
\]
over \(\mathbb Q\). Lemma 2 then gives
\[
\det G\le |D|^N.
\]
Therefore
\[
\operatorname{covol}(\iota(M)_{\mathbb Z})^2\le |D|^N.
\]
Since \(|D|\ge1\), it follows that
\[
\operatorname{covol}(\iota(M)_{\mathbb Z})\le |D|^N.
\]
Taking \(C=|D|^N\) completes the proof of CovolOfDual.
