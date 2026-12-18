---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LHwrowLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(R\) be a commutative ring. For \(m\ge 0\), write \(I_m=\{0,1,\ldots,m-1\}\). For \(s\le r\), let \(\iota_{s,r}:I_s\to I_r\) be the inclusion. The central object is the leading \(s\times s\) minor of a generic \(r\times n\) matrix. The main results are that this minor evaluates to \(1\) at a rectangular identity point, and that it is weighted homogeneous for row weights with degree the indicator of the first \(s\) rows. The key auxiliary fact is that permuting the first \(s\) rows does not change the sum of their standard basis row vectors.

<!-- lean: Formalism.GradedWeylDivisibility.idPoint -->
**Definition 1 (Identification point).** Define \(\eta_{r,n}:I_r\times I_n\to R\) by
\[
\eta_{r,n}(i,j)=
\begin{cases}
1,& i=j \text{ as natural numbers},\\
0,& i\ne j.
\end{cases}
\]
This is the point at which the generic \(r\times n\) matrix specializes to the rectangular identity-like matrix.

For \(s\le r\) and \(s\le n\), let
\[
\Delta_{r,n,s}
=
\det\bigl(X_{\iota_{s,r}(p),\iota_{s,n}(q)}\bigr)_{p,q\in I_s}
\in R[X_{i,j}: i\in I_r,\ j\in I_n].
\]
Thus \(\Delta_{r,n,s}\) is the leading principal \(s\)-minor of the generic \(r\times n\) matrix. For any point \(x:I_r\times I_n\to R\), write \(\operatorname{ev}_x:R[X_{i,j}: i\in I_r,\ j\in I_n]\to R\) for the unique \(R\)-algebra homomorphism sending each variable \(X_{i,j}\) to \(x(i,j)\).

<!-- lean: Formalism.GradedWeylDivisibility.eval_idPoint_lpMinor -->
**Theorem 2 (Evaluation of the leading minor at the identification point).** Let \(R\) be a commutative ring and let \(s\le r\) and \(s\le n\). Then
\[
\operatorname{ev}_{\eta_{r,n}}(\Delta_{r,n,s})=1.
\]

*Proof.* Evaluation at \(\eta_{r,n}\) sends the determinant of the generic minor to the determinant of the entrywise evaluated \(s\times s\) matrix. Its \((p,q)\)-entry is
\[
\eta_{r,n}\bigl(\iota_{s,r}(p),\iota_{s,n}(q)\bigr).
\]
Since the inclusions preserve natural-number values, this entry is \(1\) exactly when \(p=q\), and is \(0\) otherwise. Hence the evaluated matrix is the \(s\times s\) identity matrix. Its determinant is \(1\). The commutativity of \(R\) ensures that determinant is compatible with the ring homomorphism given by evaluation. \(\square\)

For \(a\in I_r\), let \(\epsilon^{(r)}_a\in\mathbb N^{I_r}\) be the standard basis vector with value \(1\) at \(a\) and \(0\) elsewhere. Also define \(\omega_{r,s}\in\mathbb N^{I_r}\) by
\[
\omega_{r,s}(a)=
\begin{cases}
1,& a<s,\\
0,& a\ge s.
\end{cases}
\]

<!-- lean: Formalism.GradedWeylDivisibility.hwrow_sum_single_castLE -->
**Lemma 3 (Permutation invariance of the sum of row basis vectors).** Let \(s\le r\), and let \(\sigma\) be a permutation of \(I_s\). Then
\[
\sum_{q\in I_s}\epsilon^{(r)}_{\iota_{s,r}(\sigma(q))}=\omega_{r,s}.
\]

*Proof.* Since \(\sigma\) permutes \(I_s\), the sum over \(\sigma(q)\) equals the sum over \(q\). At a coordinate \(a\in I_r\), the vector \(\epsilon^{(r)}_{\iota_{s,r}(q)}\) contributes \(1\) exactly when \(a=\iota_{s,r}(q)\), i.e. exactly when \(q=a\) as a natural number and \(a<s\). If \(a<s\), the hypothesis \(s\le r\) ensures that \(a\in I_r\) and there is a unique such \(q\in I_s\). If \(a\ge s\), no \(q\in I_s\) maps to \(a\). Thus the coordinate is \(1\) exactly for \(a<s\), and the sum is \(\omega_{r,s}\). \(\square\)

For a variable \(X_{i,j}\), define its row weight by
\[
\rho_{r,n}(i,j)=\epsilon^{(r)}_i\in\mathbb N^{I_r}.
\]
Thus the weight of a variable depends only on its row index, not on its column index. For a monomial \(\prod_{i,j}X_{i,j}^{m_{i,j}}\), its weighted degree is
\[
\sum_{i,j} m_{i,j}\rho_{r,n}(i,j)\in\mathbb N^{I_r}.
\]
A polynomial is weighted homogeneous of degree \(d\) if every monomial occurring with nonzero coefficient has weighted degree \(d\).

<!-- lean: Formalism.GradedWeylDivisibility.lpMinor_rowHom -->
**Theorem 4 (Weighted homogeneity of the leading minor).** Let \(R\) be a commutative ring and let \(s\le r\) and \(s\le n\). Then \(\Delta_{r,n,s}\) is weighted homogeneous with respect to the row weights \(\rho_{r,n}\), with weighted degree \(\omega_{r,s}\). Equivalently, every monomial occurring with nonzero coefficient contains exactly one variable from each row \(0,\ldots,s-1\) and no variable from any row \(s,\ldots,r-1\).

*Proof.* Expand the determinant along permutations:
\[
\Delta_{r,n,s}
=
\sum_{\sigma\in S_s}
\operatorname{sgn}(\sigma)
\prod_{i\in I_s}
X_{\iota_{s,r}(\sigma(i)),\iota_{s,n}(i)}.
\]
For a fixed permutation \(\sigma\), the weight of the monomial
\[
\prod_{i\in I_s}
X_{\iota_{s,r}(\sigma(i)),\iota_{s,n}(i)}
\]
is
\[
\sum_{i\in I_s}
\rho_{r,n}\bigl(\iota_{s,r}(\sigma(i)),\iota_{s,n}(i)\bigr)
=
\sum_{i\in I_s}
\epsilon^{(r)}_{\iota_{s,r}(\sigma(i))}.
\]
By Lemma 3, this sum equals \(\omega_{r,s}\), independently of \(\sigma\). The sign \(\operatorname{sgn}(\sigma)\) is an integer unit, so multiplying by it does not change the weighted degree. Therefore every determinant term is weighted homogeneous of degree \(\omega_{r,s}\), and their sum \(\Delta_{r,n,s}\) is also weighted homogeneous of that degree. The commutative-ring hypothesis supplies the determinant expansion and the scalar action used here. \(\square\)
