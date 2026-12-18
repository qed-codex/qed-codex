---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Transport.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main results are a transport law for a twisted transpose, the induced transport of unitary congruence subgroups, an explicit group isomorphism between such subgroups under a ring equivalence, and a split-point specialization of that isomorphism. The central idea is that an intertwining condition between ring endomorphisms makes entrywise application of a ring homomorphism commute with the twisted transpose, hence with the matrix congruence defining the unitary subgroup.

Let \(A\) and \(B\) be commutative rings. For a ring endomorphism \(\sigma:A\to A\) and a matrix \(M=(M_{ji})\) of size \(m\times p\) over \(A\), define \(\tau_\sigma(M)\) to be the \(p\times m\) matrix whose \((i,j)\)-entry is \(\sigma(M_{ji})\); thus \(\tau_\sigma(M)\) is the transpose of the entrywise image of \(M\) under \(\sigma\). For a square \(n\times n\) matrix \(J\) over \(A\), let
\[
U_\sigma(J)=\{g\in \mathrm{GL}_n(A): \tau_\sigma(g)\,J\,g=J\},
\]
where \(g\) is identified with its matrix; this is a subgroup of \(\mathrm{GL}_n(A)\). For a ring homomorphism \(\varphi:A\to B\), let \(\beta_\varphi:\mathrm{GL}_n(A)\to\mathrm{GL}_n(B)\) be entrywise application of \(\varphi\) to matrices; it is a group homomorphism.

<!-- lean: Formalism.UG.P.transport_cT_map -->
**Lemma 1 (Compatibility of twisted transpose with a ring homomorphism).** Let \(\sigma:A\to A\) and \(\sigma':B\to B\) be ring endomorphisms, and let \(\varphi:A\to B\) be a ring homomorphism satisfying
\[
\varphi(\sigma(a))=\sigma'(\varphi(a))\qquad(a\in A).
\]
Then for every \(m\times p\) matrix \(M\) over \(A\),
\[
\tau_{\sigma'}(\varphi(M))=\varphi(\tau_\sigma(M)),
\]
where \(\varphi\) is applied entrywise. Indeed, the \((i,j)\)-entries of the two sides are \(\sigma'(\varphi(M_{ji}))\) and \(\varphi(\sigma(M_{ji}))\), which are equal by the displayed intertwining condition.

<!-- lean: Formalism.UG.P.transport_bc_mem -->
**Lemma 2 (Transport of the unitary congruence subgroup).** With the same data and the same intertwining condition, let \(n\) be a finite index set, let \(J\) be an \(n\times n\) matrix over \(A\), and let \(g\in U_\sigma(J)\). Then
\[
\beta_\varphi(g)\in U_{\sigma'}(\varphi(J)),
\]
where \(\varphi(J)\) is the entrywise image of \(J\). Indeed, \(g\) satisfies \(\tau_\sigma(g)Jg=J\). Applying \(\varphi\) entrywise to this matrix identity and using Lemma 1 together with multiplicativity of entrywise matrix maps gives
\[
\tau_{\sigma'}(\varphi(g))\,\varphi(J)\,\varphi(g)
=\varphi(\tau_\sigma(g)Jg)
=\varphi(J),
\]
which is precisely the defining congruence for \(\beta_\varphi(g)\in U_{\sigma'}(\varphi(J))\).

<!-- lean: Formalism.UG.P.transport_symm_comp -->
**Lemma 3 (Inverse compatibility).** Suppose \(\varphi:A\to B\) is a ring equivalence and the intertwining condition \(\varphi(\sigma(a))=\sigma'(\varphi(a))\) holds for all \(a\in A\). Then
\[
\varphi^{-1}(\sigma'(b))=\sigma(\varphi^{-1}(b))\qquad(b\in B),
\]
equivalently \(\varphi^{-1}\circ\sigma'=\sigma\circ\varphi^{-1}\). Indeed, applying the intertwining condition to \(\varphi^{-1}(b)\) gives
\[
\varphi(\sigma(\varphi^{-1}(b)))=\sigma'(\varphi(\varphi^{-1}(b)))=\sigma'(b),
\]
and applying the bijection \(\varphi^{-1}\) yields the claim.

<!-- lean: Formalism.UG.P.unitary_group_transport -->
**Theorem 4 (Transport isomorphism of unitary subgroups).** Let \(A\) and \(B\) be commutative rings, let \(n\) be a finite index set, let \(\sigma:A\to A\) and \(\sigma':B\to B\) be ring endomorphisms, and let \(\varphi:A\to B\) be a ring equivalence satisfying \(\varphi(\sigma(a))=\sigma'(\varphi(a))\) for all \(a\in A\). Then for every \(n\times n\) matrix \(J\) over \(A\), there is a group isomorphism
\[
\Phi_\varphi:U_\sigma(J)\longrightarrow U_{\sigma'}(\varphi(J))
\]
such that, for every \(g\in U_\sigma(J)\), the underlying matrix of \(\Phi_\varphi(g)\) is \(\beta_\varphi(g)\).

The forward map is defined by \(g\mapsto \beta_\varphi(g)\), which lands in \(U_{\sigma'}(\varphi(J))\) by Lemma 2. The inverse map is defined by \(u\mapsto \beta_{\varphi^{-1}}(u)\). Lemma 3 gives the intertwining condition for \(\varphi^{-1}\), so Lemma 2 applied with the roles of \(\sigma\) and \(\sigma'\) reversed shows that \(\beta_{\varphi^{-1}}\) sends \(U_{\sigma'}(\varphi(J))\) into \(U_\sigma(\varphi^{-1}(\varphi(J)))=U_\sigma(J)\). The two maps are mutually inverse because \(\varphi^{-1}\circ\varphi\) and \(\varphi\circ\varphi^{-1}\) are the identity, and they are multiplicative because entrywise application of a ring homomorphism preserves matrix multiplication.

Now let \(F\) be a field, let \(E\) and \(R\) be commutative \(F\)-algebras, and let \(\alpha:E\to E\) be an \(F\)-algebra endomorphism. Let
\[
\mathrm{inc}_E:E\longrightarrow E\otimes_F R,\qquad e\mapsto e\otimes 1,
\]
and let
\[
\Sigma_R(\alpha)=\alpha\otimes \mathrm{id}_R:E\otimes_F R\longrightarrow E\otimes_F R.
\]
Let \(s_R:R\times R\to R\times R\) be the coordinate swap \(s_R(r,s)=(s,r)\). For an \(N\times N\) matrix \(K\) over \(E\), define the point subgroup
\[
P_\alpha(K;R)=U_{\Sigma_R(\alpha)}(\mathrm{inc}_E(K))
\]
inside \(\mathrm{GL}_N(E\otimes_F R)\), where \(\mathrm{inc}_E(K)\) is the entrywise image of \(K\).

<!-- lean: Formalism.UG.P.split_group_points -->
**Theorem 5 (Split points under a product decomposition).** Let \(F\) be a field, let \(E\) and \(R\) be commutative \(F\)-algebras, let \(N\) be a finite index set, let \(\alpha:E\to E\) be an \(F\)-algebra endomorphism, and let \(K\) be an \(N\times N\) matrix over \(E\). Let
\[
\psi:E\otimes_F R\longrightarrow R\times R
\]
be a ring equivalence satisfying
\[
\psi(\Sigma_R(\alpha)(x))=s_R(\psi(x))\qquad(x\in E\otimes_F R).
\]
Then there is a group isomorphism
\[
\Psi_\psi:P_\alpha(K;R)\longrightarrow U_{s_R}(\psi(\mathrm{inc}_E(K)))
\]
such that, for every \(g\in P_\alpha(K;R)\), the underlying matrix of \(\Psi_\psi(g)\) is \(\beta_\psi(g)\).

Indeed, this is Theorem 4 applied to the commutative rings \(E\otimes_F R\) and \(R\times R\), the endomorphisms \(\Sigma_R(\alpha)\) and \(s_R\), the ring equivalence \(\psi\), and the matrix \(\mathrm{inc}_E(K)\). The displayed intertwining condition is exactly the hypothesis required by Theorem 4, and the domain is \(P_\alpha(K;R)\) by definition.
