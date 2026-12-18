---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/MirabolicIndex/RowMulOfMirab.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Fix a finite field \(k\) with \(q=|k|\), let \(n\ge 0\), and let \(I_n=\{0,1,\dots,n\}\). Matrices are indexed by \(I_n\), so their last index is \(n\). Let \(\mathrm{GL}_{n+1}(k)\) be the group of invertible \((n+1)\times(n+1)\) matrices over \(k\). The main result is the mirabolic index identity: the number of invertible matrices whose last row is the standard last basis row equals the number of unit upper triangular invertible matrices multiplied by \(\prod_{i=1}^{n}(q^i-1)\). The central idea is to study the last-row map from \(\mathrm{GL}_{n+1}(k)\) to the set of nonzero vectors; every nonzero vector occurs as a last row, and all fibers are equinumerous with the standard-last-row set. The unit upper triangular matrices are then parameterized by their freely chosen strictly upper triangular entries.

<!-- lean: PI.MirabolicIndex₂.prod_sub_pow -->
**Lemma 1 (Factorization of a product of differences).** For natural numbers \(Q\) and \(N\),
\[
\prod_{i=0}^{N-1}\left(Q^{N+1}-Q^{i+1}\right)
=
Q^{\frac{(N+1)N}{2}}\prod_{i=1}^{N}(Q^i-1).
\]
Indeed, for each \(i<N\), \(Q^{N+1}-Q^{i+1}=Q^{i+1}(Q^{N-i}-1)\), and \(\sum_{i=0}^{N-1}(i+1)=\frac{(N+1)N}{2}\). The remaining product \(\prod_{i=0}^{N-1}(Q^{N-i}-1)\) is the same as \(\prod_{i=1}^{N}(Q^i-1)\).

<!-- lean: PI.MirabolicIndex₂.eLast -->
**Definition 2 (Standard last row vector).** For a field \(k\) and \(n\ge 0\), let \(E_n\in k^{I_n}\) be the row vector with entries
\[
(E_n)_j=\begin{cases}1,&j=n,\\0,&j\ne n.\end{cases}
\]

<!-- lean: PI.MirabolicIndex₂.isMirab_iff -->
**Lemma 3 (Entrywise characterization of the standard last row).** Let \(k\) be a finite field, \(n\ge 0\), and \(H\) an \((n+1)\times(n+1)\) matrix over \(k\). The last row of \(H\) is \(E_n\) if and only if
\[
H_{n,j}=\begin{cases}1,&j=n,\\0,&j\ne n.\end{cases}
\]
This is immediate from the definition of \(E_n\) by comparing entries.

<!-- lean: PI.MirabolicIndex₂.one_last -->
**Lemma 4 (Last row of the identity matrix).** Let \(k\) be a finite field and \(n\ge 0\). The last row of the identity matrix \(\mathrm{Id}_{n+1}\) is \(E_n\).

<!-- lean: PI.MirabolicIndex₂.row_mul_eq -->
**Lemma 5 (Right multiplication depends only on the last row).** Let \(k\) be a finite field, \(n\ge 0\), and let \(A,B,C\) be \((n+1)\times(n+1)\) matrices over \(k\). If the last row of \(A\) equals the last row of \(B\), then the last row of \(AC\) equals the last row of \(BC\). Indeed,
\[
(AC)_{n,j}=\sum_{t\in I_n}A_{n,t}C_{t,j}
=\sum_{t\in I_n}B_{n,t}C_{t,j}=(BC)_{n,j}.
\]

<!-- lean: PI.MirabolicIndex₂.row_ne_zero -->
**Lemma 6 (The last row of an invertible matrix is nonzero).** Let \(k\) be a finite field, \(n\ge 0\), and \(G\in\mathrm{GL}_{n+1}(k)\). Then the last row of \(G\) is not the zero vector. If it were zero, then the determinant of \(G\) would be zero, contradicting invertibility over the field \(k\), where an invertible matrix has nonzero determinant.

<!-- lean: PI.MirabolicIndex₂.exists_row -->
**Lemma 7 (Every nonzero vector occurs as a last row).** Let \(k\) be a finite field, \(n\ge 0\), and let \(V\in k^{I_n}\) be nonzero. Then there exists \(J\in\mathrm{GL}_{n+1}(k)\) whose last row is \(V\). Choose a coordinate \(p\) with \(V_p\ne 0\), swap \(p\) with the last coordinate, build a lower triangular matrix whose last row is \(V\) after this column permutation and whose last diagonal entry is \(V_p\ne 0\), and then permute columns back. The resulting matrix has nonzero determinant and hence lies in \(\mathrm{GL}_{n+1}(k)\).

<!-- lean: PI.MirabolicIndex₂.rowMap -->
**Definition 8 (Last-row map).** Define the last-row map
\[
R_n:\mathrm{GL}_{n+1}(k)\to \{V\in k^{I_n}:V\ne 0\},
\qquad
R_n(G)=\text{the last row of }G.
\]
Lemma 6 shows that the target is correct: the last row of an invertible matrix is always nonzero.

<!-- lean: PI.MirabolicIndex₂.mirab_mul_inv -->
**Lemma 9 (Quotient of matrices with the same last row).** Let \(k\) be a finite field, \(n\ge 0\), and let \(H,G\in\mathrm{GL}_{n+1}(k)\). If \(H\) and \(G\) have the same last row, then \(HG^{-1}\) has last row \(E_n\). Indeed,
\[
\text{last row}(HG^{-1})
=
\text{last row}(H)\,G^{-1}
=
\text{last row}(G)\,G^{-1}
=
\text{last row}(\mathrm{Id}_{n+1})
=
E_n,
\]
using Lemma 5 and Lemma 4.

<!-- lean: PI.MirabolicIndex₂.row_mul_of_mirab -->
**Lemma 10 (Multiplying a standard-last-row matrix on the right).** Let \(k\) be a finite field, \(n\ge 0\), and let \(P,G\in\mathrm{GL}_{n+1}(k)\). If the last row of \(P\) is \(E_n\), then the last row of \(PG\) equals the last row of \(G\). This follows because
\[
\text{last row}(PG)=E_nG=\text{last row}(G),
\]
since \(E_n\) is the last row of the identity matrix.

<!-- lean: PI.MirabolicIndex₂.fiberEquiv -->
**Definition 11 (Equivalence of last-row fibers).** Let \(k\) be a finite field, \(n\ge 0\), and let \(V\in k^{I_n}\) be nonzero. Choose \(G_V\in\mathrm{GL}_{n+1}(k)\) with last row \(V\), which exists by Lemma 7. Then right multiplication by \(G_V^{-1}\) gives a bijection
\[
\{H\in\mathrm{GL}_{n+1}(k):R_n(H)=V\}
\longrightarrow
\{P\in\mathrm{GL}_{n+1}(k):\text{the last row of }P\text{ is }E_n\},
\qquad
H\mapsto HG_V^{-1}.
\]
Its inverse sends \(P\) to \(PG_V\). Lemma 9 shows that \(HG_V^{-1}\) has last row \(E_n\), and Lemma 10 shows that \(PG_V\) has last row \(V\). The two maps are inverse to one another because \(G_VG_V^{-1}=G_V^{-1}G_V=\mathrm{Id}_{n+1}\).

<!-- lean: PI.MirabolicIndex₂.card_nonzero -->
**Theorem 12 (Number of nonzero vectors).** Let \(k\) be a finite field and \(n\ge 0\). The number of nonzero vectors in \(k^{I_n}\) is
\[
q^{n+1}-1.
\]
There are \(q^{n+1}\) all vectors, and exactly one of them is zero.

<!-- lean: PI.MirabolicIndex₂.card_GL_eq -->
**Theorem 13 (Cardinality of the general linear group in terms of standard last rows).** Let \(k\) be a finite field and \(n\ge 0\). Then
\[
|\mathrm{GL}_{n+1}(k)|
=
(q^{n+1}-1)\,
|\{P\in\mathrm{GL}_{n+1}(k):\text{the last row of }P\text{ is }E_n\}|.
\]
The last-row map \(R_n\) partitions \(\mathrm{GL}_{n+1}(k)\) into fibers over the nonzero vectors. Lemma 7 shows that every nonzero vector occurs, and Definition 11 shows that every fiber has the same cardinality as the standard-last-row set. Theorem 12 counts the nonzero vectors as \(q^{n+1}-1\).

<!-- lean: PI.MirabolicIndex₂.card_mirab -->
**Theorem 14 (Cardinality of standard-last-row matrices).** Let \(k\) be a finite field and \(n\ge 0\). Then
\[
|\{P\in\mathrm{GL}_{n+1}(k):\text{the last row of }P\text{ is }E_n\}|
=
q^{\frac{(n+1)n}{2}}
\prod_{i=1}^{n}(q^i-1).
\]
The standard formula for the general linear group over a finite field with \(q\) elements states that
\[
|\mathrm{GL}_{n+1}(k)|
=
\prod_{i=0}^{n}\left(q^{n+1}-q^i\right).
\]
Separating the \(i=0\) factor gives
\[
|\mathrm{GL}_{n+1}(k)|
=
(q^{n+1}-1)\prod_{i=0}^{n-1}\left(q^{n+1}-q^{i+1}\right).
\]
By Lemma 1 with \(Q=q\) and \(N=n\), the remaining product is
\[
q^{\frac{(n+1)n}{2}}\prod_{i=1}^{n}(q^i-1).
\]
Combining this with Theorem 13 yields
\[
(q^{n+1}-1)\,
|\{P:\text{last row }P=E_n\}|
=
(q^{n+1}-1)\,
q^{\frac{(n+1)n}{2}}
\prod_{i=1}^{n}(q^i-1).
\]
Since \(k\) is a finite field, \(q>1\), so \(q^{n+1}-1>0\), and cancellation gives the claimed formula.

<!-- lean: PI.MirabolicIndex₂.Pairs -->
**Definition 15 (Strict upper triangular positions).** Let
\[
\mathcal P_n=\{(i,j)\in I_n\times I_n:i<j\}.
\]
These are the positions strictly above the main diagonal in an \((n+1)\times(n+1)\) matrix.

<!-- lean: PI.MirabolicIndex₂.uniMat -->
**Definition 16 (Unit upper triangular matrix from upper entries).** For a field \(k\), \(n\ge 0\), and a function \(\phi:\mathcal P_n\to k\), define the matrix \(M_\phi\) by
\[
(M_\phi)_{i,j}=
\begin{cases}
1,&i=j,\\
\phi(i,j),&i<j,\\
0,&j<i.
\end{cases}
\]
Thus \(M_\phi\) has diagonal entries \(1\), entries below the diagonal \(0\), and freely chosen entries above the diagonal.

<!-- lean: PI.MirabolicIndex₂.uniMat_upper -->
**Lemma 17 (The constructed matrix is upper triangular).** Let \(k\) be a finite field, \(n\ge 0\), and \(\psi:\mathcal P_n\to k\). The matrix \(M_\psi\) is upper triangular: whenever \(j<i\), its \((i,j)\)-entry is \(0\). This is immediate from Definition 16.

<!-- lean: PI.MirabolicIndex₂.uniMat_det -->
**Lemma 18 (Determinant of the constructed matrix).** Let \(k\) be a finite field, \(n\ge 0\), and \(\chi:\mathcal P_n\to k\). Then
\[
\det(M_\chi)=1.
\]
Indeed, \(M_\chi\) is upper triangular by Lemma 17, so its determinant is the product of its diagonal entries, all of which are \(1\).

<!-- lean: PI.MirabolicIndex₂.uniGL -->
**Definition 19 (Invertible matrix from upper entries).** Let \(k\) be a finite field, \(n\ge 0\), and \(\eta:\mathcal P_n\to k\). Since \(\det(M_\eta)=1\ne 0\), the matrix \(M_\eta\) is invertible. Let \(G_\eta\in\mathrm{GL}_{n+1}(k)\) be the corresponding invertible matrix, with underlying matrix \(M_\eta\).

<!-- lean: PI.MirabolicIndex₂.uniGL_coe -->
**Lemma 20 (Underlying matrix of the constructed invertible matrix).** Let \(k\) be a finite field, \(n\ge 0\), and \(\theta:\mathcal P_n\to k\). The underlying matrix of \(G_\theta\) is exactly \(M_\theta\).

<!-- lean: PI.MirabolicIndex₂.isUniU_uniGL -->
**Lemma 21 (The constructed matrix is unit upper triangular).** A matrix is unit upper triangular if all of its diagonal entries are \(1\) and all entries below the main diagonal are \(0\). Let \(k\) be a finite field, \(n\ge 0\), and \(\iota:\mathcal P_n\to k\). Then \(G_\iota\) is unit upper triangular. Indeed, its underlying matrix is \(M_\iota\), which has diagonal entries \(1\) and vanishes below the diagonal by Definition 16 and Lemma 17.

<!-- lean: PI.MirabolicIndex₂.uniEquiv -->
**Definition 22 (Equivalence between unit upper triangular matrices and upper entries).** Let \(k\) be a finite field and \(n\ge 0\). Let
\[
U_n=\{U\in\mathrm{GL}_{n+1}(k):U\text{ is unit upper triangular}\}.
\]
There is a bijection
\[
U_n\longrightarrow \{\text{functions }\mathcal P_n\to k\},
\qquad
U\longmapsto \bigl((i,j)\mapsto U_{i,j}\bigr),
\]
which records the entries strictly above the diagonal. Its inverse sends a function to the matrix \(G_\eta\) of Definition 19. This is a bijection because a unit upper triangular matrix is completely determined by its above-diagonal entries: its diagonal entries are \(1\) and its below-diagonal entries are \(0\).

<!-- lean: PI.MirabolicIndex₂.card_pairs -->
**Theorem 23 (Number of strict upper triangular positions).** For \(n\ge 0\),
\[
|\mathcal P_n|=\frac{(n+1)n}{2}.
\]
Indeed, each pair \((i,j)\) with \(i<j\) is determined by \(j\in I_n\) and a choice of \(i\in\{0,\dots,j-1\}\), so the number is \(\sum_{j=0}^{n}j=\frac{n(n+1)}{2}\).

<!-- lean: PI.MirabolicIndex₂.card_uni -->
**Theorem 24 (Number of unit upper triangular invertible matrices).** Let \(k\) be a finite field and \(n\ge 0\). Then
\[
|U_n|=q^{\frac{(n+1)n}{2}}.
\]
By Definition 22, \(U_n\) is in bijection with all functions \(\mathcal P_n\to k\). Each of the \(|\mathcal P_n|\) positions has \(q\) possible values, and Theorem 23 gives \(|\mathcal P_n|=\frac{(n+1)n}{2}\).

<!-- lean: PI.MirabolicIndex₂.mirabIndex -->
**Theorem 25 (Mirabolic index identity).** For every finite field \(k\) and every \(n\ge 0\),
\[
|\{P\in\mathrm{GL}_{n+1}(k):\text{the last row of }P\text{ is }E_n\}|
=
|U_n|\prod_{i=1}^{n}(q^i-1).
\]
Equivalently, combining Theorem 14 and Theorem 24,
\[
|\{P\in\mathrm{GL}_{n+1}(k):\text{the last row of }P\text{ is }E_n\}|
=
q^{\frac{(n+1)n}{2}}\prod_{i=1}^{n}(q^i-1),
\qquad
|U_n|=q^{\frac{(n+1)n}{2}}.
\]
Thus the standard-last-row cardinality equals the unit upper triangular cardinality multiplied by \(\prod_{i=1}^{n}(q^i-1)\).
