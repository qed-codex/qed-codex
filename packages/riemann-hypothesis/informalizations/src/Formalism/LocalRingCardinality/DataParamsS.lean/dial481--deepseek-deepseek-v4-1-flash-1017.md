---
module: "src/Formalism/LocalRingCardinality/DataParamsS.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We define two real-valued kernels on words for a fixed arithmetic datum \(D\) and a size datum \(\mathcal L\) over \(D\). Both kernels depend only on \(D\) and are independent of \(\mathcal L\): the first is a two-word squared Hilbert–Schmidt kernel, and the second is a one-word diagonal kernel obtained by projecting onto the ramified subspace, applying the difference of the diagonal normalized comparison operator \(K_D(u,u)\) and the identity, projecting again, and taking the squared Hilbert–Schmidt norm.

Let \(D\) be an arithmetic datum, and let \(\mathcal L\) be a size datum for \(D\). Denote by \(\mathrm{Word}(D)\) the finite set of words of \(D\). For each word \(u \in \mathrm{Word}(D)\), the spectral datum of \(D\) provides:
- a finite-dimensional complex inner-product space \(C_u\);
- a continuous complex-linear comparison map \(P_u : C_u \to \mathfrak H\) into the ambient complex Hilbert space \(\mathfrak H\);
- two positive real volume factors \(v_N(u)\) and \(v_H(u)\).

Let \(k \in \mathbb N\) be the rank parameter of \(D\) and \(\mathcal T\) its finite index set. From the Harish-Chandra parameters \((u_\tau)_{\tau\in\mathcal T}\) (with each \(u_\tau \in \mathbb R^k\)) of \(u\) in \(D\), one also defines the nonnegative integer dimension factor \(d_\Pi(u) = \prod_{\tau\in\mathcal T} \mathrm{dimPiU}(k, u_\tau)\), where \(\mathrm{dimPiU}(k, u_\tau)\) is the infimum of dimensions of nontrivial finite-dimensional unitary representations of \(U(k)\) of type \(u_\tau\) (interpreted as \(0\) if the set is empty).

Put
\[
c(u) = \frac{v_N(u)v_H(u)}{d_\Pi(u)}.
\]
For words \(u, u' \in \mathrm{Word}(D)\), define the normalized comparison operator
\[
K_D(u, u') = (c(u)c(u'))^{-1/2}\, P_u^* \circ P_{u'} : C_{u'} \to C_u,
\]
where \(P_u^* : \mathfrak H \to C_u\) is the Hilbert-space adjoint of \(P_u\).

For a finite-dimensional complex inner-product space \(X\), a complex inner-product space \(Y\), and a continuous complex-linear map \(A : X \to Y\), write
\[
\mathcal{HS}(A) = \Re \sum_{i=1}^{m} \langle A e_i, A e_i \rangle,
\]
where \((e_i)_{i=1}^{m}\) is an orthonormal basis of \(X\); this is the squared Hilbert–Schmidt norm of \(A\).

To define the ramified subspace for a word \(u\), recall that the column datum of \(u\) supplies a finite-dimensional complex subspace \(M_u\) of the level-\(0\) function space \(\mathrm{cls}_0(u) \to Y_0(u) \to \mathbb C\), together with a family of finite fields \(F_v\) and representations \(\rho_{T,v}\) of \(F_v^\times\) on that function space stabilizing \(M_u\), and the arithmetic datum \(D\) gives a complex-linear isomorphism \(\Phi_u : C_u \xrightarrow{\sim} M_u\). Inside the function space, let \(M_{\mathrm{ram}}(u)\) be the intersection of \(M_u\) with the kernels of the averaging operators
\[
N_v = \sum_{c \in F_v^\times} \rho_{T,v}(c)
\]
over all indices \(v\) of the column datum of \(u\). Let \(R_D(u) = \Phi_u^{-1}\bigl(M_{\mathrm{ram}}(u)\bigr) \subseteq C_u\), and let \(\Pi_D(u) : C_u \to C_u\) be the orthogonal projection of \(C_u\) onto \(R_D(u)\).

<!-- lean: Formalism.BasicNotions.SizeData₂.hsSq -->
**Definition 1 (Two-word squared Hilbert–Schmidt kernel).** For an arithmetic datum \(D\), a size datum \(\mathcal L\) for \(D\), and words \(u, u' \in \mathrm{Word}(D)\), define
\[
\mathrm{hsSq}_D(u, u') = \mathcal{HS}\bigl(K_D(u, u')\bigr),
\]
the squared Hilbert–Schmidt norm of the normalized comparison operator \(K_D(u, u') : C_{u'} \to C_u\). The parameter \(\mathcal L\) does not appear in the formula.

<!-- lean: Formalism.BasicNotions.SizeData₂.hsDiag -->
**Definition 2 (Diagonal projected squared Hilbert–Schmidt kernel).** For an arithmetic datum \(D\), a size datum \(\mathcal L\) for \(D\), and a word \(u \in \mathrm{Word}(D)\), define
\[
\mathrm{hsDiag}_D(u)
=
\mathcal{HS}\!\left(
\Pi_D(u) \circ \bigl(K_D(u, u) - \operatorname{id}_{C_u}\bigr) \circ \Pi_D(u)
\right).
\]
Thus, starting from a vector in \(C_u\), one applies the orthogonal projection \(\Pi_D(u)\), then \(K_D(u, u) - \operatorname{id}_{C_u}\), then \(\Pi_D(u)\) once more, and finally takes the squared Hilbert–Schmidt norm. The parameter \(\mathcal L\) does not appear in the formula.
