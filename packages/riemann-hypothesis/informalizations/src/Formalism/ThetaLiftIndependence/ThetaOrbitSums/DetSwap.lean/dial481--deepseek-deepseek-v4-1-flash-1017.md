---
module: "src/Formalism/ThetaLiftIndependence/ThetaOrbitSums/DetSwap.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that a linear map \(T:E\to F\) between finite-dimensional inner product spaces over a field \(\mathbb{K}\) equal to \(\mathbb{R}\) or \(\mathbb{C}\) restricts to a linear isomorphism from \((\ker T)^\perp\) onto \((\ker T^*)^\perp\), where \(T^*\) is the adjoint of \(T\). The central idea is that \(T\) maps \((\ker T)^\perp\) into \((\ker T^*)^\perp\), is injective on that subspace, and is surjective there by a dimension count using rank-nullity and the equality of the ranks of \(T\) and \(T^*\).

Throughout, let \(\mathbb{K}\) be \(\mathbb{R}\) or \(\mathbb{C}\). Let \(E\) and \(F\) be finite-dimensional inner product spaces over \(\mathbb{K}\), and let \(T:E\to F\) be a linear map. The adjoint \(T^*:F\to E\) is the unique linear map satisfying
\[
\langle T x,y\rangle=\langle x,T^* y\rangle
\]
for all \(x\in E\) and \(y\in F\). For a subspace \(U\) of an inner product space, \(U^\perp\) denotes its orthogonal complement. Write \(\ker T\) for the kernel of \(T\) and \(\operatorname{im}T\) for its range.

<!-- lean: Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.mem_orth_ker_adjoint -->
**Lemma 1 (Action lands in the orthogonal complement of the adjoint kernel).** For every \(x\in E\), the vector \(T x\) lies in \((\ker T^*)^\perp\).

*Proof.* Let \(u\in \ker T^*\), so \(T^*u=0\). Using the defining identity of the adjoint,
\[
\langle T x,u\rangle=\langle x,T^*u\rangle=\langle x,0\rangle=0.
\]
Thus \(T x\) is orthogonal to every element of \(\ker T^*\), hence \(T x\in(\ker T^*)^\perp\). \(\square\)

<!-- lean: Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.restr -->
**Definition 2 (Restriction to the orthogonal complement of the kernel).** Define a linear map
\[
\rho_T:(\ker T)^\perp\longrightarrow(\ker T^*)^\perp
\]
by restricting \(T\): explicitly, for \(x\in(\ker T)^\perp\), \(\rho_T(x)\) is the vector \(T x\), viewed as an element of \((\ker T^*)^\perp\). This is well defined by Lemma 1, and it is linear because \(T\) is linear.

<!-- lean: Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.restr_apply -->
**Lemma 3 (Computation rule for the restricted map).** For every \(x\in(\ker T)^\perp\), the underlying vector of \(\rho_T(x)\) in \(F\) is exactly \(T x\).

*Proof.* This is immediate from the definition of \(\rho_T\): one first includes \(x\) into \(E\), then applies \(T\), then views the result inside \((\ker T^*)^\perp\). \(\square\)

<!-- lean: Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.restr_injective -->
**Lemma 4 (Injectivity of the restricted map).** The map \(\rho_T\) is injective.

*Proof.* Suppose \(\rho_T(x)=0\) for some \(x\in(\ker T)^\perp\). By Lemma 3, \(T x=0\), so \(x\in\ker T\). Since also \(x\in(\ker T)^\perp\), we have \(x\in\ker T\cap(\ker T)^\perp\). For any vector in a subspace and its orthogonal complement, the inner product with itself is zero, hence the vector is zero. Therefore \(x=0\), and \(\rho_T\) is injective. \(\square\)

<!-- lean: Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.finrank_orth_ker -->
**Lemma 5 (Dimension of the orthogonal complement of the kernel).** The dimension of \((\ker T)^\perp\) equals the dimension of \(\operatorname{im}T\):
\[
\dim_{\mathbb{K}}(\ker T)^\perp=\dim_{\mathbb{K}}\operatorname{im}T.
\]

*Proof.* Since \(E\) is finite-dimensional, the orthogonal decomposition \(E=\ker T\oplus(\ker T)^\perp\) gives
\[
\dim_{\mathbb{K}}E=\dim_{\mathbb{K}}\ker T+\dim_{\mathbb{K}}(\ker T)^\perp.
\]
Rank-nullity for \(T\) gives
\[
\dim_{\mathbb{K}}E=\dim_{\mathbb{K}}\ker T+\dim_{\mathbb{K}}\operatorname{im}T.
\]
Subtracting \(\dim_{\mathbb{K}}\ker T\) from both equations yields the claim. \(\square\)

<!-- lean: Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.finrank_eq -->
**Lemma 6 (Equality of the two orthogonal-complement dimensions).** The dimensions of \((\ker T)^\perp\) and \((\ker T^*)^\perp\) are equal:
\[
\dim_{\mathbb{K}}(\ker T)^\perp=\dim_{\mathbb{K}}(\ker T^*)^\perp.
\]

*Proof.* By Lemma 5 applied to \(T\),
\[
\dim_{\mathbb{K}}(\ker T)^\perp=\dim_{\mathbb{K}}\operatorname{im}T.
\]
By Lemma 5 applied to \(T^*:F\to E\),
\[
\dim_{\mathbb{K}}(\ker T^*)^\perp=\dim_{\mathbb{K}}\operatorname{im}T^*.
\]
The rank of the adjoint equals the rank of \(T\), so \(\dim_{\mathbb{K}}\operatorname{im}T^*=\dim_{\mathbb{K}}\operatorname{im}T\). Hence the two dimensions are equal. \(\square\)

<!-- lean: Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.equiv -->
**Definition 7 (Linear equivalence between the orthogonal complements).** Let
\[
\Phi_T:(\ker T)^\perp\longrightarrow(\ker T^*)^\perp
\]
be the linear equivalence obtained from \(\rho_T\). It is well defined because \(\rho_T\) is injective by Lemma 4, the two spaces have equal finite dimension by Lemma 6, and an injective linear map between finite-dimensional vector spaces of equal dimension is surjective. Thus \(\rho_T\) is bijective, and \(\Phi_T\) is the corresponding linear isomorphism.

<!-- lean: Formalism.ThetaLiftIndependence.DeterminantSwapLemmas.equiv_apply -->
**Lemma 8 (Computation rule for the linear equivalence).** For every \(x\in(\ker T)^\perp\), the underlying vector of \(\Phi_T(x)\) in \(F\) is exactly \(T x\).

*Proof.* The equivalence \(\Phi_T\) is the bijective map underlying \(\rho_T\). Therefore the underlying vector of \(\Phi_T(x)\) is the underlying vector of \(\rho_T(x)\), which equals \(T x\) by Lemma 3. \(\square\)
