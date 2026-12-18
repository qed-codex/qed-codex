---
module: "src/Formalism/LocalRingCardinality/DataRows.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We introduce a row datum over a rank datum, together with its derived subspaces, projections, adjoints, integral sets, and compatibility conditions, and state, without proof, the resulting structural propositions on blocks, isotypic spaces, and integrality.

We first recall the rank context. A frame consists of natural numbers $e$ and $\operatorname{ord}$, a finite abelian group structure on the index set $\{0, \ldots, \operatorname{ord}-1\}$, a surjective group homomorphism
$$h_0 : \{0, \ldots, \operatorname{ord}-1\} \to (\mathbb Z / 2^{e+2}\mathbb Z)^\times / \{\pm 1\}$$
(viewing the target additively), and an element $g_0 \in \{0, \ldots, \operatorname{ord}-1\}$ such that for every $k \in \mathbb Z$, $h_0(k g_0) = 0$ implies $k g_0 = 0$. A rank datum $R$ consists of a frame of order $\operatorname{ord}_R$ and natural numbers $k_R, m_R, t_R$ with $k_R, m_R$ even and $t_R$ odd, satisfying
$$2 \le m_R, \quad m_R + 3 \le k_R, \quad (k_R + m_R - 1) + 5 \le t_R, \quad 3m_R < t_R, \quad m_R \le f_R, \quad f_R \le k_R,$$
$$m_R^2 \le k_R + m_R(t_R + 1),$$
where $n_R = \operatorname{ord}_R$, $f_R = 2n_R$, $r_R = k_R + m_R - 1$, and the block-size pair is
$$\operatorname{sigW}_R(j) = (k_R + j - 1,\; m_R - j).$$
Write $\operatorname{Fin}(n) = \{0, \ldots, n-1\}$.

<!-- lean: Formalism.BasicNotions.Rows.OLat -->
**Definition 1 (Spanning datum).** Let $O$ be a commutative ring, let $\phi : O \to \mathbb{C}$ be a ring homomorphism, and let $V$ be a complex vector space. A spanning datum $\mathcal{L}$ over $(O, \phi, V)$ consists of a finite set $G_{\mathcal{L}} \subseteq V$ of vectors whose $\mathbb{C}$-span is all of $V$.

<!-- lean: Formalism.BasicNotions.Rows.OLat.carrier -->
**Definition 2 (Carrier of a spanning datum).** For a spanning datum $\mathcal{L}$ as above, its carrier $C_{\mathcal{L}}$ is the set of all finite sums
$$\sum_{v \in G_{\mathcal{L}}} \phi(c_v)\, v,$$
where $c_v \in O$ are arbitrary coefficients indexed by the generators $v \in G_{\mathcal{L}}$.

<!-- lean: Formalism.BasicNotions.Rows.Places -->
**Definition 3 (Place system).** Let $K$ be a field and write $\mathbb{Z}_\infty = \mathbb{Z} \cup \{\infty\}$. A place system $P$ on $K$ consists of a set $P_{\mathrm{Pl}}$ of places, an additive valuation $v_w : K \to \mathbb{Z}_\infty$ for each $w \in P_{\mathrm{Pl}}$, an involution $w \mapsto \overline w$ on $P_{\mathrm{Pl}}$, a prime natural number $p(w)$, and a positive natural number $e(w)$ (the residue characteristic and ramification index at $w$), such that for every $w \in P_{\mathrm{Pl}}$ and every $n \in \mathbb{Z}$ there exists $x \in K$ with $v_w(x) = n$, and
$$v_w\bigl(p(w)\bigr) = e(w),$$
where $p(w)$ is viewed in $K$ and $e(w)$ in $\mathbb{Z}_\infty$.

<!-- lean: Formalism.BasicNotions.Rows.unitRule -->
**Definition 4 (Unit rule).** For a place system $P$ on $K$, a place $w \in P_{\mathrm{Pl}}$, and $x \in \mathbb{Q}$, the unit rule is
$$\operatorname{unitRule}_P(w, x) = e(w)\, x \in \mathbb{Q}.$$

<!-- lean: Formalism.BasicNotions.Rows.Data -->
**Definition 5 (Row datum).** Let $R$ be a rank datum. A row datum $D$ over $R$ consists of the following data and conditions.

- A field $L_D$, a ring homomorphism $\iota_{L,D} : L_D \to \mathbb{C}$, and a place system $P_D$ on $L_D$ with valuations $v_{D,w}$ and involution $w \mapsto \overline w$.
- A commutative ring $O_D$ and a ring homomorphism $o_D : O_D \to L_D$.
- A finite set $\mathcal{T}_D$ of cardinality $f_R$.
- A set $\mathcal{M}_D$ of tuples, chosen elements $\mu_0, \mu_\star, \mu'_\star \in \mathcal{M}_D$, and maps $\mu_{\mathrm{at},D}, \mu_{\mathrm{tw},D} : P_{D,\mathrm{Pl}} \to \mathcal{M}_D$ such that for every $w \in P_{D,\mathrm{Pl}}$,
  $$\mu_{\mathrm{at},D}(\overline w) = \mu_{\mathrm{at},D}(w), \qquad \mu_{\mathrm{tw},D}(\overline w) = \mu_{\mathrm{tw},D}(w),$$
  and either $\mu_{\mathrm{at},D}(w) = \mu_0$ or $\mu_{\mathrm{at},D}(w) = \mu_{\mathrm{tw},D}(w)$.
- Finite-dimensional complex inner-product spaces $E_D$, $E_{0,D}$, $\mathrm{Amb}_D(\mu)$ ($\mu \in \mathcal{M}_D$), $\mathrm{Mult}_D(\mu, j)$ ($\mu \in \mathcal{M}_D$, $j \in \mathbb{N}$), $\mathrm{Mu}_D(u)$ for $u$ in a set $\mathcal{W}_D$ of words, $M_{D,j}$ ($j \in \mathbb{N}$), and $M'_{D,\mu,j}$ ($\mu \in \mathcal{M}_D$, $j \in \mathbb{N}$).
- Natural numbers $d_{\mathrm{rows}}, d_{\mathrm{all}}, d_0$, real numbers $\delta_D \le 1$ and $d_\star$, satisfying
  $$d_{\mathrm{rows}} = (1 - \delta_D)\, d_{\mathrm{all}},$$
  together with an orthonormal basis $\mathcal{B}_D$ of $E_D$ indexed by $\operatorname{Fin}(d_{\mathrm{rows}})$ and an orthonormal basis $\mathcal{B}_{0,D}$ of $E_{0,D}$ indexed by $\operatorname{Fin}(d_0)$.
- A finite set $\mathcal{F}_D$ of types with labellings
  $$f_D : \operatorname{Fin}(d_{\mathrm{rows}}) \to \mathcal{F}_D, \qquad f_{0,D} : \operatorname{Fin}(d_0) \to \mathcal{F}_D.$$
- Isometric complex-linear equivalences
  $$m_{0,D,\mu} : \mathrm{Mult}_D(\mu, 0) \xrightarrow{\sim} E_D, \qquad m_{\mathrm{top},D,\mu} : \mathrm{Mult}_D(\mu, m_R) \xrightarrow{\sim} \mathrm{Amb}_D(\mu),$$
  and complex-linear maps $io_{D,\mu,j} : \mathrm{Mult}_D(\mu, j + 1) \to \mathrm{Mult}_D(\mu, j)$.
- A spanning datum $\widetilde M_{D,\mu}$ on $\mathrm{Amb}_D(\mu)$ over $(O_D, \iota_{L,D} \circ o_D)$.
- A self-adjoint idempotent linear operator $e_{D,\mu} : \mathrm{Amb}_D(\mu) \to \mathrm{Amb}_D(\mu)$ for each $\mu \in \mathcal{M}_D$.
- A positive integer $N_{\mathrm{rest}}$ (the restricted-rows finite-group cardinality).
- For each word $u \in \mathcal{W}_D$: for each $\mu \in \mathcal{M}_D$, a function $\operatorname{perCol}_{D,u}(\mu; \cdot, \cdot) : \mathrm{Mu}_D(u) \times \mathrm{Amb}_D(\mu) \to \mathbb{C}$; a pairing $B_{D,u} : \mathrm{Mu}_D(u) \times E_D \to \mathbb{C}$; and a unit $\zeta_{D,u}(\mu) \in L_D^\times$ for each $\mu \in \mathcal{M}_D$ with $\zeta_{D,u}(\mu_0) = 1$.
- A spanning datum $\mathcal L_{M,D,j}$ on $M_{D,j}$ over $(O_D, \iota_{L,D} \circ o_D)$.
- Integer-valued arrays
  $$\mathrm{kaBig}_{D,j} : \mathcal{T}_D \times \operatorname{Fin}\bigl((\operatorname{sigW}_R(j))_1\bigr) \to \mathbb{Z}, \qquad \mathrm{kaSmall}_{D,j} : \mathcal{T}_D \times \operatorname{Fin}\bigl((\operatorname{sigW}_R(j))_2\bigr) \to \mathbb{Z}.$$
- A spanning datum $\mathcal L'_{D,\mu,j}$ on $M'_{D,\mu,j}$ over $(O_D, \iota_{L,D} \circ o_D)$.
- An $L_D$-vector space $M'_{L,D,\mu,j}$ and an $\iota_{L,D}$-semilinear map
  $$j'_{D,\mu,j} : M'_{L,D,\mu,j} \to M'_{D,\mu,j}$$
  such that for every $L_D$-basis $(b_i)$ of $M'_{L,D,\mu,j}$, the image $(j'_{D,\mu,j}(b_i))$ is a $\mathbb{C}$-basis of $M'_{D,\mu,j}$, and every generator of $\mathcal L'_{D,\mu,j}$ lies in the range of $j'_{D,\mu,j}$.
- A self-adjoint idempotent linear operator $e'_{D,\mu,j} : M'_{D,\mu,j} \to M'_{D,\mu,j}$ for each $\mu, j$, such that for every $x \in M'_{L,D,\mu,j}$ there exists $y \in M'_{L,D,\mu,j}$ with
  $$j'_{D,\mu,j}(y) = e'_{D,\mu,j}\bigl(j'_{D,\mu,j}(x)\bigr).$$
- Complex-linear maps $\Theta_{D,\mu,j} : M'_{D,\mu,j} \to M_{D,j}$.
- For each $j \in \mathbb{N}$ and $\pi \in \mathcal{F}_D$, a complex subspace $\operatorname{isot}_{D,j,\pi} \subseteq M_{D,j}$.
- Real numbers $\lambda_{D,\mu,j,\pi}$ for all $\mu \in \mathcal{M}_D$, $j \in \mathbb{N}$, $\pi \in \mathcal{F}_D$.
- Integer-valued maps $I_{D,\mu,j,w}, J_{D,\mu,j,w} \in \mathbb{Z}$ for $\mu \in \mathcal{M}_D$, $j \in \mathbb{N}$, $w \in P_{D,\mathrm{Pl}}$.
- Nonnegative rational numbers $\eta_{D,j,w} \ge 0$ and $s_{D,l,e} \ge 0$ for all $j, w, l, e$.

<!-- lean: Formalism.BasicNotions.Rows.Data.phiO -->
**Definition 6 (Base-field homomorphism of a row datum).** For a row datum $D$, define $\phi_{O,D} : O_D \to \mathbb{C}$ by
$$\phi_{O,D} = \iota_{L,D} \circ o_D.$$

<!-- lean: Formalism.BasicNotions.Rows.Data.downTo -->
**Definition 7 (Descent maps).** For a row datum $D$ and $\mu \in \mathcal{M}_D$, the descent map
$$\operatorname{downTo}_{D,\mu,j} : \mathrm{Mult}_D(\mu, j) \to \mathrm{Mult}_D(\mu, 0)$$
is defined recursively by $\operatorname{downTo}_{D,\mu,0} = \mathrm{id}$ and
$$\operatorname{downTo}_{D,\mu,j+1} = \operatorname{downTo}_{D,\mu,j} \circ io_{D,\mu,j}.$$

<!-- lean: Formalism.BasicNotions.Rows.Data.iota -->
**Definition 8 (Row embedding).** For a row datum $D$ and $\mu \in \mathcal{M}_D$, the linear map $\iota_{D,\mu} : \mathrm{Amb}_D(\mu) \to E_D$ is
$$\iota_{D,\mu} = m_{0,D,\mu} \circ \operatorname{downTo}_{D,\mu,m_R} \circ m_{\mathrm{top},D,\mu}^{-1}.$$

<!-- lean: Formalism.BasicNotions.Rows.Data.thetaUp -->
**Definition 9 (Upward adjoint).** For a row datum $D$ and $\mu \in \mathcal{M}_D$, the upward adjoint
$$\iota_{D,\mu}^* : E_D \to \mathrm{Amb}_D(\mu)$$
is the Hilbert-space adjoint of $\iota_{D,\mu}$.

<!-- lean: Formalism.BasicNotions.Rows.Data.V0 -->
**Definition 10 (Idempotent range).** For a row datum $D$ and $\mu \in \mathcal{M}_D$,
$$V_{0,D,\mu} = \operatorname{ran}(e_{D,\mu}) \subseteq \mathrm{Amb}_D(\mu).$$

<!-- lean: Formalism.BasicNotions.Rows.Data.Usp -->
**Definition 11 (Kernel intersection space).** For a row datum $D$ and $\mu \in \mathcal{M}_D$,
$$U_{D,\mu} = V_{0,D,\mu} \cap \ker(\iota_{D,\mu}) \subseteq \mathrm{Amb}_D(\mu).$$

<!-- lean: Formalism.BasicNotions.Rows.Data.Qsp -->
**Definition 12 (Orthogonal representative space).** For a row datum $D$ and $\mu \in \mathcal{M}_D$,
$$Q_{D,\mu} = V_{0,D,\mu} \cap (U_{D,\mu})^\perp \subseteq \mathrm{Amb}_D(\mu),$$
where the orthogonal complement is taken in $\mathrm{Amb}_D(\mu)$.

<!-- lean: Formalism.BasicNotions.Rows.Data.LamSet -->
**Definition 13 (Lambda set).** Let $q_{D,\mu}$ be the orthogonal projection of $\mathrm{Amb}_D(\mu)$ onto $Q_{D,\mu}$. Define
$$\Lambda_{D,\mu} = \bigl\{\, q_{D,\mu}(x) : x \in C_{\widetilde M_{D,\mu}} \cap V_{0,D,\mu} \,\bigr\}.$$

<!-- lean: Formalism.BasicNotions.Rows.Data.RRset -->
**Definition 14 (Row set).** For a row datum $D$ and $\mu \in \mathcal{M}_D$,
$$\mathcal R_{D,\mu} = \iota_{D,\mu}(\Lambda_{D,\mu}) \subseteq E_D.$$

<!-- lean: Formalism.BasicNotions.Rows.Data.thetaT -->
**Definition 15 (Transpose adjoint).** For a row datum $D$, $\mu \in \mathcal{M}_D$, and $j \in \mathbb{N}$, the linear map
$$\Theta_{D,\mu,j}^* : M_{D,j} \to M'_{D,\mu,j}$$
is the Hilbert-space adjoint of $\Theta_{D,\mu,j}$.

<!-- lean: Formalism.BasicNotions.Rows.Data.Zj -->
**Definition 16 (Adjoint image subspace).** For a row datum $D$, $\mu \in \mathcal{M}_D$, and $j \in \mathbb{N}$,
$$Z_{D,\mu,j} = \operatorname{ran}(\Theta_{D,\mu,j}^*) \subseteq M'_{D,\mu,j}.$$

<!-- lean: Formalism.BasicNotions.Rows.Data.TjSet -->
**Definition 17 (Projected integral image set).** Let $p_{D,\mu,j}$ be the orthogonal projection of $M'_{D,\mu,j}$ onto $Z_{D,\mu,j}$. Define
$$T_{D,\mu,j} = \bigl\{\, e'_{D,\mu,j}\bigl(p_{D,\mu,j}(x)\bigr) : x \in C_{\mathcal L'_{D,\mu,j}} \,\bigr\}.$$

<!-- lean: Formalism.BasicNotions.Rows.Data.nRows -->
**Definition 18 (Row count).** For a row datum $D$ and $\pi \in \mathcal{F}_D$,
$$n_{\mathrm{rows},D}(\pi) = \bigl|\{\sigma \in \operatorname{Fin}(d_{\mathrm{rows}}) : f_D(\sigma) = \pi\}\bigr|.$$

<!-- lean: Formalism.BasicNotions.Rows.Data.nRows0 -->
**Definition 19 (Base row count).** For a row datum $D$ and $\pi \in \mathcal{F}_D$,
$$n_{\mathrm{rows},0,D}(\pi) = \bigl|\{\sigma \in \operatorname{Fin}(d_0) : f_{0,D}(\sigma) = \pi\}\bigr|.$$

<!-- lean: Formalism.BasicNotions.Rows.Data.EEpart -->
**Definition 20 (Basis block of the row space).** For a row datum $D$ and $\pi \in \mathcal{F}_D$,
$$E_D(\pi) = \operatorname{span}_{\mathbb{C}}\{\mathcal{B}_{D,\sigma} : f_D(\sigma) = \pi\} \subseteq E_D.$$

<!-- lean: Formalism.BasicNotions.Rows.Data.IsotypicPart -->
**Definition 21 (Isotypic part).** For a row datum $D$ and $\pi \in \mathcal{F}_D$,
$$E_{0,D}(\pi) = \operatorname{span}_{\mathbb{C}}\{\mathcal{B}_{0,D,\sigma} : f_{0,D}(\sigma) = \pi\} \subseteq E_{0,D}.$$

<!-- lean: Formalism.BasicNotions.Rows.Data.zeC -->
**Definition 22 (Complex unit value).** For a row datum $D$, $u \in \mathcal{W}_D$, and $\mu \in \mathcal{M}_D$,
$$\zeta^{\mathbb{C}}_{D}(u, \mu) = \iota_{L,D}\bigl(\zeta_{D,u}(\mu)\bigr) \in \mathbb{C}.$$

<!-- lean: Formalism.BasicNotions.Rows.Data.Aj -->
**Definition 23 (Combined valuation integer).** For a row datum $D$, $j \in \mathbb{N}$, and $w \in P_{D,\mathrm{Pl}}$,
$$A_{D}(j, w) = I_{D,\mu_{\mathrm{at},D}(w),j,w} + I_{D,\mu_{\mathrm{at},D}(w),j,\overline w} + J_{D,\mu_{\mathrm{at},D}(w),j,w}.$$

<!-- lean: Formalism.BasicNotions.Rows.Data.VV -->
**Definition 24 (Shafarevich length sum).** For a row datum $D$ and $l \in \mathbb{N}$,
$$V_D(l) = \sum_{1 \le e < t_R} s_{D,l,e}.$$

<!-- lean: Formalism.BasicNotions.Rows.BuDef -->
**Definition 25 (Factorization compatibility condition).** For a row datum $D$, this condition states that for every $u \in \mathcal{W}_D$, every $\xi \in \mathrm{Mu}_D(u)$, and every $F \in V_{0,D,\mu_0}$,
$$\operatorname{perCol}_{D,u}(\mu_0; \xi, F) = B_{D,u}\bigl(\xi, \iota_{D,\mu_0}(F)\bigr).$$

<!-- lean: Formalism.BasicNotions.Rows.LamPDef -->
**Definition 26 (Lambda eigenvalue condition).** For a row datum $D$, this condition states that for all $\mu \in \mathcal{M}_D$, all $j$ with $1 \le j \le m_R$, all $\pi \in \mathcal{F}_D$, and all $x \in \operatorname{isot}_{D,j,\pi}$,
$$\Theta_{D,\mu,j}\bigl(\Theta_{D,\mu,j}^*(x)\bigr) = \lambda_{D,\mu,j,\pi}\, x.$$

<!-- lean: Formalism.BasicNotions.Rows.DelpNonneg -->
**Definition 27 (Nonnegative defect).** For a row datum $D$, this condition states that $\delta_D \ge 0$.

<!-- lean: Formalism.BasicNotions.Rows.AIntegral -->
**Definition 28 (Integrality condition).** For a row datum $D$, this condition states that for every $\mu \in \mathcal{M}_D$ and every $x \in C_{\widetilde M_{D,\mu}}$,
$$N_{\mathrm{rest}} \cdot e_{D,\mu}(x) \in C_{\widetilde M_{D,\mu}}.$$

<!-- lean: Formalism.BasicNotions.Rows.ZeUnit -->
**Definition 29 (Unit vanishing condition).** For a row datum $D$, this condition states that for every $u \in \mathcal{W}_D$ and every $w \in P_{D,\mathrm{Pl}}$,
$$v_{D,w}\bigl(\zeta_{D,u}(\mu_{\mathrm{at},D}(w))\bigr) = 0 \quad\text{and}\quad v_{D,\overline w}\bigl(\zeta_{D,u}(\mu_{\mathrm{at},D}(w))\bigr) = 0.$$

<!-- lean: Formalism.BasicNotions.Rows.IsotInternal -->
**Definition 30 (Internal isotypic decomposition).** For a row datum $D$, this condition states that for every $j$ with $1 \le j \le m_R$, the family of subspaces $\{\operatorname{isot}_{D,j,\pi}\}_{\pi \in \mathcal{F}_D}$ forms an internal direct sum decomposition of $M_{D,j}$; that is, the canonical linear map $\bigoplus_{\pi \in \mathcal{F}_D} \operatorname{isot}_{D,j,\pi} \to M_{D,j}$ is bijective.

<!-- lean: Formalism.BasicNotions.Rows.IsotRank -->
**Definition 31 (Isotypic rank condition).** For a row datum $D$, this condition states that for every $j$ with $1 \le j \le m_R$ and every $\pi \in \mathcal{F}_D$,
$$\dim_{\mathbb{C}} \operatorname{isot}_{D,j,\pi} = n_{\mathrm{rows},0,D}(\pi).$$

<!-- lean: Formalism.BasicNotions.Rows.FactKaBlocks -->
**Definition 32 (Block dimension condition).** This condition states that for every rank datum $R$ and every $j$ with $1 \le j \le m_R$,
$$\bigl(\operatorname{sigW}_R(j)\bigr)_1 = (k_R - 1) + j \quad\text{and}\quad \bigl(\operatorname{sigW}_R(j)\bigr)_2 = m_R - j.$$

<!-- lean: Formalism.BasicNotions.Rows.FactShimRange -->
**Definition 33 (Block index range condition).** This condition states that for every rank datum $R$ and every $j$ with $1 \le j \le m_R - 1$,
$$1 \le \bigl(\operatorname{sigW}_R(j)\bigr)_1 < r_R.$$

<!-- lean: Formalism.BasicNotions.Rows.FactQZ -->
**Definition 34 (Orthogonal representative and adjoint image identification).** This condition states that for every rank datum $R$, every row datum $D$ over $R$, and every $\mu \in \mathcal{M}_D$, if
$$\operatorname{ran}(\iota_{D,\mu}^*) \subseteq V_{0,D,\mu},$$
then
$$Q_{D,\mu} = \operatorname{ran}(\iota_{D,\mu}^*).$$

<!-- lean: Formalism.BasicNotions.Rows.FactBuDetermined -->
**Definition 35 (Uniqueness of the factored pairing).** This condition states that for every rank datum $R$ and row datum $D$ over $R$, if the factorization compatibility condition (Definition 25) holds and the restriction of $\iota_{D,\mu_0}$ to $V_{0,D,\mu_0}$ is surjective onto $E_D$, then for every family of functions $B'_u : \mathrm{Mu}_D(u) \times E_D \to \mathbb{C}$ satisfying
$$\operatorname{perCol}_{D,u}(\mu_0; \xi, F) = B'_u\bigl(\xi, \iota_{D,\mu_0}(F)\bigr)$$
for all $u \in \mathcal{W}_D$, $\xi \in \mathrm{Mu}_D(u)$, and $F \in V_{0,D,\mu_0}$, one has $B' = B_D$.

<!-- lean: Formalism.BasicNotions.Rows.FactLamPNonneg -->
**Definition 36 (Nonnegativity of lambda parameters).** This condition states that for every rank datum $R$ and row datum $D$ over $R$, if the lambda eigenvalue condition (Definition 26) holds, then for all $\mu \in \mathcal{M}_D$, all $j$ with $1 \le j \le m_R$, and all $\pi \in \mathcal{F}_D$ with $\operatorname{isot}_{D,j,\pi} \ne 0$,
$$0 \le \lambda_{D,\mu,j,\pi}.$$

<!-- lean: Formalism.BasicNotions.Rows.FactDleDall -->
**Definition 37 (Row dimension bound).** This condition states that for every rank datum $R$ and row datum $D$ over $R$, if $\delta_D \ge 0$ (Definition 27), then
$$d_{\mathrm{rows}} \le d_{\mathrm{all}}.$$

<!-- lean: Formalism.BasicNotions.Rows.FactZeMu0 -->
**Definition 38 (Base tuple unit value).** This condition states that for every rank datum $R$, every row datum $D$ over $R$, and every word $u \in \mathcal{W}_D$,
$$\zeta^{\mathbb{C}}_D(u, \mu_0) = 1.$$

<!-- lean: Formalism.BasicNotions.Rows.FactAjConj -->
**Definition 39 (Conjugate place valuation difference relation).** This condition states that for every rank datum $R$, every row datum $D$ over $R$, every $j \in \mathbb{N}$, and every place $w \in P_{D,\mathrm{Pl}}$,
$$A_D(j, \overline w) - A_D(j, w) = J_{D,\mu_{\mathrm{at},D}(w),j,\overline w} - J_{D,\mu_{\mathrm{at},D}(w),j,w}.$$
