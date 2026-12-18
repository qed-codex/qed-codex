---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/CovolEqCovolume.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves the equality of two covolumes for a full discrete lattice in a finite-dimensional real inner product space. The central idea is to compare both quantities with the absolute determinant of the change-of-basis matrix from an orthonormal basis of the ambient space to the real basis obtained by extending a \(\mathbb Z\)-basis of the lattice.

<!-- lean: Formalism.F.covol_eq_covolume' -->
**Theorem 1 (Equality of covolumes).** Let \(E\) be a finite-dimensional real inner product space, equipped with its norm topology, the Borel \(\sigma\)-algebra, and the Lebesgue volume normalized by the inner product. Let \(L\subset E\) be a \(\mathbb Z\)-submodule that is discrete in the subspace topology and is a full \(\mathbb Z\)-lattice in \(E\); thus a \(\mathbb Z\)-basis of \(L\), viewed in \(E\), is also an \(\mathbb R\)-basis of \(E\). Then
\[
\operatorname{covol}(L)=\operatorname{covolume}(L).
\]
Here \(\operatorname{covol}(L)\) is the Gram-determinant covolume: for a \(\mathbb Z\)-basis \(e_1,\ldots,e_n\) of \(L\), it is \(\sqrt{\det(\langle e_i,e_j\rangle)}\). The quantity \(\operatorname{covolume}(L)\) is the measure-theoretic covolume, the volume of a fundamental domain for the action of \(L\) on \(E\) by translations.

Proof. Choose a \(\mathbb Z\)-basis \(e_1,\ldots,e_n\) of \(L\). The full-lattice hypothesis gives \(n=\dim_{\mathbb R}E\), and the same vectors form an \(\mathbb R\)-basis of \(E\). Choose an orthonormal \(\mathbb R\)-basis \(u_1,\ldots,u_n\) of \(E\). Write
\[
e_j=\sum_{i=1}^n m_{ij}u_i \qquad (1\le j\le n),
\]
and let \(M=(m_{ij})\) be the corresponding change-of-basis matrix. This matrix is invertible because both families are bases.

Let \(G=(\langle e_i,e_j\rangle)\) be the Gram matrix of the lattice basis. Since \(u_1,\ldots,u_n\) is orthonormal, expanding the inner product using the displayed coordinates gives
\[
G=M^{T}M.
\]
Consequently,
\[
\det G=\det(M^{T}M)=(\det M)^2,
\]
and therefore
\[
\operatorname{covol}(L)=\sqrt{\det G}=|\det M|.
\]
The discreteness hypothesis is used here to be in the discrete branch of the definition of \(\operatorname{covol}(L)\); the real inner product and finite-dimensionality provide the orthonormal basis and the Gram matrix.

Now let
\[
P_e=\left\{\sum_{i=1}^n t_i e_i : 0\le t_i<1\right\},
\qquad
P_u=\left\{\sum_{i=1}^n t_i u_i : 0\le t_i<1\right\}.
\]
The set \(P_u\) is the half-open unit cube in orthonormal coordinates, so its volume is \(1\). The linear map sending \(u_i\) to \(e_i\) has matrix \(M\) in these coordinates. By the linear change-of-variables formula for Lebesgue measure, a real linear isomorphism multiplies volume by the absolute value of its determinant; applying this to \(P_u\) gives
\[
\operatorname{vol}(P_e)=|\det M|\operatorname{vol}(P_u)=|\det M|.
\]
Because \(e_1,\ldots,e_n\) is a \(\mathbb Z\)-basis of \(L\) and an \(\mathbb R\)-basis of \(E\), each vector of \(E\) has unique real coordinates in this basis, and reducing those coordinates modulo \(1\) produces a unique representative in \(P_e\); hence \(P_e\) is a fundamental domain for the translation action of \(L\) on \(E\). The measure-theoretic covolume is the finite volume of this fundamental domain, so
\[
\operatorname{covolume}(L)=\operatorname{vol}(P_e)=|\det M|.
\]
The Borel measurability and the normalization of volume by the inner product are used when assigning the volume \(1\) to \(P_u\) and measuring \(P_e\). Comparing the two computations gives \(\operatorname{covol}(L)=\operatorname{covolume}(L)\). \(\square\)
