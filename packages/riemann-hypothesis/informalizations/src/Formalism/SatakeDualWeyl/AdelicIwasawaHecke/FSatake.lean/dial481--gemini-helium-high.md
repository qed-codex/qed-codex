---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FSatake.lean"
declarations: []
author: "dial481"
writer: "Gemini Helium (High)"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes the eigenfunction property and multiplicativity of the Satake transform for an unramified unitary group over a complete discretely valued field, conditional on the existence and uniqueness of normalized spherical functions. First, it proves a general finite-sum regrouping lemma and checks that the modular-shifted Borel character equals \(1\) at the identity. Next, combining the cell decomposition of the Borel–compact double product, uniqueness of cell exponents, and vanishing of spherical functions outside that product, it computes the action of any Hecke operator on a spherical function at the identity in terms of the Satake transform. Finally, it shows that the Hecke algebra preserves sphericity, which implies that every spherical function is an eigenfunction of every Hecke operator with eigenvalue given by the Satake transform, and hence that the Satake transform is multiplicative with respect to Hecke convolution.

Note that the key evaluation theorem and the two main theorems (the eigenfunction property and multiplicativity of the Satake transform) take the proposition \(\operatorname{SphericalExistsU}\) as an explicit hypothesis; it is not proved in this module.

## Notation and Background

Throughout, \(\operatorname{Fin}(p) = \{0, 1, \dots, p - 1\}\) denotes the standard \(p\)-element index set for \(p \in \mathbb{N}\).

### Finitely supported sums

For a type \(Z\), a commutative additive monoid \(M\), and a function \(F : Z \to M\), the finitely supported sum \(\sum^{\mathrm{fin}}_{z \in Z} F(z)\) equals the ordinary finite sum \(\sum_{z \in F_0} F(z)\) whenever the support \(\operatorname{supp}(F) = \{z \in Z : F(z) \neq 0\}\) is finite and contained in a finite subset \(F_0 \subseteq Z\), and equals \(0\) if \(\operatorname{supp}(F)\) is infinite. In particular:
- For any bijection \(\tau : Z_1 \to Z_2\) and any \(F : Z_2 \to M\), \(\sum^{\mathrm{fin}}_{z \in Z_1} F(\tau(z)) = \sum^{\mathrm{fin}}_{z' \in Z_2} F(z')\).
- For any \(\lambda \in \mathbb{C}\) and \(F : Z \to \mathbb{C}\), \(\lambda \sum^{\mathrm{fin}}_{z \in Z} F(z) = \sum^{\mathrm{fin}}_{z \in Z} \lambda F(z)\). (If \(\lambda = 0\) both sides vanish; if \(\lambda \neq 0\), multiplying by \(\lambda\) preserves the support.)
- If \(F(z) = F'(z)\) for all \(z \in Z\), then their finitely supported sums agree.

### Abstract Hecke algebras and automorphic forms

Let \(G\) be a group, let \(\Gamma, K \le G\) be subgroups, let \(R\) be a commutative ring, let \(W\) be an \(R\)-module, and let \(\rho : \Gamma \to \operatorname{Aut}_R(W)\) be an \(R\)-linear representation of \(\Gamma\) on \(W\).

- **Left coset representatives.** Write \(G / K = \{gK : g \in G\}\) for the set of left cosets of \(K\) in \(G\). Fix a section \(\operatorname{out} : G / K \to G\) choosing a representative \(\operatorname{out}(\bar{x}) \in \bar{x}\) for every coset \(\bar{x} \in G / K\). For any \(g \in G\) and \(\bar{x} \in G / K\), both \(g \cdot \operatorname{out}(\bar{x})\) and \(\operatorname{out}(g \cdot \bar{x})\) lie in the left coset \(g \cdot \bar{x}\), so there exists \(\kappa \in K\) such that
  \[
  \operatorname{out}(g \cdot \bar{x}) = g \cdot \operatorname{out}(\bar{x}) \cdot \kappa.
  \]
- **Commensurability.** The subgroup \(K\) is *commensurated* in \(G\), written \(\operatorname{IsCommensurated}(K)\), if for every \(g \in G\) the relative index \([K : K \cap g K g^{-1}]\) is finite (equivalently, nonzero in the convention where infinite indices are coded as \(0\)).
- **Bi-invariance and finite double-coset support.** A function \(f : G \to R\) is *\(K\)-bi-invariant*, written \(\operatorname{IsBiInv}_K(f)\), if \(f(\kappa_1 g \kappa_2) = f(g)\) for all \(\kappa_1, \kappa_2 \in K\) and \(g \in G\). It has *finite double-coset support*, written \(\operatorname{FinDosetSupp}_K(f)\), if there exists a finite subset \(S_0 \subseteq G\) such that whenever \(f(g) \neq 0\), there exist \(s \in S_0\) and \(\kappa_1, \kappa_2 \in K\) with \(g = \kappa_1 s \kappa_2\).
- **Hecke module.** The \(R\)-module \(\mathcal{H}_R(G, K)\) consists of all functions \(f : G \to R\) satisfying both \(\operatorname{IsBiInv}_K(f)\) and \(\operatorname{FinDosetSupp}_K(f)\), with pointwise addition and \(R\)-scalar multiplication.
- **Hecke convolution and action.** For functions \(f_1, f_2 : G \to R\), their *convolution* \(f_1 *_K f_2 : G \to R\) is defined by
  \[
  (f_1 *_K f_2)(g) = \sum^{\mathrm{fin}}_{\bar{x} \in G / K} f_1(\operatorname{out}(\bar{x})) \, f_2(\operatorname{out}(\bar{x})^{-1} g).
  \]
  For \(f : G \to R\) and \(\Phi : G \to W\), the *Hecke action* \(f \cdot_K \Phi : G \to W\) is defined by
  \[
  (f \cdot_K \Phi)(g) = \sum^{\mathrm{fin}}_{\bar{x} \in G / K} f(\operatorname{out}(\bar{x})) \cdot \Phi(g \cdot \operatorname{out}(\bar{x})).
  \]
- **Automorphic forms.** The \(R\)-submodule \(\operatorname{AMF}_R(\Gamma, K, \rho) \subseteq (G \to W)\) consists of all functions \(\Phi : G \to W\) such that \(\Phi(\gamma g \kappa) = \rho(\gamma)(\Phi(g))\) for all \(\gamma \in \Gamma\), \(g \in G\), and \(\kappa \in K\). In particular, taking \(\gamma = 1\) gives right \(K\)-invariance \(\Phi(g \kappa) = \Phi(g)\).

### Valued fields and unramified involutions

Let \(L\) be a field equipped with a multiplicative valuation \(\operatorname{val}_L : L \to \mathbb{Z}_{\mathrm{mult}}^0\), where \(\mathbb{Z}_{\mathrm{mult}}^0 = \{0\} \cup \{\operatorname{ofAdd}(r) : r \in \mathbb{Z}\}\) is the linearly ordered commutative monoid with zero obtained by adjoining \(0\) to the multiplicative copy of \(\mathbb{Z}\) (so \(\operatorname{ofAdd}(r_1)\operatorname{ofAdd}(r_2) = \operatorname{ofAdd}(r_1 + r_2)\), \(\operatorname{ofAdd}(0) = 1\), \(\operatorname{ofAdd}(r_1) \le \operatorname{ofAdd}(r_2) \iff r_1 \le r_2\), and \(0 < \operatorname{ofAdd}(r)\)).

- **Additive valuation.** Define \(\operatorname{ord}_L : L \to \mathbb{Z}\) by setting \(\operatorname{ord}_L(0) = 0\), and for \(z \neq 0\) (where \(\operatorname{val}_L(z) = \operatorname{ofAdd}(r)\) for a unique \(r \in \mathbb{Z}\)) setting \(\operatorname{ord}_L(z) = -r\). Thus \(\operatorname{val}_L(z) = \operatorname{ofAdd}(-\operatorname{ord}_L(z))\) for every \(z \neq 0\).
- **Valuation ring.** Define the subring \(\mathcal{O}_L = \{z \in L : \operatorname{val}_L(z) \le 1\} \subseteq L\), and write \(\mathfrak{m}_L\) for its maximal ideal.
- **Unramified involution.** Given \(\varpi \in L\), a ring endomorphism \(\sigma : L \to L\), and \(q \in \mathbb{N}\), the predicate \(\operatorname{IsUnramInv}(\varpi, \sigma, q)\) asserts all seven of the following conditions:
  1. \(\sigma(\sigma(z)) = z\) for all \(z \in L\) (involution);
  2. \(\operatorname{val}_L(\sigma(z)) = \operatorname{val}_L(z)\) for all \(z \in L\) (valuation-preserving);
  3. \(\sigma(\varpi) = \varpi\);
  4. \(\operatorname{val}_L(\varpi) = \operatorname{ofAdd}(-1)\) (so \(\varpi \neq 0\) and \(\operatorname{ord}_L(\varpi) = 1\));
  5. there exists \(z_0 \in \mathcal{O}_L\) such that \(\operatorname{val}_L(\sigma(z_0) - z_0) = 1\);
  6. \(2 \le q\);
  7. the residue field \(\mathcal{O}_L / \mathfrak{m}_L\) has cardinality \(q^2\).

Note that whenever \(\operatorname{IsUnramInv}(\varpi, \sigma, q)\) holds, the valuation \(\operatorname{val}_L\) is nontrivial (as \(\operatorname{val}_L(\varpi) = \operatorname{ofAdd}(-1) \neq 0, 1\)) and its value group is contained in the infinite cyclic group \(\{\operatorname{ofAdd}(r) : r \in \mathbb{Z}\}\), so \(\mathcal{O}_L\) is a discrete valuation ring whose residue field has cardinality \(q^2\).

### Unitary groups, congruence subgroups, and integral points

Let \(n \in \mathbb{N}\) and let \(\sigma : L \to L\) be a ring endomorphism. Write \(M_n(L)\) for the ring of \(n \times n\) matrices over \(L\) indexed by \(\operatorname{Fin}(n) \times \operatorname{Fin}(n)\), and \(\operatorname{GL}_n(L)\) for its group of invertible elements.

- **\(\sigma\)-conjugate transpose.** For \(M \in M_n(L)\), define \(\operatorname{cT}_\sigma(M) = (M^\sigma)^{\mathsf{T}}\), i.e., \((\operatorname{cT}_\sigma(M))_{ij} = \sigma(M_{ji})\). It satisfies \(\operatorname{cT}_\sigma(MN) = \operatorname{cT}_\sigma(N)\operatorname{cT}_\sigma(M)\) and \(\operatorname{cT}_\sigma(I_n) = I_n\).
- **Anti-diagonal matrix and unitary group.** Let \(J_n \in M_n(L)\) be the matrix with entries
  \[
  (J_n)_{ij} = \begin{cases} 1, & i + j + 1 = n, \\ 0, & \text{otherwise}, \end{cases}
  \qquad i, j \in \operatorname{Fin}(n).
  \]
  The *unitary group* is the subgroup
  \[
  G_U(\sigma, n) = \{g \in \operatorname{GL}_n(L) : \operatorname{cT}_\sigma(g) \, J_n \, g = J_n\} \le \operatorname{GL}_n(L).
  \]
  When \(\sigma\) and \(n\) are clear from context, we write \(G_U\) for \(G_U(\sigma, n)\). We identify an element \(g \in G_U\) with its underlying matrix in \(M_n(L)\) whenever matrix entries \(g_{ij}\) or matrix products are written.
- **Base change, integral matrices, and principal congruence subgroups.** For any subring \(A \subseteq L\) with inclusion \(\iota_A : A \hookrightarrow L\), entrywise application of \(\iota_A\) induces a group homomorphism \(\operatorname{bc}_{\iota_A} : \operatorname{GL}_n(A) \to \operatorname{GL}_n(L)\), whose image is denoted \(\operatorname{GLint}_n(A)\). For an ideal \(I \trianglelefteq A\), let \(\operatorname{redGL}_I : \operatorname{GL}_n(A) \to \operatorname{GL}_n(A / I)\) be entrywise reduction modulo \(I\), and define the *principal congruence subgroup*
  \[
  \operatorname{princ}_{A, I} = \operatorname{bc}_{\iota_A}\bigl(\ker(\operatorname{redGL}_I)\bigr) \le \operatorname{GL}_n(L).
  \]
- **Integral unitary subgroup.** For \(A = \mathcal{O}_L\), set \(\operatorname{intPts}(\mathcal{O}_L, G_U) = G_U \cap \operatorname{GLint}_n(\mathcal{O}_L)\). Viewing this intersection as a subgroup of \(G_U\) defines
  \[
  K_U(\sigma, n) = \{g \in G_U(\sigma, n) : g \in \operatorname{GLint}_n(\mathcal{O}_L)\} \le G_U(\sigma, n).
  \]
  Equivalently, \(k \in K_U\) if and only if \(k \in G_U\) and all entries of both \(k\) and \(k^{-1}\) lie in \(\mathcal{O}_L\). When \(\sigma\) and \(n\) are clear, we write \(K_U\) for \(K_U(\sigma, n)\).

### Borel, unipotent, and torus elements; Satake transform

Fix \(n, m \in \mathbb{N}\), \(\varpi \in L\), \(q \in \mathbb{N}\), and \(\alpha = (\alpha_0, \dots, \alpha_{m-1}) \in \mathbb{C}^m\).

- **Borel and unipotent elements.** An element \(b \in G_U\) is *Borel* (upper triangular), written \(\operatorname{IsBorelU}(b)\), if \(b_{ij} = 0\) for all \(i, j \in \operatorname{Fin}(n)\) with \(j < i\). Write \(B_U = \{b \in G_U : \operatorname{IsBorelU}(b)\}\) for the subgroup of Borel elements of \(G_U\). An element \(u \in G_U\) is *unipotent* (upper unitriangular), written \(\operatorname{IsUnipU}(u)\), if \(\operatorname{IsBorelU}(u)\) holds and \(u_{ii} = 1\) for all \(i \in \operatorname{Fin}(n)\).
- **Diagonal torus matrices.** For an exponent tuple \(a = (a_0, \dots, a_{m-1}) \in \mathbb{Z}^m\), define the diagonal matrix \(t_{\varpi, n, m}(a) \in M_n(L)\) whose \(i\)-th diagonal entry (\(i \in \operatorname{Fin}(n)\)) is
  \[
  t_{\varpi, n, m}(a)_{ii} = \begin{cases}
  \varpi^{a_i}, & i < m, \\
  \varpi^{-a_{n - 1 - i}}, & i \ge m,\; n - m \le i,\text{ and } n - 1 - i < m, \\
  1, & \text{otherwise}.
  \end{cases}
  \]
  When \(n = 2m\), this is \(\operatorname{diag}(\varpi^{a_0}, \dots, \varpi^{a_{m-1}}, \varpi^{-a_{m-1}}, \dots, \varpi^{-a_0})\); when \(n = 2m + 1\), it is \(\operatorname{diag}(\varpi^{a_0}, \dots, \varpi^{a_{m-1}}, 1, \varpi^{-a_{m-1}}, \dots, \varpi^{-a_0})\). When \(m = 0\), it is the identity matrix \(I_n\) (the empty \(0 \times 0\) matrix for \(n = 0\), and \((1)\) for \(n = 1\)).
- **Weight factors.** For each \(a \in \mathbb{Z}^m\), define
  \[
  \mu_a(q, \alpha) = \prod_{i \in \operatorname{Fin}(m)} \alpha_i^{a_i} \, (q : \mathbb{C})^{-a_i (n - 1 - 2i)},
  \]
  where \((q : \mathbb{C})\) is \(q\) viewed in \(\mathbb{C}\), and integer powers in \(\mathbb{C}\) use the convention \(0^0 = 1\) (and \(0^r = 0\) for \(r \neq 0\)).
- **Shifted Borel character.** For \(b \in G_U\), define
  \[
  \chi_{\Delta, q, \alpha}(b) = \prod_{i \in \operatorname{Fin}(m)} \begin{cases}
  \alpha_i^{\operatorname{ord}_L(b_{ii})} \, (q : \mathbb{C})^{-\operatorname{ord}_L(b_{ii})(n - 1 - 2i)}, & i < n, \\
  1, & i \ge n.
  \end{cases}
  \]
- **Spherical functions.** A function \(\varphi : G_U \to \mathbb{C}\) is *spherical* (with parameters \(q, \alpha\)), written \(\operatorname{IsSphericalU}(q, \alpha, \varphi)\), if
  \[
  \varphi(b g k) = \chi_{\Delta, q, \alpha}(b) \, \varphi(g)
  \]
  for all \(b, g, k \in G_U\) with \(\operatorname{IsBorelU}(b)\) and \(k \in K_U\).
- **Satake transform.** For \(h : G_U \to \mathbb{C}\), define \(\mathcal{S}_{\varpi, q}(h)(\alpha) \in \mathbb{C}\) by
  \[
  \mathcal{S}_{\varpi, q}(h)(\alpha) = \sum^{\mathrm{fin}}_{a \in \mathbb{Z}^m} \mu_a(q, \alpha) \sum^{\mathrm{fin}}_{\bar{x} \in G_U / K_U} \mathbf{1}_{P_a(\bar{x})} \, h(\operatorname{out}(\bar{x})),
  \]
  where \(P_a(\bar{x})\) is the proposition that there exist \(u \in G_U\) with \(\operatorname{IsUnipU}(u)\) and \(k \in K_U\) such that the matrix equality
  \[
  \operatorname{out}(\bar{x}) = t_{\varpi, n, m}(a) \, u \, k
  \]
  holds in \(M_n(L)\), and \(\mathbf{1}_{P_a(\bar{x})}\) equals \(1\) if \(P_a(\bar{x})\) holds and \(0\) otherwise.

### Target propositions

The following three propositions are defined in the imported specification module:

- **\(\operatorname{SphericalExistsU}\):** For every complete valued field \((L, \operatorname{val}_L)\) with values in \(\mathbb{Z}_{\mathrm{mult}}^0\), every \(\varpi \in L\), every ring endomorphism \(\sigma : L \to L\), all \(q, n, m \in \mathbb{N}\) with \(\operatorname{IsUnramInv}(\varpi, \sigma, q)\) and \(2m \le n \le 2m + 1\), and every \(\alpha \in \mathbb{C}^m\) with \(\alpha_i \neq 0\) for all \(i \in \operatorname{Fin}(m)\), there exists \(\varphi_0 : G_U \to \mathbb{C}\) such that \(\operatorname{IsSphericalU}(q, \alpha, \varphi_0)\), \(\varphi_0(1) = 1\), and every function \(\psi : G_U \to \mathbb{C}\) satisfying \(\operatorname{IsSphericalU}(q, \alpha, \psi)\) obeys \(\psi(g) = \psi(1)\varphi_0(g)\) for all \(g \in G_U\).
- **\(\operatorname{SatakeInert}\):** Under the same quantifiers and hypotheses on \(L, \varpi, \sigma, q, n, m, \alpha\), for every \(h \in \mathcal{H}_{\mathbb{C}}(G_U, K_U)\) and every \(\varphi : G_U \to \mathbb{C}\) satisfying \(\operatorname{IsSphericalU}(q, \alpha, \varphi)\),
  \[
  h \cdot_{K_U} \varphi = \mathcal{S}_{\varpi, q}(h)(\alpha) \cdot \varphi.
  \]
- **\(\operatorname{SatMul}\):** Under the same quantifiers and hypotheses on \(L, \varpi, \sigma, q, n, m, \alpha\), for all \(h_1, h_2 \in \mathcal{H}_{\mathbb{C}}(G_U, K_U)\),
  \[
  \mathcal{S}_{\varpi, q}(h_1 *_{K_U} h_2)(\alpha) = \mathcal{S}_{\varpi, q}(h_1)(\alpha) \, \mathcal{S}_{\varpi, q}(h_2)(\alpha).
  \]

### Imported auxiliary results used in this module

We record the exact imported results invoked in the proofs below, together with the reasons they hold (all are completely proved in the imported modules):

1. **Commensurability and finite coset support.**
   - *Commensurability of \(K_U\):* Whenever \(\operatorname{IsUnramInv}(\varpi, \sigma, q)\) holds, \(K_U(\sigma, n)\) is commensurated in \(G_U(\sigma, n)\). Indeed, \(\mathcal{O}_L\) is a discrete valuation ring with finite residue field of size \(q^2 \ge 4\), and \(L\) is its fraction field. Given \(g \in G_U\), clearing denominators of the \(2n^2\) entries of \(g\) and \(g^{-1}\) yields a nonzero \(r_0 \in \mathcal{O}_L\) with \(r_0 g, r_0 g^{-1} \in M_n(\mathcal{O}_L)\). Because the ideal \(I = (r_0^2) \trianglelefteq \mathcal{O}_L\) is nonzero, \(\mathcal{O}_L / I\) is finite (by induction on the power of \(\mathfrak{m}_L\), using \(\mathfrak{m}_L^d / \mathfrak{m}_L^{d+1} \cong \mathcal{O}_L / \mathfrak{m}_L\)), hence \(\operatorname{GL}_n(\mathcal{O}_L / I)\) is finite, and thus \(\operatorname{princ}_{\mathcal{O}_L, I}\) has finite index in \(\operatorname{GLint}_n(\mathcal{O}_L)\). Intersecting with \(G_U\) shows that \(\operatorname{princ}_{\mathcal{O}_L, I} \cap G_U\) has finite relative index in \(K_U\). Moreover, any \(h_0 \in \operatorname{princ}_{\mathcal{O}_L, I} \cap G_U\) satisfies \(h_0 = I_n + r_0^2 E\) for some \(E \in M_n(\mathcal{O}_L)\), so \(g^{-1} h_0 g = I_n + (r_0 g^{-1}) E (r_0 g) \in M_n(\mathcal{O}_L)\); the same applies to \(h_0^{-1}\), whence \(g^{-1} h_0 g \in K_U\) and \(h_0 \in g K_U g^{-1}\). Therefore \([K_U : K_U \cap g K_U g^{-1}]\) is finite.
   - *Finite coset support of Hecke functions:* If \(K \le G\) is commensurated and \(f \in \mathcal{H}_R(G, K)\), then \(\{\bar{x} \in G / K : f(\operatorname{out}(\bar{x})) \neq 0\}\) is finite. Indeed, for each \(s \in G\), the subgroup \(H_s = K \cap s K s^{-1}\) has finite index in \(K\), and the map \(k H_s \mapsto k s K\) from \(K / H_s\) to \(G / K\) is well-defined (if \(k_1^{-1} k_2 = s \kappa s^{-1}\) with \(\kappa \in K\), then \((k_1 s)^{-1}(k_2 s) = \kappa \in K\)) and covers all cosets \(\bar{x}\) with \(\operatorname{out}(\bar{x}) \in K s K\). Taking the union over the finite set \(S_0\) from \(\operatorname{FinDosetSupp}_K(f)\) gives finiteness.

2. **Borel, torus, and additive valuation facts.**
   Assume \(\operatorname{IsUnramInv}(\varpi, \sigma, q)\).
   - For \(z, z' \in L \setminus \{0\}\), \(\operatorname{ord}_L(z z') = \operatorname{ord}_L(z) + \operatorname{ord}_L(z')\), \(\operatorname{ord}_L(1) = 0\), \(\operatorname{ord}_L(\sigma(z)) = \operatorname{ord}_L(z)\) (since \(\sigma\) preserves \(\operatorname{val}_L\)), \(\operatorname{ord}_L(\varpi^r) = r\) for all \(r \in \mathbb{Z}\), and \(z \in \mathcal{O}_L \implies \operatorname{ord}_L(z) \ge 0\).
   - Upper-triangular elements of \(G_U\) are closed under multiplication and inversion, diagonal entries multiply on upper-triangular matrices, and invertibility forces every diagonal entry of a Borel element to be nonzero. Evaluating \((\operatorname{cT}_\sigma(b) J_n b)_{i, n-1-i} = 1\) for \(\operatorname{IsBorelU}(b)\) yields \(\sigma(b_{ii}) b_{n-1-i, n-1-i} = 1\) for all \(i \in \operatorname{Fin}(n)\).
   - If \(2m \le n\), then for every \(a \in \mathbb{Z}^m\), opposite diagonal entries of \(t_{\varpi, n, m}(a)\) multiply to \(1\) and are fixed by \(\sigma\) (since \(\sigma(\varpi) = \varpi\)), so \(t_{\varpi, n, m}(a)\) defines an element \(t \in G_U\) (necessarily Borel).

3. **Cell decomposition, uniqueness, evaluation, and vanishing.**
   Assume \(\operatorname{IsUnramInv}(\varpi, \sigma, q)\) and \(2m \le n\).
   - *Cell existence* (additionally assuming \(n \le 2m + 1\)): For any \(b, k \in G_U\) with \(\operatorname{IsBorelU}(b)\) and \(k \in K_U\), there exist \(a \in \mathbb{Z}^m\), \(u \in G_U\) with \(\operatorname{IsUnipU}(u)\), and \(k' \in K_U\) such that \(b k = t_{\varpi, n, m}(a) \, u \, k'\) in \(M_n(L)\). (One sets \(a_i = \operatorname{ord}_L(b_{ii})\) for \(i < m\), lets \(t \in G_U\) realize \(t_{\varpi, n, m}(a)\), defines \(e_i = b_{ii} t_{ii}^{-1}\), and checks \(\sigma(e_i) e_{n-1-i} = 1\) and \(\operatorname{val}_L(e_i) = 1\) for all \(i\); for \(i = n - 1 - i = m\) when \(n = 2m + 1\), this uses \(\operatorname{val}_L(e_i)^2 = 1 \implies \operatorname{val}_L(e_i) = 1\). Then \(D_0 = \operatorname{diag}(e_0, \dots, e_{n-1}) \in K_U\), \(u = t^{-1} b D_0^{-1}\) is unipotent, and \(k' = D_0 k \in K_U\).)
   - *Cell uniqueness:* If \(a, a' \in \mathbb{Z}^m\), \(u, u' \in G_U\) are unipotent, \(k, k' \in K_U\), and \(t_{\varpi, n, m}(a) u k = t_{\varpi, n, m}(a') u' k'\) in \(M_n(L)\), then \(a = a'\). (Writing \(t, t' \in G_U\) for the matrices \(t_{\varpi, n, m}(a), t_{\varpi, n, m}(a')\), the element \(w = (t' u')^{-1}(t u) = k' k^{-1}\) is both Borel and in \(K_U\). For each \(j \in \operatorname{Fin}(m)\), comparing the \((j, j)\) entry of \(t u = t' u' w\) yields \(\varpi^{a_j} = \varpi^{a'_j} w_{jj}\), hence \(a_j = a'_j + \operatorname{ord}_L(w_{jj})\). Since \(w \in K_U\), both \(\operatorname{ord}_L(w_{jj})\) and \(\operatorname{ord}_L(w_{n-1-j, n-1-j})\) are nonnegative, while \(\sigma(w_{jj}) w_{n-1-j, n-1-j} = 1\) gives their sum equal to \(0\); thus \(\operatorname{ord}_L(w_{jj}) = 0\) and \(a_j = a'_j\).)
   - *Evaluation on a cell:* If \(\operatorname{IsSphericalU}(q, \alpha, \varphi)\), \(u \in G_U\) is unipotent, \(k \in K_U\), \(a \in \mathbb{Z}^m\), and \(g = t_{\varpi, n, m}(a) u k\) in \(M_n(L)\) for \(g \in G_U\), then \(\varphi(g) = \mu_a(q, \alpha) \, \varphi(1)\). (Since \(g = t u k\) in \(G_U\) with \(t u\) Borel, sphericity gives \(\varphi(g) = \chi_{\Delta, q, \alpha}(t u)\varphi(1)\), and for each \(i < m\) we have \((t u)_{ii} = \varpi^{a_i}\) and \(\operatorname{ord}_L(\varpi^{a_i}) = a_i\).)
   - *Vanishing outside \(B_U K_U\):* Assuming additionally \(\operatorname{SphericalExistsU}\), completeness of \(L\), \(n \le 2m + 1\), and \(\alpha_i \neq 0\) for all \(i \in \operatorname{Fin}(m)\), if \(\operatorname{IsSphericalU}(q, \alpha, \varphi)\) and \(g \in G_U\) cannot be written as \(g = b k\) with \(\operatorname{IsBorelU}(b)\) and \(k \in K_U\), then \(\varphi(g) = 0\). (Let \(\varphi_0\) be the normalized spherical function from \(\operatorname{SphericalExistsU}\). The indicator truncation \(\psi\) equal to \(\varphi\) on the \(B_U\)–\(K_U\)-saturated set \(\{b k : \operatorname{IsBorelU}(b), k \in K_U\}\) and \(0\) elsewhere is again spherical and satisfies \(\psi(1) = \varphi(1)\); by uniqueness, \(\varphi(g) = \varphi(1)\varphi_0(g) = \psi(1)\varphi_0(g) = \psi(g) = 0\).)

4. **Hecke convolution and action on automorphic forms.**
   Assume \(K \le G\) is commensurated.
   - *Closure under convolution:* If \(f_1, f_2 : G \to R\) are \(K\)-bi-invariant, then \(f_1 *_K f_2\) is \(K\)-bi-invariant. (Right invariance follows directly from right invariance of \(f_2\); left invariance by \(\kappa_1 \in K\) follows by reindexing \(\bar{x} = \kappa_1 \cdot \bar{y}\), writing \(\operatorname{out}(\kappa_1 \cdot \bar{y}) = \kappa_1 \operatorname{out}(\bar{y}) \kappa\) with \(\kappa \in K\), and using left and right invariance of \(f_1\) and left invariance of \(f_2\).) If \(f_1, f_2\) have finite double-coset support, then so does \(f_1 *_K f_2\). (If \((f_1 *_K f_2)(g) \neq 0\), some \(\bar{x}\) has \(f_1(\operatorname{out}(\bar{x})) \neq 0\) and \(f_2(\operatorname{out}(\bar{x})^{-1} g) \neq 0\); by finite double-coset support of \(f_2\), \(\operatorname{out}(\bar{x})^{-1} g = \kappa_1 s \kappa_2\) for some \(s\) in a finite set \(S_2\) and \(\kappa_1, \kappa_2 \in K\). Writing \(\operatorname{out}(\kappa_1 s K) = \kappa_1 s \kappa\) with \(\kappa \in K\) expresses \(g = \bigl(\operatorname{out}(\bar{x})\operatorname{out}(\kappa_1 s K)\bigr)\kappa^{-1} \kappa_2\), and the set of such products \(\operatorname{out}(\bar{x})\operatorname{out}(\bar{y})\) is finite because only finitely many \(\bar{x}\) lie in the support of \(f_1 \circ \operatorname{out}\) and only finitely many \(\bar{y}\) satisfy \(\operatorname{out}(\bar{y}) \in K s K\) for each \(s \in S_2\).)
   - *Multiplicativity of the Hecke action:* For any subgroup \(\Gamma \le G\), \(R\)-module \(W\), representation \(\rho : \Gamma \to \operatorname{Aut}_R(W)\), functions \(f_1, f_2 \in \mathcal{H}_R(G, K)\), and \(\Phi \in \operatorname{AMF}_R(\Gamma, K, \rho)\),
     \[
     (f_1 *_K f_2) \cdot_K \Phi = f_1 \cdot_K (f_2 \cdot_K \Phi).
     \]
     (Evaluating at \(g \in G\), the inner sum in \(f_1 \cdot_K (f_2 \cdot_K \Phi)\) at \(\bar{y} \in G / K\) reindexes via \(\bar{x} = \operatorname{out}(\bar{y}) \cdot \bar{z}\), using right \(K\)-invariance of \(f_2\) and \(\Phi\), to \(\sum^{\mathrm{fin}}_{\bar{x} \in G / K} f_2(\operatorname{out}(\bar{y})^{-1}\operatorname{out}(\bar{x})) \cdot \Phi(g\operatorname{out}(\bar{x}))\). Both \(\{\bar{y} : f_1(\operatorname{out}(\bar{y})) \neq 0\}\) and each translate \(\{\bar{x} : f_2(\operatorname{out}(\bar{y})^{-1}\operatorname{out}(\bar{x})) \neq 0\}\) are finite, so both double sums reduce to ordinary sums over common finite sets, and exchanging the order of summation yields \(((f_1 *_K f_2) \cdot_K \Phi)(g)\).)

---

<!-- lean: Formalism.UG.P.finsum_mul_eq_sum_over_classes -->
**Lemma 1 (Regrouping a finite sum by disjoint classes).** Let \(X, Y\) be types, let \(S \subseteq X\) be a finite subset, let \(\xi, \eta : X \to \mathbb{C}\), let \(\lambda : Y \to \mathbb{C}\), let \(\eta_0 \in \mathbb{C}\), and let \(P \subseteq Y \times X\) be a binary predicate with indicator function \(\mathbf{1}_{P(y, x)}\). Suppose that:
1. for all \(x \in X\), if \(\xi(x) \neq 0\), then \(x \in S\);
2. for all \(x \in X\) and \(y, y' \in Y\), if \(P(y, x)\) and \(P(y', x)\), then \(y = y'\);
3. for all \(x \in X\) and \(y \in Y\), if \(P(y, x)\), then \(\eta(x) = \lambda(y) \eta_0\);
4. for all \(x \in X\), if \(\neg P(y, x)\) for every \(y \in Y\), then \(\eta(x) = 0\).

Then
\[
\sum^{\mathrm{fin}}_{x \in X} \xi(x)\eta(x)
= \left(\sum^{\mathrm{fin}}_{y \in Y} \lambda(y) \sum^{\mathrm{fin}}_{x \in X} \mathbf{1}_{P(y, x)}\xi(x)\right) \eta_0.
\]

*Proof.* First, if \(\xi(x)\eta(x) \neq 0\), then \(\xi(x) \neq 0\), so \(x \in S\) by (1). Hence the support of \(x \mapsto \xi(x)\eta(x)\) is contained in \(S\), and
\[
\sum^{\mathrm{fin}}_{x \in X} \xi(x)\eta(x) = \sum_{x \in S} \xi(x)\eta(x).
\]
Second, for each fixed \(y \in Y\), if \(\mathbf{1}_{P(y, x)}\xi(x) \neq 0\), then \(P(y, x)\) holds and \(\xi(x) \neq 0\), so again \(x \in S\) by (1). Thus
\[
\sum^{\mathrm{fin}}_{x \in X} \mathbf{1}_{P(y, x)}\xi(x) = \sum_{x \in S} \mathbf{1}_{P(y, x)}\xi(x).
\]
Third, consider the subset
\[
T = \bigcup_{x \in S} \{y \in Y : P(y, x)\} \subseteq Y.
\]
By (2), each fiber \(\{y \in Y : P(y, x)\}\) has at most one element; since \(S\) is finite, \(T\) is finite. If \(y \in Y\) satisfies \(\lambda(y)\sum_{x \in S} \mathbf{1}_{P(y, x)}\xi(x) \neq 0\), then \(\sum_{x \in S} \mathbf{1}_{P(y, x)}\xi(x) \neq 0\), so there exists \(x \in S\) with \(\mathbf{1}_{P(y, x)}\xi(x) \neq 0\). For that \(x\), \(P(y, x)\) must hold, so \(y \in T\). Hence the support of the outer summand is contained in \(T\), giving
\[
\sum^{\mathrm{fin}}_{y \in Y} \lambda(y) \sum_{x \in S} \mathbf{1}_{P(y, x)}\xi(x) = \sum_{y \in T} \lambda(y) \sum_{x \in S} \mathbf{1}_{P(y, x)}\xi(x).
\]
Distributing multiplication by \(\lambda(y)\) and \(\eta_0\) inside the finite sums and interchanging the order of summation yields
\[
\left(\sum_{y \in T} \lambda(y) \sum_{x \in S} \mathbf{1}_{P(y, x)}\xi(x)\right)\eta_0
= \sum_{x \in S} \sum_{y \in T} \lambda(y) \, \mathbf{1}_{P(y, x)}\xi(x) \, \eta_0.
\]
It remains to check that for every \(x \in S\),
\[
\xi(x)\eta(x) = \sum_{y \in T} \lambda(y) \, \mathbf{1}_{P(y, x)}\xi(x) \, \eta_0.
\]
Fix \(x \in S\).
- If there exists \(y_0 \in Y\) with \(P(y_0, x)\), then \(y_0 \in T\) by definition of \(T\). For every \(y \in T\) with \(y \neq y_0\), hypothesis (2) implies \(\neg P(y, x)\), so the \(y\)-summand vanishes. Only the \(y_0\)-summand survives, giving \(\lambda(y_0)\xi(x)\eta_0\), which equals \(\xi(x)\eta(x)\) by hypothesis (3).
- If \(\neg P(y, x)\) for every \(y \in Y\), then \(\eta(x) = 0\) by (4), so the left-hand side is \(0\), while every indicator \(\mathbf{1}_{P(y, x)}\) on the right-hand side is \(0\), so the right-hand side is \(0\) as well.

This completes the proof. \(\square\)

---

<!-- lean: Formalism.UG.P.fSatake_chiDelta_one -->
**Lemma 2 (Normalization of the shifted Borel character at the identity).** Let \((L, \operatorname{val}_L)\) be a field with valuation in \(\mathbb{Z}_{\mathrm{mult}}^0\), let \(\sigma : L \to L\) be a ring endomorphism, let \(n, q, m \in \mathbb{N}\), and let \(\alpha \in \mathbb{C}^m\). Then
\[
\chi_{\Delta, q, \alpha}(1) = 1.
\]
(Note that no assumptions on \(\sigma\), \(\operatorname{val}_L\), \(q\), \(m\), \(n\), or the vanishing of entries of \(\alpha\) are required.)

*Proof.* By definition, \(\chi_{\Delta, q, \alpha}(1)\) is the product over \(i \in \operatorname{Fin}(m)\) of factors which equal \(1\) when \(i \ge n\), and equal
\[
\alpha_i^{\operatorname{ord}_L((I_n)_{ii})} \, (q : \mathbb{C})^{-\operatorname{ord}_L((I_n)_{ii})(n - 1 - 2i)}
\]
when \(i < n\). For \(i < n\), the diagonal entry of the identity matrix is \((I_n)_{ii} = 1 \in L\). Since \(\operatorname{val}_L(1) = 1 = \operatorname{ofAdd}(0)\), we have \(\operatorname{ord}_L(1) = 0\). Therefore the exponents of both \(\alpha_i\) and \((q : \mathbb{C})\) are \(0\), and with the convention \(0^0 = 1\) in \(\mathbb{C}\) (covering the cases \(\alpha_i = 0\) or \(q = 0\)), each factor equals \(1 \cdot 1 = 1\). Hence the entire product equals \(1\) (including the empty product when \(m = 0\)). \(\square\)

---

<!-- lean: Formalism.UG.P.fSatake_key -->
**Theorem 3 (Evaluation of the Hecke action at the identity).** Assume \(\operatorname{SphericalExistsU}\). Let \((L, \operatorname{val}_L)\) be a complete field with valuation in \(\mathbb{Z}_{\mathrm{mult}}^0\), let \(\sigma : L \to L\) be a ring endomorphism, let \(\varpi \in L\), and let \(n, q, m \in \mathbb{N}\) satisfy \(\operatorname{IsUnramInv}(\varpi, \sigma, q)\), \(2m \le n\), and \(n \le 2m + 1\). Let \(\alpha \in \mathbb{C}^m\) with \(\alpha_i \neq 0\) for all \(i \in \operatorname{Fin}(m)\), let \(h \in \mathcal{H}_{\mathbb{C}}(G_U, K_U)\), and let \(\varphi : G_U \to \mathbb{C}\) satisfy \(\operatorname{IsSphericalU}(q, \alpha, \varphi)\). Then
\[
\sum^{\mathrm{fin}}_{\bar{x} \in G_U / K_U} h(\operatorname{out}(\bar{x})) \, \varphi(\operatorname{out}(\bar{x}))
= \mathcal{S}_{\varpi, q}(h)(\alpha) \, \varphi(1).
\]

*Proof.* Since \(\operatorname{IsUnramInv}(\varpi, \sigma, q)\) holds, the subgroup \(K_U\) is commensurated in \(G_U\) (Background item 1). Because \(h \in \mathcal{H}_{\mathbb{C}}(G_U, K_U)\), the coset support
\[
S = \{\bar{x} \in G_U / K_U : h(\operatorname{out}(\bar{x})) \neq 0\}
\]
is finite.

We apply Lemma 1 with \(X = G_U / K_U\), \(Y = \mathbb{Z}^m\), finite set \(S\), functions \(\xi(\bar{x}) = h(\operatorname{out}(\bar{x}))\), \(\eta(\bar{x}) = \varphi(\operatorname{out}(\bar{x}))\), \(\lambda(a) = \mu_a(q, \alpha)\), scalar \(\eta_0 = \varphi(1)\), and relation \(P(a, \bar{x}) = P_a(\bar{x})\) stating that there exist \(u \in G_U\) with \(\operatorname{IsUnipU}(u)\) and \(k \in K_U\) such that \(\operatorname{out}(\bar{x}) = t_{\varpi, n, m}(a) \, u \, k\) in \(M_n(L)\). The right-hand side of Lemma 1 matches \(\mathcal{S}_{\varpi, q}(h)(\alpha)\,\varphi(1)\) by definition of \(\mathcal{S}_{\varpi, q}\). We verify the four hypotheses of Lemma 1:
1. *Support:* By definition of \(S\), \(h(\operatorname{out}(\bar{x})) \neq 0\) implies \(\bar{x} \in S\).
2. *Disjointness:* If \(P_a(\bar{x})\) and \(P_{a'}(\bar{x})\) both hold, then there exist unipotent \(u, u' \in G_U\) and \(k, k' \in K_U\) such that
   \[
   t_{\varpi, n, m}(a) \, u \, k = \operatorname{out}(\bar{x}) = t_{\varpi, n, m}(a') \, u' \, k'
   \]
   in \(M_n(L)\). Since \(\operatorname{IsUnramInv}(\varpi, \sigma, q)\) and \(2m \le n\), cell uniqueness (Background item 3) yields \(a = a'\).
3. *Value on each class:* If \(P_a(\bar{x})\) holds, then \(\operatorname{out}(\bar{x}) = t_{\varpi, n, m}(a) \, u \, k\) with \(\operatorname{IsUnipU}(u)\) and \(k \in K_U\). Since \(\operatorname{IsUnramInv}(\varpi, \sigma, q)\), \(2m \le n\), and \(\operatorname{IsSphericalU}(q, \alpha, \varphi)\), evaluation on a cell (Background item 3) yields \(\varphi(\operatorname{out}(\bar{x})) = \mu_a(q, \alpha)\,\varphi(1)\).
4. *Vanishing outside all classes:* Suppose \(\bar{x} \in G_U / K_U\) satisfies \(\neg P_a(\bar{x})\) for every \(a \in \mathbb{Z}^m\). Then \(\operatorname{out}(\bar{x})\) cannot be written as \(b k\) with \(b, k \in G_U\), \(\operatorname{IsBorelU}(b)\), and \(k \in K_U\): for if \(\operatorname{out}(\bar{x}) = b k\), cell existence (Background item 3, using \(2m \le n \le 2m + 1\)) would produce \(a \in \mathbb{Z}^m\), unipotent \(u \in G_U\), and \(k' \in K_U\) with \(b k = t_{\varpi, n, m}(a) \, u \, k'\), giving \(P_a(\bar{x})\), a contradiction. Therefore, by vanishing outside \(B_U K_U\) (Background item 3, using \(\operatorname{SphericalExistsU}\), completeness of \(L\), \(2m \le n \le 2m + 1\), and \(\alpha_i \neq 0\) for all \(i\)), we have \(\varphi(\operatorname{out}(\bar{x})) = 0\).

Lemma 1 now gives the stated identity. \(\square\)

---

<!-- lean: Formalism.UG.P.fSatake_hAct_sph -->
**Lemma 4 (Preservation of sphericity under the Hecke action).** Let \((L, \operatorname{val}_L)\) be a field with valuation in \(\mathbb{Z}_{\mathrm{mult}}^0\), let \(\sigma : L \to L\) be a ring endomorphism, and let \(n, q, m \in \mathbb{N}\) and \(\alpha \in \mathbb{C}^m\). If \(h \in \mathcal{H}_{\mathbb{C}}(G_U, K_U)\) and \(\varphi : G_U \to \mathbb{C}\) satisfies \(\operatorname{IsSphericalU}(q, \alpha, \varphi)\), then \(h \cdot_{K_U} \varphi\) also satisfies \(\operatorname{IsSphericalU}(q, \alpha, h \cdot_{K_U} \varphi)\).

*(Note that this lemma requires only \(K_U\)-bi-invariance of \(h\) and sphericity of \(\varphi\); it does not assume \(\operatorname{IsUnramInv}\), completeness, \(2m \le n \le 2m + 1\), or \(\alpha_i \neq 0\).)*

*Proof.* First observe two consequences of \(\operatorname{IsSphericalU}(q, \alpha, \varphi)\):
- For every \(g_0 \in G_U\) and \(\kappa \in K_U\), since the identity \(1 \in G_U\) is upper triangular (\(\operatorname{IsBorelU}(1)\)) and \(\chi_{\Delta, q, \alpha}(1) = 1\) by Lemma 2,
  \[
  \varphi(g_0 \kappa) = \varphi(1 \cdot g_0 \cdot \kappa) = \chi_{\Delta, q, \alpha}(1)\,\varphi(g_0) = \varphi(g_0).
  \]
- For every \(b, g_0 \in G_U\) with \(\operatorname{IsBorelU}(b)\), since \(1 \in K_U\),
  \[
  \varphi(b g_0) = \varphi(b g_0 \cdot 1) = \chi_{\Delta, q, \alpha}(b)\,\varphi(g_0).
  \]

Now let \(b, g, k \in G_U\) with \(\operatorname{IsBorelU}(b)\) and \(k \in K_U\). Using the left transformation law and factoring the constant \(\chi_{\Delta, q, \alpha}(b)\) out of the finitely supported sum (which is valid for any scalar in \(\mathbb{C}\), including \(0\)), we obtain
\[
\begin{array}{rl}
(h \cdot_{K_U} \varphi)(b g k)
&= \sum^{\mathrm{fin}}_{\bar{x} \in G_U / K_U} h(\operatorname{out}(\bar{x})) \, \varphi\bigl(b(g (k\,\operatorname{out}(\bar{x})))\bigr) \\
&= \sum^{\mathrm{fin}}_{\bar{x} \in G_U / K_U} \chi_{\Delta, q, \alpha}(b) \, h(\operatorname{out}(\bar{x})) \, \varphi\bigl(g(k\,\operatorname{out}(\bar{x}))\bigr) \\
&= \chi_{\Delta, q, \alpha}(b) \sum^{\mathrm{fin}}_{\bar{x} \in G_U / K_U} h(\operatorname{out}(\bar{x})) \, \varphi\bigl(g(k\,\operatorname{out}(\bar{x}))\bigr).
\end{array}
\]
To identify the remaining sum with \((h \cdot_{K_U} \varphi)(g)\), apply the bijection \(\bar{x} \mapsto k \cdot \bar{x}\) on \(G_U / K_U\):
\[
\sum^{\mathrm{fin}}_{\bar{x} \in G_U / K_U} h(\operatorname{out}(\bar{x})) \, \varphi(g\,\operatorname{out}(\bar{x}))
= \sum^{\mathrm{fin}}_{\bar{x} \in G_U / K_U} h(\operatorname{out}(k \cdot \bar{x})) \, \varphi(g\,\operatorname{out}(k \cdot \bar{x})).
\]
For each \(\bar{x} \in G_U / K_U\), choose \(\kappa \in K_U\) such that \(\operatorname{out}(k \cdot \bar{x}) = k\,\operatorname{out}(\bar{x})\,\kappa\). Since \(h\) is \(K_U\)-bi-invariant (as \(h \in \mathcal{H}_{\mathbb{C}}(G_U, K_U)\)) and \(k, \kappa \in K_U\), we have
\[
h(\operatorname{out}(k \cdot \bar{x})) = h(k\,\operatorname{out}(\bar{x})\,\kappa) = h(\operatorname{out}(\bar{x})).
\]
Since \(\varphi\) is right \(K_U\)-invariant, we also have
\[
\varphi(g\,\operatorname{out}(k \cdot \bar{x})) = \varphi\bigl((g(k\,\operatorname{out}(\bar{x})))\kappa\bigr) = \varphi\bigl(g(k\,\operatorname{out}(\bar{x}))\bigr).
\]
Therefore
\[
(h \cdot_{K_U} \varphi)(b g k)
= \chi_{\Delta, q, \alpha}(b) \sum^{\mathrm{fin}}_{\bar{x} \in G_U / K_U} h(\operatorname{out}(\bar{x})) \, \varphi(g\,\operatorname{out}(\bar{x}))
= \chi_{\Delta, q, \alpha}(b) \, (h \cdot_{K_U} \varphi)(g),
\]
so \(h \cdot_{K_U} \varphi\) is spherical with parameters \(q, \alpha\). \(\square\)

---

<!-- lean: Formalism.UG.P.satake_transform_inert_prime -->
**Theorem 5 (Eigenfunction property of spherical functions for the Satake transform).** The implication \(\operatorname{SphericalExistsU} \implies \operatorname{SatakeInert}\) holds. That is, assuming \(\operatorname{SphericalExistsU}\), for every complete field \((L, \operatorname{val}_L)\) with valuation in \(\mathbb{Z}_{\mathrm{mult}}^0\), every \(\varpi \in L\), every ring endomorphism \(\sigma : L \to L\), all \(q, n, m \in \mathbb{N}\) with \(\operatorname{IsUnramInv}(\varpi, \sigma, q)\) and \(2m \le n \le 2m + 1\), every \(\alpha \in \mathbb{C}^m\) with \(\alpha_i \neq 0\) for all \(i \in \operatorname{Fin}(m)\), every \(h \in \mathcal{H}_{\mathbb{C}}(G_U, K_U)\), and every \(\varphi : G_U \to \mathbb{C}\) satisfying \(\operatorname{IsSphericalU}(q, \alpha, \varphi)\),
\[
h \cdot_{K_U} \varphi = \mathcal{S}_{\varpi, q}(h)(\alpha) \cdot \varphi.
\]

*(Conditional on the unproved hypothesis \(\operatorname{SphericalExistsU}\).)*

*Proof.* Apply \(\operatorname{SphericalExistsU}\) to obtain a spherical function \(\varphi_0 : G_U \to \mathbb{C}\) such that every spherical function \(\psi : G_U \to \mathbb{C}\) with parameters \(q, \alpha\) satisfies \(\psi(g) = \psi(1)\varphi_0(g)\) for all \(g \in G_U\).

By Lemma 4, \(h \cdot_{K_U} \varphi\) is spherical with parameters \(q, \alpha\). Applying uniqueness to both \(h \cdot_{K_U} \varphi\) and \(\varphi\) yields, for every \(g \in G_U\),
\[
(h \cdot_{K_U} \varphi)(g) = (h \cdot_{K_U} \varphi)(1) \, \varphi_0(g)
\qquad\text{and}\qquad
\varphi(g) = \varphi(1) \, \varphi_0(g).
\]
By definition of the Hecke action and Theorem 3,
\[
(h \cdot_{K_U} \varphi)(1)
= \sum^{\mathrm{fin}}_{\bar{x} \in G_U / K_U} h(\operatorname{out}(\bar{x})) \, \varphi(1 \cdot \operatorname{out}(\bar{x}))
= \mathcal{S}_{\varpi, q}(h)(\alpha) \, \varphi(1).
\]
Substituting this into the formula for \((h \cdot_{K_U} \varphi)(g)\) gives, for every \(g \in G_U\),
\[
(h \cdot_{K_U} \varphi)(g)
= \bigl(\mathcal{S}_{\varpi, q}(h)(\alpha) \, \varphi(1)\bigr)\varphi_0(g)
= \mathcal{S}_{\varpi, q}(h)(\alpha)\bigl(\varphi(1)\varphi_0(g)\bigr)
= \mathcal{S}_{\varpi, q}(h)(\alpha)\,\varphi(g).
\]
Hence \(h \cdot_{K_U} \varphi = \mathcal{S}_{\varpi, q}(h)(\alpha) \cdot \varphi\). \(\square\)

---

<!-- lean: Formalism.UG.P.satake_transform_multiplicative -->
**Theorem 6 (Multiplicativity of the Satake transform under Hecke convolution).** The implication \(\operatorname{SphericalExistsU} \implies \operatorname{SatMul}\) holds. That is, assuming \(\operatorname{SphericalExistsU}\), for every complete field \((L, \operatorname{val}_L)\) with valuation in \(\mathbb{Z}_{\mathrm{mult}}^0\), every \(\varpi \in L\), every ring endomorphism \(\sigma : L \to L\), all \(q, n, m \in \mathbb{N}\) with \(\operatorname{IsUnramInv}(\varpi, \sigma, q)\) and \(2m \le n \le 2m + 1\), every \(\alpha \in \mathbb{C}^m\) with \(\alpha_i \neq 0\) for all \(i \in \operatorname{Fin}(m)\), and all \(h_1, h_2 \in \mathcal{H}_{\mathbb{C}}(G_U, K_U)\),
\[
\mathcal{S}_{\varpi, q}(h_1 *_{K_U} h_2)(\alpha) = \mathcal{S}_{\varpi, q}(h_1)(\alpha) \, \mathcal{S}_{\varpi, q}(h_2)(\alpha).
\]

*(Conditional on the unproved hypothesis \(\operatorname{SphericalExistsU}\).)*

*Proof.* By \(\operatorname{SphericalExistsU}\), there exists \(\varphi_0 : G_U \to \mathbb{C}\) with \(\operatorname{IsSphericalU}(q, \alpha, \varphi_0)\) and \(\varphi_0(1) = 1\). By Theorem 5, for every \(h \in \mathcal{H}_{\mathbb{C}}(G_U, K_U)\) and every spherical function \(\varphi : G_U \to \mathbb{C}\) with parameters \(q, \alpha\),
\[
h \cdot_{K_U} \varphi = \mathcal{S}_{\varpi, q}(h)(\alpha) \cdot \varphi.
\]

Because \(\operatorname{IsUnramInv}(\varpi, \sigma, q)\) holds, \(K_U\) is commensurated in \(G_U\) (Background item 1). By closure of the Hecke module under convolution (Background item 4), \(h_1 *_{K_U} h_2 \in \mathcal{H}_{\mathbb{C}}(G_U, K_U)\).

Consider the trivial subgroup \(\Gamma = \{1\} \le G_U\) and the trivial representation \(\mathbf{1} : \{1\} \to \operatorname{Aut}_{\mathbb{C}}(\mathbb{C})\). Since \(1 \in G_U\) is upper triangular and \(\chi_{\Delta, q, \alpha}(1) = 1\) by Lemma 2, for all \(g \in G_U\) and \(\kappa \in K_U\) we have
\[
\varphi_0(1 \cdot g \cdot \kappa) = \chi_{\Delta, q, \alpha}(1)\,\varphi_0(g) = \varphi_0(g) = \mathbf{1}(1)(\varphi_0(g)).
\]
Thus \(\varphi_0 \in \operatorname{AMF}_{\mathbb{C}}(\{1\}, K_U, \mathbf{1})\). By multiplicativity of the Hecke action (Background item 4),
\[
(h_1 *_{K_U} h_2) \cdot_{K_U} \varphi_0 = h_1 \cdot_{K_U} (h_2 \cdot_{K_U} \varphi_0).
\]

Moreover, any scalar multiple \(\lambda_0 \cdot \varphi_0\) of a spherical function is again spherical: for all \(b, g, k \in G_U\) with \(\operatorname{IsBorelU}(b)\) and \(k \in K_U\),
\[
(\lambda_0 \cdot \varphi_0)(b g k) = \lambda_0\,\bigl(\chi_{\Delta, q, \alpha}(b)\,\varphi_0(g)\bigr) = \chi_{\Delta, q, \alpha}(b)\,\bigl(\lambda_0\,\varphi_0(g)\bigr).
\]
In particular, \(\mathcal{S}_{\varpi, q}(h_2)(\alpha) \cdot \varphi_0\) satisfies \(\operatorname{IsSphericalU}(q, \alpha, \cdot)\). Applying the eigenfunction identity three times — to \((h_1 *_{K_U} h_2, \varphi_0)\), to \((h_2, \varphi_0)\), and to \((h_1, \mathcal{S}_{\varpi, q}(h_2)(\alpha) \cdot \varphi_0)\) — yields
\[
\mathcal{S}_{\varpi, q}(h_1 *_{K_U} h_2)(\alpha) \cdot \varphi_0
= \mathcal{S}_{\varpi, q}(h_1)(\alpha) \cdot \bigl(\mathcal{S}_{\varpi, q}(h_2)(\alpha) \cdot \varphi_0\bigr).
\]
Evaluating both sides at \(1 \in G_U\) and using \(\varphi_0(1) = 1\) gives
\[
\mathcal{S}_{\varpi, q}(h_1 *_{K_U} h_2)(\alpha) = \mathcal{S}_{\varpi, q}(h_1)(\alpha)\,\mathcal{S}_{\varpi, q}(h_2)(\alpha). \qquad \square
\]
