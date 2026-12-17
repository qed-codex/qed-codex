---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/CovolEqGram.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

**Overview.** The module proves the covolume formula for a discrete integral submodule \(L\) of a finite-dimensional real inner-product space \(E\): for any finite \(\mathbb Z\)-basis \(b_i\) of \(L\), the covolume of \(L\) equals the square root of the determinant of the Gram matrix of the vectors \(b_i\) in \(E\). The central mechanism is that changing from one integral basis to another changes the Gram matrix by congruence by an integer matrix whose determinant is a unit, hence \(\pm1\); therefore the determinant of the Gram matrix is basis-independent. The module establishes this in two auxiliary results: a general transformation formula for Gram matrices under linear changes of vectors, and the invariance of the Gram determinant under change of integral basis. The main theorem is the universal covolume formula.

**Notation.** For a finite index set \(I\) and vectors \(x_i\) in a real inner-product space, write
\[
G(x)_{i,j}=\langle x_i,x_j\rangle
\]
for the Gram matrix. For a matrix \(P=(p_{i,j})\), let \(P^{\mathsf T}\) denote its transpose.

**Lemma 1 (Gram matrix under a linear change of vectors).** Let \(E\) be a real inner-product space. Let \(I\) be a finite index set, let \(J\) be any index set, let \(v_i\in E\) for \(i\in I\), and let \(p_{i,j}\in\mathbb R\) for \(i\in I\), \(j\in J\). Define
\[
w_j=\sum_{i\in I} p_{i,j}v_i.
\]
Then
\[
G(w)=P^{\mathsf T}G(v)P,
\]
where \(P=(p_{i,j})\) has rows indexed by \(I\) and columns indexed by \(J\).

*Proof.* For \(j,k\in J\), bilinearity of the real inner product and finite summation give
\[
\langle w_j,w_k\rangle
=
\left\langle \sum_{i\in I}p_{i,j}v_i,\sum_{\ell\in I}p_{\ell,k}v_\ell\right\rangle
=
\sum_{i,\ell\in I} p_{i,j}p_{\ell,k}\langle v_i,v_\ell\rangle.
\]
The right-hand side is exactly the \((j,k)\)-entry of \(P^{\mathsf T}G(v)P\).

**Theorem 2 (basis independence of the Gram determinant).** Let \(L\) be a \(\mathbb Z\)-submodule of a real inner-product space \(E\). Let \(b_i\), \(i\in I\), and \(c_k\), \(k\in K\), be finite \(\mathbb Z\)-bases of \(L\). Then
\[
\det G((b_i))=\det G((c_k)),
\]
where each basis element is regarded as a vector in \(E\).

*Proof.* Since \(b\) and \(c\) are bases of the same finite free \(\mathbb Z\)-module \(L\), there is a bijection between their index sets. Reindex \(c\) to the index set \(I\), writing \(c'_i=c_{e^{-1}(i)}\) for a bijection \(e:I\to K\). A simultaneous permutation of rows and columns of a matrix does not change its determinant, so \(\det G(c')=\det G(c)\).

Let \(M=(m_{k i})\) be the integer transition matrix expressing the basis \(b\) in the basis \(c'\):
\[
b_i=\sum_{k\in I} m_{k i}c'_k.
\]
The inverse change-of-basis matrix also has integer entries, because both bases are \(\mathbb Z\)-bases of \(L\). Hence \(M\) is invertible over \(\mathbb Z\), so \(\det M\) is a unit in \(\mathbb Z\), i.e. \(\det M=\pm1\).

Regard the integer entries of \(M\) as real scalars; this is compatible with the inclusion \(L\subset E\). Applying Lemma 1 with \(v=c'\) and \(P=M\) gives
\[
G(b)=M^{\mathsf T}G(c')M.
\]
Taking determinants and using \(\det M=\pm1\),
\[
\det G(b)=\det(M)^2\det G(c')=\det G(c')=\det G(c).
\]
Thus the determinant of the Gram matrix is independent of the chosen integral basis.

**Theorem 3 (covolume equals Gram determinant).** Let \(E\) be a finite-dimensional real inner-product space. Let \(L\subset E\) be a \(\mathbb Z\)-submodule whose topology is discrete. Let \(I\) be a finite index set, and let \(b_i\), \(i\in I\), be a \(\mathbb Z\)-basis of \(L\). Then
\[
\operatorname{covol}(L)=\sqrt{\det G((b_i))},
\]
where `covol L` is defined to be \(\sqrt{\det G((e_j))}\) for a chosen finite \(\mathbb Z\)-basis \((e_j)\) of \(L\) when \(L\) is discrete, and \(0\) otherwise.

*Proof.* Unfolding the definition of `covol` and using the discreteness hypothesis selects the branch of the definition in which the covolume is computed from a standard finite \(\mathbb Z\)-basis of \(L\). The finite-dimensionality of \(E\) provides the finite-dimensional lattice setting in which this standard basis is available. By Theorem 2, the determinant of the Gram matrix of that standard basis equals the determinant of the Gram matrix of the given basis \(b\). Taking square roots gives the claimed equality. Since the chosen basis \(b\) was arbitrary, the right-hand side is independent of the choice of integral basis.

In summary, the module proves that the Gram determinant of an integral basis of a discrete submodule is an invariant of the submodule, and that its square root recovers the covolume.
