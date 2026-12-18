---
module: "src/Formalism/LocalRingCardinality/DataSpaces.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We introduce the data structures for CM number fields, Hermitian spaces equipped with signatures and unimodular lattices, and a parametrized package of Hermitian spaces. The main constructions are a CM datum on a quadratic extension \(F \subset E\), a Hermitian space datum with a chosen frame, signature map, and unimodular lattice, and a space package collecting families \(X_j\), \(Y_j\), \(W_j\), and \(V_j\) of Hermitian spaces together with isometric embeddings, anisotropic vectors, hyperbolic pairs, and finite-adelic congruence conditions, followed by several structural propositions on positive definiteness and signatures stated without proof.

Let \(E\) be a number field with involution \(a \mapsto a^*\), and let \(\mathcal O_E\) be its ring of integers. An embedding of \(E\) is a ring homomorphism \(\varphi : E \to \mathbb C\). For a complex number \(z\), write \(\overline z\) for its complex conjugate. Write \(\operatorname{Fin}(n) = \{0, \dots, n-1\}\).

For a Hermitian form \(h\) on an \(E\)-vector space \(U\) and an \(\mathcal O_E\)-submodule \(L \subseteq U\), define the dual lattice
\[
L_h^\vee = \{\, x \in U : h(y, x) \in \mathcal O_E \text{ for every } y \in L \,\}.
\]
Then \(L\) is unimodular for \(h\) if \(L_h^\vee = L\).

For a complex matrix \(J\) and natural numbers \(p, q\), let \(J_{p,q}\) be the block diagonal matrix with an identity block of size \(p\) and a negative identity block of size \(q\). The signature condition \(\operatorname{HasSignature}(J; p, q)\) means that there exist a bijection \(\varepsilon\) from the index set of \(J\) to \(\operatorname{Fin}(p) \oplus \operatorname{Fin}(q)\) and an invertible complex matrix \(P\) indexed by \(\operatorname{Fin}(p) \oplus \operatorname{Fin}(q)\) such that
\[
P^* \operatorname{reindex}_{\varepsilon,\varepsilon}(J) P = J_{p,q},
\]
where \(\operatorname{reindex}_{\varepsilon,\varepsilon}(J)\) is obtained by reindexing both rows and columns of \(J\) via \(\varepsilon\), and \(P^*\) is the conjugate transpose of \(P\).

For a Hermitian form \(h\) on an \(E\)-vector space \(U\) and a natural number \(n\), an \(\mathcal O_E\)-submodule \(L \subseteq U\) is an orthonormal \(\mathcal O_E\)-lattice of rank \(n\) for \(h\) if there exist \(u_0, \dots, u_{n-1} \in U\) such that \((u_i)_{i \in \operatorname{Fin}(n)}\) is an \(E\)-basis of \(U\), spans \(L\) over \(\mathcal O_E\), and satisfies \(h(u_i, u_j) = \delta_{ij}\) for all \(i, j \in \operatorname{Fin}(n)\).

For a ring homomorphism \(\sigma : A \to A\) and a matrix \(M\) over \(A\), let \(\operatorname{cT}(\sigma)(M)\) be the transpose of the matrix obtained by applying \(\sigma\) entrywise to \(M\).

A rank datum \(\mathcal R\) supplies a frame with order parameter \(\operatorname{ord} \in \mathbb N\) and natural numbers \(k_{\mathcal R}, m_{\mathcal R}, t_{\mathcal R}\) with \(k_{\mathcal R}\) and \(m_{\mathcal R}\) even and \(t_{\mathcal R}\) odd, satisfying \(2 \le m_{\mathcal R}\), \(m_{\mathcal R} + 3 \le k_{\mathcal R}\), \((k_{\mathcal R} + m_{\mathcal R} - 1) + 5 \le t_{\mathcal R}\), \(3m_{\mathcal R} < t_{\mathcal R}\), \(m_{\mathcal R} \le 2\operatorname{ord}\), \(2\operatorname{ord} \le k_{\mathcal R}\), and \(m_{\mathcal R}^2 \le k_{\mathcal R} + m_{\mathcal R}(t_{\mathcal R} + 1)\). From \(\mathcal R\) one defines
\[
r_{\mathcal R} = k_{\mathcal R} + m_{\mathcal R} - 1, \qquad
r_{S,\mathcal R} = \frac{m_{\mathcal R}}{2} - 1, \qquad
n_{V,\mathcal R} = r_{\mathcal R} + t_{\mathcal R},
\]
\[
N_{\mathcal R}(j) = k_{\mathcal R} + j(t_{\mathcal R} + 1), \qquad
\operatorname{rankY}_{\mathcal R}(j) = r_{\mathcal R} + j\, t_{\mathcal R}, \qquad
\operatorname{rankX}'_{\mathcal R} = r_{\mathcal R} + m_{\mathcal R} t_{\mathcal R},
\]
\[
\operatorname{sigY}_0(\mathcal R) = (k_{\mathcal R} + r_{S,\mathcal R},\; r_{S,\mathcal R} + 1), \qquad
\operatorname{sigW}_{\mathcal R}(j) = (k_{\mathcal R} + j - 1,\; m_{\mathcal R} - j),
\]
with natural-number subtraction and division.

<!-- lean: Formalism.BasicNotions.CMData -->
**Definition 1 (CM data).** Let \(F\) and \(E\) be number fields, with an involution \(*\) on \(E\) and an \(F\)-algebra structure on \(E\). A CM datum on \(F \subset E\) consists of the following four conditions:

1. \(E\) is an unramified CM field, meaning that:
   (a) \(E\) is totally complex;
   (b) for every embedding \(\varphi : E \to \mathbb C\) and every \(a \in E\), \(\varphi(a^*) = \overline{\varphi(a)}\);
   (c) for every maximal ideal \(\mathfrak p\) of \(\mathcal O_E\), there exist \(\theta, \eta \in \mathcal O_E\) such that \(\eta = \theta^*\) in \(E\) and \(\theta - \eta \notin \mathfrak p\).
2. \(F\) is totally real.
3. The field extension degree satisfies \([E : F] = 2\).
4. For every \(a \in E\), \(a^* = a\) if and only if \(a\) lies in the image of \(F \hookrightarrow E\).

<!-- lean: Formalism.BasicNotions.CMData.sig -->
**Definition 2 (CM involution as an \(F\)-algebra endomorphism).** Given a CM datum \(c\) on \(F \subset E\), the map \(\sigma_c : E \to E\) is the \(F\)-algebra endomorphism sending \(a\) to \(a^*\). It is \(F\)-linear because the fixed field of \(*\) is exactly the image of \(F\).

<!-- lean: Formalism.BasicNotions.HSpace -->
**Definition 3 (Hermitian space with signature and lattice).** A Hermitian space datum \(H\) over \(E\) consists of the following data:

1. A finite-dimensional \(E\)-vector space \(U_H\) with a compatible \(\mathcal O_E\)-module structure (scalar multiplication by \(\mathcal O_E\) agrees with restriction of scalars from \(E\)).
2. A Hermitian sesquilinear form \(\beta_H : U_H \times U_H \to E\) (conjugate-linear in the first variable and \(E\)-linear in the second) that is Hermitian-symmetric (\(\beta_H(x, y) = \beta_H(y, x)^*\)) and nondegenerate.
3. A natural number \(n_H = \dim_E U_H\).
4. An \(E\)-basis \(\operatorname{frame}_H\) of \(U_H\) indexed by \(\operatorname{Fin}(n_H)\).
5. A signature map \(\operatorname{sig}_H : (E \to \mathbb C) \to \mathbb N \times \mathbb N\).
6. An \(\mathcal O_E\)-lattice \(L_{0,H} \subseteq U_H\)—that is, a finitely generated \(\mathcal O_E\)-submodule spanning \(U_H\) over \(E\)—that is unimodular for \(\beta_H\).

<!-- lean: Formalism.BasicNotions.HSpace.gram -->
**Definition 4 (Gram matrix).** For a Hermitian space datum \(H\), its Gram matrix \(\Gamma_H\) is the \(n_H \times n_H\) matrix over \(E\) with \((i, j)\)-entry
\[
(\Gamma_H)_{ij} = \beta_H\bigl(\operatorname{frame}_H(i), \operatorname{frame}_H(j)\bigr).
\]

<!-- lean: Formalism.BasicNotions.HSpace.hD -->
**Definition 5 (Opposite-pairing function).** For a Hermitian space datum \(H\), the opposite pairing \(\delta_H : U_H \times U_H \to E\) is defined by
\[
\delta_H(x, y) = \beta_H(y, x).
\]

<!-- lean: Formalism.BasicNotions.HSpace.SigOK -->
**Definition 6 (Signature compatibility).** A Hermitian space datum \(H\) is signature-valid if, for every embedding \(\varphi : E \to \mathbb C\), the matrix obtained by applying \(\varphi\) entrywise to \(\Gamma_H\) has signature \(\operatorname{sig}_H(\varphi)\) in the sense of \(\operatorname{HasSignature}\).

<!-- lean: Formalism.BasicNotions.HSpace.IsDefinite -->
**Definition 7 (Definite at every embedding).** A Hermitian space datum \(H\) is definite at every embedding if for every embedding \(\varphi : E \to \mathbb C\),
\[
\operatorname{sig}_H(\varphi) = (n_H, 0) \quad\text{or}\quad \operatorname{sig}_H(\varphi) = (0, n_H).
\]
The sign may depend on \(\varphi\).

<!-- lean: Formalism.BasicNotions.HSpace.IsPosDef -->
**Definition 8 (Positive definite at every embedding).** A Hermitian space datum \(H\) is positive definite at every embedding if for every embedding \(\varphi : E \to \mathbb C\),
\[
\operatorname{sig}_H(\varphi) = (n_H, 0).
\]

<!-- lean: Formalism.BasicNotions.HSpace.IsDefOneSign -->
**Definition 9 (One sign at all embeddings).** A Hermitian space datum \(H\) has one sign at all embeddings if either
\[
\forall \varphi,\ \operatorname{sig}_H(\varphi) = (n_H, 0),
\qquad\text{or}\qquad
\forall \varphi,\ \operatorname{sig}_H(\varphi) = (0, n_H).
\]

<!-- lean: Formalism.BasicNotions.HSpace.IsIsomEmb -->
**Definition 10 (Isometric embedding).** Let \(H\) and \(H'\) be Hermitian space data over \(E\). An \(E\)-linear map \(\kappa : U_H \to U_{H'}\) is an isometric embedding if \(\beta_{H'}(\kappa x, \kappa y) = \beta_H(x, y)\) for all \(x, y \in U_H\).

<!-- lean: Formalism.BasicNotions.sigYD -->
**Definition 11 (Signature formula for the intermediate spaces).** For a rank datum \(\mathcal R\) and \(j \in \mathbb N\), define
\[
\operatorname{sigYD}_{\mathcal R}(j)
=
\left(
\operatorname{rankY}_{\mathcal R}(j) - \left\lfloor\frac{m_{\mathcal R} - j}{2}\right\rfloor,\;
\left\lfloor\frac{m_{\mathcal R} - j}{2}\right\rfloor
\right),
\]
where the subtraction is truncated natural-number subtraction.

<!-- lean: Formalism.BasicNotions.Spaces -->
**Definition 12 (Parametrized space package).** Fix a rank datum \(\mathcal R\) and number fields \(F \subset E\) with an involution on \(E\). A space package \(\mathcal S\) over \((\mathcal R, F, E)\) consists of the following data and conditions.

1. A CM datum \(c_{\mathcal S}\) on \(F \subset E\), with endomorphism \(\sigma_{c_{\mathcal S}}\).
2. A prime natural number \(T_{\mathcal S}\).
3. A sequence \(X_j^{\mathcal S}\) of signature-valid Hermitian space data over \(E\) such that for \(j \le m_{\mathcal R}\), \(n_{X_j^{\mathcal S}} = N_{\mathcal R}(j)\) and \(X_j^{\mathcal S}\) is definite at every embedding.
4. A signature-valid Hermitian space datum \(X'_{\mathcal S}\) with \(n_{X'_{\mathcal S}} = \operatorname{rankX}'_{\mathcal R}\), an \(E\)-linear isometric embedding \(\iota_{X'}^{\mathcal S} : U_{X'_{\mathcal S}} \to U_{X_{m_{\mathcal R}}^{\mathcal S}}\), and a vector \(z_{\mathcal S} \in U_{X_{m_{\mathcal R}}^{\mathcal S}}\) satisfying
   \[
   \beta_{X_{m_{\mathcal R}}^{\mathcal S}}(z_{\mathcal S}, z_{\mathcal S}) \ne 0
   \qquad\text{and}\qquad
   \beta_{X_{m_{\mathcal R}}^{\mathcal S}}(\iota_{X'}^{\mathcal S} x, z_{\mathcal S}) = 0
   \]
   for all \(x \in U_{X'_{\mathcal S}}\).
5. A sequence \(Y_j^{\mathcal S}\) of signature-valid Hermitian space data over \(E\) such that \(n_{Y_j^{\mathcal S}} = \operatorname{rankY}_{\mathcal R}(j)\) for \(j \le m_{\mathcal R}\).
6. For each \(j \in \mathbb N\), an \(E\)-linear map \(\iota_{XY,j}^{\mathcal S} : U_{X_j^{\mathcal S}} \to U_{Y_j^{\mathcal S}}\) that is an isometric embedding whenever \(j < m_{\mathcal R}\).
7. An \(E\)-linear equivalence \(e_{Ym}^{\mathcal S} : U_{X'_{\mathcal S}} \xrightarrow{\sim} U_{Y_{m_{\mathcal R}}^{\mathcal S}}\) that is an isometric embedding.
8. A vector \(z_{m,\mathcal S} \in U_{Y_0^{\mathcal S}}\) satisfying \(\beta_{Y_0^{\mathcal S}}(z_{m,\mathcal S}, z_{m,\mathcal S}) = -T_{\mathcal S}\) in \(E\) and \(\beta_{Y_0^{\mathcal S}}(\iota_{XY,0}^{\mathcal S} x, z_{m,\mathcal S}) = 0\) for all \(x \in U_{X_0^{\mathcal S}}\).
9. Families \(a_i^{\mathcal S}, b_i^{\mathcal S} \in U_{Y_0^{\mathcal S}}\) (\(i \in \operatorname{Fin}(r_{S,\mathcal R})\)) satisfying
   \[
   \beta_{Y_0^{\mathcal S}}(a_i^{\mathcal S}, a_{i'}^{\mathcal S}) = 0, \qquad
   \beta_{Y_0^{\mathcal S}}(b_i^{\mathcal S}, b_{i'}^{\mathcal S}) = 0, \qquad
   \beta_{Y_0^{\mathcal S}}(a_i^{\mathcal S}, b_{i'}^{\mathcal S}) = \delta_{i,i'},
   \]
   and orthogonal to both \(\iota_{XY,0}^{\mathcal S}(U_{X_0^{\mathcal S}})\) and \(z_{m,\mathcal S}\).
10. The base signature condition \(\operatorname{sig}_{Y_0^{\mathcal S}}(\varphi) = \operatorname{sigY}_0(\mathcal R)\) for every embedding \(\varphi : E \to \mathbb C\).
11. A sequence \(W_j^{\mathcal S}\) of signature-valid Hermitian space data over \(E\) such that for \(1 \le j \le m_{\mathcal R}\), \(n_{W_j^{\mathcal S}} = r_{\mathcal R}\) and \(\operatorname{sig}_{W_j^{\mathcal S}}(\varphi) = \operatorname{sigW}_{\mathcal R}(j)\) for every embedding \(\varphi : E \to \mathbb C\).
12. The base isometric graded condition: let \(\mathbb A_F^{\mathrm{fin}}\) be the finite adele ring of \(F\), let \(\operatorname{incl}_E : E \to E \otimes_F \mathbb A_F^{\mathrm{fin}}\) send \(a \mapsto a \otimes 1\), and let \(\sigma_{\mathbb A} = \sigma_{c_{\mathcal S}} \otimes \mathrm{id}_{\mathbb A_F^{\mathrm{fin}}}\). For every \(j\) with \(1 \le j \le m_{\mathcal R}\), there exist a bijection \(\epsilon_j : \operatorname{Fin}(n_{Y_0^{\mathcal S}}) \to \operatorname{Fin}(n_{W_j^{\mathcal S}})\) and an invertible matrix \(g_j \in \mathrm{GL}_{n_{W_j^{\mathcal S}}}(E \otimes_F \mathbb A_F^{\mathrm{fin}})\) such that
    \[
    \operatorname{cT}(\sigma_{\mathbb A})(g_j)\,
    \operatorname{reindex}_{\epsilon_j,\epsilon_j}(\Gamma_{Y_0^{\mathcal S}})^{\operatorname{incl}_E}
    \, g_j
    =
    \Gamma_{W_j^{\mathcal S}}^{\operatorname{incl}_E},
    \]
    where the superscript \(\operatorname{incl}_E\) denotes entrywise application of \(\operatorname{incl}_E\).
13. A sequence \(V_j^{\mathcal S}\) of signature-valid Hermitian space data over \(E\) with \(n_{V_j^{\mathcal S}} = n_{V,\mathcal R}\) for \(1 \le j \le m_{\mathcal R}\), together with a sign flag \(\eta_j^{\mathcal S} \in \{\mathrm{true}, \mathrm{false}\}\) such that for \(1 \le j \le m_{\mathcal R}\), the lattice \(L_{0,V_j^{\mathcal S}}\) is an orthonormal \(\mathcal O_E\)-lattice of rank \(n_{V,\mathcal R}\) for the form
    \[
    h_j^{\mathcal S} =
    \begin{cases}
    -\beta_{V_j^{\mathcal S}}, & \text{if } \eta_j^{\mathcal S} \text{ is true},\\
    \beta_{V_j^{\mathcal S}}, & \text{if } \eta_j^{\mathcal S} \text{ is false}.
    \end{cases}
    \]

<!-- lean: Formalism.BasicNotions.Spaces.bridge_hD -->
**Definition 13 (Opposite pairing symmetry condition).** This condition states that for every number field \(E\) with involution, every Hermitian space datum \(H\) over \(E\), and all \(x, y \in U_H\),
\[
\delta_H(x, y) = \beta_H(x, y)^*,
\]
equivalently \(\beta_H(y, x) = \beta_H(x, y)^*\).

<!-- lean: Formalism.BasicNotions.Spaces.bridge_sigRank -->
**Definition 14 (Signature rank sum condition).** This condition states that for every number field \(E\) with involution, every signature-valid Hermitian space datum \(H\) over \(E\), and every embedding \(\varphi : E \to \mathbb C\),
\[
\bigl(\operatorname{sig}_H(\varphi)\bigr)_1 + \bigl(\operatorname{sig}_H(\varphi)\bigr)_2 = n_H.
\]

<!-- lean: Formalism.BasicNotions.BaseSpacePosDef -->
**Definition 15 (Positive definiteness of the base space).** For a fixed rank datum \(\mathcal R\) and number fields \(F \subset E\) with involution, this condition states that for every space package \(\mathcal S\) over \((\mathcal R, F, E)\), the base space \(X_0^{\mathcal S}\) is positive definite at every embedding.

<!-- lean: Formalism.BasicNotions.FactXmDef -->
**Definition 16 (Definiteness of the top intermediate spaces and signature equivalence).** For a fixed rank datum \(\mathcal R\) and number fields \(F \subset E\) with involution, this condition states that for every space package \(\mathcal S\) over \((\mathcal R, F, E)\):
1. \(X'_{\mathcal S}\) is definite at every embedding;
2. \(Y_{m_{\mathcal R}}^{\mathcal S}\) is definite at every embedding;
3. for every embedding \(\varphi : E \to \mathbb C\),
\[
\operatorname{sig}_{X_{m_{\mathcal R}}^{\mathcal S}}(\varphi) = \bigl(N_{\mathcal R}(m_{\mathcal R}), 0\bigr)
\iff
\operatorname{sig}_{X'_{\mathcal S}}(\varphi) = (\operatorname{rankX}'_{\mathcal R}, 0).
\]

<!-- lean: Formalism.BasicNotions.FactVSig -->
**Definition 17 (Signatures of the orthonormal-lattice spaces).** For a fixed rank datum \(\mathcal R\) and number fields \(F \subset E\) with involution, this condition states that for every space package \(\mathcal S\), every \(j\) with \(1 \le j \le m_{\mathcal R}\), and every embedding \(\varphi : E \to \mathbb C\),
\[
\operatorname{sig}_{V_j^{\mathcal S}}(\varphi) =
\begin{cases}
(0, n_{V,\mathcal R}), & \text{if } \eta_j^{\mathcal S} \text{ is true},\\
(n_{V,\mathcal R}, 0), & \text{if } \eta_j^{\mathcal S} \text{ is false}.
\end{cases}
\]

<!-- lean: Formalism.BasicNotions.FactWmPosDef -->
**Definition 18 (Positive definiteness of the top graded space).** For a fixed rank datum \(\mathcal R\) and number fields \(F \subset E\) with involution, this condition states that for every space package \(\mathcal S\) over \((\mathcal R, F, E)\), the space \(W_{m_{\mathcal R}}^{\mathcal S}\) is positive definite at every embedding.

<!-- lean: Formalism.BasicNotions.FactSigYD -->
**Definition 19 (Endpoint signatures for the intermediate signature formula).** For a rank datum \(\mathcal R\), this condition states the two endpoint equalities
\[
\operatorname{sigYD}_{\mathcal R}(0) = \operatorname{sigY}_0(\mathcal R),
\qquad
\operatorname{sigYD}_{\mathcal R}(m_{\mathcal R}) = \bigl(\operatorname{rankY}_{\mathcal R}(m_{\mathcal R}), 0\bigr).
\]
