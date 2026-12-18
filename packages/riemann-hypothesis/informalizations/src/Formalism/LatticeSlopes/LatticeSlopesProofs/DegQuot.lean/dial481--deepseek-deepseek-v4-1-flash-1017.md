---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/DegQuot.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the degree-quotient theorem: for a discrete integer submodule \(L\) of a finite-dimensional real inner product space and a saturated integer submodule \(N\le L\), the projected quotient \(Q=P(L)\) is again discrete, ranks add, and degrees add. The central idea is to choose integral bases adapted to \(N\) and \(Q\), lift a basis of \(Q\) to \(L\), and compare Gram determinants through an orthogonal decomposition. The supporting lemmas show that an integral basis of a discrete submodule is real linearly independent, that an integral basis spans its submodule, and that the integer span of a finite real-linearly independent family is discrete.

Throughout, an integer submodule of a real vector space is an additive subgroup closed under integer multiplication. For an integer submodule \(M\), its real span is denoted \(\operatorname{span}_{\mathbb R}M\), and its integer span is denoted \(\operatorname{span}_{\mathbb Z}M\). A submodule is discrete when it has the discrete topology as a subspace. For a discrete integer submodule \(M\) with a \(\mathbb Z\)-basis \(m_1,\dots,m_r\), its covolume is
\[
\operatorname{covol}(M)=\sqrt{\det\bigl(\langle m_i,m_j\rangle\bigr)_{i,j=1}^r},
\]
and its degree is \(\deg(M)=-\log \operatorname{covol}(M)\). For the discrete submodules below the covolume is positive. The rank \(\operatorname{rk}(M)\) is the cardinality of a \(\mathbb Z\)-basis of \(M\).

For integer submodules \(N\le L\), we say that \(N\) is saturated in \(L\) if \(N\le L\) and every \(x\in L\) that lies in the real span of \(N\) already lies in \(N\). For integer submodules \(L,N\), put \(W=\operatorname{span}_{\mathbb R}N\), let \(P\) be the orthogonal projection onto \(W^\perp\), and define the quotient integer submodule \(Q\) to be \(P(L)\), regarded as a \(\mathbb Z\)-submodule of the ambient space.

The degree-quotient assertion is: for every finite-dimensional real inner product space \(E\) and integer submodules \(L,N\) of \(E\), if \(L\) is discrete and \(N\) is saturated in \(L\), then with \(Q=P(L)\) the submodule \(Q\) is discrete, \(\operatorname{rk}(L)=\operatorname{rk}(N)+\operatorname{rk}(Q)\), and \(\deg(L)=\deg(N)+\deg(Q)\).

<!-- lean: Formalism.F.span_range_coe_basis' -->
**Lemma 1 (Integer span of a basis).** Let \(A\) be an additive abelian group, let \(H\) be an integer submodule of \(A\), and let \((b_j)_{j\in J}\) be a \(\mathbb Z\)-basis of \(H\). Then the integer span in \(A\) of the underlying vectors \(b_j\) is exactly \(H\).

**Proof.** The underlying vectors are the images of the basis elements under the inclusion \(H\hookrightarrow A\). The integer span of their range is the image under this inclusion of the integer span of the range of the basis, because a linear map sends spans onto spans. Since the basis spans \(H\), that span is \(H\), and its image under the inclusion is again \(H\). \(\square\)

<!-- lean: Formalism.F.linearIndependent_coe_basis''' -->
**Lemma 2 (Real independence of a discrete integral basis).** Let \(V\) be a finite-dimensional real inner product space, let \(S\) be an integer submodule of \(V\) with discrete topology, and let \((d_t)_{t\in T}\) be a finite \(\mathbb Z\)-basis of \(S\). Then the underlying vectors \(d_t\) are real linearly independent.

**Proof.** By Lemma 1, the integer span of the underlying vectors \(d_t\) is \(S\), so this integer span has the discrete topology. A standard discreteness criterion for integer submodules of a finite-dimensional real inner product space says that for a discrete integer submodule, the real dimension of its real span equals its integer rank. Hence
\[
\dim_{\mathbb R}\operatorname{span}_{\mathbb R}\{d_t:t\in T\}=|T|.
\]
The vectors \(d_t\) span this real span by construction, and there are exactly \(|T|\) of them. Therefore they form a real basis of their real span, and in particular they are real linearly independent. \(\square\)

<!-- lean: Formalism.F.discreteTopology_span_range_of_linearIndependent -->
**Lemma 3 (Discrete integer span of a real-independent family).** Let \(X\) be a real inner product space, let \(\mathcal I\) be a finite index set, and let \((c_i)_{i\in\mathcal I}\) be a real-linearly independent family of vectors in \(X\). Then the integer span of the vectors \(c_i\) is discrete as a subspace of \(X\).

**Proof.** Define the linear map \(\Phi:\mathbb R^{\mathcal I}\to X\) by \(\Phi(a)=\sum_{i\in\mathcal I}a_i c_i\). The kernel of \(\Phi\) is zero because the \(c_i\) are real linearly independent, so \(\Phi\) is injective. Since the domain is finite-dimensional, an injective linear map has a positive lower bound: there is some \(\delta>0\) such that
\[
\lVert \Phi(a)\rVert\ge \delta\lVert a\rVert
\]
for every \(a\in\mathbb R^{\mathcal I}\), after choosing the sup norm on \(\mathbb R^{\mathcal I}\).

Now let \(x\ne0\) lie in the integer span of the \(c_i\). Write \(x=\Phi(n)\) with \(n_i\in\mathbb Z\). Since \(x\ne0\), the integer vector \(n\) is nonzero, so \(\lVert n\rVert\ge1\). Hence
\[
\lVert x\rVert=\lVert \Phi(n)\rVert\ge \delta\lVert n\rVert\ge \delta.
\]
Thus the intersection of the integer span with the open ball of radius \(\delta\) around \(0\) is exactly \(\{0\}\). By translation invariance of the integer span, every point of the integer span is isolated in the subspace topology, so the integer span is discrete. \(\square\)

<!-- lean: Formalism.F.degree_quotient -->
**Theorem 4 (Degree quotient).** Let \(E\) be a finite-dimensional real inner product space, and let \(L,N\) be integer submodules of \(E\). Assume that \(L\) is discrete and that \(N\) is saturated in \(L\). Let \(W=\operatorname{span}_{\mathbb R}N\), let \(P\) be the orthogonal projection onto \(W^\perp\), and let \(Q=P(L)\). Then \(Q\) is discrete,
\[
\operatorname{rk}(L)=\operatorname{rk}(N)+\operatorname{rk}(Q),
\]
and
\[
\deg(L)=\deg(N)+\deg(Q).
\]

**Proof.** Since \(N\le L\) and \(L\) is discrete, the submodule \(N\) is also discrete. For \(x\in E\), the projection satisfies \(P x\in W^\perp\) and \(x-Px\in W\). If \(x\in W\), then \(P x=0\), because \(P x\) lies in \(W^\perp\) while \(x-Px\in W\) implies \(P x=x-(x-Px)\in W\); an element orthogonal to itself is zero. Consequently, if \(x\in L\) and \(P x=0\), then \(x=x-Px\in W=\operatorname{span}_{\mathbb R}N\), so the saturation of \(N\) in \(L\) gives \(x\in N\).

Because \(L\) is a discrete integer submodule of a finite-dimensional real vector space, it is a finitely generated free \(\mathbb Z\)-module. Its image \(Q=P(L)\) is therefore finitely generated. It is torsion-free: if an integer \(m\ne0\) and an element \(r\in Q\) satisfy \(m r=0\), then \(m r=0\) in the real vector space \(E\), and scalar multiplication by the nonzero real number \(m\) is injective, so \(r=0\). Hence \(Q\) is free. Choose a \(\mathbb Z\)-basis \((u_i)_{i\in\mathcal A}\) of \(N\) and a \(\mathbb Z\)-basis \((q_j)_{j\in\mathcal B}\) of \(Q\). For each \(j\in\mathcal B\), choose \(\ell_j\in L\) with \(P\ell_j=q_j\).

We claim that the family \(z\) consisting of the \(u_i\) and the \(\ell_j\) is a \(\mathbb Z\)-basis of \(L\). For independence, suppose
\[
\sum_i a_i u_i+\sum_j b_j \ell_j=0
\]
with integers \(a_i,b_j\). Applying \(P\) and using \(u_i\in N\subset W\), so \(P u_i=0\), gives
\[
\sum_j b_j q_j=0.
\]
Since the \(q_j\) form a basis of \(Q\), all \(b_j=0\). Then \(\sum_i a_i u_i=0\), and since the \(u_i\) form a basis of \(N\), all \(a_i=0\). For spanning, take \(x\in L\). Since \(P x\in Q\), write \(P x=\sum_j b_j q_j\). Then
\[
y=x-\sum_j b_j\ell_j
\]
lies in \(L\), and \(P y=P x-\sum_j b_j q_j=0\), so \(y\in N\). Writing \(y=\sum_i a_i u_i\), we obtain \(x=\sum_i a_i u_i+\sum_j b_j\ell_j\). Thus \(z\) is a \(\mathbb Z\)-basis of \(L\).

By Lemma 2 applied to the discrete submodule \(L\) and its integral basis \(z\), the underlying vectors in \(z\) are real linearly independent. Next, the vectors \(q_j\) are real linearly independent. Indeed, suppose \(\sum_j a_j q_j=0\) with real coefficients \(a_j\). Since \(\ell_j-q_j=\ell_j-P\ell_j\in W\), we have \(\sum_j a_j\ell_j\in W\). By Lemma 1, the real span of the \(u_i\) is \(W\), so \(\sum_j a_j\ell_j=\sum_i b_i u_i\) for some real \(b_i\). The real independence of the \(z\)-family then forces all \(a_j=0\).

Now apply Lemma 3 to the finite real-independent family \((q_j)\). The integer span of the \(q_j\) is discrete. By Lemma 1, since the \(q_j\) form a \(\mathbb Z\)-basis of \(Q\), this integer span is exactly \(Q\). Hence \(Q\) is discrete.

The basis \(z\) of \(L\) is indexed by the disjoint union of the index sets of the bases of \(N\) and \(Q\). Therefore
\[
\operatorname{rk}(L)=\operatorname{rk}(N)+\operatorname{rk}(Q).
\]

It remains to compare covolumes. For each \(j\in\mathcal B\), write
\[
\ell_j=q_j+\sum_{i\in\mathcal A}\alpha_{j,i}u_i
\]
with real coefficients \(\alpha_{j,i}\). This is possible because \(\ell_j-q_j\in W\) and the real span of the \(u_i\) is \(W\). Consider the ordered family \(v=(u_i,q_j)\). In this family, the basis \(z=(u_i,\ell_j)\) has coordinate matrix
\[
B=\begin{pmatrix} I & A\\ 0 & I\end{pmatrix},
\]
where \(A\) records the coefficients \(\alpha_{j,i}\). Thus \(\det B=1\), and
\[
\operatorname{Gram}(z)=B^{T}\operatorname{Gram}(v)B.
\]
Taking determinants gives \(\det\operatorname{Gram}(z)=\det\operatorname{Gram}(v)\). Since every \(u_i\) lies in \(W\) and every \(q_j\) lies in \(W^\perp\), the two blocks are mutually orthogonal, so
\[
\operatorname{Gram}(v)
=
\begin{pmatrix}
\operatorname{Gram}(u) & 0\\
0 & \operatorname{Gram}(q)
\end{pmatrix}.
\]
Hence
\[
\det\operatorname{Gram}(z)
=
\det\operatorname{Gram}(u)\,
\det\operatorname{Gram}(q).
\]
The Gram matrices of \(u\) and \(q\) are positive definite because \(u_i\) and \(q_j\) are real linearly independent. Therefore their determinants are positive, and
\[
\operatorname{covol}(L)^2
=
\operatorname{covol}(N)^2\operatorname{covol}(Q)^2.
\]
Taking positive square roots,
\[
\operatorname{covol}(L)=\operatorname{covol}(N)\operatorname{covol}(Q).
\]
Thus
\[
\deg(L)
=
-\log\operatorname{covol}(L)
=
-\log\bigl(\operatorname{covol}(N)\operatorname{covol}(Q)\bigr)
=
\deg(N)+\deg(Q).
\]
This proves all three assertions. \(\square\)
