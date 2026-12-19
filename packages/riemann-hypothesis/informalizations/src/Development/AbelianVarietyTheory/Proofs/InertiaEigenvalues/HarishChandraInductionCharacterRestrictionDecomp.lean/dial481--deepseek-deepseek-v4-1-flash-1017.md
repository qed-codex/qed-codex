---
module: "src/Development/AbelianVarietyTheory/Proofs/InertiaEigenvalues/HarishChandraInductionCharacterRestrictionDecomp.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(q\) be a prime and let \(\mathbb F_q\) be the field with \(q\) elements. For \(k\ge 0\), write
\[
G_k=\operatorname{GL}_k(\mathbb F_q),\qquad M_k=\operatorname{Mat}_k(\mathbb F_q).
\]
A complex character of a finite group means the character of a finite-dimensional complex representation. It is irreducible when the representation is simple. The module proves the Harish-Chandra induction and restriction theorem for \(G_n\) relative to the product \(G_a\times G_b\) when \(n=a+b\). The main result has two parts: the Harish-Chandra induction of a product of characters is again a character, and the Harish-Chandra restriction of a character decomposes as a finite sum of products of irreducible characters. The central construction is the standard parabolic subgroup of invertible block upper triangular matrices and its block projection to \(G_a\times G_b\).

For \(X\in M_n\), say that \(X\) satisfies the lower-left vanishing condition at \(a\), written \(\mathcal P_a(X)\), if \(X_{i,j}=0\) whenever \(j<a\le i\). When \(n=a+b\), this says that \(X\) has block form
\[
X=\begin{pmatrix} A & C\\ 0 & D\end{pmatrix},
\]
with \(A\in M_a\), \(C\in M_{a\times b}\), and \(D\in M_b\). Let \(T_a(X)\in M_a\) and \(E_{a,b}(X)\in M_b\) be defined (in \(0\)-based indexing) by
\[
(T_a(X))_{i,j}=X_{i,j},\qquad (E_{a,b}(X))_{i,j}=X_{a+i,a+j},
\]
with the convention that an entry is \(0\) whenever either index is at least \(n\) (so when \(n=a+b\), these are the top-left \(a\times a\) and bottom-right \(b\times b\) blocks of \(X\)).
For any \(m\), let \(\gamma_m\colon M_m\to G_m\) be the map which sends an invertible matrix to the corresponding general-linear element and sends a noninvertible matrix to the identity.

**Lemma (canonical general-linear element).** If \(Y\in M_m\) is invertible, then the underlying matrix of \(\gamma_m(Y)\) is \(Y\). This is immediate from the definition and is used below to compare products of invertible block matrices with products in \(G_a\) and \(G_b\).

**Lemma (sum over a subgroup).** Let \(U\) be a finite group, let \(S\le U\), and let \(\Phi\colon S\to\mathbb C\). Then
\[
\sum_{s\in S}\Phi(s)=\sum_{u\in U} [u\in S]\,\Phi(u),
\]
where the bracket is \(1\) if the condition holds and \(0\) otherwise, and where \(\Phi(u)\) means \(\Phi\) applied to the corresponding element of \(S\) when \(u\in S\). This follows by partitioning \(U\) into \(S\) and its complement.

**Lemma (kernel count).** Let \(V\) be a finite group, let \(W\) be any group, and let \(\rho\colon V\to W\) be a group homomorphism. Then
\[
|\ker\rho|=\sum_{v\in V}[\rho(v)=1],
\]
viewed as a complex number. Indeed, the right-hand side simply counts the elements of the kernel.

**Lemma (block projection).** Let \(a,b,n\ge 0\), and let \(P\le G_n\) satisfy
\[
X\in P \quad\Longleftrightarrow\quad \mathcal P_a(X)
\]
for every \(X\in G_n\). Assume that:

1. for every \(X\in G_n\) with \(\mathcal P_a(X)\), both \(T_a(X)\) and \(E_{a,b}(X)\) are invertible;
2. for all \(X,Y\in M_n\) with \(\mathcal P_a(X)\) and \(\mathcal P_a(Y)\),
\[
T_a(XY)=T_a(X)T_a(Y),\qquad E_{a,b}(XY)=E_{a,b}(X)E_{a,b}(Y).
\]

Then the map
\[
\pi\colon P\to G_a\times G_b,\qquad
\pi(p)=\bigl(\gamma_a(T_a(p)),\,\gamma_b(E_{a,b}(p))\bigr)
\]
is a group homomorphism. For \(p,p'\in P\), the elements \(p,p',pp'\) all satisfy the lower-left vanishing condition. The multiplicativity assumptions give the corresponding identities for \(T_a\) and \(E_{a,b}\), and the invertibility assumptions together with the canonical-element lemma identify \(\gamma\) of a product with the product of the corresponding \(\gamma\)'s. Comparing underlying matrices in each factor proves \(\pi(pp')=\pi(p)\pi(p')\).

Now assume \(n=a+b\). Let
\[
P_{a,b}=G_n\cap\{X:\mathcal P_a(X)\}
\]
be the standard parabolic subgroup of invertible block upper triangular matrices. For functions \(\alpha\colon G_a\to\mathbb C\) and \(\beta\colon G_b\to\mathbb C\), define the Harish-Chandra induction \(H_{a,b}(\alpha,\beta)\colon G_n\to\mathbb C\) by
\[
H_{a,b}(\alpha,\beta)(r)
=
\frac1{|P_{a,b}|}
\sum_{w\in G_n}
[w^{-1}rw\in P_{a,b}]\,
\alpha\bigl(\gamma_a(T_a(w^{-1}rw))\bigr)\,
\beta\bigl(\gamma_b(E_{a,b}(w^{-1}rw))\bigr).
\]
For a function \(\chi\colon G_n\to\mathbb C\), define the Harish-Chandra restriction \(R_{a,b}(\chi)\colon G_a\times G_b\to\mathbb C\) by
\[
R_{a,b}(\chi)(u,v)
=
q^{-ab}
\sum_{\substack{s\in G_n\\ \mathcal P_a(s),\, T_a(s)=u,\, E_{a,b}(s)=v}}
\chi(s),
\]
where \(u\in G_a\) and \(v\in G_b\) are identified with their underlying matrices.

**Theorem (Harish-Chandra induction and restriction).** Let \(q\) be prime and let \(a,b,n\ge 0\) satisfy \(n=a+b\).

1. If \(\alpha\) and \(\beta\) are complex characters of \(G_a\) and \(G_b\), then \(H_{a,b}(\alpha,\beta)\) is a complex character of \(G_n\).

2. If \(\chi\) is a complex character of \(G_n\), then there exists a finite list of pairs \((\alpha_i,\beta_i)\), where each \(\alpha_i\) is an irreducible character of \(G_a\) and each \(\beta_i\) is an irreducible character of \(G_b\), such that for every \(u\in G_a\) and \(v\in G_b\),
\[
R_{a,b}(\chi)(u,v)=\sum_i \alpha_i(u)\beta_i(v).
\]
The list may have repetitions.

For the proof, the block projection
\[
\pi\colon P_{a,b}\to G_a\times G_b,\qquad
\pi\begin{pmatrix}A&C\\0&D\end{pmatrix}=(A,D),
\]
is a homomorphism by the block-projection lemma. Its kernel is
\[
\left\{\begin{pmatrix}I&C\\0&I\end{pmatrix}:C\in M_{a\times b}\right\},
\]
which is identified with the additive group of all \(a\times b\) matrices over \(\mathbb F_q\), and hence has \(q^{ab}\) elements. For fixed \(u\in G_a\) and \(v\in G_b\), the fibre \(\pi^{-1}(u,v)\) consists exactly of matrices
\[
\begin{pmatrix}u&C\\0&v\end{pmatrix}
\]
with \(C\in M_{a\times b}(\mathbb F_q)\), so every fibre also has \(q^{ab}\) elements. In particular \(\pi\) is surjective. This uses \(n=a+b\) and the fact that \(\mathbb F_q\) is a field.

For the induction statement, define \(\phi\colon P_{a,b}\to\mathbb C\) by
\[
\phi(p)=\alpha(\pi_1(p))\beta(\pi_2(p)),
\]
where \(\pi_1,\pi_2\) are the two components of \(\pi\). Pullback of a character along a group homomorphism is a character, and the product of two characters is a character, so \(\phi\) is a character of \(P_{a,b}\). The induced character from \(P_{a,b}\) to \(G_n\) is
\[
\operatorname{Ind}_{P_{a,b}}^{G_n}\phi(r)
=
\frac1{|P_{a,b}|}
\sum_{w\in G_n}
[w^{-1}rw\in P_{a,b}]\,
\phi(w^{-1}rw).
\]
By the definition of \(\pi\), this is exactly \(H_{a,b}(\alpha,\beta)(r)\). Hence Harish-Chandra induction of a product of characters is a character.

For the restriction statement, restrict \(\chi\) to \(P_{a,b}\), obtaining a character of \(P_{a,b}\). Since \(\pi\) is surjective, the fibre average
\[
\Psi(u,v)
=
\frac1{|\ker\pi|}
\sum_{\substack{p\in P_{a,b}\\ \pi(p)=(u,v)}}
\chi(p)
\]
is a character of \(G_a\times G_b\). Every character of a product of finite groups is a finite sum of products of irreducible characters, so there are irreducible characters \(\alpha_i\) of \(G_a\) and \(\beta_i\) of \(G_b\) with
\[
\Psi(u,v)=\sum_i \alpha_i(u)\beta_i(v).
\]
By the subgroup-sum lemma, the sum over \(p\in P_{a,b}\) with \(\pi(p)=(u,v)\) equals the sum over \(s\in G_n\) with \(\mathcal P_a(s)\), \(T_a(s)=u\), and \(E_{a,b}(s)=v\). Since \(|\ker\pi|=q^{ab}\), dividing by \(|\ker\pi|\) gives exactly \(R_{a,b}(\chi)(u,v)\). Thus the Harish-Chandra restriction of a character decomposes as a finite sum of products of irreducible characters of \(G_a\) and \(G_b\).
