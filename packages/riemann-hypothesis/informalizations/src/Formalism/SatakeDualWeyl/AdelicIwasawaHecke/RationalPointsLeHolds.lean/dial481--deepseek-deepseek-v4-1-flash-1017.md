---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/RationalPointsLeHolds.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

All rings below are commutative with identity, and ring homomorphisms preserve identity. The module proves three results: the naturality of a twisted matrix transpose under a commuting square of ring homomorphisms, the compatibility of base change with the matrix subgroups defined by that twisted transpose, and the containment of rational points in the comparison subgroup obtained after extending scalars by a tensor product. The central idea is that a commuting square of ring endomorphisms makes the twisted transpose natural with respect to entrywise base change; applying this to the canonical map from a commutative algebra into its tensor product with another algebra yields the subgroup containment.

We use the following notation. For a commutative ring \(C\), a ring endomorphism \(\tau:C\to C\), and a matrix \(X\) over \(C\), let \(\Theta_\tau(X)\) denote the transpose of the matrix obtained by applying \(\tau\) entrywise. Thus
\[
(\Theta_\tau(X))_{i,j}=\tau(X_{j,i}).
\]
For a commutative ring \(D\), a ring endomorphism \(\eta:D\to D\), a finite index set \(n\), and an \(n\times n\) matrix \(K\) over \(D\), define
\[
U_\eta(K)=\{g\in \operatorname{GL}_n(D): \Theta_\eta(g)K g=K\}.
\]
This is a subgroup of the general linear group \(\operatorname{GL}_n(D)\). For a ring homomorphism \(\rho:D\to D'\), let \(\beta_\rho:\operatorname{GL}_n(D)\to\operatorname{GL}_n(D')\) be the group homomorphism induced by applying \(\rho\) entrywise to matrices; it sends an invertible matrix to an invertible matrix because \(\rho\) preserves multiplication and identity.

Let \(F\) be a field, let \(E\) be a commutative \(F\)-algebra, and let \(R\) be a commutative \(F\)-algebra. Let
\[
\iota_R:E\to E\otimes_F R,\qquad \iota_R(e)=e\otimes 1
\]
be the canonical inclusion into the tensor product. For an \(F\)-algebra endomorphism \(\alpha:E\to E\), let
\[
\Sigma_{\alpha,R}:E\otimes_F R\to E\otimes_F R,\qquad
\Sigma_{\alpha,R}(e\otimes r)=\alpha(e)\otimes r
\]
be the induced endomorphism \(\alpha\otimes \operatorname{id}_R\). For an \(n\times n\) matrix \(J\) over \(E\), define the rational-points subgroup
\[
\operatorname{Rat}_\alpha(J,R)=\beta_{\iota_R}\bigl(U_\alpha(J)\bigr)\subseteq \operatorname{GL}_n(E\otimes_F R),
\]
and the comparison subgroup
\[
V_\alpha(J,R)=U_{\Sigma_{\alpha,R}}\bigl(\iota_R(J)\bigr)\subseteq \operatorname{GL}_n(E\otimes_F R),
\]
where \(\iota_R(J)\) is the entrywise image of \(J\).

<!-- lean: Formalism.UG.P.cT_map -->
**Theorem 1 (Naturality of the twisted transpose).** Let \(A\) and \(B\) be commutative rings, let \(\sigma:A\to A\) and \(\sigma':B\to B\) be ring endomorphisms, and let \(\phi:A\to B\) be a ring homomorphism such that
\[
\phi\circ\sigma=\sigma'\circ\phi.
\]
For any index sets \(m,p\) and any \(m\times p\) matrix \(M\) over \(A\),
\[
\Theta_{\sigma'}\bigl(\phi(M)\bigr)=\phi\bigl(\Theta_\sigma(M)\bigr),
\]
where \(\phi(M)\) is the entrywise image of \(M\).

*Proof.* For entries indexed by \(i\) and \(j\), the left-hand side equals
\[
\sigma'(\phi(M_{j,i}))=(\sigma'\circ\phi)(M_{j,i}),
\]
while the right-hand side equals
\[
\phi(\sigma(M_{j,i}))=(\phi\circ\sigma)(M_{j,i}).
\]
The commuting-square hypothesis \(\phi\circ\sigma=\sigma'\circ\phi\) makes these equal. \(\square\)

<!-- lean: Formalism.UG.P.base_change_mem_holds -->
**Theorem 2 (Base change preserves the defining relation).** Let \(C_0\) and \(D_0\) be commutative rings, let \(\tau_0:C_0\to C_0\) and \(\upsilon_0:D_0\to D_0\) be ring endomorphisms, and let \(\rho_0:C_0\to D_0\) be a ring homomorphism such that
\[
\rho_0\circ\tau_0=\upsilon_0\circ\rho_0.
\]
Let \(n\) be a finite index set, let \(K_0\) be an \(n\times n\) matrix over \(C_0\), and let \(g_0\in U_{\tau_0}(K_0)\). Then
\[
\beta_{\rho_0}(g_0)\in U_{\upsilon_0}\bigl(\rho_0(K_0)\bigr),
\]
where \(\rho_0(K_0)\) is the entrywise image of \(K_0\).

*Proof.* Since \(g_0\in U_{\tau_0}(K_0)\), its underlying matrix satisfies
\[
\Theta_{\tau_0}(g_0)K_0g_0=K_0.
\]
The base change \(\beta_{\rho_0}(g_0)\) is invertible, because \(\rho_0\) preserves multiplication and identity, so it lies in \(\operatorname{GL}_n(D_0)\). By Theorem 1 applied to the underlying matrix of \(g_0\),
\[
\Theta_{\upsilon_0}\bigl(\rho_0(g_0)\bigr)
=\rho_0\bigl(\Theta_{\tau_0}(g_0)\bigr).
\]
Because \(\rho_0\) is a ring homomorphism and \(n\) is finite, entrywise application of \(\rho_0\) preserves matrix multiplication, which is a finite sum of entrywise products. Hence
\[
\Theta_{\upsilon_0}\bigl(\beta_{\rho_0}(g_0)\bigr)\rho_0(K_0)\beta_{\rho_0}(g_0)
=
\rho_0\bigl(\Theta_{\tau_0}(g_0)K_0g_0\bigr)
=
\rho_0(K_0).
\]
Thus \(\beta_{\rho_0}(g_0)\) satisfies the defining relation for \(U_{\upsilon_0}(\rho_0(K_0))\). \(\square\)

<!-- lean: Formalism.UG.P.rational_points_le_holds -->
**Theorem 3 (Rational points are contained in the comparison subgroup).** Let \(F_0\) be a field, let \(E_0\) be a commutative \(F_0\)-algebra, let \(n\) be a finite index set, let \(\alpha_0:E_0\to E_0\) be an \(F_0\)-algebra endomorphism, let \(J_0\) be an \(n\times n\) matrix over \(E_0\), and let \(R_0\) be a commutative \(F_0\)-algebra. Then
\[
\operatorname{Rat}_{\alpha_0}(J_0,R_0)\le V_{\alpha_0}(J_0,R_0)
\]
as subgroups of \(\operatorname{GL}_n(E_0\otimes_{F_0}R_0)\).

*Proof.* Let \(x\in \operatorname{Rat}_{\alpha_0}(J_0,R_0)\). By definition of the rational-points subgroup as an image, there exists \(g_0\in U_{\alpha_0}(J_0)\) such that
\[
x=\beta_{\iota_{R_0}}(g_0).
\]
We verify the commuting-square hypothesis needed for Theorem 2:
\[
\iota_{R_0}\circ\alpha_0
=
\Sigma_{\alpha_0,R_0}\circ\iota_{R_0}.
\]
Indeed, for \(e\in E_0\), both sides send \(e\) to \(\alpha_0(e)\otimes 1\).

Now apply Theorem 2 with \(C_0=E_0\), \(D_0=E_0\otimes_{F_0}R_0\), \(\tau_0=\alpha_0\), \(\upsilon_0=\Sigma_{\alpha_0,R_0}\), \(\rho_0=\iota_{R_0}\), and \(K_0=J_0\). The finite index set is \(n\), and the required commuting relation is exactly the one just checked. Theorem 2 gives
\[
\beta_{\iota_{R_0}}(g_0)\in
U_{\Sigma_{\alpha_0,R_0}}\bigl(\iota_{R_0}(J_0)\bigr)
=
V_{\alpha_0}(J_0,R_0).
\]
Since \(x=\beta_{\iota_{R_0}}(g_0)\), it follows that \(x\in V_{\alpha_0}(J_0,R_0)\). Therefore \(\operatorname{Rat}_{\alpha_0}(J_0,R_0)\le V_{\alpha_0}(J_0,R_0)\). \(\square\)
