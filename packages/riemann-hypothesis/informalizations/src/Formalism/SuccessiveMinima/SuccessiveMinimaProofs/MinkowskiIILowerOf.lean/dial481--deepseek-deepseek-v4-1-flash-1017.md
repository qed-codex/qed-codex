---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/MinkowskiIILowerOf.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes two independent facts. The main theorem is a covolume comparison: for a discrete \(\mathbb Z\)-lattice \(L\) in a finite-dimensional real normed space \(E\), the covolume of \(L\) is at most the real volume of the parallelepiped of any real basis of \(E\) whose vectors all lie in \(L\). The central idea is to choose a \(\mathbb Z\)-basis of \(L\), express the given real basis in that lattice basis, and observe that the change-of-basis determinant is a nonzero integer; its reciprocal therefore has absolute value at most \(1\). The module also proves a purely convex-geometric lemma about linear combinations whose coefficients have total absolute size at most \(1\).

<!-- lean: Formalism.FN.LowerVolumeBound.cross_mem -->
**Lemma 1 (Convex combinations with coefficients of total absolute size at most one).** Let \(V\) be a real vector space, let \(K\subseteq V\) be convex, suppose that \(x\in K\) implies \(-x\in K\), and suppose that \(0\in K\). For a finite family \(w_i\in K\) and real numbers \(c_i\) satisfying
\[
\sum_i |c_i|\le 1,
\]
the linear combination \(\sum_i c_i w_i\) belongs to \(K\).

*Proof.* If \(s=\sum_i |c_i|=0\), then every \(c_i=0\), and the sum is \(0\in K\). Otherwise \(s>0\). Define \(p_i=w_i\) when \(c_i\ge 0\), and \(p_i=-w_i\) when \(c_i<0\). The symmetry hypothesis gives \(p_i\in K\) for every \(i\), and the identity \(c_i w_i=|c_i|p_i\) holds. The numbers \(|c_i|/s\) are nonnegative and sum to \(1\), so by convexity of \(K\),
\[
x=\sum_i \frac{|c_i|}{s}\,p_i\in K.
\]
Since \(0\le s\le 1\) and \(0\in K\), convexity also gives \(s x\in K\). Finally,
\[
s x=\sum_i c_i w_i,
\]
so the desired combination lies in \(K\). \(\square\)

For the next statement, write \(\operatorname{covol}(L,\mu)\) for the lattice covolume of \(L\) with respect to \(\mu\), and write
\[
\operatorname{par}(\mathrm{bv})=\left\{\sum_j t_j\,\mathrm{bv}_j : 0\le t_j\le 1\text{ for all }j\right\}
\]
for the closed parallelepiped determined by the basis \(\mathrm{bv}\). Also let \(\mu_{\mathbb R}\) denote the real-valued measure associated with \(\mu\).

<!-- lean: Formalism.FN.LowerVolumeBound.covol_le -->
**Theorem 2 (Covolume is bounded by the volume of a lattice-point basis parallelepiped).** Let \(E\) be a finite-dimensional real normed vector space equipped with its Borel measurable structure, and let \(\mu\) be an additive Haar measure on \(E\). Let \(L\le E\) be a discrete full \(\mathbb Z\)-lattice in \(E\) (that is, a \(\mathbb Z\)-submodule that is discrete in its subspace topology and satisfies \(\operatorname{span}_{\mathbb R}(L)=E\)). Let \(\mathrm{bv}\) be a real basis of \(E\) indexed by \(1,\dots,\dim_{\mathbb R}E\), and assume that every basis vector \(\mathrm{bv}_j\) lies in \(L\). Then
\[
\operatorname{covol}(L,\mu)\le
\mu_{\mathbb R}\bigl(\operatorname{par}(\mathrm{bv})\bigr).
\]

*Proof.* Let \(d=\dim_{\mathbb R}E\). Since \(L\) is a discrete \(\mathbb Z\)-lattice, it has a \(\mathbb Z\)-basis whose cardinality is \(d\); reindex this basis as \(u_1,\dots,u_d\). Let \(b'\) be the real basis of \(E\) obtained from \(u_1,\dots,u_d\) under the inclusion \(L\subseteq E\).

Because each \(\mathrm{bv}_j\) lies in \(L\), it has integer coordinates in the \(\mathbb Z\)-basis \(u_1,\dots,u_d\):
\[
\mathrm{bv}_j=\sum_i m_{ij}u_i,\qquad m_{ij}\in\mathbb Z.
\]
The matrix \(M=(m_{ij})\) expresses the real basis \(\mathrm{bv}\) in the real basis \(b'\). Its determinant
\[
D=\det M
\]
is a nonzero integer: it is integral because all \(m_{ij}\) are integers, and it is nonzero because two real bases of the same finite-dimensional space are related by an invertible change-of-basis matrix. Hence \(|D|\ge 1\), so \(|1/D|\le 1\).

The standard covolume formula for a lattice basis gives
\[
\operatorname{covol}(L,\mu)
=
\left|\frac{1}{D}\right|\,
\mu_{\mathbb R}\bigl(\operatorname{par}(\mathrm{bv})\bigr).
\]
The real measure \(\mu_{\mathbb R}(\operatorname{par}(\mathrm{bv}))\) is nonnegative. Since \(|1/D|\le 1\), we obtain
\[
\operatorname{covol}(L,\mu)
\le
\mu_{\mathbb R}\bigl(\operatorname{par}(\mathrm{bv})\bigr).
\]
This proves the claim. \(\square\)
