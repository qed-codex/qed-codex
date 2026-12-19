---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/DeterminantCauchySchwarz.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The determinant Cauchy–Schwarz inequality for a positive definite Hermitian matrix is proved by factoring out an invertible Gram matrix, reducing to a determinant comparison after adding a positive semidefinite matrix, and handling the singular Gram matrix case by showing that the mixed determinant also vanishes. The proof uses two auxiliary determinant estimates: adding a positive semidefinite matrix to the identity cannot make the determinant smaller than one, and adding a positive semidefinite matrix to another positive semidefinite matrix cannot decrease the determinant.

<!-- lean: Formalism.DivisionValues.one_le_det_one_add -->
**Lemma 1 (The determinant of the identity plus a positive semidefinite matrix is at least one).** Let \(M\) be a finite index set, and let \(W\) be an \(M\times M\) Hermitian positive semidefinite complex matrix. Then \(\det(I_M+W)\) is real and
\[
1\le \det(I_M+W),
\]
where \(I_M\) is the \(M\times M\) identity matrix.

**Proof.** By the spectral theorem for Hermitian matrices, there is a unitary matrix \(U\) and real eigenvalues \(\lambda_i\), \(i\in M\), such that
\[
W=U\operatorname{diag}(\lambda_i)U^*,
\]
where \(^*\) denotes conjugate transpose and \(\operatorname{diag}(\lambda_i)\) is the diagonal matrix with diagonal entries \(\lambda_i\). Since \(W\) is positive semidefinite, each \(\lambda_i\ge 0\). Unitary conjugation does not change the determinant, so
\[
\det(I_M+W)
=\det\bigl(U\operatorname{diag}(1+\lambda_i)U^*\bigr)
=\prod_{i\in M}(1+\lambda_i).
\]
Each factor \(1+\lambda_i\) is real and at least \(1\). Hence the product is real and at least \(1\). \(\square\)

<!-- lean: Formalism.DivisionValues.det_le_det_add -->
**Theorem 2 (Adding a positive semidefinite matrix cannot decrease the determinant).** Let \(N\) be a finite index set, and let \(X\) and \(Y\) be \(N\times N\) Hermitian positive semidefinite complex matrices. Then
\[
\det X\le \det(X+Y).
\]

**Proof.** First suppose that \(X\) is invertible. Since \(X\) is positive semidefinite and invertible, it is positive definite. Let \(S\) be its positive semidefinite square root. Then \(S\) is Hermitian, invertible, and satisfies \(S^2=X\). Because \(S\) is Hermitian and invertible, \(S^{-1}\) is also Hermitian. The matrix
\[
Z=S^{-1}YS^{-1}
\]
is positive semidefinite because \(Y\) is positive semidefinite. We have
\[
X+Y=S\bigl(I_N+Z\bigr)S,
\]
where \(I_N\) is the \(N\times N\) identity matrix. Therefore
\[
\det(X+Y)=\det(S)\det(I_N+Z)\det(S)=\det(X)\det(I_N+Z).
\]
Since \(X\) is positive semidefinite, \(\det X\ge 0\). By Lemma 1, \(\det(I_N+Z)\ge 1\). Because \(\det X\) is a nonnegative real number, multiplying \(\det(I_N+Z)\ge 1\) by \(\det X\) gives
\[
\det(X+Y)=\det X\,\det(I_N+Z)\ge \det X.
\]

Now suppose that \(X\) is singular. Then \(\det X=0\). Since \(X+Y\) is positive semidefinite, its determinant is real and nonnegative. Thus \(\det X=0\le \det(X+Y)\). \(\square\)

<!-- lean: Formalism.DivisionValues.determinant_cauchy_schwarz -->
**Theorem 3 (Determinant Cauchy–Schwarz inequality).** Let \(n\) and \(D\) be natural numbers. Let \(H\) be an \(n\times n\) Hermitian positive definite complex matrix, and let \(A\) and \(B\) be \(D\times n\) complex matrices. Then
\[
\lvert\det(A H B^*)\rvert^2
\le
\Re\det(A H A^*)\;\Re\det(B H B^*),
\]
where \(\Re\) denotes the real part.

**Proof.** Set
\[
P=A H A^*,\qquad Q=A H B^*,\qquad R=B H B^*.
\]
Since \(H\) is positive definite, \(P\) and \(R\) are positive semidefinite. Also, because \(H\) is Hermitian,
\[
Q^*=B H A^*.
\]

First assume that \(P\) is invertible. Then \(P\) is positive definite, so \(P^{-1}\) is positive definite and Hermitian. Define
\[
K=B-Q^*P^{-1}A.
\]
A direct expansion using \(P=A H A^*\), \(Q^*=B H A^*\), and \(P^{-1}P=I_D\), where \(I_D\) is the \(D\times D\) identity matrix, gives
\[
K H K^*=R-Q^*P^{-1}Q.
\]
Hence
\[
R=Q^*P^{-1}Q+K H K^*.
\]
Both summands are positive semidefinite: \(Q^*P^{-1}Q\) because \(P^{-1}\) is positive definite, and \(K H K^*\) because \(H\) is positive definite. Applying Theorem 2 to these two summands yields
\[
\det(Q^*P^{-1}Q)\le \det R.
\]
Now
\[
\det(Q^*P^{-1}Q)
=\det(Q^*)\det(P^{-1})\det(Q)
=\frac{\lvert\det Q\rvert^2}{\det P}.
\]
Since \(P\) is positive definite, \(\det P>0\). Since \(R\) is positive semidefinite, \(\det R\) is a nonnegative real number. Multiplying the inequality by the positive real number \(\det P\) gives
\[
\lvert\det Q\rvert^2\le \det P\,\det R.
\]
Because \(P\) and \(R\) are positive semidefinite, their determinants are real and nonnegative, so \(\det P=\Re\det P\) and \(\det R=\Re\det R\). Thus
\[
\lvert\det(A H B^*)\rvert^2
\le
\Re\det(A H A^*)\;\Re\det(B H B^*).
\]

It remains to consider the case where \(P\) is singular. Then \(\det P=0\). Choose a nonzero row vector \(v\) such that \(vP=0\). If \(vA\neq 0\), then positive definiteness of \(H\) gives
\[
(vA)H(vA)^*>0.
\]
But
\[
(vA)H(vA)^*=v A H A^* v^*=vPv^*=0,
\]
a contradiction. Hence \(vA=0\). Therefore
\[
vQ=vA H B^*=0.
\]
Thus \(Q\) has a nonzero left null vector, so \(Q\) is singular and \(\det Q=0\). The left-hand side is therefore \(0\), while the right-hand side contains the factor \(\Re\det P=0\). The inequality holds in this case as well. \(\square\)
