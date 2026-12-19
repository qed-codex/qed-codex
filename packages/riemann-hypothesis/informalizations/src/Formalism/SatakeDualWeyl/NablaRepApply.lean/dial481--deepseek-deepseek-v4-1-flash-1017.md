---
module: "src/Formalism/SatakeDualWeyl/NablaRepApply.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module constructs several natural linear representations of the general linear group of a finite free module over a commutative ring, and it proves that two of them act by the explicitly defined standard and tensor actions. The central representation-theoretic idea is to package the usual matrix action, its tensor-power extension, and polynomial substitution into group representations; the same polynomial action is then restricted to two distinguished subspaces, the homogeneous polynomials of fixed degree and a Weyl-type span of monomials. The main structural result is a group isomorphism identifying a unitary subgroup defined by a matrix equation with its rational-points subgroup after extension of scalars.

Throughout, let \(O\) be a commutative ring and let \(n\) be a finite index set. Write \(O^n\) for the free \(O\)-module of functions \(n\to O\), viewed as column vectors, and write \(\mathrm{GL}_n(O)\) for the group of invertible \(n\times n\) matrices over \(O\). An \(O\)-linear representation of a group on an \(O\)-module is a multiplicative action by \(O\)-linear endomorphisms. For \(a\in \mathrm{GL}_n(O)\), let \(S_a:O^n\to O^n\) be the standard linear action \(S_a(v)=av\).

<!-- lean: Formalism.UG.stdRep -->
**Definition 1 (Standard representation).** The standard representation of \(\mathrm{GL}_n(O)\) on \(O^n\) assigns to each \(a\in \mathrm{GL}_n(O)\) the linear map \(S_a\). The usual identity and multiplicativity laws for matrix-vector multiplication make this a representation.

For \(k\ge 0\), let \(T^k(O^n)\) denote the \(k\)-fold tensor power of \(O^n\) over \(O\). For \(b\in \mathrm{GL}_n(O)\), let \(T^k_b\) be the linear map induced on \(T^k(O^n)\) by applying \(S_b\) to every tensor factor; on a simple tensor it sends \(v_1\otimes\cdots\otimes v_k\) to \(S_b(v_1)\otimes\cdots\otimes S_b(v_k)\).

<!-- lean: Formalism.UG.tensRep -->
**Definition 2 (Tensor-power representation).** The \(k\)-th tensor-power representation of \(\mathrm{GL}_n(O)\) on \(T^k(O^n)\) assigns to each \(b\in \mathrm{GL}_n(O)\) the linear map \(T^k_b\). It is a representation because the standard action is multiplicative.

Next, write \(O[x_i]_{i\in n}\) for the polynomial ring in variables indexed by \(n\). For a matrix \(M=(M_{ij})\in M_n(O)\), let \(L_M\) be the \(O\)-algebra endomorphism determined by
\[
L_M(x_i)=\sum_{j\in n} M_{ij}x_j .
\]
Equivalently, \(L_M\) is the substitution sending each variable to the corresponding linear form. If \(c\in \mathrm{GL}_n(O)\), define \(P_c=L_{c^{-1}}\). Then \(P_{c_1c_2}=P_{c_1}\circ P_{c_2}\), because \(L_A\circ L_B=L_{BA}\) and the inverse reverses the order of multiplication.

<!-- lean: Formalism.UG.polyRep -->
**Definition 3 (Polynomial representation).** The polynomial representation of \(\mathrm{GL}_n(O)\) on \(O[x_i]_{i\in n}\) assigns to each \(c\in \mathrm{GL}_n(O)\) the underlying \(O\)-linear map of the algebra endomorphism \(P_c=L_{c^{-1}}\). Thus \(c\) acts by substituting \(x_i\mapsto \sum_j (c^{-1})_{ij}x_j\).

Let \(H_k\subset O[x_i]_{i\in n}\) be the \(O\)-submodule of homogeneous polynomials of total degree \(k\). For \(d\in \mathrm{GL}_n(O)\), the substitution \(P_d\) sends homogeneous polynomials of degree \(k\) to homogeneous polynomials of degree \(k\), since it replaces each variable by a linear form. Hence \(P_d\) restricts to a linear endomorphism of \(H_k\).

<!-- lean: Formalism.UG.nablaRep -->
**Definition 4 (Homogeneous polynomial representation).** The degree-\(k\) homogeneous polynomial representation of \(\mathrm{GL}_n(O)\) on \(H_k\) assigns to each \(d\in \mathrm{GL}_n(O)\) the restriction of \(P_d\) to \(H_k\). The identity and multiplicativity laws are inherited from the polynomial representation.

A multi-index is a function \(\alpha:n\to\mathbb N\), written with entries \(\alpha_i\). Its total degree is \(|\alpha|=\sum_i\alpha_i\), and its multinomial coefficient is
\[
m(\alpha)=\frac{|\alpha|!}{\prod_i \alpha_i!}.
\]
For such an \(\alpha\), write \(x^\alpha=\prod_i x_i^{\alpha_i}\), and let \(m(\alpha)x^\alpha\) denote the corresponding monomial with coefficient \(m(\alpha)\). Let \(W_k\subset O[x_i]_{i\in n}\) be the \(O\)-linear span of all monomials \(m(\alpha)x^\alpha\) with \(|\alpha|=k\). The polynomial substitution \(P_w\), for \(w\in \mathrm{GL}_n(O)\), preserves this span; this is the stability used in the next definition.

<!-- lean: Formalism.UG.weylRep -->
**Definition 5 (Weyl-span representation).** The degree-\(k\) Weyl-span representation of \(\mathrm{GL}_n(O)\) on \(W_k\) assigns to each \(w\in \mathrm{GL}_n(O)\) the restriction of \(P_w\) to \(W_k\). It is a representation by restriction of the polynomial representation.

We now pass to the extension-of-scalars construction. Let \(F\) be a field, let \(E\) be a commutative \(F\)-algebra, and let \(m\) be a finite index set. Fix an \(F\)-algebra endomorphism \(\sigma:E\to E\) and a matrix \(J\in M_m(E)\). For a matrix \(M=(M_{ij})\) over \(E\), let \(\tau_\sigma(M)\) be the transpose of the matrix obtained by applying \(\sigma\) entrywise to \(M\); thus \(\tau_\sigma(M)_{ij}=\sigma(M_{ji})\). For \(u\in \mathrm{GL}_m(E)\), define the subgroup
\[
U_{\sigma,J}=\left\{u\in \mathrm{GL}_m(E)\ \middle|\ \bigl(\tau_\sigma(u)\,J\bigr)u=J\right\}.
\]
Equivalently, \(U_{\sigma,J}\) consists of invertible matrices \(u\) satisfying \(\bigl((\sigma(u_{ij}))^{\mathsf T}J\bigr)u=J\).

Let \(R\) be a commutative \(F\)-algebra. Let \(\iota_R:E\to E\otimes_F R\) be the ring homomorphism \(e\mapsto e\otimes 1\). For any ring homomorphism \(\phi:A\to B\), let \(\Phi_\phi:\mathrm{GL}_m(A)\to\mathrm{GL}_m(B)\) be the entrywise extension, sending a matrix \((a_{ij})\) to \((\phi(a_{ij}))\). Define the rational-points subgroup
\[
\mathrm{RatPts}_{\sigma,J}(R)=\Phi_{\iota_R}(U_{\sigma,J})\subseteq \mathrm{GL}_m(E\otimes_F R).
\]
Thus it is the image of \(U_{\sigma,J}\) under entrywise extension along \(E\to E\otimes_F R\).

<!-- lean: Formalism.UG.ratEquiv -->
**Theorem 6 (Rational-points isomorphism).** Let \(F\) be a field, let \(E\) be a commutative \(F\)-algebra, let \(m\) be finite, let \(\sigma:E\to E\) be an \(F\)-algebra endomorphism, let \(J\in M_m(E)\), and let \(R\) be a nontrivial commutative \(F\)-algebra. Then entrywise extension along \(\iota_R:E\to E\otimes_F R\) restricts to a group isomorphism
\[
U_{\sigma,J}\;\cong\;\mathrm{RatPts}_{\sigma,J}(R).
\]
The proof uses that \(\iota_R\) is injective, hence that the induced map on invertible matrices is injective, so \(U_{\sigma,J}\) maps isomorphically onto its image. The nontriviality of \(R\) and the field structure on \(F\) are exactly what ensure this injectivity.

Finally, the module records that the tensor and polynomial representations act by the concrete actions used to define them.

<!-- lean: Formalism.UG.tensRep_apply -->
**Proposition 7 (Tensor representation acts by the tensor action).** For every \(k\ge 0\) and every \(b\in\mathrm{GL}_n(O)\), the linear map assigned by the \(k\)-th tensor-power representation at \(b\) is exactly the tensor action \(T^k_b\). In other words, the representation map is definitionally the map induced on the \(k\)-fold tensor power by applying the standard action in each factor.

<!-- lean: Formalism.UG.polyRep_apply -->
**Proposition 8 (Polynomial representation acts by polynomial substitution).** For every \(c\in\mathrm{GL}_n(O)\), the linear map assigned by the polynomial representation at \(c\) is exactly the underlying linear map of the algebra endomorphism \(P_c=L_{c^{-1}}\). Thus the representation acts by the inverse linear substitution \(x_i\mapsto\sum_j(c^{-1})_{ij}x_j\).
