---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/ComplexificationHolds.lean"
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

The module studies the squared Hilbert–Schmidt norm \(h\) on complex \(n\times n\) matrices and its interaction with sign-indefinite unitary sets. The central results are that \(h\) is continuous, that it is the real part of the trace of \(A^\dagger A\), that the identity lies in explicitly described open sublevel sets of \(h\), and that the bounded sign-preserving sets are compact and invariant under the corresponding unitary group. The main compactness theorem is proved by reducing the sign condition to a closed condition, bounding all matrix entries by \(h\), and using compactness of finite products of closed disks.

Throughout, \(n\) is a natural number and \(M_n(\mathbb C)\) denotes the complex vector space of \(n\times n\) matrices. For \(A\in M_n(\mathbb C)\), \(A^\dagger\) is the conjugate transpose, \(\operatorname{tr}\) is the trace, and \(\operatorname{Re}\) is the real part. The identity matrix is \(I_n\), and \(U(n)\) is the unitary group.

For \(A=(a_{ij})\in M_n(\mathbb C)\), define the squared Hilbert–Schmidt norm
\[
h(A)=\sum_{i,j}\lVert a_{ij}\rVert^2,
\]
where \(\lVert\cdot\rVert\) is the complex modulus.

For a sign vector \(\varepsilon:\{1,\dots,n\}\to\{\text{true},\text{false}\}\), let \(J_\varepsilon\) be the diagonal matrix whose \(i\)-th diagonal entry is \(1\) if \(\varepsilon(i)\) is true and \(-1\) otherwise. Put
\[
U_\varepsilon=\{A\in M_n(\mathbb C): A^\dagger J_\varepsilon A=J_\varepsilon\},
\]
and
\[
K_\varepsilon=\{L\in U(n): L J_\varepsilon=J_\varepsilon L\}.
\]
For a real number \(R\), set
\[
S_{\varepsilon,R}=\{B\in M_n(\mathbb C): B^\dagger J_\varepsilon B=J_\varepsilon\ \text{and}\ h(B)\le R\}.
\]

<!-- lean: Formalism.REAL.f1auxiliary_hs_eq -->
**Lemma 1 (Squared Hilbert–Schmidt norm as a real trace).** For every \(X\in M_n(\mathbb C)\),
\[
h(X)=\operatorname{Re}\operatorname{tr}(X^\dagger X).
\]

*Proof.* Write \(X=(x_{ij})\). The diagonal entries of \(X^\dagger X\) are
\[
(X^\dagger X)_{ii}=\sum_j \overline{x_{ji}}\,x_{ji}=\sum_j \lVert x_{ji}\rVert^2.
\]
Thus
\[
\operatorname{tr}(X^\dagger X)
=\sum_i\sum_j \lVert x_{ji}\rVert^2
=\sum_{i,j}\lVert x_{ij}\rVert^2,
\]
after renaming the indices. Each summand is a nonnegative real number, so the trace is real and its real part is \(h(X)\). \(\square\)

<!-- lean: Formalism.REAL.continuous_hs_real_place_taylor -->
**Lemma 2 (Continuity of the squared Hilbert–Schmidt norm).** For every \(n\), the function \(h:M_n(\mathbb C)\to\mathbb R\) is continuous.

*Proof.* Each entry map \(A\mapsto a_{ij}\) is continuous, the complex modulus is continuous, and the square map on \(\mathbb R\) is continuous. Hence each summand \(A\mapsto \lVert a_{ij}\rVert^2\) is continuous. Since \(h\) is a finite sum of these continuous summands, \(h\) is continuous. \(\square\)

<!-- lean: Formalism.REAL.f1auxiliary_hs_one -->
**Lemma 3 (Value at the identity).** For every \(n\),
\[
h(I_n)=n.
\]

*Proof.* The identity matrix has entry \(1\) on the diagonal and \(0\) elsewhere. For each row, exactly one entry has squared modulus \(1\), and all other entries have squared modulus \(0\). Summing over the \(n\) rows gives \(n\). \(\square\)

<!-- lean: Formalism.REAL.ball_open_holds -->
**Theorem 4 (Open sublevel balls around the identity).** The following open-ball property holds. For every \(n\) and every real \(r\) with \(n<r\), there exists an open subset \(V\subseteq M_n(\mathbb C)\) such that \(I_n\in V\) and \(h(A)<r\) for every \(A\in V\).

*Proof.* Take
\[
V=\{A\in M_n(\mathbb C): h(A)<r\}.
\]
By Lemma 2, \(h\) is continuous, so \(V\) is open. By Lemma 3, \(h(I_n)=n<r\), hence \(I_n\in V\). The defining inequality gives \(h(A)<r\) for every \(A\in V\). \(\square\)

<!-- lean: Formalism.REAL.f1auxiliary_closed -->
**Lemma 5 (Closedness of the sign-preserving matrix set).** For every \(n\) and every sign vector \(\varepsilon\), the set \(U_\varepsilon\) is closed in \(M_n(\mathbb C)\).

*Proof.* The map
\[
\Phi(A)=A^\dagger J_\varepsilon A
\]
is continuous, since conjugate transpose and matrix multiplication are continuous. The set \(U_\varepsilon\) is the preimage under \(\Phi\) of the singleton \(\{J_\varepsilon\}\), which is closed because \(M_n(\mathbb C)\) is Hausdorff. Therefore \(U_\varepsilon\) is closed. \(\square\)

<!-- lean: Formalism.REAL.f1auxiliary_entry_le -->
**Lemma 6 (Each squared entry is bounded by the squared Hilbert–Schmidt norm).** For every \(Z\in M_n(\mathbb C)\) and all indices \(i,j\),
\[
\lVert z_{ij}\rVert^2\le h(Z).
\]

*Proof.* Fix \(i,j\). The term \(\lVert z_{ij}\rVert^2\) is one summand in the nonnegative row sum \(\sum_{j'}\lVert z_{ij'}\rVert^2\), so
\[
\lVert z_{ij}\rVert^2\le \sum_{j'}\lVert z_{ij'}\rVert^2.
\]
That row sum is itself one summand in the nonnegative total sum \(h(Z)=\sum_{i'}\sum_{j'}\lVert z_{i'j'}\rVert^2\). Hence
\[
\lVert z_{ij}\rVert^2\le h(Z). \qquad \square
\]

<!-- lean: Formalism.REAL.hermitian_small_ball -->
**Theorem 7 (Compact bounded sign-preserving sets and unitary invariance).** For every \(n\) and every sign vector \(\varepsilon\), the following two assertions hold.

1. For every real \(R\), the set \(S_{\varepsilon,R}\) is compact.
2. For every \(A\in M_n(\mathbb C)\) and every \(L\in K_\varepsilon\),
\[
h(AL)=h(A)
\qquad\text{and}\qquad
h(LA)=h(A).
\]

*Proof.* First prove compactness. Fix \(R\). The condition \(B^\dagger J_\varepsilon B=J_\varepsilon\) defines the closed set \(U_\varepsilon\) by Lemma 5, and the condition \(h(B)\le R\) is closed because \(h\) is continuous by Lemma 2. Hence \(S_{\varepsilon,R}\) is closed.

For boundedness, let \(B\in S_{\varepsilon,R}\). Lemma 6 gives
\[
\lVert b_{ij}\rVert^2\le h(B)\le R
\]
for all \(i,j\). If \(R<0\), the set \(S_{\varepsilon,R}\) is empty. If \(R\ge 0\), then \(\lVert b_{ij}\rVert\le \sqrt R\) for all \(i,j\). Therefore \(S_{\varepsilon,R}\) is contained in the finite product of closed disks of radius \(\sqrt R\) in \(\mathbb C\). That finite product is compact, and a closed subset of a compact set is compact. Thus \(S_{\varepsilon,R}\) is compact.

Now prove the invariance identities. Let \(A\in M_n(\mathbb C)\) and \(L\in K_\varepsilon\). By definition of \(K_\varepsilon\), the matrix \(L\) is unitary, so
\[
L L^\dagger=I_n
\qquad\text{and}\qquad
L^\dagger L=I_n.
\]
Using Lemma 1 and the reverse-order rule \((AL)^\dagger=L^\dagger A^\dagger\),
\[
h(AL)
=\operatorname{Re}\operatorname{tr}\bigl((AL)^\dagger(AL)\bigr)
=\operatorname{Re}\operatorname{tr}(L^\dagger A^\dagger A L).
\]
By the trace identity \(\operatorname{tr}(XY)=\operatorname{tr}(YX)\),
\[
\operatorname{tr}(L^\dagger A^\dagger A L)
=\operatorname{tr}(A^\dagger A L L^\dagger)
=\operatorname{tr}(A^\dagger A),
\]
because \(L L^\dagger=I_n\). Hence \(h(AL)=h(A)\).

Similarly, since \((LA)^\dagger=A^\dagger L^\dagger\),
\[
h(LA)
=\operatorname{Re}\operatorname{tr}\bigl((LA)^\dagger(LA)\bigr)
=\operatorname{Re}\operatorname{tr}(A^\dagger L^\dagger L A)
=\operatorname{Re}\operatorname{tr}(A^\dagger A)
=h(A),
\]
using \(L^\dagger L=I_n\). This proves both identities and completes the theorem. \(\square\)
