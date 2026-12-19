---
module: "src/Formalism/LocalToGlobal/ProjectiveLattices/ExistsOfValILeOne.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

Let \(V\) be a commutative domain which is a discrete valuation ring, with maximal ideal \(\mathfrak m\), and let \(F\) be its fraction field, viewed as a \(V\)-algebra through the inclusion \(\iota:V\to F\). Let \(\Gamma_0=\{0\}\cup\exp(\mathbb Z)\) be the multiplicative ordered group with zero (where \(0<\exp(n)\) for all \(n\in\mathbb Z\), \(\exp(m)\le\exp(n)\iff m\le n\), and \(1=\exp(0)\)), and let \(\nu:F\to\Gamma_0\) be the normalized multiplicative valuation of \(F\) determined by \(\mathfrak m\), which sends \(0\mapsto 0\) and nonzero elements \(x=\iota(a)/\iota(b)\in F^\times\) (\(a,b\in V\setminus\{0\}\)) to \(\exp(\operatorname{ord}_{\mathfrak m}(b)-\operatorname{ord}_{\mathfrak m}(a))\), so that \(\nu(\iota(a))\le 1\) for all \(a\in V\) with equality on \(V^\times\). The module proves three linked results: first, an element of \(F\) of valuation at most \(1\) lies in the image of \(V\); second, this valuation criterion is used to clear the first column of a square matrix over \(F\) by left multiplication by a matrix over \(V\) of unit determinant; third, an induction using this column-clearing operation gives the Iwasawa decomposition \(A=\iota(K)T\), with \(K\) an integral matrix of unit determinant and \(T\) upper triangular with nonzero diagonal. The module also proves that the inverse of an upper triangular matrix with nonzero diagonal is again upper triangular with nonzero diagonal, and uses this to obtain the equivalent right-handed decomposition \(H N=\iota(K)\).

Throughout, a matrix is called upper triangular if its \((i,j)\)-entry is zero whenever \(i>j\). For a matrix \(X\) over \(V\), write \(\iota(X)\) for the matrix over \(F\) obtained by applying \(\iota\) entrywise. A unit of \(V\) means an invertible element of \(V\).

<!-- lean: Formalism.L2.Pj.valI -->
**Definition 1 (Normalized valuation of a discrete valuation ring).** Let \(V\) be a commutative domain which is a discrete valuation ring, let \(\mathfrak m\) be its maximal ideal, and let \(F\) be its fraction field. The normalized valuation \(\nu:F\to\{0\}\cup\exp(\mathbb Z)\) is the multiplicative discrete valuation on \(F\) determined by \(\mathfrak m\), given on nonzero elements \(a\in V\setminus\{0\}\) by \(\nu(\iota(a))=\exp(-\operatorname{ord}_{\mathfrak m}(a))\le 1\) and extended multiplicatively to \(F\) with \(\nu(0)=0\).

<!-- lean: Formalism.L2.Pj.exists_of_valI_le_one -->
**Theorem 2 (Integrality from valuation at most one).** Let \(V\) be a commutative domain which is a discrete valuation ring, let \(F\) be its fraction field, and let \(\nu\) be the valuation from Definition 1. If \(x\in F\) satisfies \(\nu(x)\le 1\), then there exists \(a\in V\) such that \(\iota(a)=x\).

*Proof.* A discrete valuation ring has exactly one height-one prime, namely its maximal ideal \(\mathfrak m\). By the standard description of the integral elements of a Dedekind domain as those whose valuation is at most \(1\) at every height-one prime, the condition \(\nu(x)\le 1\) at the unique height-one prime \(\mathfrak m\) implies that \(x\) lies in the image of \(V\) in \(F\). Thus \(x=\iota(a)\) for some \(a\in V\). Here the domain and discrete valuation ring hypotheses on \(V\), together with the fraction field hypothesis on \(F\), are exactly what allow this Dedekind-domain integrality criterion to be applied. \(\square\)

<!-- lean: Formalism.L2.Pj.exists_clear_col -->
**Theorem 3 (Clearing a column by a unit-determinant integral row operation).** Let \(r\ge 0\), and let \(M\) be an \((r+1)\times(r+1)\) matrix over \(F\) with \(\det M\neq 0\). Then there exists an \((r+1)\times(r+1)\) matrix \(Q\) over \(V\) such that \(\det Q\) is a unit of \(V\) and all entries of the first column of \(\iota(Q)M\) below the first row vanish; equivalently,
\[
(\iota(Q)M)_{i+1,0}=0\qquad\text{for }i=0,\dots,r-1.
\]

*Proof.* Since \(\det M\neq 0\), the first column of \(M\) is not the zero column. Choose a row \(p\) for which \(\nu(M_{p0})\) is maximal among the finitely many values \(\nu(M_{j0})\). Because some entry in the first column is nonzero, maximality forces \(M_{p0}\neq 0\). Let \(\sigma\) be the permutation of the row indices swapping \(0\) and \(p\), and let \(P\) be its permutation matrix. Then the first column of \(\iota(P)M\) has \(j\)-th entry \(M_{\sigma(j),0}\), so its \(0\)-th entry is the nonzero pivot \(M_{p0}\).

For each \(j\ge 1\), set
\[
c_j=\frac{M_{\sigma(j),0}}{M_{p0}}\in F.
\]
The maximality of \(p\) gives \(\nu(c_j)\le 1\). By Theorem 2, applied to the discrete valuation ring \(V\) with fraction field \(F\), there exists \(a_j\in V\) such that \(\iota(a_j)=c_j\).

Let \(E\) be the matrix over \(V\) which is the identity except that its \((j,0)\)-entry is \(-a_j\) for \(j\ge 1\). Thus \(E\) is lower triangular with all diagonal entries equal to \(1\), so \(\det E=1\). Put \(Q=E P\). Then
\[
\det Q=\det E\,\det P=\det P\in\{1,-1\},
\]
so \(\det Q\) is a unit of \(V\). The left multiplication by \(\iota(Q)=\iota(E)\iota(P)\) first permutes rows by \(P\) and then applies the row operations \(E\). For row \(j\ge 1\), the first entry becomes
\[
M_{\sigma(j),0}-\iota(a_j)M_{p0}=M_{\sigma(j),0}-c_jM_{p0}=0.
\]
Hence all entries of the first column below the first row vanish. The construction used that \(F\) is a field for the division defining \(c_j\), and used the discrete valuation ring and fraction field hypotheses through Theorem 2. \(\square\)

<!-- lean: Formalism.L2.Pj.iwasawa -->
**Theorem 4 (Iwasawa decomposition for square matrices over a fraction field).** Let \(s\ge 0\), and let \(A\) be an \(s\times s\) matrix over \(F\) with \(\det A\neq 0\). Then there exist an \(s\times s\) matrix \(K\) over \(V\) with \(\det K\) a unit of \(V\), and an \(s\times s\) upper triangular matrix \(T\) over \(F\) with every diagonal entry nonzero, such that
\[
A=\iota(K)T.
\]

*Proof.* We argue by induction on \(s\). For \(s=0\), the unique empty matrix gives the result with the empty matrix as \(K\) and as \(T\).

Assume the result for size \(r\) and let \(A\) have size \(r+1\) with \(\det A\neq 0\). Apply Theorem 3 to \(A\) to obtain a matrix \(R\) over \(V\), with \(\det R\) a unit of \(V\), such that \(B=\iota(R)A\) has first column zero below the first row. Since \(\det R\) is a unit and \(F\) is the fraction field, \(\iota(\det R)\neq 0\), so
\[
\det B=\iota(\det R)\det A\neq 0.
\]
Expanding \(\det B\) along the first column, whose entries below the first row vanish, gives
\[
\det B=B_{00}\det B',
\]
where \(B'\) is the submatrix obtained by deleting the first row and first column. Because \(F\) is a field, \(B_{00}\neq 0\) and \(\det B'\neq 0\).

By the induction hypothesis applied to \(B'\), there are a matrix \(K_0\) over \(V\) with unit determinant and an upper triangular matrix \(T_0\) over \(F\) with nonzero diagonal such that
\[
B'=\iota(K_0)T_0.
\]
Define
\[
K_1=\begin{pmatrix}1&0\\0&K_0\end{pmatrix},
\qquad
T=\begin{pmatrix}
B_{00}&B_{01}&\cdots\\
0&&\\
\vdots&&T_0
\end{pmatrix},
\]
where the first row of \(T\) is the first row of \(B\), the first column below the top is zero, and the lower-right block is \(T_0\). Then \(T\) is upper triangular with nonzero diagonal, \(K_1\) has unit determinant, and block multiplication gives
\[
\iota(K_1)T=B.
\]
Since \(\det R\) is a unit, \(R\) is invertible over \(V\). Set
\[
K=R^{-1}K_1.
\]
Then \(\det K\) is a unit of \(V\), and
\[
A=\iota(R^{-1})B=\iota(R^{-1})\iota(K_1)T=\iota(R^{-1}K_1)T=\iota(K)T.
\]
Thus the induction is complete. The proof used the nonzero determinant hypothesis to ensure that \(B_{00}\) and \(\det B'\) are nonzero, and used the field structure of \(F\) for that product-nonzero argument. \(\square\)

<!-- lean: Formalism.L2.Pj.upper_inv -->
**Theorem 5 (Inverse of a triangular matrix with nonzero diagonal).** Let \(L\) be a field, let \(m\ge 0\), and let \(W\) be an \(m\times m\) upper triangular matrix over \(L\) with every diagonal entry nonzero. Then \(W\) is invertible, \(W^{-1}\) is upper triangular, every diagonal entry of \(W^{-1}\) is nonzero, and
\[
W W^{-1}=I_m.
\]

*Proof.* Since \(W\) is upper triangular, its determinant is the product of its diagonal entries. All of these are nonzero, so \(\det W\neq 0\). Because \(L\) is a field, \(W\) is invertible and \(W W^{-1}=I_m\).

To see that \(W^{-1}\) is upper triangular, fix a column index \(j\), and let \(x\) be the \(j\)-th column of \(W^{-1}\). Then \(W x=e_j\). For \(k>j\), the \(k\)-th entry of \(e_j\) is zero. Solving the equations from the bottom upward, using that \(W\) is upper triangular and its diagonal entries are nonzero, gives \(x_k=0\) for every \(k>j\). Hence the \((k,j)\)-entry of \(W^{-1}\) is zero whenever \(k>j\), so \(W^{-1}\) is upper triangular.

Finally, use \(W^{-1}W=I_m\). The \((i,i)\)-entry is
\[
1=\sum_{q=0}^{m-1}(W^{-1})_{iq}W_{qi}.
\]
If \(q<i\), then \((W^{-1})_{iq}=0\) because \(W^{-1}\) is upper triangular. If \(q>i\), then \(W_{qi}=0\) because \(W\) is upper triangular. Thus only \(q=i\) remains, and
\[
1=(W^{-1})_{ii}W_{ii}.
\]
Since \(W_{ii}\neq 0\), the diagonal entry \((W^{-1})_{ii}\) is nonzero. \(\square\)

<!-- lean: Formalism.L2.Pj.iwasawa' -->
**Theorem 6 (Right Iwasawa decomposition).** Let \(t\ge 0\), and let \(H\) be a \(t\times t\) matrix over \(F\) with \(\det H\neq 0\). Then there exist a \(t\times t\) matrix \(K_2\) over \(V\) with \(\det K_2\) a unit of \(V\), and a \(t\times t\) upper triangular matrix \(N\) over \(F\) with every diagonal entry nonzero, such that
\[
H N=\iota(K_2).
\]

*Proof.* Apply Theorem 4 to \(H\). This gives a matrix \(K_2\) over \(V\) with unit determinant and an upper triangular matrix \(T_2\) over \(F\) with nonzero diagonal such that
\[
H=\iota(K_2)T_2.
\]
By Theorem 5, applied to the field \(F\), the inverse \(T_2^{-1}\) is upper triangular with nonzero diagonal and satisfies \(T_2T_2^{-1}=I_t\). Put \(N=T_2^{-1}\). Then
\[
H N=\iota(K_2)T_2T_2^{-1}=\iota(K_2).
\]
Thus \(N\) has the required properties. \(\square\)
