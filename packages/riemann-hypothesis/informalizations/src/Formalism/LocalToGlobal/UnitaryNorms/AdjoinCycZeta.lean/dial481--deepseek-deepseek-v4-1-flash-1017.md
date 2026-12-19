---
module: "src/Formalism/LocalToGlobal/UnitaryNorms/AdjoinCycZeta.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Throughout, fix a host datum. It provides a number field \(E\) that is finite Galois over \(\mathbb Q\), with Galois group \(G_E\), and an isomorphism \(\gamma:G_E\to\Gamma\) onto the abelian host group \(\Gamma\), a product of two copies of \(\{\pm1\}\) with the multiplicative group of an additive commutative group. It also provides natural-number parameters \(q\) and \(d\), a positive integer \(Q_S\) coprime to \(qd\) and divisible by \(2^{e+2}\) (where \(e\ge 2\) is the level parameter of the frame), an element \(\alpha\in E\) with \(\alpha^2=-d\), the conductor parameter \(N=Q_S q d\), the cyclotomic field \(C_N\) of \(N\)-th roots of unity with a chosen primitive root \(\zeta\), a \(\mathbb Q\)-embedding \(\iota:E\to C_N\), and a homomorphism \(\rho:(\mathbb Z/N\mathbb Z)^\times\to\Gamma\). Write \(\sigma_g=\gamma^{-1}(g)\) for \(g\in\Gamma\). The host data satisfy the compatibility \(\sigma(\alpha)=\varepsilon(\gamma(\sigma))\alpha\) for all \(\sigma\in G_E\), where \(\varepsilon(h)\) is the second coordinate of the first component of \(h\in\Gamma\), and the cyclotomic compatibility: if \(\tau\) is an automorphism of \(C_N\) with \(\tau(\zeta)=\zeta^u\) for a unit \(u\) modulo \(N\), then \(\iota(\sigma_{\rho(u)}x)=\tau(\iota x)\) for all \(x\in E\).

The central object is the conjugate-compositum field \(L\): the compositum in \(\overline{\mathbb Q}\) of all conjugates of \(E\). The main results show that all embeddings of \(E\) have the same range \(L\), that \(E\) is isomorphic to \(L\), that \(L\) is finite and normal over \(\mathbb Q\), and that the Artin map describes the Galois action on \(L\) through the cyclotomic character. The central idea is that any two embeddings of the finite Galois field \(E\) differ by an automorphism of \(E\), so the compositum of conjugates is canonically isomorphic to \(E\) itself.

<!-- lean: Formalism.HC.HostRaw.EQ -->
**Definition 1 (The conjugate-compositum field \(L\)).** Let
\[
L=\bigvee_{j:E\hookrightarrow\overline{\mathbb Q}} j(E),
\]
the compositum in \(\overline{\mathbb Q}\) of the images of all \(\mathbb Q\)-embeddings \(j:E\to\overline{\mathbb Q}\).

<!-- lean: Formalism.HC.HostRaw.FI -->
**Definition 2 (The maximal real subfield as an intermediate field).** Let \(F\) be the maximal real subfield of \(E\), consisting of those \(x\in E\) such that \(\overline{\psi(x)}=\psi(x)\) for every complex embedding \(\psi:E\to\mathbb C\). We view \(F\) as an intermediate field \(\mathbb Q\subseteq F\subseteq E\).

<!-- lean: Formalism.HC.HostRaw.FQ -->
**Definition 3 (The conjugate-compositum of the real subfield).** Let
\[
M=\bigvee_{j:E\hookrightarrow\overline{\mathbb Q}} j(F)\subseteq\overline{\mathbb Q}.
\]

<!-- lean: Formalism.HC.HostRaw.mem_EQ -->
**Lemma 4 (Every embedding lands in \(L\)).** For every embedding \(j:E\hookrightarrow\overline{\mathbb Q}\) and every \(x\in E\), one has \(j(x)\in L\). Indeed, \(j(x)\in j(E)\), and \(j(E)\) is one of the fields joined to form \(L\).

<!-- lean: Formalism.HC.HostRaw.ActsAs -->
**Definition 5 (An algebra homomorphism acts on \(L\) as a host element).** Let \(\lambda:L\to\overline{\mathbb Q}\) be a \(\mathbb Q\)-algebra homomorphism and \(g\in\Gamma\). We say that \(\lambda\) acts as \(g\) if for every embedding \(j:E\hookrightarrow\overline{\mathbb Q}\) and every \(x\in E\),
\[
\lambda(j(x))=j(\sigma_g(x)),
\]
where on the left \(j(x)\) is regarded as an element of \(L\) via Lemma 4.

<!-- lean: Formalism.HC.HostRaw.CondEQ -->
**Definition 6 (The conductor condition for \(L\)).** Let \(\mu_N=\{z\in\overline{\mathbb Q}:z^N=1\}\) be the set of \(N\)-th roots of unity, and let \(\mathbb Q(\mu_N)\) be the subfield of \(\overline{\mathbb Q}\) they generate. The condition \(\operatorname{Cond}(L,N)\) means that \(L\subseteq\mathbb Q(\mu_N)\) and, for every positive integer \(m\), if \(L\subseteq\mathbb Q(\mu_m)\), then \(N\mid m\). The proposition \(\operatorname{CondEQ}\) asserts \(\operatorname{Cond}(L,N)\).

<!-- lean: Formalism.HC.HostRaw.nonempty_emb -->
**Lemma 7 (Existence of an embedding into \(\overline{\mathbb Q}\)).** There exists a \(\mathbb Q\)-embedding \(E\to\overline{\mathbb Q}\). This follows because \(\overline{\mathbb Q}\) is algebraically closed and contains a copy of the algebraic number field \(E\).

<!-- lean: Formalism.HC.HostRaw.exists_aut -->
**Theorem 8 (Any two embeddings differ by an automorphism of \(E\)).** For any two embeddings \(j,j':E\hookrightarrow\overline{\mathbb Q}\), there exists \(\sigma\in G_E\) such that \(j'(x)=j(\sigma x)\) for all \(x\in E\). Since \(E/\mathbb Q\) is finite separable, the set of embeddings has cardinal \([E:\mathbb Q]\), equal to \(|G_E|\) because \(E/\mathbb Q\) is Galois. The map \(\sigma\mapsto j\circ\sigma\) is injective, because \(j\) is injective, and hence bijective by equality of finite cardinalities. Thus \(j'=j\circ\sigma\) for some \(\sigma\in G_E\).

<!-- lean: Formalism.HC.HostRaw.range_eq -->
**Theorem 9 (All embeddings have the same range \(L\)).** For every embedding \(j:E\hookrightarrow\overline{\mathbb Q}\), one has \(j(E)=L\). By definition \(j(E)\subseteq L\). Conversely, if \(j'\) is any embedding, Theorem 8 gives \(j'=j\circ\sigma\), so \(j'(E)\subseteq j(E)\). Taking the compositum over all \(j'\) gives \(L\subseteq j(E)\), hence equality.

<!-- lean: Formalism.HC.HostRaw.aut_mem_F -->
**Lemma 10 (The maximal real subfield is stable under all automorphisms of \(E\)).** For every \(\sigma\in G_E\) and \(x\in F\), one has \(\sigma x\in F\). Indeed, for any complex embedding \(\psi:E\to\mathbb C\), the composition \(\psi\circ\sigma\) is again a complex embedding. Since \(x\in F\), we have \(\overline{\psi(\sigma x)}=\psi(\sigma x)\), so \(\sigma x\) satisfies the defining reality condition.

<!-- lean: Formalism.HC.HostRaw.map_FI -->
**Theorem 11 (Every embedding carries \(F\) onto the same subfield \(M\)).** For every embedding \(j:E\hookrightarrow\overline{\mathbb Q}\), one has \(j(F)=M\). By definition \(j(F)\subseteq M\). For any other embedding \(j'\), Theorem 8 writes \(j'=j\circ\sigma\). Then \(j'(F)=j(\sigma F)\subseteq j(F)\) by Lemma 10. Taking the compositum over all \(j'\) gives \(M\subseteq j(F)\), hence equality.

<!-- lean: Formalism.HC.HostRaw.mem_F_iff -->
**Corollary 12 (Membership in \(F\) via an embedding).** For every embedding \(j:E\hookrightarrow\overline{\mathbb Q}\) and \(x\in E\), one has \(x\in F\) if and only if \(j(x)\in M\). By Theorem 11, \(j(F)=M\). If \(x\in F\), then \(j(x)\in M\). Conversely, if \(j(x)\in j(F)\), injectivity of \(j\) gives \(x\in F\).

<!-- lean: Formalism.HC.HostRaw.map_K -->
**Theorem 13 (The image of \(\mathbb Q(\alpha)\) is the field generated by all square roots of \(-d\)).** Let
\[
K=\mathbb Q(\alpha),\qquad
K_{\bar{\mathbb Q}}=\mathbb Q\bigl(\{\beta\in\overline{\mathbb Q}:\beta^2=-d\}\bigr).
\]
For every embedding \(j:E\hookrightarrow\overline{\mathbb Q}\), one has \(j(K)=K_{\bar{\mathbb Q}}\). Since \(\alpha^2=-d\), also \(j(\alpha)^2=-d\). The square roots of \(-d\) in \(\overline{\mathbb Q}\) are exactly \(j(\alpha)\) and \(-j(\alpha)\), so the field they generate is \(\mathbb Q(j(\alpha))=j(\mathbb Q(\alpha))\).

<!-- lean: Formalism.HC.HostRaw.mem_K_iff -->
**Corollary 14 (Membership in \(\mathbb Q(\alpha)\) via an embedding).** For every embedding \(j:E\hookrightarrow\overline{\mathbb Q}\) and \(x\in E\), one has \(x\in K\) if and only if \(j(x)\in K_{\bar{\mathbb Q}}\). This follows from Theorem 13 and injectivity of \(j\).

<!-- lean: Formalism.HC.HostRaw.FQ_le_EQ -->
**Proposition 15 (\(M\) is contained in \(L\)).** One has \(M\subseteq L\). For each embedding \(j\), \(j(F)\subseteq j(E)\), and \(j(E)\subseteq L\) by Lemma 4. Taking the compositum over all \(j\) gives \(M\subseteq L\).

<!-- lean: Formalism.HC.HostRaw.KQ_le_EQ -->
**Proposition 16 (\(K_{\bar{\mathbb Q}}\) is contained in \(L\)).** One has \(K_{\bar{\mathbb Q}}\subseteq L\). Choose an embedding \(j\) by Lemma 7. By Theorem 13, \(K_{\bar{\mathbb Q}}=j(K)\). Since \(K\subseteq E\), we have \(j(K)\subseteq j(E)\subseteq L\) by Lemma 4.

<!-- lean: Formalism.HC.HostRaw.jOf -->
**Definition 17 (The isomorphism \(E\simeq L\) induced by an embedding).** For an embedding \(j:E\hookrightarrow\overline{\mathbb Q}\), define \(j_L:E\to L\) by \(j_L(x)=j(x)\), with values in \(L\) via Lemma 4. It is a \(\mathbb Q\)-algebra isomorphism onto \(L\): it is injective because \(j\) is injective, and it is surjective because \(j(E)=L\) by Theorem 9.

<!-- lean: Formalism.HC.HostRaw.jOf_coe -->
**Lemma 18 (The isomorphism \(j_L\) agrees with \(j\)).** For every embedding \(j\) and every \(x\in E\), the element \(j_L(x)\in L\), viewed in \(\overline{\mathbb Q}\), is \(j(x)\). This is immediate from the definition of \(j_L\).

<!-- lean: Formalism.HC.HostRaw.fin_EQ -->
**Proposition 19 (\(L\) is finite-dimensional over \(\mathbb Q\)).** One has \([L:\mathbb Q]<\infty\). Choose an embedding \(j\) by Lemma 7. The isomorphism \(j_L:E\to L\) is \(\mathbb Q\)-linear, so \([L:\mathbb Q]=[E:\mathbb Q]\), finite because \(E\) is a number field.

<!-- lean: Formalism.HC.HostRaw.normal_EQ -->
**Proposition 20 (\(L\) is normal over \(\mathbb Q\)).** The extension \(L/\mathbb Q\) is normal. Choose an embedding \(j\) and use the \(\mathbb Q\)-algebra isomorphism \(j_L:E\to L\). Since \(E/\mathbb Q\) is Galois, hence normal, normality is transported by the isomorphism \(j_L\).

<!-- lean: Formalism.HC.HostRaw.fin_FQ -->
**Proposition 21 (\(M\) is finite-dimensional over \(\mathbb Q\)).** One has \([M:\mathbb Q]<\infty\). By Proposition 15, \(M\subseteq L\). The inclusion \(M\hookrightarrow L\) is injective and \(\mathbb Q\)-linear, and \(L\) is finite-dimensional over \(\mathbb Q\) by Proposition 19; hence \(M\) is finite-dimensional over \(\mathbb Q\).

<!-- lean: Formalism.HC.HostRaw.FQ_real -->
**Proposition 22 (Elements of \(M\) are totally real).** For every ring homomorphism \(\theta:\overline{\mathbb Q}\to\mathbb C\) and every \(y\in M\), one has \(\overline{\theta(y)}=\theta(y)\). By Theorem 11, write \(y=j(x)\) with \(x\in F\). Since \(x\) lies in the maximal real subfield, for the complex embedding \(\theta\circ j:E\to\mathbb C\) we have \(\overline{\theta(j(x))}=\theta(j(x))\). Thus \(\theta(y)\) is real.

<!-- lean: Formalism.HC.HostRaw.actsAs_of_one -->
**Theorem 23 (Checking the action on one embedding suffices).** Let \(\lambda:L\to\overline{\mathbb Q}\) be a \(\mathbb Q\)-algebra homomorphism and \(g\in\Gamma\). Suppose there exists an embedding \(j:E\hookrightarrow\overline{\mathbb Q}\) such that
\[
\lambda(j(x))=j(\sigma_g(x))
\]
for all \(x\in E\). Then \(\lambda\) acts as \(g\) on \(L\), that is, the same identity holds for every embedding \(j'\) in place of \(j\). Indeed, for another embedding \(j'\), Theorem 8 gives \(j'=j\circ\sigma\) for some \(\sigma\in G_E\). For \(x\in E\),
\[
\lambda(j'(x))=\lambda(j(\sigma x))=j(\sigma_g(\sigma x)).
\]
The desired right-hand side is \(j'(\sigma_g(x))=j(\sigma(\sigma_g x))\). Since \(G_E\) is abelian, \(\sigma_g\) and \(\sigma\) commute, so the two expressions agree.

<!-- lean: Formalism.HC.HostRaw.ActsAs.unique -->
**Theorem 24 (An action is determined by its label).** If \(\lambda,\lambda':L\to\overline{\mathbb Q}\) both act as the same \(g\in\Gamma\), then \(\lambda=\lambda'\). Choose an embedding \(j\) by Lemma 7. Since \(j_L:E\to L\) is surjective, every element of \(L\) is \(j_L(x)=j(x)\) for some \(x\in E\). Both \(\lambda\) and \(\lambda'\) send \(j(x)\) to \(j(\sigma_g(x))\), so they agree on all of \(L\).

<!-- lean: Formalism.HC.HostRaw.ActsAs.label_unique -->
**Theorem 25 (The label of an action is unique).** If a fixed \(\lambda:L\to\overline{\mathbb Q}\) acts as both \(g\) and \(g'\) in \(\Gamma\), then \(g=g'\). Choose an embedding \(j\). For every \(x\in E\),
\[
j(\sigma_g(x))=\lambda(j(x))=j(\sigma_{g'}(x)).
\]
Since \(j\) is injective, \(\sigma_g(x)=\sigma_{g'}(x)\) for all \(x\), so \(\sigma_g=\sigma_{g'}\). Since \(\gamma\) is an isomorphism, \(g=g'\).

<!-- lean: Formalism.HC.HostRaw.ActsAs.sqrt_d -->
**Theorem 26 (The action on square roots of \(-d\) is by a sign).** Let \(\lambda:L\to\overline{\mathbb Q}\) act as \(g\in\Gamma\). If \(x\in L\) satisfies \(x^2=-d\), then
\[
\lambda(x)=\varepsilon(g)x,
\]
where \(\varepsilon(g)\in\{\pm1\}\) is the second coordinate of the first component of \(g\), viewed in \(\overline{\mathbb Q}\). Choose an embedding \(j\) and \(y\in E\) with \(x=j(y)\), possible by Theorem 9. Then \(j(y^2)=x^2=-d=j(\alpha^2)\). Since \(j\) is injective, \(y^2=\alpha^2\), so \(y=\alpha\) or \(y=-\alpha\). The host compatibility gives \(\sigma_g(\alpha)=\varepsilon(g)\alpha\). If \(y=\alpha\), then
\[
\lambda(x)=\lambda(j(\alpha))=j(\sigma_g(\alpha))
=j(\varepsilon(g)\alpha)=\varepsilon(g)x.
\]
If \(y=-\alpha\), then \(x=-j(\alpha)\) and the same computation with the minus sign gives \(\lambda(x)=\varepsilon(g)x\).

<!-- lean: Formalism.HC.HostRaw.actsAs_gal -->
**Theorem 27 (Every automorphism of \(E\) acts on \(L\) through the chosen embedding).** Let \(j:E\hookrightarrow\overline{\mathbb Q}\) be an embedding and \(\sigma\in G_E\). Define \(\lambda:L\to\overline{\mathbb Q}\) by \(\lambda=j\circ\sigma\circ j_L^{-1}\), where \(j_L:E\to L\) is the isomorphism from Definition 17. Then \(\lambda\) acts as \(\gamma(\sigma)\in\Gamma\). For \(x\in E\),
\[
\lambda(j_L(x))=j(\sigma x).
\]
Since \(\gamma^{-1}(\gamma(\sigma))=\sigma\), this is the defining identity for action as \(\gamma(\sigma)\) on the single embedding \(j\). By Theorem 23, it holds for all embeddings.

<!-- lean: Formalism.HC.HostRaw.adjoin_cycZeta -->
**Theorem 28 (The chosen primitive root generates the cyclotomic field).** In the cyclotomic field \(C_N\), the subfield generated over \(\mathbb Q\) by the chosen primitive \(N\)-th root \(\zeta\) is the whole field:
\[
\mathbb Q(\zeta)=C_N.
\]
This is the standard generation property of a cyclotomic extension: a primitive \(N\)-th root generates the cyclotomic field of \(N\)-th roots of unity.

<!-- lean: Formalism.HC.HostRaw.EQ_le_cycQ -->
**Theorem 29 (\(L\) lies in the cyclotomic field generated by \(N\)-th roots of unity).** One has \(L\subseteq\mathbb Q(\mu_N)\) inside \(\overline{\mathbb Q}\). Choose an embedding \(\kappa:C_N\to\overline{\mathbb Q}\). Since \(\zeta\) is primitive of order \(N\), \(\kappa(\zeta)\) is a primitive \(N\)-th root of unity, and by Theorem 28 transported by \(\kappa\), \(\kappa(C_N)=\mathbb Q(\kappa(\zeta))=\mathbb Q(\mu_N)\). The composition \(\kappa\circ\iota:E\to\overline{\mathbb Q}\) is an embedding, so by Theorem 9 its range is \(L\). Therefore \(L=\kappa(\iota(E))\subseteq\kappa(C_N)=\mathbb Q(\mu_N)\).

<!-- lean: Formalism.HC.HostRaw.artin -->
**Theorem 30 (The Artin map realizes the cyclotomic action on \(L\)).** Let \(\eta:\overline{\mathbb Q}\to\overline{\mathbb Q}\) be a \(\mathbb Q\)-automorphism and let \(u\in(\mathbb Z/N\mathbb Z)^\times\). Suppose that for every \(z\in\mu_N\),
\[
\eta(z)=z^u,
\]
where \(z^u\) means \(z^{\operatorname{val}(u)}\) for the chosen integer representative of \(u\). Then the restriction \(\eta|_L:L\to\overline{\mathbb Q}\) acts as \(\rho(u)\in\Gamma\). Choose an embedding \(\kappa:C_N\to\overline{\mathbb Q}\). By the standard cyclotomic automorphism property, there is a \(\mathbb Q\)-automorphism \(\tau\) of \(C_N\) with \(\tau(\zeta)=\zeta^u\). Since \(\zeta^N=1\), we have \(\kappa(\zeta)^N=\kappa(\zeta^N)=1\), so \(\kappa(\zeta)\in\mu_N\). By hypothesis, \(\eta(\kappa(\zeta))=\kappa(\zeta)^u=\kappa(\zeta^u)=\kappa(\tau(\zeta))\). Thus the \(\mathbb Q\)-algebra homomorphisms \(\eta\circ\kappa\) and \(\kappa\circ\tau\) from \(C_N\) to \(\overline{\mathbb Q}\) agree on \(\zeta\), and since \(\zeta\) generates \(C_N\) by Theorem 28, they agree on all of \(C_N\): \(\eta\circ\kappa=\kappa\circ\tau\). For \(x\in E\), the host cyclotomic compatibility gives
\[
\iota(\sigma_{\rho(u)}x)=\tau(\iota x).
\]
Applying \(\kappa\),
\[
\eta(\kappa(\iota x))=\kappa(\tau(\iota x))
=\kappa(\iota(\sigma_{\rho(u)}x)).
\]
Thus \(\eta|_L\) acts as \(\rho(u)\) on the single embedding \(\kappa\circ\iota\). By Theorem 23, it acts as \(\rho(u)\) on all embeddings.

<!-- lean: Formalism.HC.HostRaw.artin_apply -->
**Corollary 31 (Pointwise form of the Artin action).** Under the hypotheses of Theorem 30, for every embedding \(j:E\hookrightarrow\overline{\mathbb Q}\) and every \(x\in E\),
\[
\eta(j(x))=j(\sigma_{\rho(u)}(x)).
\]
This is exactly the defining identity of the action asserted in Theorem 30.
