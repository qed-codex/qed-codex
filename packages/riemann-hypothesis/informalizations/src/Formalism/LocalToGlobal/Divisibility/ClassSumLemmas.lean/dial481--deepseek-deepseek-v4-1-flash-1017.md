---
module: "src/Formalism/LocalToGlobal/Divisibility/ClassSumLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** Let \(K\) be a number field with a star involution. For a class-sum datum \(S\) over \(K\), the central result is that the coordinate map \(I\) from \(K^d\) to vector-valued functions on the finite class set \(C\) is injective and has image exactly the invariant functions. The matrix \(H_{ij}=\Lambda(e_i,e_j)\), built from the class-sum pairing \(\Lambda\), then satisfies the class-sum identity with \(I\), the sesquilinear pairing \(\beta\), and the weights \(w(c)=|G_c|\). The remaining results record positivity of the weights, divisibility of the least common multiple of the weights, positivity of that least common multiple, and the behavior of the chosen rational basis.

**Terminology and notation.** Let \(K\) be a number field with star involution \(a\mapsto a^*\). A class-sum datum \(S\) over \(K\) consists of a finite set \(C\); a finite-dimensional \(K\)-vector space \(V\) with finite \(K\)-basis \((b_j)_{j\in J}\); a \(K\)-sesquilinear pairing \(\beta:V\times V\to K\), conjugate-linear in the first variable and linear in the second; and, for each \(c\in C\), a finite group \(G_c\) together with a representation \(\rho_c:G_c\to\operatorname{End}_K(V)\).

Let \(F\) be the \(K\)-subspace of all functions \(f:C\to V\) satisfying
\[
\rho_c(\gamma)\bigl(f(c)\bigr)=f(c)
\]
for every \(c\in C\) and every \(\gamma\in G_c\). Put \(d=\dim_K F\). Let \(M\) be the subfield of \(K\) consisting of all \(a\in K\) such that
\[
\sigma(a^*)=\overline{\sigma(a)}
\]
for every field homomorphism \(\sigma:K\to\mathbb C\), where the bar denotes complex conjugation. For \(f:C\to V\), say that \(f\) is rational if, for every \(c\in C\) and every \(j\in J\), the coefficient of \(f(c)\) in the basis \((b_j)\) belongs to \(M\). Say that \(F\) has a rational basis if \(F\) admits a \(K\)-basis all of whose elements are rational.

Let \(e_1,\dots,e_d\) be the basis of \(F\) selected as follows: if \(F\) has a rational basis, take one such basis; otherwise take an arbitrary finite \(K\)-basis of \(F\). For \(f,g:C\to V\), define
\[
\Lambda(f,g)=\sum_{c\in C} w(c)^{-1}\beta\bigl(f(c),g(c)\bigr),
\]
where \(w(c)=|G_c|\), and \(w(c)^{-1}\) is the inverse in \(K\) of the positive integer \(w(c)\), viewed in \(K\). Let \(H=(H_{ij})\) be the \(d\times d\) matrix over \(K\) with
\[
H_{ij}=\Lambda(e_i,e_j),
\]
where each \(e_i\) is viewed as a function \(C\to V\). Let \(\Phi:F\to K^d\) be the coordinate isomorphism relative to the basis \(e_1,\dots,e_d\). Define \(I:K^d\to(C\to V)\) by applying \(\Phi^{-1}\) and then including \(F\) into \(C\to V\).

For a square matrix \(A\), write
\[
B_A(x,y)=\sum_{i=1}^d\sum_{j=1}^d x_i^* A_{ij} y_j.
\]
We say that \(H,I,\beta,w\) satisfy the class-sum identity if
\[
B_H(x,y)=\sum_{c\in C} w(c)^{-1}\beta\bigl((I x)(c),(I y)(c)\bigr)
\]
for all \(x,y\in K^d\). Finally, let \(D\) be the least common multiple of the positive integers \(w(c)\) as \(c\) ranges over \(C\), with the convention \(D=1\) when \(C\) is empty.

<!-- lean: Formalism.L2.DIV.CSD.mem_Forms -->
**Theorem 1 (Invariance criterion).** Let \(f:C\to V\). Then \(f\in F\) if and only if
\[
\rho_c(\gamma)\bigl(f(c)\bigr)=f(c)
\]
for every \(c\in C\) and every \(\gamma\in G_c\).

*Proof.* This is the defining condition of \(F\). \(\square\)

<!-- lean: Formalism.L2.DIV.CSD.I_apply -->
**Theorem 2 (Coordinate description of \(I\)).** For every \(x\in K^d\), \(I(x)\) is the element of \(F\) obtained by applying the inverse coordinate isomorphism \(\Phi^{-1}\) to \(x\) and then including it into \(C\to V\).

*Proof.* This follows immediately from the definition of \(I\). \(\square\)

<!-- lean: Formalism.L2.DIV.CSD.I_injective -->
**Theorem 3 (Injectivity).** The map \(I:K^d\to(C\to V)\) is injective.

*Proof.* If \(I(x)=I(y)\), then, since both lie in \(F\) and the inclusion \(F\hookrightarrow(C\to V)\) is injective, we get \(\Phi^{-1}(x)=\Phi^{-1}(y)\). The coordinate isomorphism \(\Phi^{-1}\) is bijective, so \(x=y\). \(\square\)

<!-- lean: Formalism.L2.DIV.CSD.I_onto -->
**Theorem 4 (Image of \(I\)).** For \(f:C\to V\), there exists \(x\in K^d\) with \(I(x)=f\) if and only if
\[
\rho_c(\gamma)\bigl(f(c)\bigr)=f(c)
\]
for every \(c\in C\) and every \(\gamma\in G_c\).

*Proof.* If \(f=I(x)\), then \(f\in F\) by construction, so the invariance condition holds by Theorem 1. Conversely, if the invariance condition holds, then \(f\in F\) by Theorem 1. Let \(x=\Phi(f)\). Since \(\Phi\) is a linear isomorphism, Theorem 2 gives \(I(x)=f\). \(\square\)

<!-- lean: Formalism.L2.DIV.CSD.I_eq_sum -->
**Theorem 5 (Expansion in the selected basis).** For every \(x\in K^d\),
\[
I(x)=\sum_{i=1}^d x_i e_i,
\]
where \(e_i\) is viewed as a function \(C\to V\).

*Proof.* The inverse coordinate isomorphism sends \(x\) to \(\sum_i x_i e_i\). Applying the inclusion \(F\hookrightarrow(C\to V)\) gives the stated expansion. \(\square\)

<!-- lean: Formalism.L2.DIV.CSD.csum_sum -->
**Theorem 6 (Class-sum pairing in coordinates).** For all \(x,y\in K^d\),
\[
\Lambda\bigl(I(x),I(y)\bigr)
=
\sum_{i=1}^d\sum_{j=1}^d x_i^* H_{ij} y_j.
\]

*Proof.* By Theorem 5,
\[
I(x)=\sum_i x_i e_i,
\qquad
I(y)=\sum_j y_j e_j.
\]
Substitute these into the definition of \(\Lambda\). Since \(\beta\) is conjugate-linear in the first variable and linear in the second, the scalars pull out with a star on \(x_i\):
\[
\Lambda\bigl(I(x),I(y)\bigr)
=
\sum_{c\in C} w(c)^{-1}
\sum_{i,j} x_i^*\,\beta(e_i(c),e_j(c))\,y_j.
\]
The set \(C\) is finite, so the sums may be interchanged. The inner sum over \(c\) is exactly \(H_{ij}=\Lambda(e_i,e_j)\). Hence the displayed formula follows. \(\square\)

<!-- lean: Formalism.L2.DIV.CSD.isClassSum -->
**Theorem 7 (Class-sum identity).** The matrix \(H\), the map \(I\), the pairing \(\beta\), and the weights \(w\) satisfy the class-sum identity:
\[
B_H(x,y)
=
\sum_{c\in C} w(c)^{-1}\beta\bigl((I x)(c),(I y)(c)\bigr)
\]
for all \(x,y\in K^d\). Equivalently,
\[
B_H(x,y)=\Lambda\bigl(I(x),I(y)\bigr).
\]

*Proof.* The right-hand side of the first displayed equality is \(\Lambda(I(x),I(y))\) by definition. Theorem 6 identifies \(\Lambda(I(x),I(y))\) with
\[
\sum_{i,j} x_i^* H_{ij} y_j,
\]
which is \(B_H(x,y)\). \(\square\)

<!-- lean: Formalism.L2.DIV.CSD.wt_pos -->
**Theorem 8 (Positivity of weights).** For every \(c\in C\), \(w(c)>0\).

*Proof.* By definition \(w(c)=|G_c|\). Since \(G_c\) is a group, it is nonempty, and since it is finite, its cardinality is positive. \(\square\)

<!-- lean: Formalism.L2.DIV.CSD.wt_dvd_DGam -->
**Theorem 9 (Weights divide their least common multiple).** For every \(c\in C\),
\[
w(c)\mid D.
\]

*Proof.* The integer \(D\) is the least common multiple of the finite family \((w(c))_{c\in C}\). Every member of a finite family divides the least common multiple. \(\square\)

<!-- lean: Formalism.L2.DIV.CSD.DGam_pos -->
**Theorem 10 (Positivity of the least common multiple).** \(D>0\).

*Proof.* If \(D=0\), then, since \(D\) is a finite least common multiple, some weight \(w(c)\) would be zero. But Theorem 8 says every weight is positive. Hence \(D\neq 0\), so \(D>0\). \(\square\)

<!-- lean: Formalism.L2.DIV.CSD.basis_eq -->
**Theorem 11 (Selected rational basis is the chosen one).** If \(F\) has a rational basis, then the selected basis \(e_1,\dots,e_d\) is the basis chosen from the witness of that property.

*Proof.* By definition, the selected basis is obtained by taking the chosen rational basis when a rational basis exists. \(\square\)

<!-- lean: Formalism.L2.DIV.CSD.basis_rat -->
**Theorem 12 (Selected basis vectors are rational).** If \(F\) has a rational basis, then every selected basis vector \(e_i\) is rational.

*Proof.* By Theorem 11, \(e_i\) is the \(i\)-th vector of the chosen rational basis. The defining property of that basis is that all of its vectors are rational. \(\square\)
