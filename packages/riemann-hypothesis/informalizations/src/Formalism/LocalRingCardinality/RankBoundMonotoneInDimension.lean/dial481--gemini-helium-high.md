---
module: "src/Formalism/LocalRingCardinality/RankBoundMonotoneInDimension.lean"
declarations: []
author: "dial481"
writer: "Gemini Helium (High)"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module gathers and proves a large collection of foundational identities, structural bridges, arithmetic lemmas, representation-theoretic properties, and consistency witnesses connecting the parameter, host-field, Hermitian-space, column-chain, row-data, Harder–Narasimhan, algebraic-group/Fock-space, and finite-place layers of the surrounding framework. Rather than developing a single linear theorem, it discharges numerous interface propositions against the concrete definitions from the surrounding modules, constructs explicit witness examples for the rank and column-chain structures, and isolates two conditional reductions: one deriving integral Weyl/dual-nabla duality from the rational-integral statement `WeylEqDualNabla`, and one deriving principality of the host different/conductor datum from two explicit fractional-ideal hypotheses (`DiffKPrincipal` and `CcNorm`). Every theorem below is proved in full, while the two propositions `DiffKPrincipal` and `CcNorm` are stated strictly as hypotheses without proof in this module.

## Notation and Imported Background

Throughout the exposition we fix distinct symbols for distinct mathematical objects so that no symbol is overloaded across sections.

### 1. Frames, Cyclic Quotient Groups, and Rank Parameters

For each natural number \(e \in \mathbb{N}\), define the finite quotient group
\[
H_e = (\mathbb{Z}/2^{e+2}\mathbb{Z})^\times / \langle -1 \rangle.
\]
For a unit \(u \in (\mathbb{Z}/2^{e+2}\mathbb{Z})^\times\), write \(\overline{u} \in H_e\) for its coset. Let \(u_5(e+2) \in (\mathbb{Z}/2^{e+2}\mathbb{Z})^\times\) denote the unit represented by \(5\) (which is coprime to \(2^{e+2}\)). Write
\[
G_0 = \mathbb{Z}^\times \times \mathbb{Z}^\times = \{\pm 1\} \times \{\pm 1\}, \qquad c_0 = (-1, -1) \in G_0.
\]

A **frame** \(\Phi\) consists of:
- a level \(e_\Phi \in \mathbb{N}\) and an order \(\mathrm{ord}_\Phi \in \mathbb{N}\) (automatically positive, since \(A_\Phi\) carries an additive group structure and hence contains \(0\)),
- an additive abelian group structure on the finite index type \(A_\Phi = \{0, 1, \ldots, \mathrm{ord}_\Phi - 1\}\) (of cardinality \(\mathrm{ord}_\Phi\)),
- a surjective group homomorphism \(h_\Phi : A_\Phi \to H_{e_\Phi}\) (written additively),
- a distinguished element \(a_0 \in A_\Phi\) such that for every \(z \in \mathbb{Z}\), \(h_\Phi(z \cdot a_0) = 0\) implies \(z \cdot a_0 = 0\).

From a frame \(\Phi\) one defines:
- \(n_0(\Phi) = \operatorname{addOrder}(a_0)\) and \(o_\Phi = \mathrm{ord}_\Phi / n_0(\Phi)\);
- \(\operatorname{dig}_\Phi(s) = s \cdot a_0 \in A_\Phi\) for \(s \in \mathbb{N}\);
- the multiplicative copy \(M(A_\Phi)\) of \(A_\Phi\) with canonical mutually inverse bijections \(\iota_\Phi : A_\Phi \xrightarrow{\sim} M(A_\Phi)\) and \(\iota_\Phi^{-1} : M(A_\Phi) \xrightarrow{\sim} A_\Phi\);
- the group \(\mathcal{G}_\Phi = G_0 \times M(A_\Phi)\) (of order \(4\,\mathrm{ord}_\Phi\)), the character \(\chi_D : \mathcal{G}_\Phi \to \mathbb{Z}^\times\) projecting to the second coordinate of \(G_0\), and the index-two subgroup \(\Psi_\Phi = \ker(\chi_D) \le \mathcal{G}_\Phi\);
- the elements \(\tau_1(u) = ((1,1), \iota_\Phi(u))\) and \(\tau_2(u) = ((-1,1), \iota_\Phi(u))\) of \(\mathcal{G}_\Phi\) for \(u \in A_\Phi\);
- the homomorphism \(h_{\Phi, H} : M(A_\Phi) \to H_{e_\Phi}\) corresponding to \(h_\Phi\);
- for \(e \in \mathbb{N}\), the **cyclic frame** \(\Phi^{\mathrm{cyc}}_e\), which has level \(e\), order \(2^e\), \(A_{\Phi^{\mathrm{cyc}}_e} \cong \mathbb{Z}/2^e\mathbb{Z}\), generator \(a_0 = 1\), \(n_0 = 2^e\), \(o = 1\), and \(h_{\Phi^{\mathrm{cyc}}_e}(u) = \overline{u_5(e+2)}^{\,u}\).

A **rank datum** \(\mathcal{R}\) extends a frame \(\Phi\) by three natural numbers \(k, m, t \in \mathbb{N}\) satisfying:
1. \(k\) and \(m\) are even, and \(t\) is odd;
2. \(2 \le m\) and \(m + 3 \le k\);
3. \(k + m - 1 + 5 \le t\) and \(3m < t\);
4. \(m \le 2\,\mathrm{ord}_\Phi \le k\);
5. \(m^2 \le k + m(t + 1)\).

Associated with \(\mathcal{R}\) are the derived parameters:
- \(n_{\mathcal{R}} = \mathrm{ord}_\Phi\), \(f_{\mathcal{R}} = 2 n_{\mathcal{R}}\), \(r = k + m - 1\), \(n_V = r + t\);
- \(N_{\mathcal{R}}(j) = k + j(t + 1)\) for \(j \in \mathbb{N}\);
- \(r_S = \lfloor m/2 \rfloor - 1\) (truncated natural-number subtraction);
- \(\operatorname{rank}_Y(j) = r + j t\) and \(\operatorname{rank}_{X'} = r + m t\);
- \(\operatorname{sig}_{Y_0} = (k + r_S,\, r_S + 1)\) and \(\operatorname{sig}_W(j) = (k + j - 1,\, m - j)\) in \(\mathbb{N} \times \mathbb{N}\);
- \(\operatorname{sig}_{YD}(j) = (\operatorname{rank}_Y(j) - \lfloor (m - j)/2 \rfloor,\, \lfloor (m - j)/2 \rfloor) \in \mathbb{N} \times \mathbb{N}\).

For \(e_j \in \mathbb{Q}\) and \(j \in \mathbb{N}\), the rational shift exponents are defined (with natural-number subtraction \(j - 1\)) by
\[
s_{\exp}(\mathcal{R}, e_j, j) = e_j - \frac{N_{\mathcal{R}}(j - 1)}{2}, \qquad
s'_{\exp}(\mathcal{R}, e_j, j) = e_j - \frac{N_{\mathcal{R}}(j)}{2},
\]
\[
w_G(\mathcal{R}, e_j, j) = e_j - \frac{k}{2} - \frac{(2j - 1)(t + 1)}{2}.
\]

A **Harish–Chandra parameter** \(P\) for \(\mathcal{R}\) consists of tuples \(u \in \mathbb{Q}^k\), \(v \in \mathbb{Q}^{k-1}\), \(b \in \mathbb{Q}^m\), \(e \in \mathbb{Q}^m\) (0-indexed) such that \(u\) and \(v\) interlace strictly, \(-b_0 < u_{k-1}\) when \(k, m > 0\), \(e_j - b_j \ge (t+3)/2\), \(b_{j+1} - e_j \ge (t+3)/2\), each \(u_i \in \mathbb{Z} + \frac{1}{2}\), and each \(v_i, b_j, e_j \in \mathbb{Z}\). In particular, every \(e_j\) is an integer (has denominator \(1\) in lowest terms).

### 2. Column Chains, Periods, and Gauss Operators

Given a rank datum \(\mathcal{R}\), a finite index type \(\iota_{\mathrm{ind}}\), and a family \(c_{\mathrm{HC}} : \iota_{\mathrm{ind}} \to \mathrm{HCParam}(\mathcal{R})\), a **column chain** \(\mathcal{C}\) consists of:
- for each \(i \in \mathbb{N}\), a finite type \(\mathrm{cls}_i\) with finite groups \(\mathrm{stab}_i(c)\) for each \(c \in \mathrm{cls}_i\);
- a positive integer \(D_\Gamma > 0\) such that \(|\mathrm{stab}_i(c)| \mid D_\Gamma\) for all \(i \le m\) and \(c \in \mathrm{cls}_i\);
- for each \(i \in \mathbb{N}\), a type \(Y^{\mathrm{ch}}_i\), a nowhere-vanishing function \(\mathrm{de}_i : Y^{\mathrm{ch}}_i \times \iota_{\mathrm{ind}} \to \mathbb{C}^\times\), complex functions \(\rho_i : \mathrm{cls}_i \to \mathbb{C}\) and \(\rho'_i : \mathrm{cls}_{i+1} \to \mathbb{C}\) of modulus \(1\) for \(i < m\), and \(\mathbb{C}\)-linear unfolding maps \(\mathrm{unf}_i(c, c') : \mathbb{C}^{Y^{\mathrm{ch}}_i} \to \mathbb{C}^{Y^{\mathrm{ch}}_{i+1}}\);
- integer exponents \(s^\sharp_i(\tau), s^{\mathrm{div}}_i(\tau) \in \mathbb{Z}\) satisfying \(s^\sharp_i(\tau) = s'_{\exp}(\mathcal{R}, c_{\mathrm{HC}}(\tau).e_i, i+1)\) and \(s^{\mathrm{div}}_i(\tau) = s_{\exp}(\mathcal{R}, c_{\mathrm{HC}}(\tau).e_i, i+1)\) for all \(i < m\) and \(\tau \in \iota_{\mathrm{ind}}\).

The **weight** of \(c \in \mathrm{cls}_i\) is \(\mathrm{wt}_i(c) = |\mathrm{stab}_i(c)|^{-1} \in \mathbb{C}\). One says \(\mathcal{C}\) has **trivial level-0 stabilizers** if every \(\mathrm{stab}_0(c)\) has at most one element. Pointwise multiplication by \(\prod_\tau \mathrm{de}_i(y, \tau)^{s^\sharp_i(\tau)}\) and \((\prod_\tau \mathrm{de}_{i+1}(y', \tau)^{s^{\mathrm{div}}_i(\tau)})^{-1}\) define linear operators \(\mathrm{sharp}_i\) and \(\mathrm{divDe}_i\); setting
\[
K^{\mathrm{map}}_i(c, c') = \rho_i(c)\rho'_i(c') \cdot \mathrm{divDe}_i \circ \mathrm{unf}_i(c, c') \circ \mathrm{sharp}_i,
\]
the step operator \(K_i : \mathbb{C}^{\mathrm{cls}_i \times Y^{\mathrm{ch}}_i} \to \mathbb{C}^{\mathrm{cls}_{i+1} \times Y^{\mathrm{ch}}_{i+1}}\) is defined by \((K_i \varphi)(c') = \sum_{c \in \mathrm{cls}_i} \mathrm{wt}_i(c)\, K^{\mathrm{map}}_i(c, c')(\varphi(c))\), and the iterated chain operator is defined recursively by \(\mathrm{ch}_0(\varphi) = \varphi\) and \(\mathrm{ch}_{i+1}(\varphi) = K_i(\mathrm{ch}_i(\varphi))\). The indexed operator \(\mathrm{KD}\) is defined by \(\mathrm{KD}_0(\varphi) = \varphi\) and \(\mathrm{KD}_{j+1}(\varphi) = K_j(\varphi)\).

A **column datum at \(T\)** supplies a prime \(T\), a finite set \(v_T\) of cardinality \(f_{\mathcal{R}}\), finite fields \(\mathbb{F}_v\) of cardinality \(T\) with nontrivial additive characters \(\psi_v : \mathbb{F}_v \to \mathbb{C}^\times\), group homomorphisms \(\rho^T_v : \mathbb{F}_v^\times \to \mathrm{End}_{\mathbb{C}}(\mathbb{C}^{\mathrm{cls}_0 \times Y^{\mathrm{ch}}_0})\), and a finite-dimensional \(\mathbb{C}\)-subspace \(M_{u,0} \subseteq \mathbb{C}^{\mathrm{cls}_0 \times Y^{\mathrm{ch}}_0}\) stable under every \(\rho^T_v(c)\). Its **norm operator** is \(N_v = \sum_{c \in \mathbb{F}_v^\times} \rho^T_v(c)\), its **ramified subspace** is \(M_{\mathrm{ram}} = M_{u,0} \cap \bigcap_{v \in v_T} \ker(N_v)\), and its dimension is \(d_u = \dim_{\mathbb{C}} M_{\mathrm{ram}}\). The Gauss operators associated to \((\psi_v, \rho^T_v)\) are
\[
G_{\psi_v, \rho^T_v} = \sum_{c \in \mathbb{F}_v^\times} \psi_v(c)\,\rho^T_v(c), \qquad
G^\vee_{\psi_v, \rho^T_v} = \sum_{c \in \mathbb{F}_v^\times} \psi_v(-c)\,\rho^T_v(c^{-1}).
\]
The imported theorem `final_gaussOp` asserts that for any finite field \(\mathbb{F}\), complex vector space \(V\), nontrivial additive character \(\psi : \mathbb{F} \to \mathbb{C}^\times\), representation \(\rho : \mathbb{F}^\times \to \mathrm{End}_{\mathbb{C}}(V)\), and \(x \in V\) with \(\sum_{c \in \mathbb{F}^\times} \rho(c)x = 0\), one has \(G_{\psi, \rho}(G^\vee_{\psi, \rho}(x)) = |\mathbb{F}| \cdot x\) (together with the reverse composition).

For a number field \(K\) with star involution, a \(K\)-vector space \(V\) carrying a compatible \(\mathcal{O}_K\)-module structure, a sesquilinear form \(h_{\mathrm{form}} : V \times V \to K\) (conjugate-linear in the first variable, linear in the second), and an \(\mathcal{O}_K\)-submodule \(L \subseteq V\), the **isometry group** \(\operatorname{Isom}(h_{\mathrm{form}})\) consists of \(K\)-linear automorphisms \(g : V \xrightarrow{\sim} V\) with \(h_{\mathrm{form}}(gx, gy) = h_{\mathrm{form}}(x, y)\), and the lattice automorphism set is \(\mathrm{Aut}_L(h_{\mathrm{form}}) = \{g \in \operatorname{Isom}(h_{\mathrm{form}}) : g(L) = L\}\).

### 3. Row Data and Quotient Spaces

A **row datum** \(\mathcal{L}_{\mathrm{row}}\) for a rank datum \(\mathcal{R}\) packages:
- a field \(L_{\mathrm{row}}\) with an embedding \(L_{\mathrm{row}} \hookrightarrow \mathbb{C}\) and an abstract set of places \(\mathrm{Pl}\) equipped with additive valuations \(v^{\mathrm{pl}}_w : L_{\mathrm{row}} \to \mathbb{Z} \cup \{\infty\}\), an involution \(w \mapsto \overline{w}\), prime residue characteristics \(p(w)\), and positive ramification indices \(e^{\mathrm{pl}}_w > 0\) satisfying \(v^{\mathrm{pl}}_w(p(w)) = e^{\mathrm{pl}}_w\); the row unit rule is \(\mathrm{unitRule}_{\mathrm{row}}(w, y) = e^{\mathrm{pl}}_w \cdot y\) for \(y \in \mathbb{Q}\);
- a finite type \(\mathrm{Tau}\) of cardinality \(f_{\mathcal{R}}\), a tuple type \(\mathrm{Tup}\) with base tuple \(\mu_0\), and maps \(\mu_{\mathrm{at}}, \mu_{\mathrm{tw}} : \mathrm{Pl} \to \mathrm{Tup}\) invariant under \(w \mapsto \overline{w}\);
- a finite-dimensional complex inner product space \(E_{\mathrm{row}}\) of dimension \(D_{\mathrm{rows}}\), together with \(D_{\mathrm{all}} \in \mathbb{N}\) and \(\delta_p \in \mathbb{R}\) satisfying \(\delta_p \le 1\) and \(D_{\mathrm{rows}} = (1 - \delta_p) D_{\mathrm{all}}\);
- for each \(\mu \in \mathrm{Tup}\), finite-dimensional complex inner product spaces \(\mathrm{Amb}_\mu\) and \(\mathrm{Mult}_{\mu, j}\) with isometric identifications \(\mathrm{Mult}_{\mu, 0} \cong E_{\mathrm{row}}\) and \(\mathrm{Mult}_{\mu, m} \cong \mathrm{Amb}_\mu\), linear maps \(\mathrm{io}_{\mu, j} : \mathrm{Mult}_{\mu, j+1} \to \mathrm{Mult}_{\mu, j}\) whose composition induces \(\iota_\mu : \mathrm{Amb}_\mu \to E_{\mathrm{row}}\), the adjoint \(\theta^\uparrow_\mu = \iota_\mu^* : E_{\mathrm{row}} \to \mathrm{Amb}_\mu\), and a self-adjoint idempotent \(e_\mu : \mathrm{Amb}_\mu \to \mathrm{Amb}_\mu\);
- subspaces \(V_{0,\mu} = \operatorname{im}(e_\mu)\), \(U_\mu = V_{0,\mu} \cap \ker(\iota_\mu)\), and \(Q_\mu = V_{0,\mu} \cap U_\mu^\perp\);
- a word type \(\mathrm{Word}\), complex inner product spaces \(\mathrm{Mu}_u\), maps \(\mathrm{perCol}_{u, \mu} : \mathrm{Mu}_u \times \mathrm{Amb}_\mu \to \mathbb{C}\), candidate boundary maps \(B_u : \mathrm{Mu}_u \times E_{\mathrm{row}} \to \mathbb{C}\), and units \(\zeta_{u, \mu} \in L_{\mathrm{row}}^\times\) with \(\zeta_{u, \mu_0} = 1\); its complex image under \(L_{\mathrm{row}} \hookrightarrow \mathbb{C}\) is denoted \(\zeta_{u, \mu}^{\mathbb{C}}\);
- a finite type \(\mathrm{FT}\), finite-dimensional complex inner product spaces \(M_j\) and \(M_{t, \mu, j}\), linear maps \(\theta_{\mu, j} : M_{t, \mu, j} \to M_j\) with adjoint \(\theta_{\mu, j}^* : M_j \to M_{t, \mu, j}\), isotypic subspaces \(\mathrm{isot}_j(\sigma) \subseteq M_j\) for \(\sigma \in \mathrm{FT}\), and real scalars \(\lambda_P(\mu, j, \sigma) \in \mathbb{R}\);
- integer invariants \(I_j(\mu, w)\) and \(j_w(\mu, j, w)\), with combined quantity
\[
A_j(w) = I_j(\mu_{\mathrm{at}}(w), w) + I_j(\mu_{\mathrm{at}}(w), \overline{w}) + j_w(\mu_{\mathrm{at}}(w), j, w).
\]

### 4. Host Fields and `D7` Data

A **host datum** \(\mathcal{H}\) for a rank datum \(\mathcal{R}\) extends a host-field structure over the frame \(\Phi\) of \(\mathcal{R}\). In particular it carries:
- distinct primes \(q_{\mathcal{H}}, d_{\mathcal{H}}\) satisfying \(q_{\mathcal{H}} \equiv 3 \pmod{8}\), \(d_{\mathcal{H}} \equiv 7 \pmod{16}\), and \(\left(\frac{-d_{\mathcal{H}}}{q_{\mathcal{H}}}\right) = 1\), plus a positive conductor factor \(Q_S\) with \(2^{e_\Phi + 2} \mid Q_S\), \(Q_S\) coprime to \(q_{\mathcal{H}} d_{\mathcal{H}}\), and conductor \(N_{\mathrm{cond}} = Q_S q_{\mathcal{H}} d_{\mathcal{H}}\);
- a totally complex CM Galois number field \(E_{\mathcal{H}}/\mathbb{Q}\) of degree \(4\,\mathrm{ord}_\Phi\), its maximal totally real subfield \(F_{\mathcal{H}}\) of degree \(2\,\mathrm{ord}_\Phi\), its imaginary quadratic subfield \(K_{\mathcal{H}}\) of discriminant \(-d_{\mathcal{H}}\), complex conjugation \(\sigma_{\mathrm{conj}}\) on \(E_{\mathcal{H}}\) (inducing the star involution on \(E_{\mathcal{H}}\)), a distinguished complex embedding \(\varphi_0 : E_{\mathcal{H}} \hookrightarrow \mathbb{C}\) lying in the CM type \(\Sigma_{\mathcal{H}}\) (of cardinality \(2\,\mathrm{ord}_\Phi\)), and a group isomorphism \(\mathrm{gal}_{\mathcal{H}} : \operatorname{Gal}(E_{\mathcal{H}}/\mathbb{Q}) \xrightarrow{\sim} \mathcal{G}_\Phi\) with inverse \(\sigma_{\mathrm{of}} : \mathcal{G}_\Phi \xrightarrow{\sim} \operatorname{Gal}(E_{\mathcal{H}}/\mathbb{Q})\);
- the embedding map \(\mathrm{emb}_{\mathcal{H}}(g) = \varphi_0 \circ \sigma_{\mathrm{of}}(g) : E_{\mathcal{H}} \hookrightarrow \mathbb{C}\), the root-discriminant \(r_{d}(E_{\mathcal{H}}) = |\operatorname{disc}(E_{\mathcal{H}})|^{1/[E_{\mathcal{H}}:\mathbb{Q}]}\), and the element \(\sqrt{-d_{\mathcal{H}}} \in E_{\mathcal{H}}^\times\);
- a factorization \(\mathfrak{D}_{\mathcal{O}_{E_{\mathcal{H}}}/\mathcal{O}_{K_{\mathcal{H}}}} = \mathfrak{b} \cdot \sigma_{\mathrm{conj}}(\mathfrak{b})\) into coprime ideals of \(\mathcal{O}_{E_{\mathcal{H}}}\), a nonzero ideal \(\mathfrak{c}_K \subseteq \mathcal{O}_{K_{\mathcal{H}}}\), its extension \(\mathfrak{c}_E = \mathfrak{c}_K \mathcal{O}_{E_{\mathcal{H}}}\), the scalar \(\xi_0 = -1 / (\mathrm{N}(\mathfrak{c}_K)\sqrt{-d_{\mathcal{H}}}) \in E_{\mathcal{H}}\), the absolute different \(\mathfrak{d}_E = \mathfrak{D}_{\mathcal{O}_{E_{\mathcal{H}}}/\mathbb{Z}}\), and the fractional ideals \(\mathfrak{A}_0 = \mathfrak{b}^{-1}\), \(\mathfrak{A} = \mathfrak{c}_E \mathfrak{A}_0\), and \(\overline{\mathfrak{A}} = \sigma_{\mathrm{conj}}(\mathfrak{c}_E)\,\sigma_{\mathrm{conj}}(\mathfrak{b})^{-1}\);
- finite sets \(T_1 \subseteq A_\Phi\) and \(T_2 \subseteq \mathbb{N}\), a base element \(a_{\mathrm{base}} \in A_\Phi\), and an integer \(L_w \ge 2\) such that \(4 L_w s < n_0(\Phi)\) for all \(s \in T_2\), giving the sets \(\mathrm{topPlaces} = \tau_1(T_1)\) and \(\mathrm{thickPlaces} = \{\tau_2(\operatorname{dig}_\Phi(s) + a_{\mathrm{base}}) : s \in T_2\}\) in \(\mathcal{G}_\Phi\);
- the Artin homomorphism \(\mathrm{art} : (\mathbb{Z}/N_{\mathrm{cond}}\mathbb{Z})^\times \to \mathcal{G}_\Phi\), the integer function \(\mathrm{psAt}(p)\) defined as the first sign coordinate of \(\mathrm{art}(p \bmod N_{\mathrm{cond}})\) in \(\mathbb{Z}^\times = \{\pm 1\}\) (viewed in \(\mathbb{Z}\)) when \(\gcd(p, N_{\mathrm{cond}}) = 1\), and \(0\) otherwise, and the prime classification \(\mathrm{cls}_{\mathcal{H}}(p) \in \{\mathrm{ram2}, \mathrm{ramQ}, \mathrm{ramD}, \mathrm{splitK}, \mathrm{signal}, \mathrm{inertClass}\}\), defined by checking membership in the prime factors of \(Q_S\), equality to \(q_{\mathcal{H}}\), equality to \(d_{\mathcal{H}}\), whether \(\left(\frac{-d_{\mathcal{H}}}{p}\right) = 1\), and whether \(\mathrm{psAt}(p) = 1\);
- derived properties including the root-discriminant bounds \(2^{e_\Phi + 1 - 2^{-e_\Phi}}\sqrt{d_{\mathcal{H}}} \le r_d(E_{\mathcal{H}}) \le \frac{Q_S}{2}\sqrt{q_{\mathcal{H}} d_{\mathcal{H}}}\) and \(4\,\mathrm{ord}_\Phi \le r_d(E_{\mathcal{H}})^2\), the CM-type compatibility \(\psi \circ \sigma \in \Sigma_{\mathcal{H}} \iff \mathrm{gal}_{\mathcal{H}}(\sigma) \in \Psi_\Phi\) for all \(\psi \in \Sigma_{\mathcal{H}}\) and \(\sigma \in \operatorname{Gal}(E_{\mathcal{H}}/\mathbb{Q})\), the unimodularity criterion for \(\mathfrak{b}^{-1}\) with respect to \(\operatorname{Tr}_{E_{\mathcal{H}}/K_{\mathcal{H}}}(x\,\sigma_{\mathrm{conj}}(y))\), and the Frobenius characterization (`hostClasses`): for every prime \(p \nmid N_{\mathrm{cond}}\), prime ideal \(\mathfrak{P}\) of \(\mathcal{O}_{E_{\mathcal{H}}}\) lying over \((p)\), and arithmetic Frobenius element \(\sigma \in \operatorname{Gal}(E_{\mathcal{H}}/\mathbb{Q})\) at \(\mathfrak{P}\),
  \[
  \bigl((\mathrm{gal}_{\mathcal{H}}(\sigma))_1 = (1, 1) \text{ or } (-1, 1)\bigr) \iff \left(\frac{-d_{\mathcal{H}}}{p}\right) = 1,
  \]
  \[
  (\mathrm{gal}_{\mathcal{H}}(\sigma))_1 = (1, -1) \iff \left(\frac{-d_{\mathcal{H}}}{p}\right) = -1 \text{ and } \mathrm{psAt}(p) = 1,
  \]
  \[
  (\mathrm{gal}_{\mathcal{H}}(\sigma))_1 = c_0 \iff \left(\frac{-d_{\mathcal{H}}}{p}\right) = -1 \text{ and } \mathrm{psAt}(p) = -1.
  \]

A **full package datum** \(\mathfrak{D}_7\) (`D7`) bundles a rank datum \(\mathcal{R}\), a host datum \(\mathcal{H}\), a family of Hermitian spaces \(\mathcal{S}\), a row datum \(\mathcal{L}_{\mathrm{row}}\) (with \(L_{\mathrm{row}}\) a Galois totally complex number field equipped with a star involution matching complex conjugation under the embedding \(L_{\mathrm{row}} \hookrightarrow \mathbb{C}\)), a bijection \(e_{\mathrm{Tau}} : \mathcal{L}_{\mathrm{row}}.\mathrm{Tau} \xrightarrow{\sim} \Psi_\Phi\), a bijection \(\mathrm{plEq} : \mathcal{L}_{\mathrm{row}}.\mathrm{Pl} \xrightarrow{\sim} \mathrm{MaxSpec}(\mathcal{O}_{L_{\mathrm{row}}})\) matching valuations and ramification indices, Harish–Chandra parameters \(\mathrm{hc}\), members \(\mathrm{mem}\,u\) containing column chains and column data \(\mathcal{A}_u\) at a base word \(u_0\) and general words \(u\), and nonzero scalars \(c_u \in E_{\mathcal{H}}^\times\) satisfying \(c_u\,\sigma_{\mathrm{conj}}(c_u)\,T_u = T_{u_0}\), where \(T_u\) denotes the prime \(T\) of the member at \(u\) viewed in \(E_{\mathcal{H}}\). For each word \(u \in \mathcal{L}_{\mathrm{row}}.\mathrm{Word}\), we also write \(\mathrm{colsS}(u)\) for the underlying set of the level-\(0\) column subspace \((\mathrm{mem}\,u).A.M_{u,0}\) and \(\mathrm{duS}(u) = \dim_{\mathbb{C}} ((\mathrm{mem}\,u).A.M_{u,0})\) for its dimension.

### 5. Hermitian Spaces and Signatures

For a complex \(n \times n\) matrix \(J\) and \(p_+, p_- \in \mathbb{N}\), write \(J_{p_+, p_-} = \operatorname{diag}(I_{p_+}, -I_{p_-})\) (indexed by \(\mathrm{Fin}\,p_+ \oplus \mathrm{Fin}\,p_-\)). The predicate \(\mathrm{HasSignature}(J, p_+, p_-)\) asserts that there exist a bijection \(e : n \xrightarrow{\sim} \mathrm{Fin}\,p_+ \oplus \mathrm{Fin}\,p_-\) and an invertible complex matrix \(P \in \mathrm{GL}(\mathrm{Fin}\,p_+ \oplus \mathrm{Fin}\,p_-, \mathbb{C})\) such that \(P^H J_{e,e} P = J_{p_+, p_-}\), where \(P^H\) is the conjugate transpose. We import:
- `sig_data`: if \(\mathrm{HasSignature}(J, p_+, p_-)\), then \(|n| = p_+ + p_-\) and there exists a matrix \(Q\) with \(Q^H J Q = J_{p_+, p_-}\);
- `sig_dim`: if \(Q^H J Q = J_{p_+, p_-}\) and \((Q')^H J Q' = J_{p'_+, p'_-}\), then \(p_+ + p'_- \le |n|\);
- `stdform_sig_one` / `stdform_sig_neg_one`: \(I_n\) has signature \((|n|, 0)\) and \(-I_n\) has signature \((0, |n|)\).

For a number field \(E\) with star involution, a **Hermitian space** \(\mathfrak{S}\) consists of a finite-dimensional \(E\)-vector space \(V_{\mathfrak{S}}\) of dimension \(r_{\mathfrak{S}} = \mathrm{rank}(\mathfrak{S})\) with a chosen basis \(f_{\mathfrak{S}}\) indexed by \(\mathrm{Fin}\,r_{\mathfrak{S}}\), a nondegenerate Hermitian sesquilinear form \(h_T : V_{\mathfrak{S}} \times V_{\mathfrak{S}} \to E\) (conjugate-linear in the first slot, linear in the second, symmetric \(h_T(y, x) = h_T(x, y)^*\)), a signature function \(\mathrm{sig}_{\mathfrak{S}} : \operatorname{Hom}_{\mathrm{ring}}(E, \mathbb{C}) \to \mathbb{N} \times \mathbb{N}\), and a unimodular \(\mathcal{O}_E\)-lattice \(L_0\). Its **Gram matrix** is \(G_{\mathfrak{S}} = (h_T(f_{\mathfrak{S}}(i), f_{\mathfrak{S}}(j)))_{i,j}\), its **dual-ordered form** is \(h_D(x, y) = h_T(y, x)\), and `SigOK` asserts that for every ring homomorphism \(\tau : E \to \mathbb{C}\), the matrix \(\tau(G_{\mathfrak{S}})\) has signature \(\mathrm{sig}_{\mathfrak{S}}(\tau)\). A space is **positive definite** if \(\mathrm{sig}_{\mathfrak{S}}(\tau) = (r_{\mathfrak{S}}, 0)\) for all \(\tau\), and **definite** if \(\mathrm{sig}_{\mathfrak{S}}(\tau) \in \{(r_{\mathfrak{S}}, 0), (0, r_{\mathfrak{S}})\}\) for all \(\tau\).

A **space family** \(\mathcal{S}\) supplies a CM extension \(E/F\) (so every embedding \(\tau : E \to \mathbb{C}\) intertwines the star involution with complex conjugation), spaces \(X_j, Y_j, W_j, V_j\) and \(X'\) all satisfying `SigOK`, with ranks \(\mathrm{rank}(X_j) = N_{\mathcal{R}}(j)\) (\(j \le m\)), \(\mathrm{rank}(Y_j) = \mathrm{rank}_Y(j)\) (\(j \le m\)), \(\mathrm{rank}(X') = \mathrm{rank}_{X'}\), \(\mathrm{rank}(W_j) = r\) (\(1 \le j \le m\)), \(\mathrm{rank}(V_j) = n_V\) (\(1 \le j \le m\)), isometric embeddings \(X_j \hookrightarrow Y_j\) (\(j < m\)), \(X' \hookrightarrow X_m\), and \(X' \xrightarrow{\sim} Y_m\), definiteness of \(X_j\) (\(j \le m\)), signature values \(\mathrm{sig}_{Y_0}(\tau) = \operatorname{sig}_{Y_0}\) and \(\mathrm{sig}_{W_j}(\tau) = \operatorname{sig}_W(j)\) (\(1 \le j \le m\)), and boolean signs \(\mathrm{Vneg}(j)\) such that the form \(\pm h_{V_j}\) (negated when \(\mathrm{Vneg}(j)\) is true) admits an orthonormal basis of \(L_0\) of size \(n_V\).

### 6. Weights, Algebraic Group Actions, and Fock Pairings

For \(N \in \mathbb{N}\), a **dominant integral weight** \(\lambda \in \mathrm{DomWt}(N)\) is an antitone tuple \(\lambda = (\lambda_0 \ge \lambda_1 \ge \cdots \ge \lambda_{N-1}) \in \mathbb{Z}^N\). Define:
- \(d_\lambda = \lambda_{N-1}\) if \(N > 0\), and \(d_\lambda = 0\) if \(N = 0\);
- \(\lambda^\natural_i = \max(\lambda_i - d_\lambda, 0) \in \mathbb{N}\);
- \(\rho_N(i) = \frac{N - 1}{2} - i \in \mathbb{Q}\), and for \(c \in \mathbb{Q}^N\), \(\mathrm{hc}_Q(c)_i = c_i - \rho_N(i)\).

For a commutative ring \(A_{\mathrm{c}}\) and \(N \in \mathbb{N}\), consider the multivariate polynomial ring \(A_{\mathrm{c}}[X_{a, b} : a, b \in \mathrm{Fin}\,N]\).
- For an \(N \times N\) matrix \(M\), \(\mathrm{rowAct}(M)\) is the \(A_{\mathrm{c}}\)-algebra endomorphism sending \(X_{a, b} \mapsto \sum_{c} M_{a, c} X_{c, b}\).
- For \(g \in \mathrm{GL}_N(A_{\mathrm{c}})\), define \(\theta_N(g) = (g^{-1})^{\mathsf{T}} \in \mathrm{GL}_N(A_{\mathrm{c}})\), \(\delta_N(g, c) = (\det g)^c \in A_{\mathrm{c}}\) for \(c \in \mathbb{Z}\), and \(\mathrm{dwAct}(g) = \mathrm{rowAct}(g^{-1})\).
- For \(t : \mathrm{Fin}\,N \to A_{\mathrm{c}}^\times\), let \(\operatorname{diag}(t) \in \mathrm{GL}_N(A_{\mathrm{c}})\) be the diagonal matrix with entries \(t_a\).
- For \(s \le N\), the leading principal \(s \times s\) minor is \(m_s = \det(X_{a, b})_{0 \le a, b < s}\). For \(\nu \in \mathbb{N}^N\), the highest-weight polynomial is
\[
\mathrm{hw}_{A_{\mathrm{c}}, N}(\nu) = \prod_{s=0}^{N-1} m_{s+1}^{\max(\nu_s - \nu_{s+1},\, 0)} \qquad (\nu_N := 0),
\]
and we write \(v^{\mathrm{ext}}_{A_{\mathrm{c}}, N}(\lambda) = \mathrm{hw}_{A_{\mathrm{c}}, N}(\lambda^\natural)\).
- The **dual Weyl module** \(\nabla^{\square}_{A_{\mathrm{c}}, N}(\lambda) = \mathrm{dualWeyl}_{A_{\mathrm{c}}, N, N}(\lambda^\natural)\) and the **Weyl module** \(\Delta^{\square}_{A_{\mathrm{c}}, N}(\lambda) = \mathrm{weyl}_{A_{\mathrm{c}}, N, N}(\lambda^\natural)\) are submodules of \(A_{\mathrm{c}}[X_{a,b}]\). The twisted \(\mathrm{GL}_N(A_{\mathrm{c}})\)-actions are
\[
\alpha^{\square}_\lambda(g)(f) = \delta_N(g, d_\lambda)\,\mathrm{rowAct}(g^{\mathsf{T}})(f), \qquad
\alpha^{\circ}_\lambda(g)(f) = \delta_N(g, -d_\lambda)\,\mathrm{dwAct}(g)(f).
\]
- For any variable index type \(\sigma\), the **complex** and **rational Fischer (Fock) pairings** on \(\mathbb{C}[X_k : k \in \sigma]\) and \(\mathbb{Q}[X_k : k \in \sigma]\) are
\[
\langle f, g \rangle_{\mathrm{F}} = \sum_{\alpha \in \operatorname{supp}(f)} f_\alpha\,\overline{g_\alpha} \prod_{k \in \operatorname{supp}(\alpha)} (\alpha_k)!, \qquad
\langle f, g \rangle_{\mathrm{F}, \mathbb{Q}} = \sum_{\alpha \in \operatorname{supp}(f)} f_\alpha\,g_\alpha \prod_{k \in \operatorname{supp}(\alpha)} (\alpha_k)!.
\]
Their normalized versions are \(\langle f, g \rangle_\lambda = \langle f, g \rangle_{\mathrm{F}} / \langle v^{\mathrm{ext}}_{\mathbb{C}, N}(\lambda), v^{\mathrm{ext}}_{\mathbb{C}, N}(\lambda) \rangle_{\mathrm{F}}\) and \(\langle f, g \rangle_{\lambda, \mathbb{Q}} = \langle f, g \rangle_{\mathrm{F}, \mathbb{Q}} / \langle v^{\mathrm{ext}}_{\mathbb{Q}, N}(\lambda), v^{\mathrm{ext}}_{\mathbb{Q}, N}(\lambda) \rangle_{\mathrm{F}, \mathbb{Q}}\).
- We import `DwActMul` (\(\mathrm{dwAct}\) is a group action), `dualWeylRowStable` (stability of \(\mathrm{dualWeyl}\) under \(\mathrm{rowAct}\)), `WeylGLStable` (stability of \(\mathrm{weyl}\) under \(\mathrm{dwAct}\)), `hwNe` (\(v^{\mathrm{ext}} \ne 0\) over \(\mathbb{C}, \mathbb{Q}\)), `fockPos` (positivity of \(\langle f, f \rangle_{\mathrm{F}}\) for \(f \ne 0\)), `fockQPos` (positivity of \(\langle f, f \rangle_{\mathrm{F}, \mathbb{Q}}\) for \(f \ne 0\)), `fockRowAdj` (\(\langle \mathrm{rowAct}(M) f, g \rangle_{\mathrm{F}} = \langle f, \mathrm{rowAct}(M^H) g \rangle_{\mathrm{F}}\)), `hwRowWeight` (for \(n_{\mathrm{w}} \le r_{\mathrm{w}}\) and antitone \(\nu : \mathrm{Fin}\,n_{\mathrm{w}} \to \mathbb{N}\), \(\mathrm{hw}(\nu)\) is row-homogeneous of weight given by \(\nu\) padded with zeros for indices \(n_{\mathrm{w}} \le a < r_{\mathrm{w}}\), hence weight \(\nu\) when \(n_{\mathrm{w}} = r_{\mathrm{w}}\)), and `rowActDiagWeight` (diagonal matrices act on row-homogeneous polynomials by the product of eigenvalues raised to the weight).
- The proposition `WeylEqDualNabla` asserts that for all \(n_{\mathrm{w}} \le r_{\mathrm{w}}\) and antitone \(\nu : \mathrm{Fin}\,n_{\mathrm{w}} \to \mathbb{N}\), the image of \(\mathrm{weyl}_{\mathbb{Z}, r_{\mathrm{w}}, n_{\mathrm{w}}}(\nu)\) in \(\mathbb{Q}[X]\) equals the scaled dual lattice
\[
\bigl\{P \in \mathrm{dualWeyl}_{\mathbb{Q}, r_{\mathrm{w}}, n_{\mathrm{w}}}(\nu) : \forall Q \in \mathrm{im}(\mathrm{dualWeyl}_{\mathbb{Z}}),\, \exists z \in \mathbb{Z},\, \langle P, Q \rangle_{\mathrm{F},\mathbb{Q}} = z\,\langle \mathrm{hw}, \mathrm{hw} \rangle_{\mathrm{F},\mathbb{Q}}\bigr\}.
\]

### 7. Harder–Narasimhan Lattices and Finite Places

For a number field \(K\) with star involution, a **Hermitian lattice datum** \(\Lambda_{\mathrm{h}}\) consists of a \(K\)-vector space \(V_{\Lambda}\) with a compatible \(\mathcal{O}_K\)-module structure, a finite basis \(b_\Lambda\) indexed by a finite type \(\iota_\Lambda\), a family of complex matrices \(X_\Lambda(v)\) indexed by infinite places \(v\) of \(K\), and an \(\mathcal{O}_K\)-submodule \(L_\Lambda \subseteq V_\Lambda\). It is **good** if every \(\det X_\Lambda(v)\) is a unit, \(L_\Lambda\) is finitely generated over \(\mathcal{O}_K\), and \(\operatorname{span}_K(L_\Lambda) = V_\Lambda\). Its rank is \(\mathrm{rk}_K(L_\Lambda) = \dim_K \operatorname{span}_K(L_\Lambda)\), its log-covolume is \(\mathrm{lcv}(\Lambda_{\mathrm{h}}) = \frac{2}{[K:\mathbb{Q}]} \log \mathrm{ht}(b_\Lambda, X_\Lambda, L_\Lambda)\), and its invariants \(\mu_{\mathrm{HN}}, \mu_{\mathrm{HN},\max}, \mu_{\mathrm{HN},\min}\) are obtained from the unshifted Harder–Narasimhan slopes \(\mu_{\mathrm{HN}}^{\mathrm{raw}}, \mu_{\mathrm{HN},\max}^{\mathrm{raw}}, \mu_{\mathrm{HN},\min}^{\mathrm{raw}}\) by the affine normalization \(\mu_{\mathrm{HN},\max}(\Lambda_{\mathrm{h}}) = 2\,\mu_{\mathrm{HN},\max}^{\mathrm{raw}}(\Lambda_{\mathrm{h}}) - \log 2 + \frac{\log|\operatorname{disc}(K)|}{[K:\mathbb{Q}]}\) (and analogously for \(\mu_{\mathrm{HN}}\) and \(\mu_{\mathrm{HN},\min}\)), with \(\mathrm{leastSize}(L_\Lambda)\) and \(\mathrm{largestSize}(L_\Lambda)\) denoting the infimal nonzero-sublattice size and supremal nonzero-quotient size from the imported Harder–Narasimhan theory and
\[
\mathrm{size}(b_\Lambda, X_\Lambda, L_\Lambda) = \mathrm{ht}(b_\Lambda, X_\Lambda, L_\Lambda)^{\frac{1}{2\,n_{\mathrm{pl}}(K)\,\mathrm{rk}_K(L_\Lambda)}},
\]
where \(n_{\mathrm{pl}}(K)\) is the number of infinite places of \(K\). Its **dual lattice** is \(L_\Lambda^\vee = \{\varphi \in V_\Lambda^* : \varphi(L_\Lambda) \subseteq \mathcal{O}_K\}\) equipped with dual basis \(b_\Lambda^*\) and dual frame \(X_\Lambda^*(v) = (X_\Lambda(v)^{\mathsf{T}})^{-1}\). A **division datum** \(\mathcal{D}_{\mathrm{div}}\) packages \(\Lambda_{\mathrm{RR}}\), a family \((\Lambda_u)_{u \in \mathrm{Words}}\), maps \(B^K_u : V_{\Lambda_u} \to V_{\Lambda_{\mathrm{RR}}}^*\), real numbers \(h_u\), and \(H_H \in \mathbb{R}\) satisfying \(s_{\mathcal{D}} + \mu_{\mathrm{HN},\max}(\Lambda_{\mathrm{RR}}) \le H_H\), where \(r_{\mathcal{D}, u} = \mathrm{rk}_K(L_{\Lambda_u})\) and \(s_{\mathcal{D}} = \bigl(\sum_u r_{\mathcal{D}, u} (\mu_{\mathrm{HN}}(\Lambda_u) - h_u)\bigr) / \sum_u r_{\mathcal{D}, u}\).

For a Dedekind domain \(\mathcal{D}_{\mathrm{dom}}\) with fraction field \(L_{\mathrm{fr}}\) and a nonzero prime ideal \(w\) of \(\mathcal{D}_{\mathrm{dom}}\), let \(v_w : L_{\mathrm{fr}} \to \{0\} \cup \exp(\mathbb{Z})\) (ordered by \(0 < \exp(z) < \exp(z')\) for \(z < z'\), with \(1 = \exp(0)\)) be the \(w\)-adic valuation, and define the **additive valuation**
\[
v_w^{\mathrm{add}}(x) = -\log(v_w(x)) \in \mathbb{Z}
\]
(with the convention \(\log 0 = 0\), so \(v_w^{\mathrm{add}}(0) = 0\)). For a number field \(K\) and nonzero prime ideal \(w\) of \(\mathcal{O}_K\), define the **ramification index** \(e_w = e(w/\mathbb{Z}) \in \mathbb{N}\), the **inertia degree** \(f_w = f(w/\mathbb{Z}) \in \mathbb{N}\), the **normalized log-norm** \(\ell_w = \frac{\log \mathrm{N}(w)}{[K:\mathbb{Q}]} \in \mathbb{R}\), and the **unit rule** \(\mathrm{unitRule}(w, y) = e_w y\) for \(y \in \mathbb{R}\).

---

## Rank Parameters and Arithmetic Identities

Throughout this section, \(\mathcal{R}\) denotes a rank datum with parameters \(k, m, t \in \mathbb{N}\) and derived parameters \(r, n_V, r_S, N_{\mathcal{R}}(j), \operatorname{rank}_Y(j), \operatorname{rank}_{X'}, \operatorname{sig}_{Y_0}, \operatorname{sig}_W(j)\) as defined in the Notation section.

<!-- lean: Formalism.BasicNotions.Ranks.two_le_m' -->
**Lemma 1 (Lower bound on \(m\)).** For every rank datum \(\mathcal{R}\), we have \(2 \le m\).

*Proof.* This is directly one of the defining conditions of a rank datum. \(\square\)

<!-- lean: Formalism.BasicNotions.Ranks.k_ge -->
**Lemma 2 (Lower bound on \(k\)).** For every rank datum \(\mathcal{R}\), we have \(5 \le k\).

*Proof.* A rank datum satisfies \(2 \le m\) and \(m + 3 \le k\), so \(5 \le m + 3 \le k\). \(\square\)

<!-- lean: Formalism.BasicNotions.Ranks.rS_two -->
**Lemma 3 (Twice the hyperbolic index).** For every rank datum \(\mathcal{R}\), we have \(2 r_S + 2 = m\).

*Proof.* Since \(m\) is even, write \(m = 2a\) for some \(a \in \mathbb{N}\). Since \(2 \le m\), we have \(a \ge 1\). Hence \(r_S = \lfloor m/2 \rfloor - 1 = a - 1\), and therefore \(2 r_S + 2 = 2(a - 1) + 2 = 2a = m\). \(\square\)

<!-- lean: Formalism.BasicNotions.Ranks.r_eq -->
**Lemma 4 (Sum formula for \(r\)).** For every rank datum \(\mathcal{R}\), we have \(r + 1 = k + m\).

*Proof.* By definition \(r = k + m - 1\) (with truncated natural-number subtraction). Since \(m \ge 2\), we have \(k + m \ge 1\), so \((k + m - 1) + 1 = k + m\). \(\square\)

<!-- lean: Formalism.BasicNotions.rank_base_space -->
**Theorem 5 (Dimension identity for the base space).** For every rank datum \(\mathcal{R}\),
\[
N_{\mathcal{R}}(0) + 1 + 2 r_S = r.
\]

*Proof.* By definition \(N_{\mathcal{R}}(0) = k\) and \(r = k + m - 1\). By Lemma 3, \(2 r_S + 2 = m\), so \(1 + 2 r_S = m - 1\) (using \(m \ge 2\)). Thus \(N_{\mathcal{R}}(0) + 1 + 2 r_S = k + (m - 1) = k + m - 1 = r\). \(\square\)

<!-- lean: Formalism.BasicNotions.signature_base_space -->
**Theorem 6 (Signature sum for the base space).** For every rank datum \(\mathcal{R}\), the two coordinates of \(\operatorname{sig}_{Y_0}\) sum to \(r\):
\[
(\operatorname{sig}_{Y_0})_1 + (\operatorname{sig}_{Y_0})_2 = r.
\]

*Proof.* By definition \(\operatorname{sig}_{Y_0} = (k + r_S,\, r_S + 1)\), so the sum is \(k + 2 r_S + 1\). By Lemma 3, \(2 r_S + 1 = m - 1\) (since \(m \ge 2\)), so the sum equals \(k + m - 1 = r\). \(\square\)

<!-- lean: Formalism.BasicNotions.factSigW -->
**Theorem 7 (Signature sum for the graded spaces \(W_j\)).** For every rank datum \(\mathcal{R}\) and every \(j \in \mathbb{N}\) with \(1 \le j \le m\),
\[
(\operatorname{sig}_W(j))_1 + (\operatorname{sig}_W(j))_2 = r.
\]

*Proof.* By definition \(\operatorname{sig}_W(j) = (k + j - 1,\, m - j)\). Because \(1 \le j \le m\), neither subtraction truncates, and
\[
(k + j - 1) + (m - j) = k + m - 1 = r. \qquad \square
\]

<!-- lean: Formalism.BasicNotions.signature_base_space_graded -->
**Theorem 8 (Base-space signature matches middle graded signature).** For every rank datum \(\mathcal{R}\),
\[
\operatorname{sig}_{Y_0} = \operatorname{sig}_W(m / 2),
\]
where \(m / 2\) denotes integer division.

*Proof.* Write \(m = 2a\) with \(a \in \mathbb{N}\); since \(m \ge 2\), we have \(a \ge 1\). Then \(m / 2 = a\) and \(r_S = a - 1\). Comparing the two coordinates:
- first coordinate: \((\operatorname{sig}_{Y_0})_1 = k + r_S = k + a - 1 = (\operatorname{sig}_W(a))_1\);
- second coordinate: \((\operatorname{sig}_{Y_0})_2 = r_S + 1 = a = 2a - a = m - a = (\operatorname{sig}_W(a))_2\).

Hence the two pairs are equal. \(\square\)

<!-- lean: Formalism.BasicNotions.factWmDef -->
**Theorem 9 (Positivity of the top graded signature).** For every rank datum \(\mathcal{R}\),
\[
(\operatorname{sig}_W(m))_2 = 0 \qquad \text{and} \qquad (\operatorname{sig}_W(m))_1 = r.
\]

*Proof.* By definition \(\operatorname{sig}_W(m) = (k + m - 1,\, m - m) = (r, 0)\). \(\square\)

<!-- lean: Formalism.BasicNotions.factXm -->
**Theorem 10 (Rank comparison for \(X_m\) and \(X'\)).** For every rank datum \(\mathcal{R}\),
\[
N_{\mathcal{R}}(m) = \operatorname{rank}_{X'} + 1.
\]

*Proof.* Using \(m \ge 2\) so that \(k + m - 1\) does not underflow,
\[
\operatorname{rank}_{X'} + 1 = (k + m - 1) + m t + 1 = k + m + m t = k + m(t + 1) = N_{\mathcal{R}}(m). \qquad \square
\]

<!-- lean: Formalism.BasicNotions.factYm -->
**Theorem 11 (Rank equality for \(Y_m\) and \(X'\)).** For every rank datum \(\mathcal{R}\), \(\operatorname{rank}_Y(m) = \operatorname{rank}_{X'}\).

*Proof.* Both sides are definitionally equal to \(r + m t\). \(\square\)

<!-- lean: Formalism.BasicNotions.factNStep -->
**Theorem 12 (Step recurrence for \(N_{\mathcal{R}}\)).** For every rank datum \(\mathcal{R}\) and every \(j \in \mathbb{N}\),
\[
N_{\mathcal{R}}(j + 1) = N_{\mathcal{R}}(j) + (t + 1).
\]

*Proof.* Unfolding the definition gives \(k + (j + 1)(t + 1) = k + j(t + 1) + (t + 1)\). \(\square\)

<!-- lean: Formalism.BasicNotions.factNEven -->
**Theorem 13 (Evenness of \(N_{\mathcal{R}}(j)\)).** For every rank datum \(\mathcal{R}\) and every \(j \in \mathbb{N}\), \(N_{\mathcal{R}}(j)\) is even.

*Proof.* In a rank datum, \(k\) is even and \(t\) is odd. Thus \(t + 1\) is even, hence \(j(t + 1)\) is even, and the sum \(N_{\mathcal{R}}(j) = k + j(t + 1)\) of two even numbers is even. \(\square\)

<!-- lean: Formalism.BasicNotions.factROdd -->
**Theorem 14 (Oddness of \(r\)).** For every rank datum \(\mathcal{R}\), \(r\) is odd.

*Proof.* Since \(k\) and \(m\) are even, write \(k = 2a\) and \(m = 2b\) with \(a, b \in \mathbb{N}\). As \(m \ge 2\), we have \(b \ge 1\), so \(a + b \ge 1\). Then
\[
r = k + m - 1 = 2a + 2b - 1 = 2(a + b - 1) + 1,
\]
which is odd. \(\square\)

<!-- lean: Formalism.BasicNotions.factSigmaCount -->
**Theorem 15 (Count of spectral parameters).** For every rank datum \(\mathcal{R}\), \((k - 1) + m = r\).

*Proof.* By Lemma 2, \(k \ge 5 \ge 1\), so \((k - 1) + m = k + m - 1 = r\). \(\square\)

<!-- lean: Formalism.BasicNotions.factSShift -->
**Theorem 16 (Difference of shift exponents).** For every rank datum \(\mathcal{R}\), every \(e_j \in \mathbb{Q}\), and every \(j \in \mathbb{N}\) with \(1 \le j\),
\[
s_{\exp}(\mathcal{R}, e_j, j) - s'_{\exp}(\mathcal{R}, e_j, j) = \frac{t + 1}{2}.
\]

*Proof.* Write \(j = i + 1\) with \(i \in \mathbb{N}\) (possible since \(j \ge 1\)). Then \(j - 1 = i\), so
\[
s_{\exp}(\mathcal{R}, e_j, i+1) - s'_{\exp}(\mathcal{R}, e_j, i+1)
= \frac{N_{\mathcal{R}}(i+1) - N_{\mathcal{R}}(i)}{2}
= \frac{(k + (i+1)(t+1)) - (k + i(t+1))}{2}
= \frac{t + 1}{2}. \qquad \square
\]

<!-- lean: Formalism.BasicNotions.factWG -->
**Theorem 17 (Expression for \(w_G\) in terms of \(s_{\exp}\)).** For every rank datum \(\mathcal{R}\), every \(e_j \in \mathbb{Q}\), and every \(j \in \mathbb{N}\) with \(1 \le j\),
\[
w_G(\mathcal{R}, e_j, j) = s_{\exp}(\mathcal{R}, e_j, j) - \frac{j(t + 1)}{2}.
\]

*Proof.* Write \(j = i + 1\) with \(i \in \mathbb{N}\). Then \(j - 1 = i\), and
\[
s_{\exp}(\mathcal{R}, e_j, i+1) - \frac{(i+1)(t+1)}{2}
= e_j - \frac{k + i(t+1)}{2} - \frac{(i+1)(t+1)}{2}
= e_j - \frac{k}{2} - \frac{(2i+1)(t+1)}{2}
= w_G(\mathcal{R}, e_j, i+1). \qquad \square
\]

<!-- lean: Formalism.BasicNotions.factSInt -->
**Theorem 18 (Integrality of shift exponents at integer arguments).** For every rank datum \(\mathcal{R}\), every \(z \in \mathbb{Z}\), and every \(j \in \mathbb{N}\) with \(1 \le j\), both \(s_{\exp}(\mathcal{R}, z, j)\) and \(s'_{\exp}(\mathcal{R}, z, j)\) are integers (i.e., lie in the image of \(\mathbb{Z} \hookrightarrow \mathbb{Q}\)).

*Proof.* By Theorem 13, both \(N_{\mathcal{R}}(j - 1)\) and \(N_{\mathcal{R}}(j)\) are even, so write \(N_{\mathcal{R}}(j - 1) = 2b\) and \(N_{\mathcal{R}}(j) = 2c\) with \(b, c \in \mathbb{N}\). Then in \(\mathbb{Q}\),
\[
s_{\exp}(\mathcal{R}, z, j) = z - \frac{2b}{2} = z - b \in \mathbb{Z}, \qquad
s'_{\exp}(\mathcal{R}, z, j) = z - \frac{2c}{2} = z - c \in \mathbb{Z}. \qquad \square
\]

<!-- lean: Formalism.BasicNotions.factNV -->
**Theorem 19 (Rank difference for \(V_j\)).** For every rank datum \(\mathcal{R}\), \(n_V - r = t\).

*Proof.* By definition \(n_V = r + t\), so \((r + t) - r = t\). \(\square\)

## Column Chains, Stabilizer Weights, and Row Data

<!-- lean: Formalism.BasicNotions.factWtPos -->
**Theorem 20 (Positivity of stabilizer orders).** For every rank datum \(\mathcal{R}\), finite index type \(\iota_{\mathrm{ind}}\), family \(c_{\mathrm{HC}} : \iota_{\mathrm{ind}} \to \mathrm{HCParam}(\mathcal{R})\), column chain \(\mathcal{C}\), level \(i \in \mathbb{N}\), and class \(c \in \mathrm{cls}_i\), we have
\[
0 < |\mathrm{stab}_i(c)|.
\]

*Proof.* The stabilizer \(\mathrm{stab}_i(c)\) is a finite group, hence nonempty (it contains the identity element \(1\)). The cardinality of a finite nonempty type is strictly positive. \(\square\)

<!-- lean: Formalism.BasicNotions.ranksEx -->
**Definition 21 (Concrete example of a rank datum).** Define a rank datum \(\mathcal{R}_{\mathrm{ex}}\) by taking the underlying frame to be the cyclic frame \(\Phi^{\mathrm{cyc}}_0\) (which has level \(e = 0\) and order \(\mathrm{ord} = 2^0 = 1\)) and setting \(k = 6\), \(m = 2\), \(t = 13\). All defining constraints hold by direct arithmetic: \(6 = 2\cdot 3\) and \(2 = 2\cdot 1\) are even, \(13 = 2\cdot 6 + 1\) is odd, \(2 \le 2\), \(2 + 3 = 5 \le 6\), \((6 + 2 - 1) + 5 = 12 \le 13\), \(3 \cdot 2 = 6 < 13\), \(2 \le 2\cdot 2^0 = 2 \le 6\), and \(2^2 = 4 \le 6 + 2 \cdot 14 = 34\).

<!-- lean: Formalism.BasicNotions.chainEx -->
**Definition 22 (Concrete example of a column chain).** Over the rank datum \(\mathcal{R}_{\mathrm{ex}}\) and the empty index type \(\iota_{\mathrm{ind}} = \emptyset\) (with the vacuous Harish–Chandra family), define a column chain \(\mathcal{C}_{\mathrm{ex}}\) by setting, for every \(i \in \mathbb{N}\):
- \(\mathrm{cls}_i = \{\ast\}\) (a singleton type) and \(\mathrm{stab}_i(\ast) = M(\mathbb{Z}/2\mathbb{Z})\) (a group of order \(2\));
- \(D_\Gamma = 2\) (which is positive and divisible by \(|\mathrm{stab}_i(\ast)| = 2\) for all \(i\));
- \(Y^{\mathrm{ch}}_i = \{\ast\}\), \(\rho_i(\ast) = \rho'_i(\ast) = 1\) (of modulus \(1\)), \(\mathrm{unf}_i(\ast, \ast) = 0\), and \(s^\sharp_i = s^{\mathrm{div}}_i = 0\).

All obligations indexed by \(\tau \in \emptyset\) (namely the defining map \(\mathrm{de}\), its nonvanishing, and the exponent identities for \(s^\sharp\) and \(s^{\mathrm{div}}\)) hold vacuously.

<!-- lean: Formalism.BasicNotions.factWtZero -->
**Theorem 23 (Unit weight for trivial level-0 stabilizers).** For every rank datum \(\mathcal{R}\), finite index type \(\iota_{\mathrm{ind}}\), family \(c_{\mathrm{HC}}\), and column chain \(\mathcal{C}\), if \(\mathcal{C}\) has trivial level-0 stabilizers (i.e., every \(\mathrm{stab}_0(c)\) has at most one element), then for every \(c \in \mathrm{cls}_0\),
\[
\mathrm{wt}_0(c) = 1.
\]

*Proof.* For each \(c \in \mathrm{cls}_0\), the group \(\mathrm{stab}_0(c)\) contains \(1\) (so it is nonempty) and has at most one element, hence has cardinality exactly \(1\). Therefore \(\mathrm{wt}_0(c) = 1^{-1} = 1\). \(\square\)

<!-- lean: Formalism.BasicNotions.factWtInt -->
**Theorem 24 (Integrality of cleared weights).** For every rank datum \(\mathcal{R}\), finite index type \(\iota_{\mathrm{ind}}\), family \(c_{\mathrm{HC}}\), column chain \(\mathcal{C}\), level \(i \le m\), and class \(c \in \mathrm{cls}_i\), there exists \(z \in \mathbb{Z}\) such that
\[
D_\Gamma \cdot \mathrm{wt}_i(c) = z \quad \text{in } \mathbb{C}.
\]

*Proof.* By the divisibility axiom of \(\mathcal{C}\), since \(i \le m\), there exists \(q_0 \in \mathbb{N}\) with \(D_\Gamma = |\mathrm{stab}_i(c)| \cdot q_0\). By Theorem 20, \(|\mathrm{stab}_i(c)| > 0\), so its image in \(\mathbb{C}\) is nonzero. Thus
\[
D_\Gamma \cdot \mathrm{wt}_i(c) = |\mathrm{stab}_i(c)| \cdot q_0 \cdot |\mathrm{stab}_i(c)|^{-1} = q_0,
\]
so we may take \(z = q_0 \in \mathbb{Z}\). \(\square\)

<!-- lean: Formalism.BasicNotions.bridge_KD_succ_holds -->
**Theorem 25 (Successor unfolding for the indexed chain operator).** For every rank datum \(\mathcal{R}\), finite index type \(\iota_{\mathrm{ind}}\), family \(c_{\mathrm{HC}}\), column chain \(\mathcal{C}\), index \(j \in \mathbb{N}\), and function \(\varphi : \mathrm{cls}_j \times Y^{\mathrm{ch}}_j \to \mathbb{C}\),
\[
\mathrm{KD}_{j+1}(\varphi) = K_j(\varphi).
\]

*Proof.* This holds by definition of \(\mathrm{KD}\). \(\square\)

<!-- lean: Formalism.BasicNotions.bridge_thl_index_holds -->
**Theorem 26 (Step recursion for the iterated chain operator).** For every rank datum \(\mathcal{R}\), finite index type \(\iota_{\mathrm{ind}}\), family \(c_{\mathrm{HC}}\), column chain \(\mathcal{C}\), function \(\varphi : \mathrm{cls}_0 \times Y^{\mathrm{ch}}_0 \to \mathbb{C}\), and index \(i \in \mathbb{N}\),
\[
\mathrm{ch}_{i+1}(\varphi) = K_i(\mathrm{ch}_i(\varphi)).
\]

*Proof.* This holds by the recursive definition of \(\mathrm{ch}\). \(\square\)

<!-- lean: Formalism.BasicNotions.factSDivSharp -->
**Theorem 27 (Difference of chain exponents).** For every rank datum \(\mathcal{R}\), finite index type \(\iota_{\mathrm{ind}}\), family \(c_{\mathrm{HC}}\), column chain \(\mathcal{C}\), index \(i < m\), and \(\tau \in \iota_{\mathrm{ind}}\),
\[
s^{\mathrm{div}}_i(\tau) - s^\sharp_i(\tau) = \frac{t + 1}{2} \quad \text{in } \mathbb{Q}.
\]

*Proof.* By the defining axioms of \(\mathcal{C}\), since \(i < m\), we have
\[
s^{\mathrm{div}}_i(\tau) = s_{\exp}(\mathcal{R}, c_{\mathrm{HC}}(\tau).e_i, i + 1)
\quad \text{and} \quad
s^\sharp_i(\tau) = s'_{\exp}(\mathcal{R}, c_{\mathrm{HC}}(\tau).e_i, i + 1).
\]
Since \(1 \le i + 1\), Theorem 16 yields that their difference is \((t + 1)/2\). \(\square\)

<!-- lean: Formalism.BasicNotions.factEInt -->
**Theorem 28 (Unit denominator of the \(e\)-parameters).** For every rank datum \(\mathcal{R}\), finite index type \(\iota_{\mathrm{ind}}\), family \(c_{\mathrm{HC}}\), column chain \(\mathcal{C}\), index \(j \in \mathrm{Fin}\,m\), and \(\tau \in \iota_{\mathrm{ind}}\), the rational number \(c_{\mathrm{HC}}(\tau).e_j\) has denominator \(1\).

*Proof.* By the integrality condition on a Harish–Chandra parameter, there exists \(z \in \mathbb{Z}\) such that \(c_{\mathrm{HC}}(\tau).e_j = z\). Every integer cast to \(\mathbb{Q}\) has denominator \(1\). \(\square\)

<!-- lean: Formalism.BasicNotions.factDuLe -->
**Theorem 29 (Dimension bound for the ramified subspace).** For every rank datum \(\mathcal{R}\), finite index type \(\iota_{\mathrm{ind}}\), family \(c_{\mathrm{HC}}\), column chain \(\mathcal{C}\), and column datum \(\mathcal{A}_T\) at \(T\),
\[
d_u \le \dim_{\mathbb{C}} M_{u, 0}.
\]

*Proof.* By definition \(M_{\mathrm{ram}} = M_{u,0} \cap \bigcap_{v \in v_T} \ker(N_v) \subseteq M_{u,0}\). The inclusion map \(M_{\mathrm{ram}} \hookrightarrow M_{u,0}\) is an injective \(\mathbb{C}\)-linear map into the finite-dimensional space \(M_{u,0}\), so \(\dim_{\mathbb{C}} M_{\mathrm{ram}} \le \dim_{\mathbb{C}} M_{u,0}\). \(\square\)

<!-- lean: Formalism.BasicNotions.factGaussRam -->
**Theorem 30 (Gauss operator inversion on ramified vectors).** For every rank datum \(\mathcal{R}\), finite index type \(\iota_{\mathrm{ind}}\), family \(c_{\mathrm{HC}}\), column chain \(\mathcal{C}\), column datum \(\mathcal{A}_T\) at \(T\), place \(v \in v_T\), and vector \(x \in \mathbb{C}^{\mathrm{cls}_0 \times Y^{\mathrm{ch}}_0}\), if \(N_v(x) = 0\), then
\[
G_{\psi_v, \rho^T_v}\bigl(G^\vee_{\psi_v, \rho^T_v}(x)\bigr) = |\mathbb{F}_v| \cdot x.
\]

*Proof.* Since \(N_v(x) = \sum_{c \in \mathbb{F}_v^\times} \rho^T_v(c) x = 0\) and the additive character \(\psi_v\) is nontrivial, this is directly the first conclusion of the imported theorem `final_gaussOp` applied to \((\mathbb{F}_v, \mathbb{C}^{\mathrm{cls}_0 \times Y^{\mathrm{ch}}_0}, \psi_v, \rho^T_v, x)\). \(\square\)

<!-- lean: Formalism.BasicNotions.bridge_autL_not_column_holds -->
**Theorem 31 (Negation is a lattice automorphism).** Let \(K\) be a number field with star involution, \(V\) a \(K\)-vector space with a compatible \(\mathcal{O}_K\)-module structure, \(h_{\mathrm{form}} : V \times V \to K\) a sesquilinear form (conjugate-linear in the first slot, linear in the second), and \(L \subseteq V\) an \(\mathcal{O}_K\)-submodule. Then the negation automorphism \(x \mapsto -x\) belongs to \(\mathrm{Aut}_L(h_{\mathrm{form}})\).

*Proof.* First, negation preserves \(h_{\mathrm{form}}\): for all \(x, y \in V\), by conjugate-linearity in the first argument and linearity in the second, \(h_{\mathrm{form}}(-x, -y) = (-1)(-1) h_{\mathrm{form}}(x, y) = h_{\mathrm{form}}(x, y)\) (since \((-1)^* = -1\)). Second, negation stabilizes \(L\): if \(x \in (-1)(L)\) then \(x = -y\) for some \(y \in L\), so \(x \in L\) as \(L\) is an additive subgroup; conversely, if \(x \in L\) then \(-x \in L\) and \(x = -(-x) \in (-1)(L)\). Hence negation lies in \(\mathrm{Aut}_L(h_{\mathrm{form}})\). \(\square\)

### Row Data Properties

<!-- lean: Formalism.BasicNotions.Rows.factKaBlocks -->
**Theorem 32 (Block sizes of the graded signature).** For every rank datum \(\mathcal{R}\) and every \(j \in \mathbb{N}\) with \(1 \le j \le m\),
\[
(\operatorname{sig}_W(j))_1 = (k - 1) + j \qquad \text{and} \qquad (\operatorname{sig}_W(j))_2 = m - j.
\]

*Proof.* By definition \(\operatorname{sig}_W(j) = (k + j - 1,\, m - j)\). The second equality is definitional, and since \(k \ge 5 \ge 1\) (Lemma 2), \(k + j - 1 = (k - 1) + j\). \(\square\)

<!-- lean: Formalism.BasicNotions.Rows.factShimRange -->
**Theorem 33 (Strict range of the first graded signature coordinate).** For every rank datum \(\mathcal{R}\) and every \(j \in \mathbb{N}\) with \(1 \le j \le m - 1\),
\[
1 \le (\operatorname{sig}_W(j))_1 < r.
\]

*Proof.* By Lemma 2, \(k \ge 5\), and by Lemma 1, \(m \ge 2\). Since \(1 \le j \le m - 1\), we have
\[
1 \le k \le k + j - 1 < k + m - 1 = r. \qquad \square
\]

<!-- lean: Formalism.BasicNotions.Rows.factBuDetermined -->
**Theorem 34 (Uniqueness of the boundary map \(B_u\)).** Let \(\mathcal{R}\) be a rank datum and \(\mathcal{L}_{\mathrm{row}}\) a row datum over \(\mathcal{R}\). Suppose:
1. (`BuDef`) for all \(u \in \mathrm{Word}\), \(\varphi \in \mathrm{Mu}_u\), and \(F \in V_{0, \mu_0}\), \(\mathrm{perCol}_{u, \mu_0}(\varphi, F) = B_u(\varphi, \iota_{\mu_0}(F))\);
2. the restriction \(\iota_{\mu_0}|_{V_{0, \mu_0}} : V_{0, \mu_0} \to E_{\mathrm{row}}\) is surjective;
3. \(B'\) is another family of maps \(B'_u : \mathrm{Mu}_u \times E_{\mathrm{row}} \to \mathbb{C}\) satisfying \(\mathrm{perCol}_{u, \mu_0}(\varphi, F) = B'_u(\varphi, \iota_{\mu_0}(F))\) for all \(u, \varphi\) and all \(F \in V_{0, \mu_0}\).

Then \(B' = B\) (pointwise for all \(u, \varphi, x\)).

*Proof.* Fix \(u \in \mathrm{Word}\), \(\varphi \in \mathrm{Mu}_u\), and \(x \in E_{\mathrm{row}}\). By surjectivity, choose \(F \in V_{0, \mu_0}\) such that \(\iota_{\mu_0}(F) = x\). Then
\[
B'_u(\varphi, x) = B'_u(\varphi, \iota_{\mu_0}(F)) = \mathrm{perCol}_{u, \mu_0}(\varphi, F) = B_u(\varphi, \iota_{\mu_0}(F)) = B_u(\varphi, x). \qquad \square
\]

<!-- lean: Formalism.BasicNotions.Rows.factLamPNonneg -->
**Theorem 35 (Nonnegativity of the isotypic eigenvalues \(\lambda_P\)).** Let \(\mathcal{R}\) be a rank datum and \(\mathcal{L}_{\mathrm{row}}\) a row datum over \(\mathcal{R}\). Assume (`LamPDef`) that for all \(\mu \in \mathrm{Tup}\), \(1 \le j \le m\), \(\sigma \in \mathrm{FT}\), and \(x \in \mathrm{isot}_j(\sigma)\),
\[
\theta_{\mu, j}\bigl(\theta_{\mu, j}^*(x)\bigr) = \lambda_P(\mu, j, \sigma)\, x.
\]
Then for all \(\mu, j, \sigma\) with \(1 \le j \le m\) and \(\mathrm{isot}_j(\sigma) \ne \{0\}\), we have \(0 \le \lambda_P(\mu, j, \sigma)\).

*Proof.* Since \(\mathrm{isot}_j(\sigma) \ne \{0\}\), pick a nonzero vector \(x \in \mathrm{isot}_j(\sigma)\). Using the adjoint property (with the complex inner product conjugate-linear in the first slot and linear in the second),
\[
\langle x,\, \theta_{\mu, j}(\theta_{\mu, j}^*(x)) \rangle = \langle \theta_{\mu, j}^*(x),\, \theta_{\mu, j}^*(x) \rangle = \|\theta_{\mu, j}^*(x)\|^2.
\]
On the other hand, by the eigenvalue hypothesis,
\[
\langle x,\, \theta_{\mu, j}(\theta_{\mu, j}^*(x)) \rangle = \langle x,\, \lambda_P(\mu, j, \sigma)\, x \rangle = \lambda_P(\mu, j, \sigma)\, \|x\|^2.
\]
Equating real parts gives \(\lambda_P(\mu, j, \sigma)\,\|x\|^2 = \|\theta_{\mu, j}^*(x)\|^2 \ge 0\). Since \(x \ne 0\), we have \(\|x\|^2 > 0\), so \(\lambda_P(\mu, j, \sigma) \ge 0\). \(\square\)

<!-- lean: Formalism.BasicNotions.Rows.factDleDall -->
**Theorem 36 (Monotonicity \(D_{\mathrm{rows}} \le D_{\mathrm{all}}\)).** For every rank datum \(\mathcal{R}\) and row datum \(\mathcal{L}_{\mathrm{row}}\) over \(\mathcal{R}\), if \(0 \le \delta_p\), then \(D_{\mathrm{rows}} \le D_{\mathrm{all}}\).

*Proof.* We have \(D_{\mathrm{rows}} = (1 - \delta_p) D_{\mathrm{all}}\) in \(\mathbb{R}\). Since \(\delta_p \ge 0\) and \(D_{\mathrm{all}} \ge 0\), it follows that \((1 - \delta_p) D_{\mathrm{all}} \le D_{\mathrm{all}}\). Because \(D_{\mathrm{rows}}\) and \(D_{\mathrm{all}}\) are natural numbers, \(D_{\mathrm{rows}} \le D_{\mathrm{all}}\). \(\square\)

<!-- lean: Formalism.BasicNotions.Rows.factZeMu0 -->
**Theorem 37 (Triviality of the base scalar \(\zeta_{u, \mu_0}^{\mathbb{C}}\)).** For every rank datum \(\mathcal{R}\), row datum \(\mathcal{L}_{\mathrm{row}}\) over \(\mathcal{R}\), and word \(u \in \mathrm{Word}\), we have \(\zeta_{u, \mu_0}^{\mathbb{C}} = 1\).

*Proof.* By the defining axiom of \(\mathcal{L}_{\mathrm{row}}\), the unit \(\zeta_{u, \mu_0} \in L_{\mathrm{row}}^\times\) equals \(1\). Its image under the ring homomorphism \(L_{\mathrm{row}} \hookrightarrow \mathbb{C}\) is therefore \(1\). \(\square\)

<!-- lean: Formalism.BasicNotions.Rows.factAjConj -->
**Theorem 38 (Conjugation difference formula for \(A_j\)).** For every rank datum \(\mathcal{R}\), row datum \(\mathcal{L}_{\mathrm{row}}\) over \(\mathcal{R}\), index \(j \in \mathbb{N}\), and place \(w \in \mathrm{Pl}\),
\[
A_j(\overline{w}) - A_j(w) = j_w(\mu_{\mathrm{at}}(w), j, \overline{w}) - j_w(\mu_{\mathrm{at}}(w), j, w).
\]

*Proof.* Since \(\mu_{\mathrm{at}}(\overline{w}) = \mu_{\mathrm{at}}(w)\) and \(\overline{\overline{w}} = w\), we have
\[
A_j(\overline{w}) = I_j(\mu_{\mathrm{at}}(w), \overline{w}) + I_j(\mu_{\mathrm{at}}(w), w) + j_w(\mu_{\mathrm{at}}(w), j, \overline{w}),
\]
whereas
\[
A_j(w) = I_j(\mu_{\mathrm{at}}(w), w) + I_j(\mu_{\mathrm{at}}(w), \overline{w}) + j_w(\mu_{\mathrm{at}}(w), j, w).
\]
Subtracting cancels the two \(I_j\)-terms identically. \(\square\)

## Monotonicity, Budget Simplification, Valuation Bridges, and Structural Interfaces

<!-- lean: Formalism.BasicNotions.rankBound_monotone_in_dimension -->
**Theorem 39 (Monotonicity of the rank bound in dimension).** Let \(a_{\mathrm{bd}}, q_{\mathrm{bd}}, \eta_{\mathrm{bd}} \in \mathbb{R}\) and \(D, D_{\mathrm{all}} \in \mathbb{N}\). If \(0 < D\), \(D \le D_{\mathrm{all}}\), \(0 \le \eta_{\mathrm{bd}}\), and
\[
a_{\mathrm{bd}} \le \frac{(1 + \eta_{\mathrm{bd}})\, q_{\mathrm{bd}}^2}{D_{\mathrm{all}}},
\]
then
\[
a_{\mathrm{bd}} \le \frac{(1 + \eta_{\mathrm{bd}})\, q_{\mathrm{bd}}^2}{D}.
\]

*Proof.* Since \(\eta_{\mathrm{bd}} \ge 0\), we have \(1 + \eta_{\mathrm{bd}} \ge 0\), and \(q_{\mathrm{bd}}^2 \ge 0\), so the numerator \((1 + \eta_{\mathrm{bd}}) q_{\mathrm{bd}}^2\) is nonnegative. As \(0 < D \le D_{\mathrm{all}}\) in \(\mathbb{R}\), dividing a nonnegative quantity by a smaller positive denominator can only increase it:
\[
a_{\mathrm{bd}} \le \frac{(1 + \eta_{\mathrm{bd}})\, q_{\mathrm{bd}}^2}{D_{\mathrm{all}}} \le \frac{(1 + \eta_{\mathrm{bd}})\, q_{\mathrm{bd}}^2}{D}. \qquad \square
\]

<!-- lean: Formalism.BasicNotions.factNc -->
**Theorem 40 (Simplification of the \(N_c\) budget).** Let \(\mathcal{R}\) be a rank datum, \(x, \varepsilon \in \mathbb{R}\) with \(x > 0\), and \(T_{2,\mathrm{card}} \in \mathbb{N}\). Setting \(b_{\mathrm{size}}(x, \varepsilon) = \exp(x^\varepsilon)\), \(\mathrm{rankBudget}(\mathcal{R}, x, \varepsilon) = n_{\mathcal{R}}\, x^{-\varepsilon}\), and
\[
\mathrm{budgetNc}(\mathcal{R}, x, \varepsilon, T_{2,\mathrm{card}})
= \frac{T_{2,\mathrm{card}}\, k\, b_{\mathrm{size}}(x, \varepsilon)\, x^{\varepsilon}}{n_{\mathcal{R}} \cdot \mathrm{rankBudget}(\mathcal{R}, x, \varepsilon)},
\]
we have
\[
\mathrm{budgetNc}(\mathcal{R}, x, \varepsilon, T_{2,\mathrm{card}})
= \frac{T_{2,\mathrm{card}}\, k\, b_{\mathrm{size}}(x, \varepsilon)\, x^{2\varepsilon}}{n_{\mathcal{R}}^2}.
\]

*Proof.* Unfolding the definitions gives
\[
\mathrm{budgetNc}(\mathcal{R}, x, \varepsilon, T_{2,\mathrm{card}})
= \frac{T_{2,\mathrm{card}}\, k\, b_{\mathrm{size}}(x, \varepsilon)\, x^{\varepsilon}}{n_{\mathcal{R}} \cdot \bigl(n_{\mathcal{R}} x^{-\varepsilon}\bigr)}.
\]
Because \(x > 0\), we have \(x^\varepsilon > 0\) (in particular \(x^\varepsilon \ne 0\)), \(x^{-\varepsilon} = (x^\varepsilon)^{-1}\), and \(x^{2\varepsilon} = x^{\varepsilon + \varepsilon} = x^\varepsilon \cdot x^\varepsilon\). If \(n_{\mathcal{R}} = 0\) (which cannot occur for a rank datum since \(n_{\mathcal{R}} = \mathrm{ord}_\Phi > 0\), though both sides also vanish under totalized division by zero), the identity holds trivially; if \(n_{\mathcal{R}} \ne 0\), cancelling \(x^{-\varepsilon}\) from the denominator multiplies the numerator by \(x^\varepsilon\), yielding
\[
\frac{T_{2,\mathrm{card}}\, k\, b_{\mathrm{size}}(x, \varepsilon)\, x^{2\varepsilon}}{n_{\mathcal{R}}^2}. \qquad \square
\]

<!-- lean: Formalism.BasicNotions.bridge_ccb_unit_holds -->
**Theorem 41 (Unit criterion for the additive valuation).** Let \(\mathcal{D}_{\mathrm{dom}}\) be a Dedekind domain with fraction field \(L_{\mathrm{fr}}\), let \(w\) be a nonzero prime ideal of \(\mathcal{D}_{\mathrm{dom}}\), and let \(x \in L_{\mathrm{fr}}\) with \(x \ne 0\). Then
\[
v_w(x) = 1 \iff v_w^{\mathrm{add}}(x) = 0.
\]

*Proof.* Since \(x \ne 0\), the valuation \(v_w(x)\) is nonzero in \(\{0\} \cup \exp(\mathbb{Z})\), so the exponential and logarithm maps satisfy \(\exp(\log(v_w(x))) = v_w(x)\) and \(\log(1) = 0\). By definition \(v_w^{\mathrm{add}}(x) = -\log(v_w(x))\), which vanishes iff \(\log(v_w(x)) = 0\).
- If \(v_w(x) = 1\), then \(\log(v_w(x)) = \log(1) = 0\).
- Conversely, if \(\log(v_w(x)) = 0\), then \(v_w(x) = \exp(\log(v_w(x))) = \exp(0) = 1\). \(\square\)

<!-- lean: Formalism.BasicNotions.bridge_ccb_integral_holds -->
**Theorem 42 (Integrality criterion for the additive valuation).** Let \(\mathcal{D}_{\mathrm{dom}}\) be a Dedekind domain with fraction field \(L_{\mathrm{fr}}\), let \(w\) be a nonzero prime ideal of \(\mathcal{D}_{\mathrm{dom}}\), and let \(x \in L_{\mathrm{fr}}\) (possibly \(x = 0\)). Then
\[
v_w(x) \le 1 \iff 0 \le v_w^{\mathrm{add}}(x).
\]

*Proof.* Note that \(0 \le v_w^{\mathrm{add}}(x) = -\log(v_w(x))\) is equivalent to \(\log(v_w(x)) \le 0\).
- If \(v_w(x) = 0\) (i.e., \(x = 0\)), then \(0 \le 1\) holds and \(\log(0) = 0 \le 0\) also holds (under the convention \(\log 0 = 0\)), so both sides are true.
- If \(v_w(x) \ne 0\), write \(v_w(x) = \exp(\log(v_w(x)))\) and \(1 = \exp(0)\). Since \(\exp\) is strictly order-preserving from \(\mathbb{Z}\) into \(\{0\} \cup \exp(\mathbb{Z})\), we have \(\exp(\log(v_w(x))) \le \exp(0) \iff \log(v_w(x)) \le 0\). \(\square\)

<!-- lean: Formalism.BasicNotions.bridge_ccb_dual_holds -->
**Theorem 43 (Integral bilinear pairings and the dual lattice).** Let \(K\) be a number field, let \(V\) and \(W\) be \(K\)-vector spaces equipped with compatible \(\mathcal{O}_K\)-module structures, let \(A \subseteq V\) and \(N \subseteq W\) be \(\mathcal{O}_K\)-submodules, and let \(B : W \to \mathrm{Hom}_K(V, K)\) be a \(K\)-linear map. Then the following are equivalent:
1. There exists an \(\mathcal{O}_K\)-linear map \(\beta : N \to \mathrm{Hom}_{\mathcal{O}_K}(A, \mathcal{O}_K)\) such that \(\beta(\varphi)(F) = B(\varphi)(F)\) (after embedding \(\mathcal{O}_K \hookrightarrow K\)) for all \(\varphi \in N\) and \(F \in A\).
2. The \(\mathcal{O}_K\)-submodule \(B(N) \subseteq \mathrm{Hom}_K(V, K)\) is contained in the dual lattice \(A^\vee = \{f \in \mathrm{Hom}_K(V, K) : \forall x \in A,\, f(x) \in \mathcal{O}_K\}\).

*Proof.* Recall that the canonical map \(\mathcal{O}_K \hookrightarrow K\) is injective.
- (1) \(\Rightarrow\) (2): Given \(\beta\), let \(f \in B(N)\), so \(f = B(\varphi)\) for some \(\varphi \in N\), and let \(x \in A\). Then \(f(x) = B(\varphi)(x) = \beta(\varphi)(x) \in \mathcal{O}_K\), so \(f \in A^\vee\).
- (2) \(\Rightarrow\) (1): Assume \(B(N) \subseteq A^\vee\). For every \(\varphi \in N\) and \(F \in A\), there exists a (necessarily unique) element \(c(\varphi, F) \in \mathcal{O}_K\) whose image in \(K\) is \(B(\varphi)(F)\). Define \(\beta(\varphi)(F) = c(\varphi, F)\). To check \(\mathcal{O}_K\)-bilinearity of \((\varphi, F) \mapsto c(\varphi, F)\), apply the injective embedding \(\mathcal{O}_K \hookrightarrow K\): additivity in each argument follows immediately from the additivity of \(B\) and of \(B(\varphi)\), and \(\mathcal{O}_K\)-homogeneity in each argument follows from the \(K\)-linearity of \(B\) and \(B(\varphi)\) together with compatibility of the \(\mathcal{O}_K\)- and \(K\)-scalar actions. By construction, the image of \(\beta(\varphi)(F)\) in \(K\) equals \(B(\varphi)(F)\). \(\square\)

<!-- lean: Formalism.BasicNotions.factNatW -->
**Theorem 44 (Properties of the shifted natural-number weight).** For every \(N \in \mathbb{N}\) and every dominant integral weight \(\lambda \in \mathrm{DomWt}(N)\):
1. \(\lambda^\natural : \mathrm{Fin}\,N \to \mathbb{N}\) is antitone;
2. for every \(i \in \mathrm{Fin}\,N\), \(\lambda^\natural_i + d_\lambda = \lambda_i\) (in \(\mathbb{Z}\));
3. if \(0 < N\), then \(\lambda^\natural_{N-1} = 0\).

*Proof.* First, for any \(i \in \mathrm{Fin}\,N\), we have \(0 < N\), so \(d_\lambda = \lambda_{N-1}\) and \(i \le N - 1\). Because \(\lambda\) is antitone, \(d_\lambda = \lambda_{N-1} \le \lambda_i\), so \(\lambda_i - d_\lambda \ge 0\).
1. If \(i \le j\), then \(\lambda_j \le \lambda_i\), so \(\lambda_j - d_\lambda \le \lambda_i - d_\lambda\), and taking the nonnegative part \(\max(\cdot, 0)\) preserves this inequality.
2. Since \(\lambda_i - d_\lambda \ge 0\), its nonnegative part equals \(\lambda_i - d_\lambda\) as an integer; adding \(d_\lambda\) gives \(\lambda_i\).
3. If \(0 < N\), then \(d_\lambda = \lambda_{N-1}\), so \(\lambda^\natural_{N-1} = \max(\lambda_{N-1} - \lambda_{N-1}, 0) = 0\). \(\square\)

<!-- lean: Formalism.BasicNotions.bridge_hc_rho_holds -->
**Theorem 45 (Dominant integral weights from strictly decreasing integral HC parameters).** Let \(N \in \mathbb{N}\) and let \(c : \mathrm{Fin}\,N \to \mathbb{Q}\) be strictly antitone such that \(\mathrm{hc}_Q(c)_i = c_i - \rho_N(i)\) is an integer for every \(i \in \mathrm{Fin}\,N\). Then there exists a dominant integral weight \(\lambda \in \mathrm{DomWt}(N)\) such that \(\lambda_i = \mathrm{hc}_Q(c)_i\) (in \(\mathbb{Q}\)) for all \(i \in \mathrm{Fin}\,N\).

*Proof.* By the integrality hypothesis, choose \(z_i \in \mathbb{Z}\) with \(z_i = \mathrm{hc}_Q(c)_i\) for each \(i \in \mathrm{Fin}\,N\). It remains to show that \(i \mapsto z_i\) is antitone.
- If \(N = 0\), the domain \(\mathrm{Fin}\,0\) is empty, so antitonicity holds vacuously.
- If \(N = n' + 1\), it suffices to check \(z_{i+1} \le z_i\) for every \(i \in \mathrm{Fin}\,n'\). Since \(c\) is strictly antitone, \(c_{i+1} < c_i\). Also \(\rho_N(i) - \rho_N(i+1) = 1\). Therefore, in \(\mathbb{Q}\),
\[
z_i - z_{i+1} = (c_i - \rho_N(i)) - (c_{i+1} - \rho_N(i+1)) = (c_i - c_{i+1}) - 1 > -1.
\]
As \(z_i - z_{i+1}\) is an integer strictly greater than \(-1\), we have \(z_i - z_{i+1} \ge 0\), i.e., \(z_{i+1} \le z_i\).

Hence \(\lambda = (z_i)_i\) is a dominant integral weight with \(\lambda_i = \mathrm{hc}_Q(c)_i\). \(\square\)

<!-- lean: Formalism.BasicNotions.bridge_hD_holds -->
**Theorem 46 (Conjugate symmetry of the dual-ordered Hermitian form).** Let \(E\) be a number field with star involution, \(\mathfrak{S}\) a Hermitian space over \(E\), and \(x, y \in V_{\mathfrak{S}}\). Then
\[
h_D(x, y) = h_T(x, y)^*.
\]

*Proof.* By definition \(h_D(x, y) = h_T(y, x)\). Since \(h_T\) is Hermitian symmetric, \(h_T(y, x) = h_T(x, y)^*\). \(\square\)

<!-- lean: Formalism.BasicNotions.bridge_sigRank_holds -->
**Theorem 47 (Signature entries sum to the rank).** Let \(E\) be a number field with star involution and \(\mathfrak{S}\) a Hermitian space over \(E\) satisfying `SigOK`. Then for every ring homomorphism \(\tau : E \to \mathbb{C}\),
\[
(\mathrm{sig}_{\mathfrak{S}}(\tau))_1 + (\mathrm{sig}_{\mathfrak{S}}(\tau))_2 = r_{\mathfrak{S}}.
\]

*Proof.* By `SigOK`, the \(r_{\mathfrak{S}} \times r_{\mathfrak{S}}\) matrix \(\tau(G_{\mathfrak{S}})\) satisfies \(\mathrm{HasSignature}(\tau(G_{\mathfrak{S}}), (\mathrm{sig}_{\mathfrak{S}}(\tau))_1, (\mathrm{sig}_{\mathfrak{S}}(\tau))_2)\). In particular, there is a bijection \(\mathrm{Fin}\,r_{\mathfrak{S}} \xrightarrow{\sim} \mathrm{Fin}\,(\mathrm{sig}_{\mathfrak{S}}(\tau))_1 \oplus \mathrm{Fin}\,(\mathrm{sig}_{\mathfrak{S}}(\tau))_2\). Comparing cardinalities yields \((\mathrm{sig}_{\mathfrak{S}}(\tau))_1 + (\mathrm{sig}_{\mathfrak{S}}(\tau))_2 = r_{\mathfrak{S}}\). \(\square\)

<!-- lean: Formalism.BasicNotions.factSigYD -->
**Theorem 48 (Endpoint values of the \(Y\)-signature).** For every rank datum \(\mathcal{R}\),
\[
\operatorname{sig}_{YD}(0) = \operatorname{sig}_{Y_0}
\qquad \text{and} \qquad
\operatorname{sig}_{YD}(m) = (\operatorname{rank}_Y(m),\, 0).
\]

*Proof.* Write \(m = 2a\) with \(a \ge 1\) (since \(m\) is even and \(m \ge 2\)), so \(r_S = a - 1\).
- At \(j = 0\): \(\lfloor (m - 0)/2 \rfloor = a = r_S + 1\), and \(\operatorname{rank}_Y(0) - a = r - a = (k + 2a - 1) - a = k + a - 1 = k + r_S\). Hence \(\operatorname{sig}_{YD}(0) = (k + r_S,\, r_S + 1) = \operatorname{sig}_{Y_0}\).
- At \(j = m\): \(\lfloor (m - m)/2 \rfloor = 0\), so \(\operatorname{sig}_{YD}(m) = (\operatorname{rank}_Y(m) - 0,\, 0) = (\operatorname{rank}_Y(m),\, 0)\). \(\square\)

<!-- lean: Formalism.BasicNotions.factWmPosDef -->
**Theorem 49 (Positive definiteness of \(W_m\)).** Let \(\mathcal{R}\) be a rank datum, \(F\) and \(E\) number fields with a star involution on \(E\) and an \(F\)-algebra structure on \(E\), and \(\mathcal{S}\) a space family for \((\mathcal{R}, F, E)\). Then \(W_m\) is positive definite.

*Proof.* By Lemma 1, \(m \ge 2 \ge 1\). For any ring homomorphism \(\tau : E \to \mathbb{C}\), the defining axioms of \(\mathcal{S}\) give \(\mathrm{sig}_{W_m}(\tau) = \operatorname{sig}_W(m) = (k + m - 1,\, m - m) = (r, 0)\) and \(\mathrm{rank}(W_m) = r\). Hence \(\mathrm{sig}_{W_m}(\tau) = (\mathrm{rank}(W_m), 0)\) for all \(\tau\). \(\square\)

<!-- lean: Formalism.BasicNotions.bridge_cols_conj_holds -->
**Theorem 50 (Finite-dimensional subspace witness for level-0 columns).** For every `D7` datum \(\mathfrak{D}_7\) and every word \(u \in \mathcal{L}_{\mathrm{row}}.\mathrm{Word}\), there exists a finite-dimensional \(\mathbb{C}\)-subspace \(S \subseteq \mathbb{C}^{\mathrm{cls}_0 \times Y^{\mathrm{ch}}_0}\) whose underlying set equals \(\mathrm{colsS}(u)\) and whose dimension equals \(\mathrm{duS}(u)\).

*Proof.* Take \(S = (\mathrm{mem}\,u).A.M_{u,0}\), which is finite-dimensional by definition of a column datum. By definition \(\mathrm{colsS}(u)\) is its underlying set and \(\mathrm{duS}(u) = \dim_{\mathbb{C}} M_{u,0}\). \(\square\)

<!-- lean: Formalism.BasicNotions.factSigYDceil -->
**Theorem 51 (Second-coordinate rewrite and sum for \(\operatorname{sig}_{YD}\)).** For every rank datum \(\mathcal{R}\) and every \(j \in \mathbb{N}\) with \(j < m\),
\[
(\operatorname{sig}_{YD}(j))_2 = \lfloor (m - 1 - j + 1) / 2 \rfloor
\qquad \text{and} \qquad
(\operatorname{sig}_{YD}(j))_1 + (\operatorname{sig}_{YD}(j))_2 = \operatorname{rank}_Y(j).
\]

*Proof.* Because \(j < m\), we have \(m - 1 - j + 1 = m - j\), giving the first equality. For the second, observe that \(\lfloor (m - j)/2 \rfloor \le m - 1 \le k + m - 1 = r \le r + j t = \operatorname{rank}_Y(j)\) (using \(k \ge 5\)), so the subtraction in \((\operatorname{sig}_{YD}(j))_1 = \operatorname{rank}_Y(j) - \lfloor (m - j)/2 \rfloor\) does not truncate, and the two coordinates sum to \(\operatorname{rank}_Y(j)\). \(\square\)

<!-- lean: Formalism.BasicNotions.factBuUnique -->
**Theorem 52 (Uniqueness of \(B_u\) inside a `D7` datum).** For every `D7` datum \(\mathfrak{D}_7\), if \(\mathcal{L}_{\mathrm{row}}\) satisfies `BuDef`, the map \(\iota_{\mu_0}|_{V_{0, \mu_0}} : V_{0, \mu_0} \to E_{\mathrm{row}}\) is surjective, and \(B'\) is another family of boundary maps satisfying \(\mathrm{perCol}_{u, \mu_0}(\varphi, F) = B'_u(\varphi, \iota_{\mu_0}(F))\) for all \(u, \varphi\) and \(F \in V_{0, \mu_0}\), then \(B' = \mathcal{L}_{\mathrm{row}}.B\).

*Proof.* This is a direct application of Theorem 34 to the row datum \(\mathcal{L}_{\mathrm{row}}\) inside \(\mathfrak{D}_7\). \(\square\)

<!-- lean: Formalism.BasicNotions.factPsiCardViaTau -->
**Theorem 53 (Cardinality of \(\Psi_\Phi\) via \(\mathrm{Tau}\)).** For every `D7` datum \(\mathfrak{D}_7\), we have \(|\Psi_\Phi| = f_{\mathcal{R}}\).

*Proof.* Using the bijection \(e_{\mathrm{Tau}} : \mathcal{L}_{\mathrm{row}}.\mathrm{Tau} \xrightarrow{\sim} \Psi_\Phi\) and the axiom \(|\mathcal{L}_{\mathrm{row}}.\mathrm{Tau}| = f_{\mathcal{R}}\), we obtain \(|\Psi_\Phi| = |\mathcal{L}_{\mathrm{row}}.\mathrm{Tau}| = f_{\mathcal{R}}\). \(\square\)

<!-- lean: Formalism.BasicNotions.anisotropicLine_indep_of_member -->
**Theorem 54 (Norm relation between anisotropic lines).** For every `D7` datum \(\mathfrak{D}_7\) and every word \(u \in \mathcal{L}_{\mathrm{row}}.\mathrm{Word}\), there exists \(c \in E_{\mathcal{H}}\) such that \(c \ne 0\) and
\[
c \cdot \sigma_{\mathrm{conj}}(c) \cdot T_u = T_{u_0} \quad \text{in } E_{\mathcal{H}}.
\]

*Proof.* Directly take \(c = c_u\) from the `D7` datum, which satisfies \(c_u \ne 0\) and \(c_u \cdot \sigma_{\mathrm{conj}}(c_u) \cdot T_u = T_{u_0}\) by definition. \(\square\)

<!-- lean: Formalism.BasicNotions.factUnitRuleAgree -->
**Theorem 55 (Compatibility of the row and arithmetic unit rules).** For every `D7` datum \(\mathfrak{D}_7\), place \(w \in \mathcal{L}_{\mathrm{row}}.\mathrm{Pl}\), and rational number \(y \in \mathbb{Q}\),
\[
\mathrm{unitRule}_{\mathrm{row}}(w, y) = \mathrm{unitRule}(\mathrm{plEq}(w), y) \quad \text{in } \mathbb{R}.
\]

*Proof.* By the ramification compatibility property of the `D7` datum, we have \(e^{\mathrm{pl}}_w = e_{\mathrm{plEq}(w)}\). Hence both sides equal \(e_{\mathrm{plEq}(w)} \cdot y\) in \(\mathbb{R}\). \(\square\)

## Host Fields, Cyclic Quotients, and Frobenius Classes

Recall that for \(e \in \mathbb{N}\), \(H_e = (\mathbb{Z}/2^{e+2}\mathbb{Z})^\times / \langle -1 \rangle\), \(\overline{u_5(e+2)} \in H_e\) is the coset of \(5 \bmod 2^{e+2}\), and \(\iota_{H,e} : \mathbb{Z}/2^e\mathbb{Z} \to H_e\) is defined by \(\iota_{H,e}(i) = \overline{u_5(e+2)}^{\,i_{\mathrm{val}}}\), where \(i_{\mathrm{val}} \in \{0, \ldots, 2^e - 1\}\) is the canonical representative of \(i\). Its left/right inverse candidate \(\iota_{H,e}^{-1} : H_e \to \mathbb{Z}/2^e\mathbb{Z}\) is defined as a chosen set-theoretic inverse.

<!-- lean: Formalism.BasicNotions.orderOf_unit_class_eq_two_pow -->
**Theorem 56 (Order of the generator of \(H_e\)).** For every \(e \in \mathbb{N}\), the element \(\overline{u_5(e+2)} \in H_e\) has multiplicative order \(2^e\).

*Proof.* This follows directly from the imported host-field group structure theorem. \(\square\)

<!-- lean: Formalism.BasicNotions.card_HGrp -->
**Theorem 57 (Cardinality of \(H_e\)).** For every \(e \in \mathbb{N}\), we have \(|H_e| = 2^e\).

*Proof.* This follows directly from the imported host-field group structure theorem. \(\square\)

<!-- lean: Formalism.BasicNotions.iotaH_add -->
**Theorem 58 (Homomorphism property of \(\iota_{H,e}\)).** For every \(e \in \mathbb{N}\) and all \(i, j \in \mathbb{Z}/2^e\mathbb{Z}\),
\[
\iota_{H,e}(i + j) = \iota_{H,e}(i)\,\iota_{H,e}(j).
\]

*Proof.* Write \(g = \overline{u_5(e+2)}\). Since \((i + j)_{\mathrm{val}} = (i_{\mathrm{val}} + j_{\mathrm{val}}) \bmod 2^e\) and \(\operatorname{ord}(g) = 2^e\) by Theorem 56, we have
\[
\iota_{H,e}(i + j) = g^{(i_{\mathrm{val}} + j_{\mathrm{val}}) \bmod 2^e} = g^{i_{\mathrm{val}} + j_{\mathrm{val}}} = g^{i_{\mathrm{val}}} g^{j_{\mathrm{val}}} = \iota_{H,e}(i)\,\iota_{H,e}(j). \qquad \square
\]

<!-- lean: Formalism.BasicNotions.iotaH_zero -->
**Theorem 59 (Value of \(\iota_{H,e}\) at \(0\)).** For every \(e \in \mathbb{N}\), \(\iota_{H,e}(0) = 1\).

*Proof.* Since \(0_{\mathrm{val}} = 0\), we have \(\iota_{H,e}(0) = \overline{u_5(e+2)}^0 = 1\). \(\square\)

<!-- lean: Formalism.BasicNotions.iotaH_one -->
**Theorem 60 (Value of \(\iota_{H,e}\) at \(1\)).** For every \(e \in \mathbb{N}\), \(\iota_{H,e}(1) = \overline{u_5(e+2)}\).

*Proof.* Write \(g = \overline{u_5(e+2)}\). Since \(1_{\mathrm{val}} = 1 \bmod 2^e\) and \(\operatorname{ord}(g) = 2^e\) by Theorem 56, we have
\[
\iota_{H,e}(1) = g^{1 \bmod 2^e} = g^1 = g. \qquad \square
\]
(Note that this holds for \(e = 0\) as well, where \(2^0 = 1\), \(1_{\mathrm{val}} = 0\), and \(g = 1\).)

<!-- lean: Formalism.BasicNotions.iotaH_bijective -->
**Theorem 61 (Bijectivity of \(\iota_{H,e}\)).** For every \(e \in \mathbb{N}\), the map \(\iota_{H,e} : \mathbb{Z}/2^e\mathbb{Z} \to H_e\) is bijective.

*Proof.* First we show injectivity. Write \(g = \overline{u_5(e+2)}\). If \(\iota_{H,e}(i) = \iota_{H,e}(j)\), then \(g^{i_{\mathrm{val}}} = g^{j_{\mathrm{val}}}\), so \(i_{\mathrm{val}} \equiv j_{\mathrm{val}} \pmod{\operatorname{ord}(g)}\). Since \(\operatorname{ord}(g) = 2^e\) (Theorem 56) and \(0 \le i_{\mathrm{val}}, j_{\mathrm{val}} < 2^e\), we conclude \(i_{\mathrm{val}} = j_{\mathrm{val}}\), hence \(i = j\).

Second, by Theorem 57, \(|H_e| = 2^e = |\mathbb{Z}/2^e\mathbb{Z}|\). An injective map between finite sets of equal cardinality is bijective. \(\square\)

<!-- lean: Formalism.BasicNotions.factIota -->
**Theorem 62 (Package of isomorphism properties for \(\iota_{H,e}\)).** For every \(e \in \mathbb{N}\), \(\iota_{H,e}\) is bijective, satisfies \(\iota_{H,e}(i + j) = \iota_{H,e}(i)\iota_{H,e}(j)\) for all \(i, j \in \mathbb{Z}/2^e\mathbb{Z}\), and maps \(1\) to \(\overline{u_5(e+2)}\).

*Proof.* Combine Theorems 61, 58, and 60. \(\square\)

<!-- lean: Formalism.BasicNotions.bridge_iota_holds -->
**Theorem 63 (Uniqueness of the normalized isomorphism \(\mathbb{Z}/2^e\mathbb{Z} \xrightarrow{\sim} H_e\)).** For every \(e \in \mathbb{N}\) and every group isomorphism \(\iota : M(\mathbb{Z}/2^e\mathbb{Z}) \xrightarrow{\sim} H_e\) sending the multiplicative generator corresponding to \(1 \in \mathbb{Z}/2^e\mathbb{Z}\) to \(\overline{u_5(e+2)}\), we have \(\iota(i) = \iota_{H,e}(i)\) for every \(i \in \mathbb{Z}/2^e\mathbb{Z}\).

*Proof.* In the multiplicative group \(M(\mathbb{Z}/2^e\mathbb{Z})\), the element corresponding to \(i\) is the \(i_{\mathrm{val}}\)-th power of the element corresponding to \(1\) (since \(i_{\mathrm{val}} \cdot 1 = i\) in \(\mathbb{Z}/2^e\mathbb{Z}\)). Because \(\iota\) is a group homomorphism sending \(1\) to \(\overline{u_5(e+2)}\), we obtain
\[
\iota(i) = \iota(1)^{i_{\mathrm{val}}} = \overline{u_5(e+2)}^{\,i_{\mathrm{val}}} = \iota_{H,e}(i). \qquad \square
\]

<!-- lean: Formalism.BasicNotions.iotaHInv_iotaH -->
**Theorem 64 (Left inverse identity for \(\iota_{H,e}^{-1}\)).** For every \(e \in \mathbb{N}\) and \(i \in \mathbb{Z}/2^e\mathbb{Z}\), \(\iota_{H,e}^{-1}(\iota_{H,e}(i)) = i\).

*Proof.* Since \(\iota_{H,e}\) is injective (Theorem 61), the chosen inverse \(\iota_{H,e}^{-1}\) is a left inverse to \(\iota_{H,e}\). \(\square\)

<!-- lean: Formalism.BasicNotions.iotaH_iotaHInv -->
**Theorem 65 (Right inverse identity for \(\iota_{H,e}^{-1}\)).** For every \(e \in \mathbb{N}\) and \(h \in H_e\), \(\iota_{H,e}(\iota_{H,e}^{-1}(h)) = h\).

*Proof.* Since \(\iota_{H,e}\) is surjective (Theorem 61), the chosen inverse \(\iota_{H,e}^{-1}\) is a right inverse to \(\iota_{H,e}\). \(\square\)

<!-- lean: Formalism.BasicNotions.bridge_star_holds -->
**Theorem 66 (Agreement of the star involution with CM complex conjugation).** For every rank datum \(\mathcal{R}\), host datum \(\mathcal{H}\) over \(\mathcal{R}\), and element \(x \in E_{\mathcal{H}}\), the CM star involution \(x^*\) agrees with \(\sigma_{\mathrm{conj}}(x)\).

*Proof.* The field \(E_{\mathcal{H}}\) is a CM field. Apply the injective complex embedding \(\varphi_0 : E_{\mathcal{H}} \hookrightarrow \mathbb{C}\): by the defining property of complex conjugation on a CM field, \(\varphi_0(x^*) = \overline{\varphi_0(x)}\), and by the host-datum compatibility property for \(\sigma_{\mathrm{conj}}\), \(\varphi_0(\sigma_{\mathrm{conj}}(x)) = \overline{\varphi_0(x)}\). Since \(\varphi_0\) is injective, \(x^* = \sigma_{\mathrm{conj}}(x)\). \(\square\)

<!-- lean: Formalism.BasicNotions.factCardPsi -->
**Theorem 67 (Cardinalities of \(\Psi_\Phi\) and the CM type).** For every rank datum \(\mathcal{R}\) and host datum \(\mathcal{H}\) over \(\mathcal{R}\),
\[
|\Psi_\Phi| = f_{\mathcal{R}} \qquad \text{and} \qquad |\Sigma_{\mathcal{H}}| = f_{\mathcal{R}}.
\]

*Proof.* Both equalities follow directly from the frame cardinality identity \(|\Psi_\Phi| = 2\,\mathrm{ord}_\Phi = f_{\mathcal{R}}\) and the CM-type cardinality property \(|\Sigma_{\mathcal{H}}| = 2\,\mathrm{ord}_\Phi = f_{\mathcal{R}}\). \(\square\)

<!-- lean: Formalism.BasicNotions.factEmb -->
**Theorem 68 (Bijectivity and CM-type image of \(\mathrm{emb}_{\mathcal{H}}\)).** For every rank datum \(\mathcal{R}\) and host datum \(\mathcal{H}\) over \(\mathcal{R}\):
1. \(\mathrm{emb}_{\mathcal{H}} : \mathcal{G}_\Phi \to \operatorname{Hom}_{\mathrm{ring}}(E_{\mathcal{H}}, \mathbb{C})\) is bijective;
2. for every \(g \in \mathcal{G}_\Phi\), \(\mathrm{emb}_{\mathcal{H}}(g) \in \Sigma_{\mathcal{H}} \iff g \in \Psi_\Phi\).

*Proof.* For (1), \(\mathrm{emb}_{\mathcal{H}}(g) = \varphi_0 \circ \sigma_{\mathrm{of}}(g)\) is the composition of the bijection \(\sigma_{\mathrm{of}} = \mathrm{gal}_{\mathcal{H}}^{-1} : \mathcal{G}_\Phi \xrightarrow{\sim} \operatorname{Gal}(E_{\mathcal{H}}/\mathbb{Q})\) with the bijection \(\sigma \mapsto \varphi_0 \circ \sigma\) from \(\operatorname{Gal}(E_{\mathcal{H}}/\mathbb{Q})\) to \(\operatorname{Hom}_{\mathrm{ring}}(E_{\mathcal{H}}, \mathbb{C})\) (as \(E_{\mathcal{H}}/\mathbb{Q}\) is Galois). For (2), since \(\varphi_0 \in \Sigma_{\mathcal{H}}\), the CM-type compatibility property of the host datum gives
\[
\varphi_0 \circ \sigma_{\mathrm{of}}(g) \in \Sigma_{\mathcal{H}} \iff \mathrm{gal}_{\mathcal{H}}(\sigma_{\mathrm{of}}(g)) \in \Psi_\Phi \iff g \in \Psi_\Phi. \qquad \square
\]

<!-- lean: Formalism.BasicNotions.factPlaces -->
**Theorem 69 (Decomposition of \(\Psi_\Phi\) into \(\tau_1\)- and \(\tau_2\)-orbits).** For every frame \(\Phi\):
1. for every \(g \in \mathcal{G}_\Phi\), \(g \in \Psi_\Phi\) if and only if either \(g = \tau_1(u)\) for some \(u \in A_\Phi\) or \(g = \tau_2(u)\) for some \(u \in A_\Phi\);
2. for all \(u, u' \in A_\Phi\), \(\tau_1(u) \ne \tau_2(u')\).

*Proof.* Both statements follow directly from the definition of \(\Psi_\Phi = \ker(\chi_D)\) (since \(g \in \Psi_\Phi \iff g_{1,2} = 1\), leaving \(g_{1,1} \in \{1, -1\}\), and \(1 \ne -1\) in \(\mathbb{Z}^\times\)). \(\square\)

<!-- lean: Formalism.BasicNotions.factTopsThick -->
**Theorem 70 (Containment, disjointness, and cardinalities of top and thick places).** For every rank datum \(\mathcal{R}\) and host datum \(\mathcal{H}\) over \(\mathcal{R}\):
1. \(\mathrm{topPlaces} \subseteq \Psi_\Phi\) and \(\mathrm{thickPlaces} \subseteq \Psi_\Phi\);
2. \(\mathrm{topPlaces} \cap \mathrm{thickPlaces} = \emptyset\);
3. \(|\mathrm{topPlaces}| = |T_1|\) and \(|\mathrm{thickPlaces}| = |T_2|\).

*Proof.* Recall \(\mathrm{topPlaces} = \tau_1(T_1)\) and \(\mathrm{thickPlaces} = \{\tau_2(\operatorname{dig}_\Phi(s) + a_{\mathrm{base}}) : s \in T_2\}\).
1. Every \(\tau_1(u)\) and every \(\tau_2(u)\) lies in \(\Psi_\Phi\) by Theorem 69(1).
2. By Theorem 69(2), no element of the form \(\tau_1(u)\) equals an element of the form \(\tau_2(u')\), so the two sets are disjoint.
3. Since \(\tau_1\) is injective, \(|\tau_1(T_1)| = |T_1|\). For \(s \in T_2\), we have \(L_w \ge 2\) and \(4 L_w s < n_0(\Phi)\), whence \(s \le 4 L_w s < n_0(\Phi)\). Thus on \(T_2\), if \(\tau_2(\operatorname{dig}_\Phi(s) + a_{\mathrm{base}}) = \tau_2(\operatorname{dig}_\Phi(s') + a_{\mathrm{base}})\), injectivity of \(\tau_2\) and cancellation of \(a_{\mathrm{base}}\) give \(\operatorname{dig}_\Phi(s) = \operatorname{dig}_\Phi(s')\), and since \(s, s' < n_0(\Phi) = \operatorname{addOrder}(a_0)\), this implies \(s = s'\). Hence \(|\mathrm{thickPlaces}| = |T_2|\). \(\square\)

<!-- lean: Formalism.BasicNotions.factRd -->
**Theorem 71 (Root-discriminant bounds for \(E_{\mathcal{H}}\)).** For every rank datum \(\mathcal{R}\) and host datum \(\mathcal{H}\) over \(\mathcal{R}\),
\[
2^{e_\Phi + 1 - 2^{-e_\Phi}} \sqrt{d_{\mathcal{H}}} \le r_d(E_{\mathcal{H}}) \le \frac{Q_S}{2} \sqrt{q_{\mathcal{H}} d_{\mathcal{H}}}
\qquad \text{and} \qquad
2 f_{\mathcal{R}} \le r_d(E_{\mathcal{H}})^2.
\]

*Proof.* The first two inequalities are directly the derived root-discriminant bounds of the host datum. For the third, since \(f_{\mathcal{R}} = 2 n_{\mathcal{R}} = 2\,\mathrm{ord}_\Phi\), the derived lower bound gives \(2 f_{\mathcal{R}} = 4\,\mathrm{ord}_\Phi \le r_d(E_{\mathcal{H}})^2\). \(\square\)

<!-- lean: Formalism.BasicNotions.factMMUnimodular -->
**Theorem 72 (Trace unimodularity of \(\mathfrak{A}_0 = \mathfrak{b}^{-1}\)).** For every rank datum \(\mathcal{R}\), host datum \(\mathcal{H}\) over \(\mathcal{R}\), and element \(x \in E_{\mathcal{H}}\),
\[
x \in \mathfrak{A}_0 \iff \forall y \in \mathfrak{A}_0,\; \operatorname{Tr}_{E_{\mathcal{H}}/K_{\mathcal{H}}}(x\,\sigma_{\mathrm{conj}}(y)) \in \mathcal{O}_{K_{\mathcal{H}}}.
\]

*Proof.* Since \(\mathfrak{D}_{\mathcal{O}_{E_{\mathcal{H}}}/\mathcal{O}_{K_{\mathcal{H}}}} = \mathfrak{b}\,\sigma_{\mathrm{conj}}(\mathfrak{b})\), this is directly the derived unimodularity property of the host datum applied to \(\mathfrak{b}\). \(\square\)

<!-- lean: Formalism.BasicNotions.factClassFrob -->
**Theorem 73 (Prime classification via Frobenius).** Let \(\mathcal{R}\) be a rank datum, \(\mathcal{H}\) a host datum over \(\mathcal{R}\), \(p\) a prime with \(p \nmid N_{\mathrm{cond}}\), \(\mathfrak{P}\) a prime ideal of \(\mathcal{O}_{E_{\mathcal{H}}}\) lying over \((p)\), and \(\sigma \in \operatorname{Gal}(E_{\mathcal{H}}/\mathbb{Q})\) an arithmetic Frobenius element at \(\mathfrak{P}\). Then:
1. \(\mathrm{cls}_{\mathcal{H}}(p) = \mathrm{splitK} \iff (\mathrm{gal}_{\mathcal{H}}(\sigma))_1 = (1, 1) \text{ or } (-1, 1)\);
2. \(\mathrm{cls}_{\mathcal{H}}(p) = \mathrm{signal} \iff (\mathrm{gal}_{\mathcal{H}}(\sigma))_1 = (1, -1)\);
3. \(\mathrm{cls}_{\mathcal{H}}(p) = \mathrm{inertClass} \iff (\mathrm{gal}_{\mathcal{H}}(\sigma))_1 = c_0\).

*Proof.* Because \(p \nmid N_{\mathrm{cond}} = Q_S q_{\mathcal{H}} d_{\mathcal{H}}\), the prime \(p\) is not a prime factor of \(Q_S\), and \(p \ne q_{\mathcal{H}}\), \(p \ne d_{\mathcal{H}}\). Thus the definition of \(\mathrm{cls}_{\mathcal{H}}(p)\) simplifies to:
- \(\mathrm{splitK}\) if \(\left(\frac{-d_{\mathcal{H}}}{p}\right) = 1\);
- \(\mathrm{signal}\) if \(\left(\frac{-d_{\mathcal{H}}}{p}\right) \ne 1\) and \(\mathrm{psAt}(p) = 1\);
- \(\mathrm{inertClass}\) otherwise.

Since \(p\) and \(d_{\mathcal{H}}\) are distinct primes, \(\gcd(-d_{\mathcal{H}}, p) = 1\), so \(\left(\frac{-d_{\mathcal{H}}}{p}\right) \in \{1, -1\}\); likewise, since \(\gcd(p, N_{\mathrm{cond}}) = 1\), \(\mathrm{psAt}(p) \in \{1, -1\}\). Checking the four sign combinations against the imported Frobenius characterization `hostClasses` yields all three equivalences. \(\square\)

<!-- lean: Formalism.BasicNotions.factFrobGeom -->
**Theorem 74 (Inversion compatibility of \(\mathrm{gal}_{\mathcal{H}}\) and \(\iota_\Phi^{-1}\)).** For every rank datum \(\mathcal{R}\), host datum \(\mathcal{H}\) over \(\mathcal{R}\), and automorphism \(\sigma \in \operatorname{Gal}(E_{\mathcal{H}}/\mathbb{Q})\),
\[
\mathrm{gal}_{\mathcal{H}}(\sigma^{-1}) = \mathrm{gal}_{\mathcal{H}}(\sigma)^{-1}
\qquad \text{and} \qquad
\iota_\Phi^{-1}\bigl((\mathrm{gal}_{\mathcal{H}}(\sigma^{-1}))_2\bigr) = -\,\iota_\Phi^{-1}\bigl((\mathrm{gal}_{\mathcal{H}}(\sigma))_2\bigr).
\]

*Proof.* The first equality holds because \(\mathrm{gal}_{\mathcal{H}}\) is a group homomorphism. Taking the second component gives \((\mathrm{gal}_{\mathcal{H}}(\sigma^{-1}))_2 = ((\mathrm{gal}_{\mathcal{H}}(\sigma))_2)^{-1}\), and since \(\iota_\Phi^{-1} : M(A_\Phi) \to A_\Phi\) is the canonical isomorphism from multiplicative to additive notation, it sends inverses to negatives. \(\square\)

## Hermitian Spaces, Signatures, Quotients, and Linear Program Bounds

### Hermitian Spaces and Signature Inequalities

Throughout this subsection, \(E\) is a number field equipped with a star involution \(a \mapsto a^*\), and \(\mathfrak{S}\) is a Hermitian space over \(E\) with underlying vector space \(V_{\mathfrak{S}}\), rank \(r_{\mathfrak{S}}\), basis \(f_{\mathfrak{S}}\) indexed by \(\mathrm{Fin}\,r_{\mathfrak{S}}\), Hermitian form \(h_T\), and Gram matrix \(G_{\mathfrak{S}}\). Write \(\mathrm{coord}(x)_a \in E\) for the \(a\)-th coordinate of \(x \in V_{\mathfrak{S}}\) with respect to \(f_{\mathfrak{S}}\).

<!-- lean: Formalism.BasicNotions.hT_expand -->
**Lemma 75 (Basis expansion of the Hermitian form).** For all \(x, y \in V_{\mathfrak{S}}\),
\[
h_T(x, y) = \sum_{a \in \mathrm{Fin}\,r_{\mathfrak{S}}} \sum_{b \in \mathrm{Fin}\,r_{\mathfrak{S}}} \mathrm{coord}(x)_a^*\, (G_{\mathfrak{S}})_{a,b}\, \mathrm{coord}(y)_b.
\]

*Proof.* Expanding \(y = \sum_b \mathrm{coord}(y)_b f_{\mathfrak{S}}(b)\) and using \(E\)-linearity of \(h_T\) in the second argument gives
\[
h_T(x, y) = \sum_b h_T(x, f_{\mathfrak{S}}(b))\, \mathrm{coord}(y)_b.
\]
For each \(b\), expanding \(x = \sum_a \mathrm{coord}(x)_a f_{\mathfrak{S}}(a)\) and using conjugate-linearity in the first argument gives
\[
h_T(x, f_{\mathfrak{S}}(b)) = \sum_a \mathrm{coord}(x)_a^*\, h_T(f_{\mathfrak{S}}(a), f_{\mathfrak{S}}(b)) = \sum_a \mathrm{coord}(x)_a^*\, (G_{\mathfrak{S}})_{a,b}.
\]
Substituting this into the first equation, distributing multiplication, and exchanging the order of summation yields the claim. \(\square\)

<!-- lean: Formalism.BasicNotions.gram_family -->
**Lemma 76 (Gram matrix of a finite family of vectors).** For any finite type \(\iota_{\mathrm{fam}}\) and any family of vectors \(v : \iota_{\mathrm{fam}} \to V_{\mathfrak{S}}\), let \(M_v\) be the \(r_{\mathfrak{S}} \times \iota_{\mathrm{fam}}\) matrix with entries \((M_v)_{a, i} = \mathrm{coord}(v_i)_a\). Then
\[
\bigl(h_T(v_i, v_j)\bigr)_{i, j} = M_v^H\, G_{\mathfrak{S}}\, M_v,
\]
where \(M_v^H\) denotes the conjugate transpose with respect to the star involution on \(E\).

*Proof.* The \((i, j)\)-entry of \(M_v^H G_{\mathfrak{S}} M_v\) is
\[
\sum_b \left(\sum_a (M_v)_{a,i}^*\, (G_{\mathfrak{S}})_{a,b}\right) (M_v)_{b,j}
= \sum_b \sum_a \mathrm{coord}(v_i)_a^*\, (G_{\mathfrak{S}})_{a,b}\, \mathrm{coord}(v_j)_b,
\]
which equals \(h_T(v_i, v_j)\) by Lemma 75 after exchanging the order of summation. \(\square\)

<!-- lean: Formalism.BasicNotions.map_family -->
**Lemma 77 (Complexified Gram matrix of a finite family).** Let \(\tau : E \to \mathbb{C}\) be a ring homomorphism satisfying \(\tau(a^*) = \overline{\tau(a)}\) for all \(a \in E\). For any finite type \(\iota_{\mathrm{fam}}\) and family \(v : \iota_{\mathrm{fam}} \to V_{\mathfrak{S}}\), with \(M_v\) as in Lemma 76,
\[
\tau\!\bigl((h_T(v_i, v_j))_{i,j}\bigr) = \tau(M_v)^H\, \tau(G_{\mathfrak{S}})\, \tau(M_v).
\]

*Proof.* Apply \(\tau\) entrywise to the matrix identity of Lemma 76. Since \(\tau\) is a ring homomorphism, entrywise application preserves matrix multiplication, and since \(\tau\) intertwines the star involution with complex conjugation, it commutes with conjugate transpose. \(\square\)

<!-- lean: Formalism.BasicNotions.sig_family -->
**Theorem 78 (Signature bounds for an embedded family).** Let \(\tau : E \to \mathbb{C}\) be a ring homomorphism satisfying \(\tau(a^*) = \overline{\tau(a)}\) for all \(a \in E\). Let \(\iota_{\mathrm{fam}}\) be a finite index set, let \(v : \iota_{\mathrm{fam}} \to V_{\mathfrak{S}}\), and let \(p_+, p_-, p'_+, p'_- \in \mathbb{N}\). If \(\tau((h_T(v_i, v_j))_{i,j})\) has signature \((p_+, p_-)\) and \(\tau(G_{\mathfrak{S}})\) has signature \((p'_+, p'_-)\), then
\[
p_+ + p'_- \le r_{\mathfrak{S}} \qquad \text{and} \qquad p'_+ + p_- \le r_{\mathfrak{S}}.
\]

*Proof.* By the imported lemma `sig_data`, there exist complex matrices \(Q\) and \(Q_{\mathfrak{S}}\) such that
\[
Q^H\,\tau((h_T(v_i, v_j))_{i,j})\,Q = J_{p_+, p_-}
\qquad \text{and} \qquad
Q_{\mathfrak{S}}^H\,\tau(G_{\mathfrak{S}})\,Q_{\mathfrak{S}} = J_{p'_+, p'_-}.
\]
Substituting Lemma 77 into the first equation and using \((\tau(M_v) Q)^H = Q^H \tau(M_v)^H\) gives
\[
\bigl(\tau(M_v) Q\bigr)^H\,\tau(G_{\mathfrak{S}})\,\bigl(\tau(M_v) Q\bigr) = J_{p_+, p_-}.
\]
Applying the imported signature dimension inequality `sig_dim` to the pair \((\tau(M_v) Q, Q_{\mathfrak{S}})\) yields \(p_+ + p'_- \le r_{\mathfrak{S}}\), and applying it to \((Q_{\mathfrak{S}}, \tau(M_v) Q)\) yields \(p'_+ + p_- \le r_{\mathfrak{S}}\). \(\square\)

<!-- lean: Formalism.BasicNotions.sig_sum -->
**Theorem 79 (Sum of signature components).** If \(\mathfrak{S}\) satisfies `SigOK`, then for every ring homomorphism \(\tau : E \to \mathbb{C}\),
\[
(\mathrm{sig}_{\mathfrak{S}}(\tau))_1 + (\mathrm{sig}_{\mathfrak{S}}(\tau))_2 = r_{\mathfrak{S}}.
\]

*Proof.* This is a restatement of Theorem 47. \(\square\)

Now fix a rank datum \(\mathcal{R}\) and a number field \(F\) such that \(E\) is an \(F\)-algebra.

<!-- lean: Formalism.BasicNotions.baseSpace_posDef -->
**Theorem 80 (Positive definiteness of \(X_0\)).** For every space family \(\mathcal{S}\) for \((\mathcal{R}, F, E)\), the Hermitian space \(X_0\) is positive definite.

*Proof.* Fix a ring homomorphism \(\tau : E \to \mathbb{C}\). Because \(E/F\) is a CM extension, we have \(\tau(a^*) = \overline{\tau(a)}\) for all \(a \in E\). Also \(\mathrm{rank}(X_0) = N_{\mathcal{R}}(0) = k\). Since \(X_0\) is definite, either \(\mathrm{sig}_{X_0}(\tau) = (k, 0)\) or \(\mathrm{sig}_{X_0}(\tau) = (0, k)\).

In the first case we are done. Suppose for contradiction that \(\mathrm{sig}_{X_0}(\tau) = (0, k)\). Because \(m \ge 2 > 0\), the map \(i_{XY, 0} : X_0 \to Y_0\) is an isometric embedding, so the Gram matrix of the family \(v_i = i_{XY, 0}(f_{X_0}(i))\) inside \(Y_0\) equals \(G_{X_0}\). Hence \(\tau((h_{Y_0}(v_i, v_j))_{i,j})\) has signature \((0, k)\), while \(\tau(G_{Y_0})\) has signature \(\operatorname{sig}_{Y_0} = (k + r_S,\, r_S + 1)\) (by the defining signature of \(Y_0\)). Applying the second inequality of Theorem 78 gives
\[
(k + r_S) + k \le \mathrm{rank}(Y_0) = \operatorname{rank}_Y(0) = r.
\]
Using \(2 r_S + 2 = m\) (Lemma 3), \(r + 1 = k + m\) (Lemma 4), and \(m + 3 \le k\), we obtain
\[
2k + r_S \le k + m - 1 = k + 2 r_S + 1 \implies k \le r_S + 1 \implies m + 3 \le r_S + 1,
\]
contradicting \(2 r_S + 2 = m\). Hence \(\mathrm{sig}_{X_0}(\tau) = (k, 0)\) for all \(\tau\). \(\square\)

<!-- lean: Formalism.BasicNotions.factXmDef -->
**Theorem 81 (Definiteness of \(X'\) and \(Y_m\), and sign agreement with \(X_m\)).** For every space family \(\mathcal{S}\) for \((\mathcal{R}, F, E)\):
1. \(X'\) is definite;
2. \(Y_m\) is definite;
3. for every ring homomorphism \(\tau : E \to \mathbb{C}\), \(\mathrm{sig}_{X_m}(\tau) = (N_{\mathcal{R}}(m), 0) \iff \mathrm{sig}_{X'}(\tau) = (\operatorname{rank}_{X'}, 0)\).

*Proof.* We have \(\mathrm{rank}(X_m) = N_{\mathcal{R}}(m) = \operatorname{rank}_{X'} + 1\) (Theorem 10), \(\mathrm{rank}(X') = \operatorname{rank}_{X'} > 0\) (since \(k \ge 5\)), and \(\mathrm{rank}(Y_m) = \operatorname{rank}_Y(m) = \operatorname{rank}_{X'}\). By Theorem 79, \((\mathrm{sig}_{X'}(\tau))_1 + (\mathrm{sig}_{X'}(\tau))_2 = \operatorname{rank}_{X'}\) and \((\mathrm{sig}_{Y_m}(\tau))_1 + (\mathrm{sig}_{Y_m}(\tau))_2 = \operatorname{rank}_{X'}\) for every \(\tau : E \to \mathbb{C}\).

Fix \(\tau : E \to \mathbb{C}\); again \(\tau(a^*) = \overline{\tau(a)}\) by CM compatibility.
- The isometric embedding \(i_{X'} : X' \hookrightarrow X_m\) maps the basis of \(X'\) to a family in \(X_m\) whose Gram matrix is \(G_{X'}\).
  - If \(\mathrm{sig}_{X_m}(\tau) = (N_{\mathcal{R}}(m), 0)\), Theorem 78 gives \(N_{\mathcal{R}}(m) + (\mathrm{sig}_{X'}(\tau))_2 \le N_{\mathcal{R}}(m)\), so \((\mathrm{sig}_{X'}(\tau))_2 = 0\), and hence \(\mathrm{sig}_{X'}(\tau) = (\operatorname{rank}_{X'}, 0)\).
  - If \(\mathrm{sig}_{X_m}(\tau) = (0, N_{\mathcal{R}}(m))\), Theorem 78 gives \((\mathrm{sig}_{X'}(\tau))_1 + N_{\mathcal{R}}(m) \le N_{\mathcal{R}}(m)\), so \((\mathrm{sig}_{X'}(\tau))_1 = 0\), and hence \(\mathrm{sig}_{X'}(\tau) = (0, \operatorname{rank}_{X'})\).
- The isometric equivalence \(e_{Y_m} : X' \xrightarrow{\sim} Y_m\) similarly embeds the basis of \(X'\) into \(Y_m\) with Gram matrix \(G_{X'}\). Theorem 78 gives
\[
(\mathrm{sig}_{X'}(\tau))_1 + (\mathrm{sig}_{Y_m}(\tau))_2 \le \operatorname{rank}_{X'}
\qquad \text{and} \qquad
(\mathrm{sig}_{Y_m}(\tau))_1 + (\mathrm{sig}_{X'}(\tau))_2 \le \operatorname{rank}_{X'}.
\]
Combined with both signature sums equaling \(\operatorname{rank}_{X'}\), this forces \(\mathrm{sig}_{Y_m}(\tau) = \mathrm{sig}_{X'}(\tau)\).

Since \(X_m\) is definite, for every \(\tau\) we have \(\mathrm{sig}_{X_m}(\tau) \in \{(N_{\mathcal{R}}(m), 0), (0, N_{\mathcal{R}}(m))\}\), so \(\mathrm{sig}_{X'}(\tau) \in \{(\operatorname{rank}_{X'}, 0), (0, \operatorname{rank}_{X'})\}\), proving (1). Since \(\mathrm{sig}_{Y_m}(\tau) = \mathrm{sig}_{X'}(\tau)\) and \(\mathrm{rank}(Y_m) = \mathrm{rank}(X')\), (2) follows immediately. For (3), the forward implication is already established; conversely, if \(\mathrm{sig}_{X'}(\tau) = (\operatorname{rank}_{X'}, 0)\), then \(\mathrm{sig}_{X_m}(\tau)\) cannot be \((0, N_{\mathcal{R}}(m))\) because that would imply \(\mathrm{sig}_{X'}(\tau) = (0, \operatorname{rank}_{X'})\), contradicting \(\operatorname{rank}_{X'} > 0\). \(\square\)

<!-- lean: Formalism.BasicNotions.factVSig -->
**Theorem 82 (Exact signature of \(V_j\)).** For every space family \(\mathcal{S}\) for \((\mathcal{R}, F, E)\), every \(j \in \mathbb{N}\) with \(1 \le j \le m\), and every ring homomorphism \(\tau : E \to \mathbb{C}\),
\[
\mathrm{sig}_{V_j}(\tau) =
\begin{cases}
(0, n_V), & \text{if } \mathrm{Vneg}(j) \text{ is true},\\
(n_V, 0), & \text{if } \mathrm{Vneg}(j) \text{ is false}.
\end{cases}
\]

*Proof.* By CM compatibility, \(\tau(a^*) = \overline{\tau(a)}\). By the defining assumption on \(V_j\), there is an \(E\)-linearly independent family \(v : \mathrm{Fin}\,n_V \to V_{V_j}\) such that \((\pm h_{V_j})(v_a, v_b) = \delta_{a, b}\), where the minus sign is taken iff \(\mathrm{Vneg}(j)\) is true. Also \(\mathrm{rank}(V_j) = n_V\), and by Theorem 79, \((\mathrm{sig}_{V_j}(\tau))_1 + (\mathrm{sig}_{V_j}(\tau))_2 = n_V\).
- If \(\mathrm{Vneg}(j)\) is true, then the Gram matrix of \(v\) is \(-I_{n_V}\), which maps under \(\tau\) to \(-I_{n_V}\) and therefore has signature \((0, n_V)\) by `stdform_sig_neg_one`. The second inequality of Theorem 78 gives \((\mathrm{sig}_{V_j}(\tau))_1 + n_V \le n_V\), so \((\mathrm{sig}_{V_j}(\tau))_1 = 0\) and \(\mathrm{sig}_{V_j}(\tau) = (0, n_V)\).
- If \(\mathrm{Vneg}(j)\) is false, then the Gram matrix of \(v\) is \(I_{n_V}\), which maps under \(\tau\) to \(I_{n_V}\) and therefore has signature \((n_V, 0)\) by `stdform_sig_one`. The first inequality of Theorem 78 gives \(n_V + (\mathrm{sig}_{V_j}(\tau))_2 \le n_V\), so \((\mathrm{sig}_{V_j}(\tau))_2 = 0\) and \(\mathrm{sig}_{V_j}(\tau) = (n_V, 0)\). \(\square\)

### Quotient Space Identification and Linear Program Bound

<!-- lean: Formalism.BasicNotions.Rows.factQZ -->
**Theorem 83 (Identification of \(Q_\mu\) with \(\operatorname{im}(\theta^\uparrow_\mu)\)).** Let \(\mathcal{R}\) be a rank datum, \(\mathcal{L}_{\mathrm{row}}\) a row datum over \(\mathcal{R}\), and \(\mu \in \mathrm{Tup}\). If \(\operatorname{im}(\theta^\uparrow_\mu) \subseteq V_{0, \mu}\), then
\[
Q_\mu = \operatorname{im}(\theta^\uparrow_\mu).
\]

*Proof.* First recall the standard finite-dimensional identity \(\operatorname{im}(\theta^\uparrow_\mu)^\perp = \ker(\iota_\mu)\): a vector \(y \in \mathrm{Amb}_\mu\) satisfies \(\langle \theta^\uparrow_\mu(z), y \rangle = 0\) for all \(z \in E_{\mathrm{row}}\) iff \(\langle z, \iota_\mu(y) \rangle = 0\) for all \(z \in E_{\mathrm{row}}\) iff \(\iota_\mu(y) = 0\). Taking orthogonal complements (in the finite-dimensional Hilbert space \(\mathrm{Amb}_\mu\)) gives \(\operatorname{im}(\theta^\uparrow_\mu) = \ker(\iota_\mu)^\perp\).

Thus we assume \(\ker(\iota_\mu)^\perp \subseteq V_{0, \mu}\) and show \(V_{0, \mu} \cap (V_{0, \mu} \cap \ker(\iota_\mu))^\perp = \ker(\iota_\mu)^\perp\).
- \((\supseteq)\): If \(x \in \ker(\iota_\mu)^\perp\), then \(x \in V_{0, \mu}\) by hypothesis, and since \(V_{0, \mu} \cap \ker(\iota_\mu) \subseteq \ker(\iota_\mu)\), we have \(x \in (V_{0, \mu} \cap \ker(\iota_\mu))^\perp\).
- \((\subseteq)\): Let \(x \in V_{0, \mu} \cap (V_{0, \mu} \cap \ker(\iota_\mu))^\perp\). Decompose \(x = y + z\) with \(y \in \ker(\iota_\mu)\) and \(z \in \ker(\iota_\mu)^\perp\). By hypothesis \(z \in V_{0, \mu}\), so \(y = x - z \in V_{0, \mu} \cap \ker(\iota_\mu)\). Because \(x\) is orthogonal to \(V_{0, \mu} \cap \ker(\iota_\mu)\) and \(z\) is orthogonal to \(\ker(\iota_\mu)\),
\[
0 = \langle y, x \rangle = \langle y, y + z \rangle = \langle y, y \rangle + \langle y, z \rangle = \langle y, y \rangle.
\]
By positive definiteness of the inner product, \(y = 0\), so \(x = z \in \ker(\iota_\mu)^\perp\). \(\square\)

<!-- lean: Formalism.BasicNotions.factLpF -->
**Theorem 84 (Bounds on the linear program value \(\mathrm{LP}_{\ell, d}\)).** Let \(\ell, d \in \mathbb{N}\) with \(d \ne 0\) and \(\ell \ge 2\), and let \(D_{\mathrm{vec}} : \mathbb{Z}/d\mathbb{Z} \to \mathbb{R}\) satisfy \(D_{\mathrm{vec}}(s) \ge 0\) for all \(s \in \mathbb{Z}/d\mathbb{Z}\). Consider the feasible set \(\mathcal{F}_{\ell, d}(D_{\mathrm{vec}}) \subseteq \mathbb{R}\) of all sums \(y = \sum_{s \in \mathbb{Z}/d\mathbb{Z}} \sum_{i=0}^{d-1} x_{s, i}\) where \(x : \mathbb{Z}/d\mathbb{Z} \times \mathbb{N} \to \mathbb{R}\) satisfies:
1. \(x_{s, i} \ge 0\) for all \(s, i\);
2. \(x_{s, i} = 0\) whenever \(i\) is even or \(i \ge d\);
3. \(\sum_{i=0}^{d-1} \ell^i x_{s, i} + \sum_{i=0}^{d-1} x_{s - i,\, i} \le D_{\mathrm{vec}}(s)\) for all \(s \in \mathbb{Z}/d\mathbb{Z}\).

Define
\[
\mathrm{LP}_{\ell, d}(D_{\mathrm{vec}}) = \frac{\ell}{\ell^2 - 1} \sum_{s \in \mathbb{Z}/d\mathbb{Z}} D_{\mathrm{vec}}(s) - \sup \mathcal{F}_{\ell, d}(D_{\mathrm{vec}}).
\]
Then
\[
0 \le \mathrm{LP}_{\ell, d}(D_{\mathrm{vec}}) \le \frac{\ell}{\ell^2 - 1} \sum_{s \in \mathbb{Z}/d\mathbb{Z}} D_{\mathrm{vec}}(s).
\]

*Proof.* Set \(S_D = \sum_s D_{\mathrm{vec}}(s) \ge 0\). First, the identically zero array \(x \equiv 0\) satisfies (1)–(3) (since \(D_{\mathrm{vec}}(s) \ge 0\)), so \(0 \in \mathcal{F}_{\ell, d}(D_{\mathrm{vec}})\).

Next, let \(y \in \mathcal{F}_{\ell, d}(D_{\mathrm{vec}})\) be witnessed by \(x\). Summing constraint (3) over all \(s \in \mathbb{Z}/d\mathbb{Z}\) yields
\[
\sum_{s} \sum_{i=0}^{d-1} \ell^i x_{s, i} + \sum_{s} \sum_{i=0}^{d-1} x_{s - i,\, i} \le S_D.
\]
In the second double sum, exchange the order of summation and reindex by the bijection \(s \mapsto s - i\) on \(\mathbb{Z}/d\mathbb{Z}\) to obtain \(y\). In the first double sum, whenever \(i\) is odd we have \(i \ge 1\) and hence \(\ell^i \ge \ell\) (since \(\ell \ge 2\)), so \(\ell^i x_{s, i} \ge \ell x_{s, i}\) by (1); whenever \(i\) is even we have \(x_{s, i} = 0\) by (2), so \(\ell^i x_{s, i} = 0 = \ell x_{s, i}\). Summing gives \(\ell y \le \sum_s \sum_{i=0}^{d-1} \ell^i x_{s, i}\). Combining these inequalities gives
\[
(\ell + 1) y \le S_D.
\]
Since \(\ell \ge 2\), we have \(\ell^2 - 1 > 0\), \(\ell - 1 > 0\), and \(S_D \ge 0\), so multiplying \((\ell + 1) y \le S_D\) by \(\ell - 1\) yields
\[
(\ell^2 - 1) y \le (\ell - 1) S_D \le \ell S_D,
\qquad \text{hence} \qquad
y \le \frac{\ell}{\ell^2 - 1} S_D.
\]
Thus \(\mathcal{F}_{\ell, d}(D_{\mathrm{vec}})\) is nonempty (containing \(0\)) and bounded above by \(\frac{\ell}{\ell^2 - 1} S_D\). Consequently,
\[
0 \le \sup \mathcal{F}_{\ell, d}(D_{\mathrm{vec}}) \le \frac{\ell}{\ell^2 - 1} S_D,
\]
which rearranges directly to \(0 \le \mathrm{LP}_{\ell, d}(D_{\mathrm{vec}}) \le \frac{\ell}{\ell^2 - 1} S_D\). \(\square\)

## Algebraic Group Actions, Fock Pairings, and Harder–Narasimhan Lattices

### General Linear Actions and Unitarity of the Fock Pairing

In this subsection, \(A_{\mathrm{c}}\) denotes a commutative ring and \(N \in \mathbb{N}\). Recall that \(\delta_N(g, c) = (\det g)^c \in A_{\mathrm{c}}\), \(\theta_N(g) = (g^{-1})^{\mathsf{T}} \in \mathrm{GL}_N(A_{\mathrm{c}})\), \(\alpha^\square_\lambda(g)(f) = \delta_N(g, d_\lambda)\,\mathrm{rowAct}(g^{\mathsf{T}})(f)\), and \(\alpha^\circ_\lambda(g)(f) = \delta_N(g, -d_\lambda)\,\mathrm{dwAct}(g)(f)\) with \(\mathrm{dwAct}(g) = \mathrm{rowAct}(g^{-1})\).

<!-- lean: Formalism.BasicNotions.detPow_mul -->
**Lemma 85 (Multiplicativity of \(\delta_N\)).** For all \(g, h \in \mathrm{GL}_N(A_{\mathrm{c}})\) and \(c \in \mathbb{Z}\),
\[
\delta_N(g h, c) = \delta_N(g, c)\,\delta_N(h, c).
\]

*Proof.* Since \(\det : \mathrm{GL}_N(A_{\mathrm{c}}) \to A_{\mathrm{c}}^\times\) is a group homomorphism and \(A_{\mathrm{c}}^\times\) is commutative,
\[
(\det(g h))^c = (\det g \cdot \det h)^c = (\det g)^c\,(\det h)^c. \qquad \square
\]

<!-- lean: Formalism.BasicNotions.rowAct_tr_eq -->
**Lemma 86 (Transpose row action equals dual Weyl action of \(\theta_N\)).** For every \(g \in \mathrm{GL}_N(A_{\mathrm{c}})\) and every polynomial \(f \in A_{\mathrm{c}}[X_{a, b} : a, b \in \mathrm{Fin}\,N]\),
\[
\mathrm{rowAct}(g^{\mathsf{T}})(f) = \mathrm{dwAct}(\theta_N(g))(f).
\]

*Proof.* By definition, \(\theta_N(g)^{-1} = g^{\mathsf{T}}\), so \(\mathrm{dwAct}(\theta_N(g)) = \mathrm{rowAct}(\theta_N(g)^{-1}) = \mathrm{rowAct}(g^{\mathsf{T}})\). \(\square\)

<!-- lean: Formalism.BasicNotions.invTr_mul -->
**Lemma 87 (Multiplicativity of \(\theta_N\)).** For all \(g, h \in \mathrm{GL}_N(A_{\mathrm{c}})\),
\[
\theta_N(g h) = \theta_N(g)\,\theta_N(h).
\]

*Proof.* Using \((gh)^{-1} = h^{-1} g^{-1}\) and \((AB)^{\mathsf{T}} = B^{\mathsf{T}} A^{\mathsf{T}}\),
\[
\theta_N(g h) = \bigl((g h)^{-1}\bigr)^{\mathsf{T}} = (h^{-1} g^{-1})^{\mathsf{T}} = (g^{-1})^{\mathsf{T}} (h^{-1})^{\mathsf{T}} = \theta_N(g)\,\theta_N(h). \qquad \square
\]

<!-- lean: Formalism.BasicNotions.bridge_round_square_holds -->
**Theorem 88 (Relation between \(\alpha^\circ_\lambda\) and \(\alpha^\square_\lambda\)).** For every commutative ring \(A_{\mathrm{c}}\), \(N \in \mathbb{N}\), dominant integral weight \(\lambda \in \mathrm{DomWt}(N)\), \(g \in \mathrm{GL}_N(A_{\mathrm{c}})\), and polynomial \(f \in A_{\mathrm{c}}[X_{a, b}]\),
\[
\alpha^\circ_\lambda(g)(f) = \alpha^\square_\lambda(\theta_N(g))(f).
\]

*Proof.* First, \(\theta_N\) is an involution: \(\theta_N(\theta_N(g)) = (\theta_N(g)^{-1})^{\mathsf{T}} = (g^{\mathsf{T}})^{\mathsf{T}} = g\) (since \(\theta_N(g)^{-1} = g^{\mathsf{T}}\)). By Lemma 86 applied to \(\theta_N(g)\),
\[
\mathrm{rowAct}(\theta_N(g)^{\mathsf{T}})(f) = \mathrm{dwAct}(\theta_N(\theta_N(g)))(f) = \mathrm{dwAct}(g)(f).
\]
Second, since transposition preserves determinants,
\[
\det(\theta_N(g)) = \det\bigl((g^{-1})^{\mathsf{T}}\bigr) = \det(g^{-1}) = (\det g)^{-1},
\]
so \(\delta_N(\theta_N(g), d_\lambda) = ((\det g)^{-1})^{d_\lambda} = (\det g)^{-d_\lambda} = \delta_N(g, -d_\lambda)\). Multiplying the scalar and polynomial parts gives \(\alpha^\square_\lambda(\theta_N(g))(f) = \alpha^\circ_\lambda(g)(f)\). \(\square\)

<!-- lean: Formalism.BasicNotions.factSqActMul -->
**Theorem 89 (Group-action multiplicativity of \(\alpha^\square_\lambda\) and \(\alpha^\circ_\lambda\)).** For every commutative ring \(A_{\mathrm{c}}\), \(N \in \mathbb{N}\), dominant integral weight \(\lambda \in \mathrm{DomWt}(N)\), \(g, h \in \mathrm{GL}_N(A_{\mathrm{c}})\), and \(f \in A_{\mathrm{c}}[X_{a, b}]\),
\[
\alpha^\square_\lambda(g h)(f) = \alpha^\square_\lambda(g)\bigl(\alpha^\square_\lambda(h)(f)\bigr)
\qquad \text{and} \qquad
\alpha^\circ_\lambda(g h)(f) = \alpha^\circ_\lambda(g)\bigl(\alpha^\circ_\lambda(h)(f)\bigr).
\]

*Proof.* By the imported theorem `DwActMul`, \(\mathrm{dwAct}(u v) = \mathrm{dwAct}(u) \circ \mathrm{dwAct}(v)\) for all \(u, v \in \mathrm{GL}_N(A_{\mathrm{c}})\), and each \(\mathrm{dwAct}(u)\) is \(A_{\mathrm{c}}\)-linear.
- For \(\alpha^\circ_\lambda\): by Lemma 85 and `DwActMul`,
  \[
  \begin{array}{rl}
  \alpha^\circ_\lambda(g)\bigl(\alpha^\circ_\lambda(h)(f)\bigr)
  &= \delta_N(g, -d_\lambda)\,\mathrm{dwAct}(g)\bigl(\delta_N(h, -d_\lambda)\,\mathrm{dwAct}(h)(f)\bigr) \\
  &= \delta_N(g, -d_\lambda)\,\delta_N(h, -d_\lambda)\,\mathrm{dwAct}(g h)(f) \\
  &= \delta_N(g h, -d_\lambda)\,\mathrm{dwAct}(g h)(f) = \alpha^\circ_\lambda(g h)(f).
  \end{array}
  \]
- For \(\alpha^\square_\lambda\): rewriting via Lemma 86 and applying Lemma 87 (\(\theta_N(gh) = \theta_N(g)\theta_N(h)\)), Lemma 85, and `DwActMul` yields the exact same calculation with \(\theta_N(g), \theta_N(h)\) and exponent \(d_\lambda\). \(\square\)

<!-- lean: Formalism.BasicNotions.factSqStable -->
**Theorem 90 (Stability of \(\nabla^\square\) and \(\Delta^\square\) under \(\alpha^\square_\lambda\)).** For every commutative ring \(A_{\mathrm{c}}\), \(N \in \mathbb{N}\), dominant integral weight \(\lambda \in \mathrm{DomWt}(N)\), and \(g \in \mathrm{GL}_N(A_{\mathrm{c}})\):
1. if \(f \in \nabla^\square_{A_{\mathrm{c}}, N}(\lambda)\), then \(\alpha^\square_\lambda(g)(f) \in \nabla^\square_{A_{\mathrm{c}}, N}(\lambda)\);
2. if \(f \in \Delta^\square_{A_{\mathrm{c}}, N}(\lambda)\), then \(\alpha^\square_\lambda(g)(f) \in \Delta^\square_{A_{\mathrm{c}}, N}(\lambda)\).

*Proof.*
1. By the imported theorem `dualWeylRowStable`, the submodule \(\nabla^\square_{A_{\mathrm{c}}, N}(\lambda) = \mathrm{dualWeyl}_{A_{\mathrm{c}}, N, N}(\lambda^\natural)\) is closed under \(\mathrm{rowAct}(g^{\mathsf{T}})\). Since it is an \(A_{\mathrm{c}}\)-submodule, multiplying by the scalar \(\delta_N(g, d_\lambda) \in A_{\mathrm{c}}\) preserves membership.
2. By Lemma 86, \(\mathrm{rowAct}(g^{\mathsf{T}})(f) = \mathrm{dwAct}(\theta_N(g))(f)\). By the imported theorem `WeylGLStable`, \(\Delta^\square_{A_{\mathrm{c}}, N}(\lambda) = \mathrm{weyl}_{A_{\mathrm{c}}, N, N}(\lambda^\natural)\) is closed under \(\mathrm{dwAct}(\theta_N(g))\), and again scalar multiplication by \(\delta_N(g, d_\lambda)\) preserves membership. \(\square\)

<!-- lean: Formalism.BasicNotions.bridge_normFock_extremal_holds -->
**Theorem 91 (Normalization of the extremal vector).** For every \(N \in \mathbb{N}\) and every dominant integral weight \(\lambda \in \mathrm{DomWt}(N)\),
\[
\bigl\langle v^{\mathrm{ext}}_{\mathbb{C}, N}(\lambda),\, v^{\mathrm{ext}}_{\mathbb{C}, N}(\lambda) \bigr\rangle_{\lambda} = 1.
\]

*Proof.* By the imported theorem `hwNe`, the extremal polynomial \(v^{\mathrm{ext}}_{\mathbb{C}, N}(\lambda)\) is nonzero. By the imported theorem `fockPos`, its Fischer norm squared \(\langle v^{\mathrm{ext}}_{\mathbb{C}, N}(\lambda), v^{\mathrm{ext}}_{\mathbb{C}, N}(\lambda) \rangle_{\mathrm{F}}\) is strictly positive (in particular, nonzero). Dividing this nonzero complex number by itself gives \(1\). \(\square\)

<!-- lean: Formalism.BasicNotions.fockF_smul -->
**Lemma 92 (Sesquilinearity of the complex Fischer pairing).** For any variable index type \(\sigma\), scalars \(a_{\mathrm{s}}, b_{\mathrm{s}} \in \mathbb{C}\) with \(a_{\mathrm{s}} \ne 0\), and multivariate polynomials \(f, g \in \mathbb{C}[X_k : k \in \sigma]\),
\[
\langle a_{\mathrm{s}} f,\, b_{\mathrm{s}} g \rangle_{\mathrm{F}} = a_{\mathrm{s}}\,\overline{b_{\mathrm{s}}}\,\langle f, g \rangle_{\mathrm{F}}.
\]

*Proof.* Because \(a_{\mathrm{s}} \ne 0\), we have \(\operatorname{supp}(a_{\mathrm{s}} f) = \operatorname{supp}(f)\). For every monomial \(\alpha \in \operatorname{supp}(f)\), \((a_{\mathrm{s}} f)_\alpha = a_{\mathrm{s}} f_\alpha\) and \(\overline{(b_{\mathrm{s}} g)_\alpha} = \overline{b_{\mathrm{s}}}\,\overline{g_\alpha}\). Factoring the constant \(a_{\mathrm{s}}\,\overline{b_{\mathrm{s}}}\) out of the sum over \(\alpha \in \operatorname{supp}(f)\) yields the identity. \(\square\)

<!-- lean: Formalism.BasicNotions.factNormFockUnitary -->
**Theorem 93 (Unitarity of the normalized Fischer pairing).** For every \(N \in \mathbb{N}\), dominant integral weight \(\lambda \in \mathrm{DomWt}(N)\), unitary matrix \(g \in U_N(\mathbb{C}) \subseteq \mathrm{GL}_N(\mathbb{C})\) (i.e., \(g g^H = g^H g = I_N\)), and polynomials \(f, h \in \mathbb{C}[X_{a, b}]\),
\[
\bigl\langle \alpha^\circ_\lambda(g)(f),\, \alpha^\circ_\lambda(g)(h) \bigr\rangle_{\lambda} = \langle f, h \rangle_{\lambda}.
\]

*Proof.* Since both sides divide by the same normalizing constant \(\langle v^{\mathrm{ext}}_{\mathbb{C}, N}(\lambda), v^{\mathrm{ext}}_{\mathbb{C}, N}(\lambda) \rangle_{\mathrm{F}}\), it suffices to show
\[
\bigl\langle \alpha^\circ_\lambda(g)(f),\, \alpha^\circ_\lambda(g)(h) \bigr\rangle_{\mathrm{F}} = \langle f, h \rangle_{\mathrm{F}}.
\]
Let \(a_{\mathrm{s}} = \delta_N(g, -d_\lambda) = (\det g)^{-d_\lambda} \in \mathbb{C}^\times\) (nonzero since it is a unit). Because \(g \in U_N(\mathbb{C})\), we have \(g g^H = I_N\), so
\[
(\det g)\,\overline{\det g} = \det(g)\,\det(g^H) = \det(g g^H) = \det(I_N) = 1.
\]
Raising to the integer power \(-d_\lambda\) gives \(a_{\mathrm{s}}\,\overline{a_{\mathrm{s}}} = 1\). Applying Lemma 92 therefore yields
\[
\bigl\langle \alpha^\circ_\lambda(g)(f),\, \alpha^\circ_\lambda(g)(h) \bigr\rangle_{\mathrm{F}}
= \bigl\langle \mathrm{dwAct}(g)(f),\, \mathrm{dwAct}(g)(h) \bigr\rangle_{\mathrm{F}}.
\]
Moreover, since \(g^H g = I_N\), we have \(g^{-1} = g^H\), so \((g^{-1})^H = g\). By the adjointness theorem `fockRowAdj` and `DwActMul`,
\[
\begin{array}{rl}
\bigl\langle \mathrm{rowAct}(g^{-1})(f),\, \mathrm{rowAct}(g^{-1})(h) \bigr\rangle_{\mathrm{F}}
&= \bigl\langle f,\, \mathrm{rowAct}((g^{-1})^H)\bigl(\mathrm{rowAct}(g^{-1})(h)\bigr) \bigr\rangle_{\mathrm{F}} \\
&= \bigl\langle f,\, \mathrm{dwAct}(g^{-1})\bigl(\mathrm{dwAct}(g)(h)\bigr) \bigr\rangle_{\mathrm{F}} \\
&= \bigl\langle f,\, \mathrm{dwAct}(g^{-1} g)(h) \bigr\rangle_{\mathrm{F}} \\
&= \langle f, h \rangle_{\mathrm{F}}. \qquad \square
\end{array}
\]

### Harder–Narasimhan Lattices and Duality

<!-- lean: Formalism.BasicNotions.nPl_two_mul -->
**Lemma 94 (Number of infinite places of a totally complex field).** For every totally complex number field \(K\),
\[
2\, n_{\mathrm{pl}}(K) = [K : \mathbb{Q}] \quad \text{in } \mathbb{R}.
\]

*Proof.* Let \(r_1\) and \(r_2\) be the numbers of real and complex infinite places of \(K\). In general, \(n_{\mathrm{pl}}(K) = r_1 + r_2\) and \(r_1 + 2 r_2 = [K : \mathbb{Q}]\). Because \(K\) is totally complex, every infinite place is complex, so \(r_1 = 0\). Hence \(2\, n_{\mathrm{pl}}(K) = 2 r_2 = [K : \mathbb{Q}]\). \(\square\)

<!-- lean: Formalism.BasicNotions.HLat.L_ne_bot -->
**Lemma 95 (Positive rank implies nonzero lattice).** Let \(K\) be a number field with star involution and \(\Lambda_{\mathrm{h}}\) a Hermitian lattice datum over \(K\). If \(\mathrm{rk}_K(L_\Lambda) > 0\), then \(L_\Lambda \ne \{0\}\).

*Proof.* If \(L_\Lambda = \{0\}\), then \(\operatorname{span}_K(L_\Lambda) = \{0\}\), so \(\mathrm{rk}_K(L_\Lambda) = \dim_K \{0\} = 0\), contradicting \(\mathrm{rk}_K(L_\Lambda) > 0\). \(\square\)

<!-- lean: Formalism.BasicNotions.bridge_hn_mu_holds -->
**Theorem 96 (Slope formula in terms of log-covolume).** Let \(K\) be a totally complex number field with star involution, and let \(\Lambda_{\mathrm{h}}\) be a good Hermitian lattice datum over \(K\) with \(\mathrm{rk}_K(L_\Lambda) > 0\). Then
\[
\mu_{\mathrm{HN}}(\Lambda_{\mathrm{h}}) = -\frac{\mathrm{lcv}(\Lambda_{\mathrm{h}})}{\mathrm{rk}_K(L_\Lambda)}.
\]

*Proof.* By Lemma 95, \(L_\Lambda \ne \{0\}\). By the imported Harder–Narasimhan slope-size theorem (applied with the goodness hypotheses), we have \(\mathrm{ht}(b_\Lambda, X_\Lambda, L_\Lambda) > 0\) and
\[
\mu_{\mathrm{HN}}(\Lambda_{\mathrm{h}}) = -2 \log \mathrm{size}(b_\Lambda, X_\Lambda, L_\Lambda).
\]
Unfolding \(\mathrm{size}(b_\Lambda, X_\Lambda, L_\Lambda) = \mathrm{ht}(b_\Lambda, X_\Lambda, L_\Lambda)^{1/(2\,n_{\mathrm{pl}}(K)\,\mathrm{rk}_K(L_\Lambda))}\) and using Lemma 94 (\(2\,n_{\mathrm{pl}}(K) = [K : \mathbb{Q}]\)), with both \(\mathrm{rk}_K(L_\Lambda) > 0\) and \(n_{\mathrm{pl}}(K) > 0\) (as \([K : \mathbb{Q}] > 0\)), we obtain
\[
\mu_{\mathrm{HN}}(\Lambda_{\mathrm{h}})
= -2 \cdot \frac{\log \mathrm{ht}(b_\Lambda, X_\Lambda, L_\Lambda)}{2\, n_{\mathrm{pl}}(K)\, \mathrm{rk}_K(L_\Lambda)}
= -\frac{2}{[K : \mathbb{Q}]} \cdot \frac{\log \mathrm{ht}(b_\Lambda, X_\Lambda, L_\Lambda)}{\mathrm{rk}_K(L_\Lambda)}
= -\frac{\mathrm{lcv}(\Lambda_{\mathrm{h}})}{\mathrm{rk}_K(L_\Lambda)}. \qquad \square
\]

<!-- lean: Formalism.BasicNotions.bridge_dual_mu_holds -->
**Theorem 97 (Duality identity \(\mu_{\mathrm{HN},\min}(L_\Lambda^\vee) = -\mu_{\mathrm{HN},\max}(L_\Lambda)\)).** Let \(K\) be a totally complex number field with star involution, and let \(\Lambda_{\mathrm{h}}\) be a good Hermitian lattice datum over \(K\) with \(\mathrm{rk}_K(L_\Lambda) > 0\). Then
\[
\mu_{\mathrm{HN},\min}(L_\Lambda^\vee) = -\mu_{\mathrm{HN},\max}(L_\Lambda).
\]

*Proof.* By Lemma 95, \(L_\Lambda \ne \{0\}\). By the imported Harder–Narasimhan lattice-duality theorem, the dual lattice \(L_\Lambda^\vee\) is finitely generated and spans \(V_\Lambda^*\) over \(K\), and every dual frame matrix \(X_\Lambda^*(v) = (X_\Lambda(v)^{\mathsf{T}})^{-1}\) has unit determinant (since \(\det X_\Lambda(v)\) is a unit). Moreover, \(L_\Lambda^\vee \ne \{0\}\), because otherwise \(\dim_K V_\Lambda = \dim_K V_\Lambda^* = \dim_K \operatorname{span}_K(L_\Lambda^\vee) = 0\), contradicting \(0 < \mathrm{rk}_K(L_\Lambda) \le \dim_K V_\Lambda\).

Set \(c_K = \frac{\log 2}{2} - \frac{\log|\operatorname{disc}(K)|}{2\,[K:\mathbb{Q}]}\). Applying the slope-size relation to both \(\Lambda_{\mathrm{h}}\) and its dual gives
\[
\mathrm{leastSize}(L_\Lambda) = \exp\bigl(c_K - \mu_{\mathrm{HN},\max}^{\mathrm{raw}}(L_\Lambda)\bigr),
\qquad
\mathrm{largestSize}(L_\Lambda^\vee) = \exp\bigl(c_K - \mu_{\mathrm{HN},\min}^{\mathrm{raw}}(L_\Lambda^\vee)\bigr),
\]
where \(\mu_{\mathrm{HN},\max}^{\mathrm{raw}}, \mu_{\mathrm{HN},\min}^{\mathrm{raw}}\) denote the unshifted slopes. By lattice duality,
\[
\mathrm{largestSize}(L_\Lambda^\vee) = \mathrm{leastSize}(L_\Lambda)^{-1}.
\]
Hence \(\exp(c_K - \mu_{\mathrm{HN},\min}^{\mathrm{raw}}(L_\Lambda^\vee)) = \exp(-(c_K - \mu_{\mathrm{HN},\max}^{\mathrm{raw}}(L_\Lambda)))\), so injectivity of \(\exp\) yields
\[
c_K - \mu_{\mathrm{HN},\min}^{\mathrm{raw}}(L_\Lambda^\vee) = -c_K + \mu_{\mathrm{HN},\max}^{\mathrm{raw}}(L_\Lambda),
\qquad \text{i.e.,} \qquad
\mu_{\mathrm{HN},\min}^{\mathrm{raw}}(L_\Lambda^\vee) = 2 c_K - \mu_{\mathrm{HN},\max}^{\mathrm{raw}}(L_\Lambda).
\]
Since \(2 c_K = \log 2 - \frac{\log|\operatorname{disc}(K)|}{[K:\mathbb{Q}]}\), substituting into the definitions of \(\mu_{\mathrm{HN},\min}\) and \(\mu_{\mathrm{HN},\max}\) gives
\[
\mu_{\mathrm{HN},\min}(L_\Lambda^\vee)
= 2\,\mu_{\mathrm{HN},\min}^{\mathrm{raw}}(L_\Lambda^\vee) - 2 c_K
= 2 c_K - 2\,\mu_{\mathrm{HN},\max}^{\mathrm{raw}}(L_\Lambda)
= -\bigl(2\,\mu_{\mathrm{HN},\max}^{\mathrm{raw}}(L_\Lambda) - 2 c_K\bigr)
= -\mu_{\mathrm{HN},\max}(L_\Lambda). \qquad \square
\]

<!-- lean: Formalism.BasicNotions.factHHcc -->
**Theorem 98 (Lower bound on \(H_H\) via the dual lattice).** Let \(K\) be a totally complex number field with star involution, \(\mathrm{Words}\) a finite type, and \(\mathcal{D}_{\mathrm{div}}\) a division datum over \((K, \mathrm{Words})\). If \(\Lambda_{\mathrm{RR}}\) is good and has \(\mathrm{rk}_K(L_{\Lambda_{\mathrm{RR}}}) > 0\), then
\[
s_{\mathcal{D}} - \mu_{\mathrm{HN},\min}(L_{\Lambda_{\mathrm{RR}}}^\vee) \le H_H.
\]

*Proof.* By Theorem 97, \(\mu_{\mathrm{HN},\min}(L_{\Lambda_{\mathrm{RR}}}^\vee) = -\mu_{\mathrm{HN},\max}(L_{\Lambda_{\mathrm{RR}}})\). Therefore
\[
s_{\mathcal{D}} - \mu_{\mathrm{HN},\min}(L_{\Lambda_{\mathrm{RR}}}^\vee)
= s_{\mathcal{D}} + \mu_{\mathrm{HN},\max}(L_{\Lambda_{\mathrm{RR}}})
\le H_H,
\]
where the inequality holds by definition of \(\mathcal{D}_{\mathrm{div}}\). \(\square\)

## Finite Places, Highest-Weight Vectors, and the Principal Datum

### Finite Places, Ramification, and Unit Normalisation

In this subsection (through Lemma 106), \(K\) denotes a number field with ring of integers \(\mathcal{O}_K\).

<!-- lean: Formalism.BasicNotions.span_prime_isMaximal -->
**Lemma 99 (Maximality of prime ideals in \(\mathbb{Z}\)).** For every prime number \(p \in \mathbb{N}\), the principal ideal \((p) \subseteq \mathbb{Z}\) is maximal.

*Proof.* Since \(\mathbb{Z}\) is a PID and \(p\) is prime, \((p)\) is a nonzero prime ideal, hence maximal. \(\square\)

<!-- lean: Formalism.BasicNotions.liesOver_of_mem -->
**Lemma 100 (Lying over criterion from membership).** Let \(p \in \mathbb{N}\) be prime and let \(w\) be a nonzero prime ideal of \(\mathcal{O}_K\). If \(p \in w\) (viewed in \(\mathcal{O}_K\)), then \(w\) lies over \((p) \subseteq \mathbb{Z}\).

*Proof.* Consider the contraction \(w \cap \mathbb{Z}\) (the preimage of \(w\) under \(\mathbb{Z} \to \mathcal{O}_K\)). It is a prime ideal of \(\mathbb{Z}\), hence proper. Because \(p \in w\), we have \((p) \subseteq w \cap \mathbb{Z}\). By Lemma 99, \((p)\) is maximal in \(\mathbb{Z}\), so \((p) = w \cap \mathbb{Z}\). Thus \(w\) lies over \((p)\). \(\square\)

<!-- lean: Formalism.BasicNotions.mem_of_liesOver -->
**Lemma 101 (Membership from lying over).** Let \(p \in \mathbb{N}\) and let \(\mathfrak{q} \subseteq \mathcal{O}_K\) be an ideal lying over \((p) \subseteq \mathbb{Z}\). Then \(p \in \mathfrak{q}\) (viewed in \(\mathcal{O}_K\)).

*Proof.* By definition of lying over, \((p) = \mathfrak{q} \cap \mathbb{Z}\). Since \(p \in (p)\), we have \(p \in \mathfrak{q} \cap \mathbb{Z}\), so its image \(p \in \mathcal{O}_K\) belongs to \(\mathfrak{q}\). \(\square\)

<!-- lean: Formalism.BasicNotions.vAdd_prime -->
**Theorem 102 (Additive valuation of a rational prime equals ramification index).** Let \(p \in \mathbb{N}\) be prime and let \(w\) be a nonzero prime ideal of \(\mathcal{O}_K\) with \(p \in w\). Then
\[
v_w^{\mathrm{add}}(p) = e_w \quad \text{in } \mathbb{Z}.
\]

*Proof.* Since \(p\) is prime, \(p \ne 0\) in \(\mathcal{O}_K\), so the extended ideal \((p)\mathcal{O}_K\) is nonzero. By Lemma 100, \(w\) lies over \((p) \subseteq \mathbb{Z}\). In the Dedekind domain \(\mathcal{O}_K\), the ramification index \(e_w = e(w/(p))\) equals the multiplicity of \(w\) in the factorization of \((p)\mathcal{O}_K\). On the other hand, the \(w\)-adic valuation of the nonzero integer \(p \in \mathcal{O}_K\) is \(\exp(-\operatorname{mult}_w((p)\mathcal{O}_K))\), so
\[
v_w^{\mathrm{add}}(p) = -\log(v_w(p)) = \operatorname{mult}_w((p)\mathcal{O}_K) = e_w. \qquad \square
\]

<!-- lean: Formalism.BasicNotions.bridge_unit_rule_holds -->
**Theorem 103 (Unit rule at a prime).** For every number field \(K\), every prime \(\ell \in \mathbb{N}\), and every nonzero prime ideal \(w\) of \(\mathcal{O}_K\) with \(\ell \in w\), we have \(v_w^{\mathrm{add}}(\ell) = e_w\) in \(\mathbb{Z}\).

*Proof.* This is a direct application of Theorem 102. \(\square\)

<!-- lean: Formalism.BasicNotions.sum_e_f -->
**Theorem 104 (Fundamental identity \(\sum e_w f_w = [K : \mathbb{Q}]\)).** Let \(p \in \mathbb{N}\) be prime and let \(S\) be a finite set of nonzero prime ideals of \(\mathcal{O}_K\) such that for every nonzero prime ideal \(w\) of \(\mathcal{O}_K\), \(w \in S \iff p \in w\). Then
\[
\sum_{w \in S} e_w\, f_w = [K : \mathbb{Q}].
\]

*Proof.* By Lemma 99, \((p) \subseteq \mathbb{Z}\) is maximal and nonzero. By the standard Dedekind-domain fundamental identity (together with \(\operatorname{rk}_{\mathbb{Z}}(\mathcal{O}_K) = [K : \mathbb{Q}]\)), the sum of \(e(\mathfrak{q}/(p))\,f(\mathfrak{q}/(p))\) over all prime ideals \(\mathfrak{q}\) of \(\mathcal{O}_K\) lying over \((p)\) equals \([K : \mathbb{Q}]\). By Lemmas 100 and 101, a prime ideal \(\mathfrak{q}\) of \(\mathcal{O}_K\) lies over \((p)\) if and only if \(p \in \mathfrak{q}\) (and any such ideal is nonzero because \(p \ne 0\) and \((p) \ne 0\)), i.e., if and only if \(\mathfrak{q} \in S\). Reindexing the sum along this bijection gives \(\sum_{w \in S} e_w f_w = [K : \mathbb{Q}]\). \(\square\)

<!-- lean: Formalism.BasicNotions.sum_lw_e -->
**Theorem 105 (Normalized log-norm sum over a prime).** Let \(p \in \mathbb{N}\) be prime and let \(S\) be a finite set of nonzero prime ideals of \(\mathcal{O}_K\) such that \(w \in S \iff p \in w\) for every nonzero prime ideal \(w\) of \(\mathcal{O}_K\). Then
\[
\sum_{w \in S} \ell_w\, e_w = \log p.
\]

*Proof.* For each \(w \in S\), Lemma 100 shows that \(w\) lies over \((p)\), so its absolute norm satisfies \(\mathrm{N}(w) = p^{f_w}\). Taking logarithms gives
\[
\ell_w\, e_w = \frac{\log(p^{f_w})}{[K : \mathbb{Q}]}\, e_w = \frac{\log p}{[K : \mathbb{Q}]}\,(e_w f_w).
\]
Summing over \(w \in S\), factoring out \(\frac{\log p}{[K : \mathbb{Q}]}\), and applying Theorem 104 (with \([K : \mathbb{Q}] > 0\)) yields
\[
\sum_{w \in S} \ell_w\, e_w = \frac{\log p}{[K : \mathbb{Q}]} \sum_{w \in S} e_w f_w = \frac{\log p}{[K : \mathbb{Q}]}\,[K : \mathbb{Q}] = \log p. \qquad \square
\]

<!-- lean: Formalism.BasicNotions.finite_places_over -->
**Lemma 106 (Finiteness of places above a prime).** For every prime \(p \in \mathbb{N}\), there exists a finite set \(S\) of nonzero prime ideals of \(\mathcal{O}_K\) such that for every nonzero prime ideal \(w\) of \(\mathcal{O}_K\), \(w \in S \iff p \in w\).

*Proof.* Since \(p \ne 0\), the principal ideal \((p)\mathcal{O}_K\) is nonzero. In the Dedekind domain \(\mathcal{O}_K\), a nonzero ideal has only finitely many prime ideal divisors. Let \(S\) be this finite set of nonzero prime ideals. For any nonzero prime ideal \(w\), we have \(w \mid (p)\mathcal{O}_K \iff (p)\mathcal{O}_K \subseteq w \iff p \in w\). \(\square\)

<!-- lean: Formalism.BasicNotions.factUnitNormalisation -->
**Theorem 107 (Global unit normalisation).** For every number field \(K\) and every prime \(p \in \mathbb{N}\),
\[
\sum_{w} \mathbf{1}_{p \in w}\cdot 2\,\ell_w\, e_w = 2 \log p,
\]
where the sum is the finitely supported sum over all nonzero prime ideals \(w\) of \(\mathcal{O}_K\).

*Proof.* By Lemma 106, choose a finite set \(S\) of nonzero prime ideals of \(\mathcal{O}_K\) with \(w \in S \iff p \in w\). Any prime \(w\) in the support of the summand must satisfy \(p \in w\), hence \(w \in S\). Thus the finitely supported sum reduces to the finite sum over \(S\):
\[
\sum_{w \in S} 2\,\ell_w\, e_w = 2 \sum_{w \in S} \ell_w\, e_w = 2 \log p,
\]
by Theorem 105. \(\square\)

<!-- lean: Formalism.BasicNotions.resChar_mem -->
**Lemma 108 (Residue characteristic lies in the corresponding prime ideal).** For every `D7` datum \(\mathfrak{D}_7\) and every place \(w \in \mathcal{L}_{\mathrm{row}}.\mathrm{Pl}\), letting \(p(w)\) be its residue characteristic, we have
\[
p(w) \in \mathrm{plEq}(w) \quad (\text{viewed in } \mathcal{O}_{L_{\mathrm{row}}}).
\]

*Proof.* Write \(v = \mathrm{plEq}(w)\). Since \(p(w)\) is prime, its image in \(L_{\mathrm{row}}\) is nonzero. By the valuation axioms for places and their compatibility in \(\mathfrak{D}_7\),
\[
v_v^{\mathrm{add}}(p(w)) = e^{\mathrm{pl}}_w > 0.
\]
Hence \(\log(v_v(p(w))) = -e^{\mathrm{pl}}_w < 0\). Since \(v_v(p(w)) \ne 0\), strict monotonicity of \(\exp\) gives \(v_v(p(w)) = \exp(-e^{\mathrm{pl}}_w) < \exp(0) = 1\). Because \(p(w)\) lies in \(\mathcal{O}_{L_{\mathrm{row}}}\), the inequality \(v_v(p(w)) < 1\) means precisely that \(p(w)\) belongs to the prime ideal \(v = \mathrm{plEq}(w)\). \(\square\)

<!-- lean: Formalism.BasicNotions.factEtaMean -->
**Theorem 109 (Sum of normalized log-norms times ramification indices at a prime).** Let \(\mathfrak{D}_7\) be a `D7` datum such that \(L_{\mathrm{row}}/\mathbb{Q}\) is Galois, let \(\ell \in \mathbb{N}\) be prime, and let \(S \subseteq \mathcal{L}_{\mathrm{row}}.\mathrm{Pl}\) be a finite set such that \(w \in S \iff p(w) = \ell\) for all \(w \in \mathcal{L}_{\mathrm{row}}.\mathrm{Pl}\). Then
\[
\sum_{w \in S} \ell_{\mathrm{plEq}(w)}\, e^{\mathrm{pl}}_w = \log \ell.
\]

*Proof.* (The proof holds for every `D7` datum without using the Galois hypothesis.) First we verify that for every \(w \in \mathcal{L}_{\mathrm{row}}.\mathrm{Pl}\),
\[
p(w) = \ell \iff \ell \in \mathrm{plEq}(w).
\]
- \((\Rightarrow)\): Follows immediately from Lemma 108.
- \((\Leftarrow)\): Assume \(\ell \in \mathrm{plEq}(w)\) and suppose for contradiction that \(p(w) \ne \ell\). Since \(p(w)\) and \(\ell\) are distinct primes, they are coprime, so by Bézout's identity there exist \(a, b \in \mathbb{Z}\) with \(a\,p(w) + b\,\ell = 1\). Since both \(p(w)\) (by Lemma 108) and \(\ell\) lie in the ideal \(\mathrm{plEq}(w)\), it follows that \(1 \in \mathrm{plEq}(w)\), contradicting the primality (properness) of \(\mathrm{plEq}(w)\).

Let \(S' = \mathrm{plEq}(S)\) be the image of \(S\) under the bijection \(\mathrm{plEq}\). By the equivalence just proved, for every nonzero prime ideal \(v\) of \(\mathcal{O}_{L_{\mathrm{row}}}\), we have \(v \in S' \iff \ell \in v\). Using the ramification compatibility \(e^{\mathrm{pl}}_w = e_{\mathrm{plEq}(w)}\) and Theorem 105 applied to \(L_{\mathrm{row}}\), \(\ell\), and \(S'\), we obtain
\[
\sum_{w \in S} \ell_{\mathrm{plEq}(w)}\, e^{\mathrm{pl}}_w
= \sum_{w \in S} \ell_{\mathrm{plEq}(w)}\, e_{\mathrm{plEq}(w)}
= \sum_{v \in S'} \ell_v\, e_v
= \log \ell. \qquad \square
\]

### Highest-Weight Vectors and Integral Dual-Nabla Duality

<!-- lean: Formalism.BasicNotions.rowAct_lpMinor -->
**Lemma 110 (Invariance of leading principal minors under lower-triangular unipotent row action).** Let \(A_{\mathrm{c}}\) be a commutative ring, \(N, s \in \mathbb{N}\) with \(s \le N\), and \(M \in M_N(A_{\mathrm{c}})\) a lower-triangular unipotent matrix (i.e., \(M_{i,j} = 0\) for all \(i < j\), and \(M_{i,i} = 1\) for all \(i\)). Then
\[
\mathrm{rowAct}(M)(m_s) = m_s,
\]
where \(m_s = \det(X_{p, q})_{0 \le p, q < s} \in A_{\mathrm{c}}[X_{a, b} : a, b \in \mathrm{Fin}\,N]\).

*Proof.* Because \(\mathrm{rowAct}(M)\) is an \(A_{\mathrm{c}}\)-algebra homomorphism, it commutes with taking determinants: \(\mathrm{rowAct}(M)(m_s)\) is the determinant of the \(s \times s\) matrix whose \((p, q)\)-entry is \(\sum_{b \in \mathrm{Fin}\,N} M_{p, b} X_{b, q}\). For any \(p < s\) and any \(b \ge s\), we have \(p < b\), so \(M_{p, b} = 0\) by lower triangularity. Thus the sum truncates to \(b < s\), meaning the transformed \(s \times s\) matrix factors as \(M^{(s)} \cdot X^{(s)}\), where \(M^{(s)} = (M_{p, c})_{0 \le p, c < s}\) (with entries regarded as constant polynomials) and \(X^{(s)} = (X_{p, q})_{0 \le p, q < s}\).

The matrix \(M^{(s)}\) is lower triangular with all diagonal entries equal to \(1\), so \(\det(M^{(s)}) = 1\). Therefore
\[
\mathrm{rowAct}(M)(m_s) = \det(M^{(s)})\,\det(X^{(s)}) = 1 \cdot m_s = m_s. \qquad \square
\]

<!-- lean: Formalism.BasicNotions.factSqHighestWeight -->
**Theorem 111 (Highest-weight property of the extremal vector under \(\alpha^\square_\lambda\)).** For every commutative ring \(A_{\mathrm{c}}\), \(N \in \mathbb{N}\), and dominant integral weight \(\lambda \in \mathrm{DomWt}(N)\):
1. for every \(t : \mathrm{Fin}\,N \to A_{\mathrm{c}}^\times\),
\[
\alpha^\square_\lambda(\operatorname{diag}(t))\bigl(v^{\mathrm{ext}}_{A_{\mathrm{c}}, N}(\lambda)\bigr)
= \left(\prod_{a \in \mathrm{Fin}\,N} t_a^{\lambda_a}\right) v^{\mathrm{ext}}_{A_{\mathrm{c}}, N}(\lambda);
\]
2. for every upper-triangular unipotent matrix \(g \in \mathrm{GL}_N(A_{\mathrm{c}})\) (i.e., \(g_{i, j} = 0\) for all \(j < i\), and \(g_{a, a} = 1\) for all \(a\)),
\[
\alpha^\square_\lambda(g)\bigl(v^{\mathrm{ext}}_{A_{\mathrm{c}}, N}(\lambda)\bigr) = v^{\mathrm{ext}}_{A_{\mathrm{c}}, N}(\lambda).
\]

*Proof.* By Theorem 44, \(\lambda^\natural\) is antitone and \(\lambda^\natural_a + d_\lambda = \lambda_a\) (in \(\mathbb{Z}\)) for every \(a \in \mathrm{Fin}\,N\).
1. For a diagonal matrix \(g = \operatorname{diag}(t)\), we have \(g^{\mathsf{T}} = \operatorname{diag}(t)\) and \(\det g = \prod_a t_a\). By the imported theorems `hwRowWeight` (showing \(v^{\mathrm{ext}}_{A_{\mathrm{c}}, N}(\lambda) = \mathrm{hw}_{A_{\mathrm{c}}, N}(\lambda^\natural)\) is row-homogeneous of weight \(\lambda^\natural\)) and `rowActDiagWeight`,
\[
\mathrm{rowAct}(g^{\mathsf{T}})\bigl(v^{\mathrm{ext}}_{A_{\mathrm{c}}, N}(\lambda)\bigr)
= \left(\prod_a t_a^{\lambda^\natural_a}\right) v^{\mathrm{ext}}_{A_{\mathrm{c}}, N}(\lambda).
\]
Multiplying by \(\delta_N(g, d_\lambda) = \left(\prod_a t_a\right)^{d_\lambda} = \prod_a t_a^{d_\lambda}\) combines the exponents as
\[
\left(\prod_a t_a^{d_\lambda}\right)\left(\prod_a t_a^{\lambda^\natural_a}\right)
= \prod_a t_a^{\lambda^\natural_a + d_\lambda}
= \prod_a t_a^{\lambda_a}.
\]
2. For an upper-triangular unipotent matrix \(g \in \mathrm{GL}_N(A_{\mathrm{c}})\), we have \(\det g = \prod_a g_{a, a} = 1\), so \(\delta_N(g, d_\lambda) = 1\). Moreover, the transpose \(g^{\mathsf{T}}\) is lower triangular with all diagonal entries equal to \(1\). Since \(\mathrm{rowAct}(g^{\mathsf{T}})\) is a ring homomorphism and fixes every leading principal minor \(m_{s+1}\) by Lemma 110, it fixes the product \(v^{\mathrm{ext}}_{A_{\mathrm{c}}, N}(\lambda) = \prod_{s} m_{s+1}^{\lambda^\natural_s - \lambda^\natural_{s+1}}\). \(\square\)

<!-- lean: Formalism.BasicNotions.factDelDualNabla_of -->
**Theorem 112 (Conditional integral Weyl/dual-nabla duality).** Assume the imported proposition `WeylEqDualNabla` holds. Then for every \(N \in \mathbb{N}\), every dominant integral weight \(\lambda \in \mathrm{DomWt}(N)\), and every polynomial \(f \in \nabla^\square_{\mathbb{Q}, N}(\lambda)\), the following are equivalent:
1. for every \(g \in \nabla^\square_{\mathbb{Z}, N}(\lambda)\), there exists \(z \in \mathbb{Z}\) such that \(\langle f, g_{\mathbb{Q}} \rangle_{\lambda, \mathbb{Q}} = z\) (where \(g_{\mathbb{Q}}\) denotes the image of \(g\) under the coefficient inclusion \(\mathbb{Z}[X] \to \mathbb{Q}[X]\));
2. there exists \(f_0 \in \Delta^\square_{\mathbb{Z}, N}(\lambda)\) whose image under \(\mathbb{Z}[X] \to \mathbb{Q}[X]\) equals \(f\).

*Proof.* By Theorem 44, \(\lambda^\natural\) is antitone. By `hwNe` and `fockQPos`, the normalizing constant \(c_\lambda = \langle v^{\mathrm{ext}}_{\mathbb{Q}, N}(\lambda), v^{\mathrm{ext}}_{\mathbb{Q}, N}(\lambda) \rangle_{\mathrm{F}, \mathbb{Q}}\) is strictly positive, hence nonzero. Condition (2) states precisely that \(f\) belongs to the image of \(\Delta^\square_{\mathbb{Z}, N}(\lambda)\) in \(\mathbb{Q}[X]\). Applying the hypothesis `WeylEqDualNabla` at \((N, N, \lambda^\natural)\), this image equals the set of all \(f \in \nabla^\square_{\mathbb{Q}, N}(\lambda)\) such that for every \(Q\) in the image of \(\nabla^\square_{\mathbb{Z}, N}(\lambda)\) in \(\mathbb{Q}[X]\), there exists \(z \in \mathbb{Z}\) with \(\langle f, Q \rangle_{\mathrm{F}, \mathbb{Q}} = z\, c_\lambda\). Since \(c_\lambda \ne 0\), dividing by \(c_\lambda\) turns \(\langle f, Q \rangle_{\mathrm{F}, \mathbb{Q}} = z\, c_\lambda\) into \(\langle f, Q \rangle_{\lambda, \mathbb{Q}} = z\), which is precisely condition (1) (given the standing assumption \(f \in \nabla^\square_{\mathbb{Q}, N}(\lambda)\)). \(\square\)

### Conditional Principality of the Host Datum

The next two declarations are **unproved propositions**, stated as hypotheses for Theorem 115 rather than theorems.

<!-- lean: Formalism.BasicNotions.DiffKPrincipal -->
**Definition 113 (Principality proposition for the base different).** `DiffKPrincipal` is the unproved proposition asserting that for every rank datum \(\mathcal{R}\) and every host datum \(\mathcal{H}\) over \(\mathcal{R}\), the fractional ideal of \(E_{\mathcal{H}}\) generated by the extension of the absolute different \(\mathfrak{D}_{\mathcal{O}_{K_{\mathcal{H}}}/\mathbb{Z}}\) to \(\mathcal{O}_{E_{\mathcal{H}}}\) is principal, generated by \(\sqrt{-d_{\mathcal{H}}}\):
\[
\bigl(\mathfrak{D}_{\mathcal{O}_{K_{\mathcal{H}}}/\mathbb{Z}}\,\mathcal{O}_{E_{\mathcal{H}}}\bigr) = \bigl(\sqrt{-d_{\mathcal{H}}}\bigr).
\]
*(This proposition is only stated and is not proved in this module.)*

<!-- lean: Formalism.BasicNotions.CcNorm -->
**Definition 114 (Norm proposition for the conductor ideal).** `CcNorm` is the unproved proposition asserting that for every rank datum \(\mathcal{R}\) and every host datum \(\mathcal{H}\) over \(\mathcal{R}\), the product of the fractional ideals \(\mathfrak{c}_E\) and \(\sigma_{\mathrm{conj}}(\mathfrak{c}_E)\) in \(E_{\mathcal{H}}\) is principal, generated by the absolute norm \(\mathrm{N}(\mathfrak{c}_K)\):
\[
\mathfrak{c}_E \cdot \sigma_{\mathrm{conj}}(\mathfrak{c}_E) = \bigl(\mathrm{N}(\mathfrak{c}_K)\bigr).
\]
*(This proposition is only stated and is not proved in this module.)*

<!-- lean: Formalism.BasicNotions.factPrincipalDatum_of -->
**Theorem 115 (Conditional principal-datum identity).** Assume both `DiffKPrincipal` (Definition 113) and `CcNorm` (Definition 114) hold. Then for every rank datum \(\mathcal{R}\) and every host datum \(\mathcal{H}\) over \(\mathcal{R}\), the following identity of fractional ideals of \(E_{\mathcal{H}}\) holds:
\[
(\xi_0) \cdot \mathfrak{A} \cdot \overline{\mathfrak{A}} \cdot \mathfrak{d}_E = (1).
\]

*Proof.* By multiplicativity of the different ideal in the tower \(\mathbb{Z} \subseteq \mathcal{O}_{K_{\mathcal{H}}} \subseteq \mathcal{O}_{E_{\mathcal{H}}}\),
\[
\mathfrak{d}_E = \mathfrak{D}_{\mathcal{O}_{E_{\mathcal{H}}}/\mathcal{O}_{K_{\mathcal{H}}}} \cdot \bigl(\mathfrak{D}_{\mathcal{O}_{K_{\mathcal{H}}}/\mathbb{Z}}\,\mathcal{O}_{E_{\mathcal{H}}}\bigr).
\]
By the host factorization property, \(\mathfrak{D}_{\mathcal{O}_{E_{\mathcal{H}}}/\mathcal{O}_{K_{\mathcal{H}}}} = \mathfrak{b} \cdot \sigma_{\mathrm{conj}}(\mathfrak{b})\). Because the relative different of a finite separable extension of Dedekind domains is nonzero, both fractional ideals \(\mathfrak{b}\) and \(\sigma_{\mathrm{conj}}(\mathfrak{b})\) are nonzero, hence invertible in the group of nonzero fractional ideals of \(E_{\mathcal{H}}\).

Expanding \(\mathfrak{A} = \mathfrak{c}_E \mathfrak{b}^{-1}\), \(\overline{\mathfrak{A}} = \sigma_{\mathrm{conj}}(\mathfrak{c}_E)\,\sigma_{\mathrm{conj}}(\mathfrak{b})^{-1}\), and applying `DiffKPrincipal` to \(\mathfrak{D}_{\mathcal{O}_{K_{\mathcal{H}}}/\mathbb{Z}}\,\mathcal{O}_{E_{\mathcal{H}}}\), we obtain
\[
\begin{array}{rl}
(\xi_0) \cdot \mathfrak{A} \cdot \overline{\mathfrak{A}} \cdot \mathfrak{d}_E
&= (\xi_0) \cdot \bigl(\mathfrak{c}_E \cdot \sigma_{\mathrm{conj}}(\mathfrak{c}_E)\bigr) \cdot \bigl(\sqrt{-d_{\mathcal{H}}}\bigr) \cdot (\mathfrak{b}^{-1}\mathfrak{b}) \cdot \bigl(\sigma_{\mathrm{conj}}(\mathfrak{b})^{-1}\sigma_{\mathrm{conj}}(\mathfrak{b})\bigr) \\
&= (\xi_0) \cdot \bigl(\mathrm{N}(\mathfrak{c}_K)\bigr) \cdot \bigl(\sqrt{-d_{\mathcal{H}}}\bigr),
\end{array}
\]
where the last step uses \(\mathfrak{b}^{-1}\mathfrak{b} = \sigma_{\mathrm{conj}}(\mathfrak{b})^{-1}\sigma_{\mathrm{conj}}(\mathfrak{b}) = (1)\) and `CcNorm`.

Since \(\mathfrak{c}_K \ne 0\), we have \(\mathrm{N}(\mathfrak{c}_K) \ne 0\) in \(E_{\mathcal{H}}\), and \(\sqrt{-d_{\mathcal{H}}} \ne 0\) in \(E_{\mathcal{H}}\). By definition \(\xi_0 = -1 / (\mathrm{N}(\mathfrak{c}_K)\sqrt{-d_{\mathcal{H}}})\), so
\[
\xi_0 \cdot \mathrm{N}(\mathfrak{c}_K) \cdot \sqrt{-d_{\mathcal{H}}} = -1.
\]
Hence the product equals the principal fractional ideal \((-1) = (1)\) (as \(-1\) is a unit in \(\mathcal{O}_{E_{\mathcal{H}}}\)). \(\square\)
