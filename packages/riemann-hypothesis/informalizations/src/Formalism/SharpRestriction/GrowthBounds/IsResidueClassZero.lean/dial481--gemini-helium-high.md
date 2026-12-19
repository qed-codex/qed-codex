---
module: "src/Formalism/SharpRestriction/GrowthBounds/IsResidueClassZero.lean"
declarations: []
author: "dial481"
writer: "Gemini Helium (High)"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the analytic, combinatorial, and lattice-theoretic framework used to control growth bounds at primes of residue class zero (the inert class). It introduces the package of global constants and scale-dependent parameters (window sizes, band radii, Frobenius elements, and orbit decompositions), constructs the local and global gain, error, and loss functionals together with the averaging boxes and predicates comparing them, and defines the lattice instantiation data linking these quantities to $p$-adic spaces of automorphic forms and their quotient lengths. Of the 105 declarations in the module, 3 are data structures, 96 are definitions or abbreviations (73 data/function definitions and 23 proposition-valued definitions, including 4 unproved specification predicates: the mean local density bound, the parameter-filling compatibility condition, the instantiation tie condition, and the lattice quotient-length specification), and 6 are proved theorems: a comparison between two band radii, three structural lemmas and a trichotomy for residue-class-zero primes, and a tautological inclusion for served orbits.

## Notation and Background

We collect here the background mathematical objects, conventions, and helper notations so that every symbol used below has a single, unambiguous meaning throughout the exposition.

**Standard conventions and operations.**
- $\mathbb{N} = \{0, 1, 2, \dots\}$, $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$ denote the natural numbers, integers, rationals, reals, and complex numbers.
- For $x \in \mathbb{R}$, $\lceil x \rceil \in \mathbb{Z}$ denotes the integer ceiling, $\lfloor x \rfloor \in \mathbb{Z}$ the integer floor, and $\lceil x \rceil_+ \in \mathbb{N}$ the natural-number ceiling, which equals $\max(0, \lceil x \rceil)$ (so $\lceil x \rceil_+ = 0$ whenever $x \le 0$).
- For $z \in \mathbb{Z}$, $z_+ := \max(z, 0) \in \mathbb{N}$ denotes the nonnegative part (in Lean, `Int.toNat`).
- For $b, x \in \mathbb{R}$, $\log_b(x) := \log(x)/\log(b)$ (Lean's `Real.logb b x`, using the natural logarithm $\log$; in Mathlib, $\log(x) = \log|x|$ with $\log(0) = 0$, so $\log_b(x)$ equals $0$ when $x = 0$ or $\log(b) = 0$, i.e., $b \in \{-1, 0, 1\}$).
- For a subset $S \subseteq \mathbb{N}$, $\sup S \in \mathbb{N}$ denotes the lattice supremum `sSup S` in $\mathbb{N}$, which returns the maximum of $S$ if $S$ is nonempty and bounded above, and $0$ otherwise.
- For an additive group $A$ and $a \in A$, $\operatorname{ord}_+(a) \in \mathbb{N}$ denotes the additive order `addOrderOf a`: the smallest positive integer $q$ such that $q \cdot a = 0$, or $0$ if no such positive integer exists. In particular, $\operatorname{ord}_+(0) = 1$.
- For a function $f : \mathbb{N} \to \mathbb{R}$, $\sum'_{e \in \mathbb{N}} f(e)$ denotes the unconditional topological sum (`tsum`), which equals the sum if $f$ is summable and $0$ otherwise.
- For a function $f$ on an index type $I$ with values in an additive commutative monoid, $\sum^{\mathrm{fin}}_{i \in I} f(i)$ denotes the finite-support sum (`finsum`), which equals the sum over the support if the support is finite and $0$ otherwise.
- For a finite index type $I$ and finite sets $W_i$, $\prod_{i \in I} W_i$ (Lean's `Fintype.piFinset`) denotes the finite set of all functions $\phi$ on $I$ satisfying $\phi(i) \in W_i$ for every $i \in I$.
- For a nonempty type $T$ and a predicate $Q$ on $T$, Hilbert's choice operator $\epsilon_{\mathrm{ch}} x.\, Q(x)$ (`Classical.epsilon`) returns an element of $T$ satisfying $Q$ if such an element exists, and an arbitrary element of $T$ otherwise.
- For a commutative ring $O$ and an $O$-module $M$, $\operatorname{length}_O(M) \in \mathbb{N} \cup \{\infty\}$ denotes the composition length (`Module.length`).
- For a commutative ring $O$ and an $O$-algebra field $K_f$, an $O$-module and $K_f$-vector space $V$ with compatible scalar actions, a scalar $\lambda \in K_f$, and an $O$-submodule $\mathcal{N} \subseteq V$, we write $\lambda \mathcal{N}$ (Lean's `scale`) for the image of $\mathcal{N}$ under multiplication by $\lambda$.
- For a commutative ring $O$ and an $O$-submodule $\mathcal{N}$ of an $O$-module $V$, given a ring element $r \in O$ we write $r \cdot \mathrm{id}$ for the endomorphism $x \mapsto r x$, so $(r \cdot \mathrm{id})(\mathcal{N}) = r\mathcal{N}$. For submodules $\mathcal{N}_1, \mathcal{N}_2 \subseteq V$, $\mathcal{N}_1 \cap \mathcal{N}_2$ is their intersection (`⊓`), and for a submodule $\mathcal{M} \subseteq V$, the preimage (`comap`) of $\mathcal{N}_1$ along the inclusion $\mathcal{M} \hookrightarrow V$ is $\mathcal{M} \cap \mathcal{N}_1$ viewed as an $O$-submodule of $\mathcal{M}$.
- For a finite set $A$ and an element $x$, $\operatorname{card}(A)$ denotes the cardinality of $A$. For a nonempty finite set $A$ and a real-valued function $f$ on $A$, $\max_{x \in A} f(x)$ denotes the finite supremum `A.sup' _ f`.
- For integers $a \le b$, $[a, b]_\mathbb{Z}$ denotes the finite interval `Finset.Icc a b`, and for $a \le b$ in $\mathbb{N}$, $[a, b]_\mathbb{N} = \{j \in \mathbb{N} : a \le j \le b\}$.
- We use $\operatorname{Even}(q)$ and $\operatorname{Odd}(q)$ for parity of $q \in \mathbb{N}$, and $\exp(y)$ for the real exponential function (never reusing $e$ for Euler's number).
- We denote the Boolean truth values by $\mathrm{false}$ and $\mathrm{true}$.

**Frobenius-orbit groups and frames.**
- For $e_0 \in \mathbb{N}$, $G_0 := \mathbb{Z}^\times \times \mathbb{Z}^\times$ with distinguished element $c_0 := (-1, -1)$, and $H_{e_0} := (\mathbb{Z}/2^{e_0+2}\mathbb{Z})^\times / \langle -1 \rangle$, with quotient projection $\operatorname{hcl}_{e_0} : (\mathbb{Z}/2^{e_0+2}\mathbb{Z})^\times \to H_{e_0}$.
- A *frame* $\varphi$ consists of integers $e_\varphi \in \mathbb{N}$ and $\mathrm{ord}_\varphi \in \mathbb{N}$, an additive abelian group structure on the finite index set $\mathcal{A}_\varphi := \{0, \dots, \mathrm{ord}_\varphi - 1\}$ (so $\mathrm{ord}_\varphi > 0$ since $0 \in \mathcal{A}_\varphi$), a surjective group homomorphism $h_\varphi : \mathcal{A}_\varphi \to H_{e_\varphi}$ (written additively), and a distinguished element $a_{0,\varphi} \in \mathcal{A}_\varphi$ such that for all $q_{\mathrm{int}} \in \mathbb{Z}$, $h_\varphi(q_{\mathrm{int}} \cdot a_{0,\varphi}) = 0$ implies $q_{\mathrm{int}} \cdot a_{0,\varphi} = 0$.
- Associated with $\varphi$ are:
  - $n_{0,\varphi} := \operatorname{ord}_+(a_{0,\varphi})$ and $\operatorname{dig}_\varphi(q_{\mathrm{nat}}) := q_{\mathrm{nat}} \cdot a_{0,\varphi} \in \mathcal{A}_\varphi$ for $q_{\mathrm{nat}} \in \mathbb{N}$;
  - the multiplicative copy $\mathrm{MA}_\varphi$ of $\mathcal{A}_\varphi$, with mutually inverse bijections $\iota_{\mathcal{A}_\varphi} : \mathcal{A}_\varphi \to \mathrm{MA}_\varphi$ and $\iota_{\mathcal{A}_\varphi}^{-1} : \mathrm{MA}_\varphi \to \mathcal{A}_\varphi$;
  - the group $\Gamma_\varphi := G_0 \times \mathrm{MA}_\varphi$, with distinguished element $\mathrm{cc}_\varphi := (c_0, 1)$, second-sign projection $\chi_{D,\varphi} : \Gamma_\varphi \to \mathbb{Z}^\times$ sending $((s_1, s_2), a) \mapsto s_2$, and index-2 subgroup $\Psi_\varphi := \ker \chi_{D,\varphi}$;
  - place embeddings $\tau_{1,\varphi}, \tau_{2,\varphi} : \mathcal{A}_\varphi \to \Gamma_\varphi$ given by $\tau_{1,\varphi}(t) = ((1, 1), \iota_{\mathcal{A}_\varphi}(t))$ and $\tau_{2,\varphi}(t) = ((-1, 1), \iota_{\mathcal{A}_\varphi}(t))$.

**Ranks and host data.**
- A *rank tuple* $\mathcal{R}$ extends a frame $\varphi_{\mathcal{R}}$ by natural numbers $k_{\mathrm{rk}}, m_{\mathrm{rk}}, t_{\mathrm{rk}}$ such that $k_{\mathrm{rk}}$ and $m_{\mathrm{rk}}$ are even, $t_{\mathrm{rk}}$ is odd, $2 \le m_{\mathrm{rk}}$, $m_{\mathrm{rk}} + 3 \le k_{\mathrm{rk}}$, $k_{\mathrm{rk}} + m_{\mathrm{rk}} - 1 + 5 \le t_{\mathrm{rk}}$, $3 m_{\mathrm{rk}} < t_{\mathrm{rk}}$, $m_{\mathrm{rk}} \le 2\,\mathrm{ord}_{\varphi_{\mathcal{R}}} \le k_{\mathrm{rk}}$, and $m_{\mathrm{rk}}^2 \le k_{\mathrm{rk}} + m_{\mathrm{rk}}(t_{\mathrm{rk}} + 1)$.
- Derived rank quantities: $n_{\mathrm{rk}} := \mathrm{ord}_{\varphi_{\mathcal{R}}}$, $f_{\mathrm{rk}} := 2 n_{\mathrm{rk}}$, and $N_{\mathrm{rk}}(j) := k_{\mathrm{rk}} + j(t_{\mathrm{rk}} + 1)$ for $j \in \mathbb{N}$. We abbreviate $\mathcal{A}_{\mathcal{R}} := \mathcal{A}_{\varphi_{\mathcal{R}}}$, $\Gamma_{\mathcal{R}} := \Gamma_{\varphi_{\mathcal{R}}}$, $\Psi_{\mathcal{R}} := \Psi_{\varphi_{\mathcal{R}}}$, $\mathrm{cc}_{\mathcal{R}} := \mathrm{cc}_{\varphi_{\mathcal{R}}}$, $\tau_1 := \tau_{1,\varphi_{\mathcal{R}}}$, $\tau_2 := \tau_{2,\varphi_{\mathcal{R}}}$, $\operatorname{dig} := \operatorname{dig}_{\varphi_{\mathcal{R}}}$, and $\iota_{\mathcal{R}}^{-1} := \iota_{\mathcal{A}_{\mathcal{R}}}^{-1}$.
- The prime classification `PrimeClass` is a six-element type consisting of `splitK`, `signal`, `inertClass`, `ram2`, `ramQ`, and `ramD`.
- A *host datum* $H$ over $\mathcal{R}$ specifies primes $q_H, d_H$ with $q_H \equiv 3 \pmod 8$, $d_H \equiv 7 \pmod{16}$, and $\bigl(\frac{-d_H}{q_H}\bigr) = 1$; a positive integer $Q_H$ divisible by $2^{e_{\varphi_{\mathcal{R}}}+2}$ and coprime to $q_H d_H$, with conductor $N_H := Q_H q_H d_H$; a Galois CM number field $E_H / \mathbb{Q}$ with ring of integers $\mathcal{O}_{E_H}$ and Galois isomorphism $\operatorname{gal}_E : \operatorname{Aut}_\mathbb{Q}(E_H) \xrightarrow{\sim} \Gamma_{\mathcal{R}}$; an auxiliary sign function $\operatorname{psAt}_H(p) := \bigl(\frac{p}{q_H}\bigr)$ (the Jacobi symbol, using `flPS`, since $q_H \mid N_H$ implies $\bigl(\frac{p \bmod N_H}{q_H}\bigr) = \bigl(\frac{p}{q_H}\bigr)$) if $\gcd(p, N_H) = 1$ and $0$ otherwise; a classification function $\operatorname{cls}_H : \mathbb{N} \to \mathrm{PrimeClass}$ mapping $p$ to `ram2` if $p$ is a prime dividing $Q_H$ (i.e., $p \in Q_H.\mathrm{primeFactors}$), `ramQ` if $p = q_H$, `ramD` if $p = d_H$, `splitK` if $\bigl(\frac{-d_H}{p}\bigr) = 1$, `signal` if $\operatorname{psAt}_H(p) = 1$, and `inertClass` otherwise; a finite set of level primes $P_{\mathrm{lev}}$; a finite subset $T_{\mathrm{top}} \subseteq \mathcal{A}_{\mathcal{R}}$ (`H.TT`); a finite subset $T_2 \subseteq \mathbb{N}$ (`H.T2`); and a base element $u_0 \in \mathcal{A}_{\mathcal{R}}$ (`H.u0`).
- For a prime ideal $\mathfrak{P} \subset \mathcal{O}_{E_H}$ lying over $(p) \subset \mathbb{Z}$, `IsArithFrobAt ℤ σ 𝔓` means that $\sigma \in \operatorname{Aut}_\mathbb{Q}(E_H)$ is an arithmetic Frobenius automorphism at $\mathfrak{P}$ over $\mathbb{Z}$ (i.e., $\sigma(\alpha_0) \equiv \alpha_0^{|\mathbb{Z}/(\mathfrak{P}\cap\mathbb{Z})|} \pmod{\mathfrak{P}}$ for all $\alpha_0 \in \mathcal{O}_{E_H}$).
- The predicate `HNeZero H p` asserts that for every prime ideal $\mathfrak{P}$ of $\mathcal{O}_{E_H}$ lying over $(p)$ and every arithmetic Frobenius $\sigma$ at $\mathfrak{P}$, the order of the second coordinate $(\operatorname{gal}_E(\sigma))_2 \in \mathrm{MA}_{\mathcal{R}}$ is even.
- For $T, p \in \mathbb{N}$, the index condition $\operatorname{GIdx}(H, T, p)$ asserts that $p$ is prime, $5 \le p$, $\operatorname{cls}_H(p) = \mathrm{inertClass}$, $\operatorname{HNeZero}(H, p)$, $p \notin P_{\mathrm{lev}}$, and $p \nmid T$.

**Scale parameters.**
A *scale* $\mathfrak{S}$ is a triple of real numbers $(x, \varepsilon, J_{\mathfrak{S}})$ with $x > 1$, $0 < \varepsilon < 1/52$, and $J_{\mathfrak{S}} \ge 1$. Its derived constants are:
\[
\begin{aligned}
L_{\mathfrak{S}} &:= x^\varepsilon, &
b_{\mathfrak{S}} &:= \exp(L_{\mathfrak{S}}), &
a_{\mathfrak{S}} &:= x \cdot b_{\mathfrak{S}}, \\
X'_{\mathfrak{S}} &:= \exp(x^{\varepsilon/3}), &
b'_{\mathfrak{S}} &:= \frac{a_{\mathfrak{S}}}{X'_{\mathfrak{S}}}, &
w''_{\mathfrak{S}}(\nu) &:= \frac{b'_{\mathfrak{S}}}{x \cdot \nu} \quad (\nu \in \mathbb{N}), \\
X''_{\mathfrak{S}}(\nu) &:= \frac{a_{\mathfrak{S}}}{w''_{\mathfrak{S}}(\nu)}, &
A_{\mathrm{sc}} &:= 26, &
p_0(\mathfrak{S}, \kappa_0) &:= \kappa_0^2 x^{A_{\mathrm{sc}}} \quad (\kappa_0 \in \mathbb{N}), \\
\delta_1(\mathfrak{S}) &:= x^{-\varepsilon/8}.
\end{aligned}
\]

**Global datum $\mathcal{D}$ (`D7`) and size datum $\mathcal{L}$ (`SizeData₂`).**
- A global datum $\mathcal{D}$ packs a rank tuple $\mathcal{R}$, a host datum $H$ over $\mathcal{R}$, a row-data record $\mathcal{W} = \mathcal{D}.\mathrm{what}_2$ containing a finite set of words $\mathrm{Word}$, a finite type $\mathrm{Tau}$ of cardinality $f_{\mathrm{rk}}$, a bijection $e_{\mathrm{Tau}} : \mathrm{Tau} \xrightarrow{\sim} \Psi_{\mathcal{R}}$, a collection of places $\mathrm{Pl}$ with residue-characteristic map $\mathrm{resChar} : \mathrm{Pl} \to \mathbb{N}$ (taking prime values), and harmonic-chain parameters $\mathrm{hc}(\tau)$ (whose $e$-components are rational numbers indexed by $\{0, \dots, m_{\mathrm{rk}} - 1\}$). For each word $u \in \mathrm{Word}$, there is a member $\mathcal{D}.\mathrm{mem}(u)$ carrying a natural number $T(u) := (\mathcal{D}.\mathrm{mem}(u)).A.T \in \mathbb{N}$. For every $u \in \mathrm{Word}$ and place $w \in \mathrm{Pl}$ satisfying $\mathfrak{h}_G : \operatorname{GIdx}(H, T(u), \mathrm{resChar}(w))$, $\mathcal{D}$ supplies a local datum $\mathcal{D}.\mathrm{gat}(u, w, \mathfrak{h}_G) \in \mathrm{GAtP}(\mathrm{resChar}(w))$ (defined below).
- For $j \in \mathbb{N}$ and $\tau \in \mathrm{Tau}$, the weight entry $\mathrm{wj}(\mathcal{D}, j, \tau) \in \mathbb{R}$ equals $((\mathcal{D}.\mathrm{hc}(\tau)).e(j - 1))_{\mathbb{R}}$ if $j - 1 < m_{\mathrm{rk}}$, and $0$ otherwise. (Note that in $\mathbb{N}$, $0 - 1 = 0$, so for $j = 0$ and $m_{\mathrm{rk}} > 0$ this returns the $0$-th entry.)
- A *size datum* $\mathcal{L}$ over $\mathcal{D}$ specifies a scale $\mathfrak{S} = \mathcal{L}.\mathrm{sc}$; integer weight arrays $a_T, b_T : T_{\mathrm{top}} \to \mathbb{Z}$; a finite support set $\mathrm{supp}(\mathcal{L}) \subseteq \mathrm{Pl}$; real-valued functions $\mathrm{gain}_{\mathcal{L}}(j, w)$, $F_{\mathcal{L}}(j, w)$, $E_{\mathcal{L}}(u, j, w)$, $\tau_{\mathcal{L}}(w)$, $\mathrm{io}_{\mathcal{L}}(w)$ vanishing outside $\mathrm{supp}(\mathcal{L})$; a finite subset $\mathrm{TT}_w(w) \subseteq T_{\mathrm{top}}$ for each place $w$; positive real constants $S_{\mathcal{L}} = \mathcal{L}.\mathrm{Sc}$ and $\eta_{\mathcal{L}} = \mathcal{L}.\mathrm{etaSz}$; a real number $L_{a,G} = \mathcal{L}.\mathrm{LaG}$; a partial weight function $w_{\mathrm{part}}(j, t, p, i) \in \mathbb{R}$ ($\ge 1$); and rational length numbers $\mathrm{len}_{MN}(u, w) \in \mathbb{Q}$. We also write $\mathrm{lifts}(\mathcal{D}) := \{1, 2, \dots, m_{\mathrm{rk}}\} = [1, m_{\mathrm{rk}}]_\mathbb{N}$.

**Good-orbit combinatorics.**
- For $\delta_0, h_0, x_0 \in \mathbb{R}$ and $r_0 \in \mathbb{N}$:
  \[
  \begin{aligned}
  u_G(\delta_0) &:= \lceil 1 / \delta_0 \rceil_+, &
  \ell_G(r_0, \delta_0) &:= (6 r_0 + 1) \cdot u_G(\delta_0), \\
  m_G(r_0, h_0, x_0) &:= \left\lceil \frac{(h_0 + 3) \log x_0}{10^{-(6 r_0 + 1)}} \right\rceil_+, &
  g'_G(r_0, \delta_0, h_0, x_0) &:= (m_G(r_0, h_0, x_0) + 5) \cdot \ell_G(r_0, \delta_0),
  \end{aligned}
  \]
  and
  \[
  N_{\mathrm{win}}(r_0, \delta_0, h_0, x_0) := \left\lceil \max\!\bigl(6 \exp(1) \cdot g'_G(r_0, \delta_0, h_0, x_0) \cdot \delta_0,\; (h_0 + 3) \log_2 x_0\bigr) \right\rceil_+ + 1.
  \]
- For a modulus $n' \in \mathbb{N}$, a subset $T' \subseteq \{0, \dots, n' - 1\}$ (viewed as a subset of $\mathbb{N}$ via the inclusion `Fin.valEmbedding`), and natural numbers $L'_2, K_0, r_0, u_0', M_0, G', N'_1$:
  - $\mathrm{window}(n', i, \ell) := \{(i + j) \bmod n' : 0 \le j < \ell\}$;
  - $\mathrm{CondA}(n', T', L'_2, K_0)$ asserts that $\operatorname{card}(T' \cap \mathrm{window}(n', i, L'_2)) \le K_0$ for all $i < n'$;
  - $\mathrm{cell}(r_0, u_0', q_0, c) := [q_0(6r_0+1)u_0' + (c-1)u_0',\, q_0(6r_0+1)u_0' + c u_0')_\mathbb{N}$, and $\mathrm{Marked}(T', r_0, u_0', q_0)$ asserts that for every $1 \le c \le 6r_0+1$, $T' \cap \mathrm{cell}(r_0, u_0', q_0, c)$ is empty when $c$ is odd, and equals $\{m_{\mathrm{ev}}\}$ for some even $m_{\mathrm{ev}} \in \mathbb{N}$ when $c$ is even;
  - $\mathrm{CondTiles}(n', T', r_0, u_0', M_0)$ asserts that for every $q_0 < n'/((6r_0+1)u_0')$ (integer division), there exists $j \le M_0$ such that $\mathrm{Marked}(T', r_0, u_0', (q_0 + j) \bmod (n'/((6r_0+1)u_0')))$ holds;
  - $\mathrm{CondIntervals}(n', T', G', N'_1)$ asserts that $\operatorname{card}(T' \cap \mathrm{window}(n', i, G')) \le N'_1$ for all $i < n'$;
  - $\mathrm{GoodOrbitIntervalTileCondition}(n', T', L'_2, K_0, r_0, u_0', M_0, G', N'_1)$ is the conjunction of $\mathrm{CondA}$, $\mathrm{CondTiles}$, and $\mathrm{CondIntervals}$.
- $\mathrm{IsGoodOrbit}(n', \mathcal{T}, L'_2, K_0, r_0, \delta_0, h_0, x_0)$ is defined as
  \[
  \mathrm{GoodOrbitIntervalTileCondition}\!\bigl(n', \mathcal{T}_{\mathbb{N}}, L'_2, K_0, r_0, u_G(\delta_0), m_G(r_0, h_0, x_0), g'_G(r_0, \delta_0, h_0, x_0), N_{\mathrm{win}}(r_0, \delta_0, h_0, x_0)\bigr),
  \]
  where $\mathcal{T}_{\mathbb{N}} \subseteq \mathbb{N}$ is the image of $\mathcal{T} \subseteq \mathrm{Fin}\,n'$ under the natural inclusion.
- For $y \in \mathrm{Fin}\,n'$ (i.e., $0 \le y < n'$):
  - $\mathrm{IsTypeV}(y)$ asserts that $y$ is even;
  - $\mathrm{posAdd}(y, \delta) := (y + \delta) \bmod n' \in \mathrm{Fin}\,n'$ for $\delta \in \mathbb{N}$.

**Local $p$-adic lattice and chain data.**
- A *Hida setting* $\mathrm{HidaSetting}(p, n', W, Q_q, O, K_f, \iota, \sigma_F, j_W, \varpi_0)$ requires: $p \ge 5$ prime; $n' \ge 2$ even; $W \subset Q_q$ and $O \subset K_f$ discrete valuation rings with fraction fields $Q_q, K_f$; $p$ a uniformizer of $W$ with residue cardinality $|W/(p)| = p^{n'}$ and $W$ $(p)$-adically complete; $\sigma_F \in \operatorname{Aut}(Q_q)$ satisfying $\sigma_F(\alpha_W) \equiv \alpha_W^p \pmod{pW}$ for $\alpha_W \in W$ and $\sigma_F^{n'} = 1$; ring homomorphisms $\iota : Q_q \to K_f$ and $j_W : W \to O$ with $\iota|_W = j_W$ and $O$ finite over $W$; $O$ complete at its maximal ideal; and $\varpi_0 \in O$ with $\varpi_0^2 = p$.
- An *edge* over $(W, Q_q)$ of rank $m_{\mathrm{P}}+1$ is a pair $e_{\mathrm{ed}} = (\mathrm{src}, \mathrm{tgt})$ of $W$-submodules of $Q_q^{m_{\mathrm{P}}+1}$. It satisfies $\mathrm{IsEdge}(p, n', r_{\mathrm{P}}, e_{\mathrm{ed}})$ if both are full $W$-lattices (i.e., column spans of invertible matrices over $Q_q$), $\mathrm{src} \subseteq \mathrm{tgt}$, $p \cdot \mathrm{tgt} \subseteq \mathrm{src}$, and $|\mathrm{tgt}/\mathrm{src}| = p^{n' r_{\mathrm{P}}}$.
- A *places datum* $P \in \mathrm{Places}(p, O, K_f)$—for a DVR $O$ and an $O$-algebra field $K_f$ (which is a fraction field of $O$ whenever $n_V > 0$, via `HidaSetting`)—consists of an element $\varpi_P \in O$, a natural number $n_V$, orbit lengths $n'(v) \in \mathbb{N}$ for $v \in \mathrm{Fin}\,n_V$, local data $(W_v, Q_{q,v}, \iota_v, \sigma_v, j_v)$ each satisfying $\mathrm{HidaSetting}(p, n'(v), \dots, \varpi_P)$, integers $m_{\mathrm{P}}, r_{\mathrm{P}} \in \mathbb{N}$, and dominant (antitone at each position $s_v \in \mathrm{Fin}\,n'(v)$) weight functions $\lambda_0(v, s_v) : \mathrm{Fin}(m_{\mathrm{P}}+1) \to \mathbb{Z}$.
  - Associated with $P$ are the tuple type $P.\mathrm{Tup} := \prod_{v} \mathrm{Submod}_{W_v}(Q_{q,v}^{m_{\mathrm{P}}+1})$, the polynomial space $P.\mathrm{Xsp}$ over $K_f$ in variables indexed by $\bigsqcup_v \mathrm{Fin}\,n'(v) \times \mathrm{Fin}(m_{\mathrm{P}}+1)^2$, the twisted dual-Weyl tensor lattice $P.\mathrm{Htup}(L) \subseteq P.\mathrm{Xsp}$ and Weyl tensor lattice $P.\mathrm{HtupW}(L) \subseteq P.\mathrm{Xsp}$ for any lattice tuple $L \in P.\mathrm{Tup}$, and the weight sum $\mathrm{ArV}_P(v) := \sum_{s_v} \sum_{i < r_{\mathrm{P}}} \lambda_{\mathrm{at}}(\lambda_0(v), s_v, i)$, where $\lambda_{\mathrm{at}}(\lambda, s_v, i) = \lambda(s_v, i)$ for even $s_v$ and $-\lambda(s_v, m_{\mathrm{P}} - i)$ for odd $s_v$.
  - On functions $F : P.\mathrm{Tup} \to P.\mathrm{Xsp}$, the $v$-th Hecke operator is
    \[
    (y_v F)(L) := p^{\mathrm{ArV}_P(v)} \sum^{\mathrm{fin}}_{L'' : \mathrm{IsEdge}(p, n'(v), r_{\mathrm{P}}, (L'', L(v)))} F(L[v \mapsto L'']).
    \]
- A *level datum* over $P$ consists of a group $\Gamma_{\mathrm{lv}}$, actions $\Gamma_{\mathrm{lv}} \to \mathrm{GL}_{m_{\mathrm{P}}+1}(Q_{q,v})$, and a character $\chi_{\mathrm{lv}} : \Gamma_{\mathrm{lv}} \to O^\times$. It defines the $O$-submodule of equivariant integral forms $M \subseteq (P.\mathrm{Tup} \to P.\mathrm{Xsp})$ (via `funMod P.HtupW`): $F \in M$ if and only if $F(L) \in P.\mathrm{HtupW}(L)$ for every lattice tuple $L \in P.\mathrm{Tup}$, $F(L) = 0$ for every non-lattice tuple $L \in P.\mathrm{Tup}$, and $F(\gamma \cdot L) = \chi_{\mathrm{lv}}(\gamma)\,(\gamma \cdot F(L))$ for all $\gamma \in \Gamma_{\mathrm{lv}}$ and $L \in P.\mathrm{Tup}$, where $\gamma \cdot L$ is the componentwise matrix-vector action (`Level.smul`) and $\gamma \cdot F(L)$ denotes the determinant-twisted substitution action `P.natAct`.
- A *local automorphic datum* $\mathcal{G} \in \mathrm{GAtP}(p)$ packages a DVR $O_{\mathcal{G}}$ and an $O_{\mathcal{G}}$-algebra field $K_{f,\mathcal{G}}$ (which is a fraction field of $O_{\mathcal{G}}$ whenever $P_{\mathcal{G}}.n_V > 0$, via `HidaSetting`), a places datum $P_{\mathcal{G}} \in \mathrm{Places}(p, O_{\mathcal{G}}, K_{f,\mathcal{G}})$, a finite component type $\mathrm{comp}_{\mathcal{G}}$ with a level datum $\mathrm{lev}_{\mathcal{G}}(i)$ for each $i \in \mathrm{comp}_{\mathcal{G}}$, and an integer $e_{\mathcal{G}} \in \mathbb{N}$. Its ambient function space is $\mathrm{Fn}(\mathcal{G}) := \mathrm{comp}_{\mathcal{G}} \to P_{\mathcal{G}}.\mathrm{Tup} \to P_{\mathcal{G}}.\mathrm{Xsp}$, its integral lattice is $\mathcal{G}.\mathrm{M} := \prod_i (\mathrm{lev}_{\mathcal{G}}(i)).M \subseteq \mathrm{Fn}(\mathcal{G})$, and its componentwise Hecke operator is $(\mathcal{G}.y_v F)(i) := y_v(F(i))$.
- Given $\mathcal{G} \in \mathrm{GAtP}(p)$, a *filling* $\mathrm{Fl} \in \mathrm{Fills}(\mathcal{G})$ supplies global parameters $c, t_{\mathrm{Fl}}, m_{\mathrm{Fl}} \in \mathbb{N}$, together with, for each $v \in \mathrm{Fin}\,P_{\mathcal{G}}.n_V$: a subset $\mathrm{TT}(v) \subseteq \mathrm{Fin}\,n'(v)$, weight functions $a(v), b(v) : \mathrm{Fin}\,n'(v) \to \mathbb{Z}$ such that when $s_v \in \mathrm{TT}(v)$ one has $\lambda_0(v, s_v, 0) = a(v, s_v)$, $\lambda_0(v, s_v, m_{\mathrm{P}}) = -b(v, s_v)$, and $|\lambda_0(v, s_v, i)| \le c$ for all interior indices $0 < i < m_{\mathrm{P}}$, while when $s_v \notin \mathrm{TT}(v)$ one has $|\lambda_0(v, s_v, i)| \le c$ for all indices $i \in \mathrm{Fin}(m_{\mathrm{P}}+1)$, and lifted weight parameters $w_{\mathrm{Fl}}(v, j, s_v) \in \mathbb{Z}$ satisfying $w_{\mathrm{Fl}}(v, 1, s_v) \ge \max(c, -\lambda_0(v, s_v, m_{\mathrm{P}}))$, monotonicity $w_{\mathrm{Fl}}(v, j, s_v) \le w_{\mathrm{Fl}}(v, j+1, s_v)$ for $j \ge 1$, and dominance of the lifted weights
  \[
  \operatorname{liftWt}(t_{\mathrm{Fl}}, m_{\mathrm{P}}, \lambda, w, j)(i) := \begin{cases} \lambda(i) & i < m_{\mathrm{P}} + 1, \\ -w\!\bigl(\lfloor (i - (m_{\mathrm{P}}+1))/(t_{\mathrm{Fl}}+1) \rfloor + 1\bigr) & i \ge m_{\mathrm{P}} + 1. \end{cases}
  \]
  This defines shifted places data $\mathrm{Fl}.\mathrm{Pj}(j)$ with $\mathrm{Fl}.\mathrm{Pj}(0) = P_{\mathcal{G}}$ and $\mathrm{Fl}.\mathrm{Pj}(j)$ of rank parameter $m_{\mathrm{P}} + j(t_{\mathrm{Fl}}+1)$ for $j \ge 1$.
- A *levels datum* $\mathrm{Lv} \in \mathrm{Levels}(\mathrm{Fl})$ extends $\mathcal{G}$ to finite component types and level data at every $j \ge 1$, defining function spaces $\mathrm{Lv}.\mathrm{Fm}(j)$ (with $\mathrm{Lv}.\mathrm{Fm}(0) = \mathrm{Fn}(\mathcal{G})$) and integral lattices $\mathrm{Lv}.\mathrm{Int}(j) \subseteq \mathrm{Lv}.\mathrm{Fm}(j)$.
- A *chain* $\mathrm{Ch} \in \mathrm{Chain}(\mathrm{Lv})$ supplies $K_{f,\mathcal{G}}$-linear maps $K_z(j) : \mathrm{Lv}.\mathrm{Fm}(j) \to \mathrm{Lv}.\mathrm{Fm}(j+1)$, whose composition $\mathrm{Ch}.\mathrm{chainK}(j) : \mathrm{Lv}.\mathrm{Fm}(0) \to \mathrm{Lv}.\mathrm{Fm}(j)$ is the identity for $j = 0$ and $K_z(j-1) \circ \mathrm{Ch}.\mathrm{chainK}(j-1)$ for $j \ge 1$.
- A *tie datum* $h_T \in \mathrm{GatTies}(\mathcal{D})$ relates each local datum $\mathcal{G} = \mathcal{D}.\mathrm{gat}(u, w, \mathfrak{h}_G)$ to $\mathcal{D}$: $P_{\mathcal{G}}.m_{\mathrm{P}} + 1 = k_{\mathrm{rk}}$; for any prime ideal $\mathfrak{P} \subset \mathcal{O}_{E_H}$ over $(\mathrm{resChar}(w))$ and arithmetic Frobenius $\sigma$ at $\mathfrak{P}$, $P_{\mathcal{G}}.n'(v) = \operatorname{ord}((\operatorname{gal}_E(\sigma))_2)$; there is a bijection $\mathrm{gat\_pos} : \bigl(\bigsqcup_{v \in \mathrm{Fin}\,P_{\mathcal{G}}.n_V} \mathrm{Fin}\,P_{\mathcal{G}}.n'(v)\bigr) \xrightarrow{\sim} \mathrm{Tau}$ compatible with Frobenius stepping modulo $\mathrm{cc}_{\mathcal{R}}$ and matching the weight functions $\lambda_0(v, s_v, i)$ with those of $(\mathcal{D}.\mathrm{fm}(u)).\mathrm{lam}(0, \mathrm{gat\_pos}(v, s_v))$.

---

## Section 1. Global Constants, Scale Parameters, and Band Radii

<!-- lean: Formalism.MainNotions.G.Consts -->
**Definition 1 (Package of global constants).** A *constants package* $K$ is a 15-tuple of real numbers:
\[
K = (K_{\mathrm{La}}, K_\rho, K_{\mathrm{kII}}, K_{\mathrm{tII}}, K_{\mathrm{DII}}, K_{\mathrm{szII}}, K'_{\mathrm{kII}}, K_{\mathrm{DI}}, K_{\kappa,1}, K_{\kappa,2}, K_{\mathrm{kI}}, K_{\mathrm{dl1}}, K_{\mathrm{dl2}}, K_{\mathrm{Pr1}}, K_{\mathrm{CN}}) \in \mathbb{R}^{15}.
\]
(These correspond in Lean to the fields `La`, `rho`, `kII`, `tII`, `DII`, `szII`, `kII'`, `DI`, `kappaThresholdOne`, `kappaThresholdTwo`, `kI`, `dl1`, `dl2`, `Pr1`, and `CN`.)

<!-- lean: Formalism.MainNotions.G.Consts.Nonneg -->
**Definition 2 (Nonnegativity of constants).** A constants package $K$ is *nonnegative* if all 15 of its real coordinates are $\ge 0$.

<!-- lean: Formalism.MainNotions.G.HH -->
**Definition 3 (Ambient finite abelian group).** Given a global datum $\mathcal{D}$, define $\mathcal{H}(\mathcal{D}) := \mathcal{A}_{\mathcal{R}}$, the underlying finite additive abelian group of the rank tuple $\mathcal{R} = \mathcal{D}.\mathrm{R}$.

<!-- lean: Formalism.MainNotions.G.hG -->
**Definition 4 (Orbit-growth exponent).** For a scale $\mathfrak{S}$, define
\[
h_G(\mathfrak{S}) := 2 + 8\varepsilon \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.KG -->
**Definition 5 (Concentration threshold).** For a scale $\mathfrak{S}$, define
\[
K_G(\mathfrak{S}) := \left\lceil \frac{8(h_G(\mathfrak{S}) + 2)}{\varepsilon} \right\rceil_+ \in \mathbb{N}.
\]

<!-- lean: Formalism.MainNotions.G.rG -->
**Definition 6 (Tile-run parameter).** For a scale $\mathfrak{S}$, define
\[
r_G(\mathfrak{S}) := K_G(\mathfrak{S}) + 1 \in \mathbb{N}.
\]

<!-- lean: Formalism.MainNotions.G.N1 -->
**Definition 7 (Window-count bound).** For a scale $\mathfrak{S}$, define
\[
N_1(\mathfrak{S}) := N_{\mathrm{win}}\!\bigl(r_G(\mathfrak{S}),\, \delta_1(\mathfrak{S}),\, h_G(\mathfrak{S}),\, x\bigr) \in \mathbb{N}.
\]

<!-- lean: Formalism.MainNotions.G.Gp -->
**Definition 8 (Good-orbit gap parameter).** For a scale $\mathfrak{S}$, define
\[
G_p(\mathfrak{S}) := g'_G\!\bigl(r_G(\mathfrak{S}),\, \delta_1(\mathfrak{S}),\, h_G(\mathfrak{S}),\, x\bigr) \in \mathbb{N}.
\]

<!-- lean: Formalism.MainNotions.G.cG -->
**Definition 9 (Global cloud constant).** For a global datum $\mathcal{D}$ and size datum $\mathcal{L}$ over $\mathcal{D}$, define
\[
c_G(\mathcal{L}) := 4 S_{\mathcal{L}} \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.Nm -->
**Definition 10 (Top rank dimension).** For a global datum $\mathcal{D}$, define
\[
N_m(\mathcal{D}) := (N_{\mathrm{rk}}(m_{\mathrm{rk}}))_{\mathbb{R}} = \bigl(k_{\mathrm{rk}} + m_{\mathrm{rk}}(t_{\mathrm{rk}} + 1)\bigr)_{\mathbb{R}} \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.L1 -->
**Definition 11 (Local logarithmic scale).** For a global datum $\mathcal{D}$, scale $\mathfrak{S}$, and natural number $p \in \mathbb{N}$, define
\[
L_1(\mathcal{D}, \mathfrak{S}, p) := \left\lceil \log_p\!\bigl((k_{\mathrm{rk}} \cdot x^{A_{\mathrm{sc}}})^4\bigr) \right\rceil_+ \in \mathbb{N}.
\]
(Here $A_{\mathrm{sc}} = 26$; if $p \in \{0, 1\}$, then $\log_p(\cdot) = 0$ by convention, so $L_1(\mathcal{D}, \mathfrak{S}, p) = 0$.)

<!-- lean: Formalism.MainNotions.G.L2 -->
**Definition 12 (Uniform logarithmic scale over inert primes).** For a global datum $\mathcal{D}$ and scale $\mathfrak{S}$, define
\[
L_2(\mathcal{D}, \mathfrak{S}) := 2 \cdot \sup\!\bigl\{ \ell \in \mathbb{N} : \exists\, p \in \mathbb{N},\; p \text{ prime},\; \operatorname{cls}_H(p) = \mathrm{inertClass},\; \ell = L_1(\mathcal{D}, \mathfrak{S}, p) \bigr\} \in \mathbb{N}.
\]
(As noted in the background, `sSup` on $\mathbb{N}$ returns $0$ if the set is empty or unbounded above; otherwise it returns its maximum element.)

<!-- lean: Formalism.MainNotions.G.Nstar -->
**Definition 13 (Effective top-place count).** For a global datum $\mathcal{D}$ and scale $\mathfrak{S}$, define
\[
N_*(\mathcal{D}, \mathfrak{S}) := 2 n_{\mathrm{rk}} \delta_1(\mathfrak{S}) \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.La -->
**Definition 14 (Logarithmic factor).** For a constants package $K$ and scale $\mathfrak{S}$, define
\[
\Lambda_a(K, \mathfrak{S}) := K_{\mathrm{La}} \cdot N_1(\mathfrak{S})^2 \cdot \log(a_{\mathfrak{S}}) \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.rho -->
**Definition 15 (Primary band radius).** For a global datum $\mathcal{D}$, constants package $K$, and scale $\mathfrak{S}$, define
\[
\rho(\mathcal{D}, K, \mathfrak{S}) := \frac{4 N_*(\mathcal{D}, \mathfrak{S}) x^\varepsilon \Lambda_a(K, \mathfrak{S})}{k_{\mathrm{rk}}} + \frac{K_\rho N_1(\mathfrak{S}) \Lambda_a(K, \mathfrak{S})}{k_{\mathrm{rk}}} \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.rhoB -->
**Definition 16 (Relaxed band radius).** For a global datum $\mathcal{D}$, constants package $K$, and scale $\mathfrak{S}$, define
\[
\rho_B(\mathcal{D}, K, \mathfrak{S}) := \frac{4 N_*(\mathcal{D}, \mathfrak{S}) x^\varepsilon \Lambda_a(K, \mathfrak{S})}{k_{\mathrm{rk}}} + \frac{K_\rho K_{\mathrm{CN}} \log(x) \Lambda_a(K, \mathfrak{S})}{k_{\mathrm{rk}}} \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.CbLarge -->
**Definition 17 (Logarithmic bound on window count).** For a constants package $K$ and scale $\mathfrak{S}$, define the predicate $\operatorname{CbLarge}(K, \mathfrak{S})$ by
\[
N_1(\mathfrak{S}) \le K_{\mathrm{CN}} \log(x).
\]

<!-- lean: Formalism.MainNotions.G.rho_le_rhoB -->
**Theorem 18 (Comparison of band radii).** Let $\mathcal{D}$ be a global datum, $K$ a constants package, and $\mathfrak{S}$ a scale. If $0 \le K_\rho$, $0 \le \Lambda_a(K, \mathfrak{S})$, and $\operatorname{CbLarge}(K, \mathfrak{S})$ holds, then
\[
\rho(\mathcal{D}, K, \mathfrak{S}) \le \rho_B(\mathcal{D}, K, \mathfrak{S}).
\]

*Proof.* Since $K_\rho \ge 0$, multiplying the inequality $N_1(\mathfrak{S}) \le K_{\mathrm{CN}} \log(x)$ on the left by $K_\rho$ yields $K_\rho N_1(\mathfrak{S}) \le K_\rho K_{\mathrm{CN}} \log(x)$. Since $\Lambda_a(K, \mathfrak{S}) \ge 0$, multiplying on the right by $\Lambda_a(K, \mathfrak{S})$ gives
\[
K_\rho N_1(\mathfrak{S}) \Lambda_a(K, \mathfrak{S}) \le K_\rho K_{\mathrm{CN}} \log(x) \Lambda_a(K, \mathfrak{S}).
\]
Since $k_{\mathrm{rk}} \in \mathbb{N}$ satisfies $k_{\mathrm{rk}} \ge 0$, dividing both sides by $k_{\mathrm{rk}}$ preserves the inequality (including in the degenerate case $k_{\mathrm{rk}} = 0$, where division by $0$ gives $0 \le 0$ in $\mathbb{R}$, though $k_{\mathrm{rk}} \ge 5$ by the rank axioms). Adding the common term $4 N_*(\mathcal{D}, \mathfrak{S}) x^\varepsilon \Lambda_a(K, \mathfrak{S}) / k_{\mathrm{rk}}$ to both sides yields $\rho(\mathcal{D}, K, \mathfrak{S}) \le \rho_B(\mathcal{D}, K, \mathfrak{S})$. $\square$

<!-- lean: Formalism.MainNotions.G.InBand0 -->
**Definition 19 (Primary prime-power band).** For a global datum $\mathcal{D}$, constants package $K$, scale $\mathfrak{S}$, and $p \in \mathbb{N}$, define $\operatorname{InBand}_0(\mathcal{D}, K, \mathfrak{S}, p)$ to mean
\[
p_0(\mathfrak{S}, k_{\mathrm{rk}}) \le p < X'_{\mathfrak{S}} \quad\text{and}\quad \exists\, d_{\mathrm{pow}} \in \mathbb{N},\; 1 \le d_{\mathrm{pow}} \;\wedge\; X'_{\mathfrak{S}}\bigl(1 - \rho(\mathcal{D}, K, \mathfrak{S})\bigr) \le p^{d_{\mathrm{pow}}} \le X'_{\mathfrak{S}}\bigl(1 + \rho(\mathcal{D}, K, \mathfrak{S})\bigr).
\]

<!-- lean: Formalism.MainNotions.G.InBand -->
**Definition 20 (Relaxed prime-power band).** For a global datum $\mathcal{D}$, constants package $K$, scale $\mathfrak{S}$, and $p \in \mathbb{N}$, define $\operatorname{InBand}(\mathcal{D}, K, \mathfrak{S}, p)$ to mean
\[
p_0(\mathfrak{S}, k_{\mathrm{rk}}) \le p < X'_{\mathfrak{S}} \quad\text{and}\quad \exists\, d_{\mathrm{pow}} \in \mathbb{N},\; 1 \le d_{\mathrm{pow}} \;\wedge\; X'_{\mathfrak{S}}\bigl(1 - \rho_B(\mathcal{D}, K, \mathfrak{S})\bigr) \le p^{d_{\mathrm{pow}}} \le X'_{\mathfrak{S}}\bigl(1 + \rho_B(\mathcal{D}, K, \mathfrak{S})\bigr).
\]

<!-- lean: Formalism.MainNotions.G.Qp -->
**Definition 21 (Gap prime power).** For a scale $\mathfrak{S}$ and $p \in \mathbb{N}$, define
\[
Q_p(\mathfrak{S}, p) := p^{G_p(\mathfrak{S})} \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.gam -->
**Definition 22 (Geometric series factor).** For $p \in \mathbb{N}$, define
\[
\gamma_{\mathrm{ser}}(p) := \frac{p}{p^2 - 1} \in \mathbb{R}.
\]
(Note that $\gamma_{\mathrm{ser}}(p) = \sum_{e \ge 1,\; \mathrm{Odd}(e)} p^{-e}$ for $p \ge 2$, and $\gamma_{\mathrm{ser}}(1) = 0$ by division by zero.)

<!-- lean: Formalism.MainNotions.G.c0num -->
**Definition 23 (Combined base-shift constant).** For a global datum $\mathcal{D}$ and size datum $\mathcal{L}$ over $\mathcal{D}$, define
\[
c_{0,\mathrm{num}}(\mathcal{L}) := 2 b'_{\mathfrak{S}} + 2 c_G(\mathcal{L}) \in \mathbb{R}.
\]

---

## Section 2. Frobenius Elements, Prime Classes, Places, and Orbit Decomposition

<!-- lean: Formalism.MainNotions.G.frobSet -->
**Definition 24 (Frobenius set).** For a global datum $\mathcal{D}$ and $p \in \mathbb{N}$, define the subset $\operatorname{frobSet}(\mathcal{D}, p) \subseteq \Gamma_{\mathcal{R}}$ by
\[
\operatorname{frobSet}(\mathcal{D}, p) := \bigl\{ g \in \Gamma_{\mathcal{R}} : \exists\, \mathfrak{P} \subset \mathcal{O}_{E_H},\; \mathfrak{P} \text{ prime},\; \mathfrak{P} \text{ lies over } (p) \subset \mathbb{Z},\; \exists\, \sigma \in \operatorname{Aut}_\mathbb{Q}(E_H),\; \operatorname{IsArithFrobAt}_{\mathbb{Z}}(\sigma, \mathfrak{P}) \;\wedge\; \operatorname{gal}_E(\sigma) = g \bigr\}.
\]
(Note that $p$ is not assumed prime in this definition; if no such $\mathfrak{P}$ and $\sigma$ exist, the set is empty.)

<!-- lean: Formalism.MainNotions.G.hP -->
**Definition 25 (Chosen Frobenius step).** For a global datum $\mathcal{D}$ and $p \in \mathbb{N}$, let $g_p := \epsilon_{\mathrm{ch}} g.\, g \in \operatorname{frobSet}(\mathcal{D}, p) \in \Gamma_{\mathcal{R}}$ be obtained via Hilbert's choice operator (which is well-defined because $\Gamma_{\mathcal{R}}$ is a group and hence nonempty). Define
\[
h_P(\mathcal{D}, p) := \iota_{\mathcal{R}}^{-1}\bigl((g_p)_2\bigr) \in \mathcal{H}(\mathcal{D}),
\]
where $(g_p)_2 \in \mathrm{MA}_{\mathcal{R}}$ is the second coordinate of $g_p$.

<!-- lean: Formalism.MainNotions.G.IsResidueClassZero -->
**Definition 26 (Residue class zero / inert class).** For a global datum $\mathcal{D}$ and $p \in \mathbb{N}$, define the predicate $\operatorname{IsResidueClassZero}(\mathcal{D}, p)$ as
\[
\operatorname{cls}_H(p) = \mathrm{inertClass}.
\]

<!-- lean: Formalism.MainNotions.G.IsSg -->
**Definition 27 (Signal class).** For a global datum $\mathcal{D}$ and $p \in \mathbb{N}$, define the predicate $\operatorname{IsSg}(\mathcal{D}, p)$ as
\[
\operatorname{cls}_H(p) = \mathrm{signal}.
\]

<!-- lean: Formalism.MainNotions.G.HEv -->
**Definition 28 (Even Frobenius-step order).** For a global datum $\mathcal{D}$ and $p \in \mathbb{N}$, define $\operatorname{HEv}(\mathcal{D}, p)$ to mean
\[
\operatorname{Even}\!\bigl(\operatorname{ord}_+(h_P(\mathcal{D}, p))\bigr).
\]

<!-- lean: Formalism.MainNotions.G.IsCs -->
**Definition 29 (Nontrivial odd-order inert class).** For a global datum $\mathcal{D}$ and $p \in \mathbb{N}$, define $\operatorname{IsCs}(\mathcal{D}, p)$ to mean
\[
\operatorname{IsResidueClassZero}(\mathcal{D}, p) \;\wedge\; \operatorname{Odd}\!\bigl(\operatorname{ord}_+(h_P(\mathcal{D}, p))\bigr) \;\wedge\; h_P(\mathcal{D}, p) \ne 0.
\]

<!-- lean: Formalism.MainNotions.G.HEv.ne_zero -->
**Lemma 30 (Even order implies nonzero step).** Let $\mathcal{D}$ be a global datum and $p \in \mathbb{N}$. If $\operatorname{HEv}(\mathcal{D}, p)$, then $h_P(\mathcal{D}, p) \ne 0$.

*Proof.* Suppose for contradiction that $h_P(\mathcal{D}, p) = 0$. Then $\operatorname{ord}_+(h_P(\mathcal{D}, p)) = \operatorname{ord}_+(0) = 1$, contradicting the assumption that $\operatorname{ord}_+(h_P(\mathcal{D}, p))$ is even. $\square$

<!-- lean: Formalism.MainNotions.G.HEv.not_isCs -->
**Lemma 31 (Mutual exclusivity of even and nontrivial odd classes).** Let $\mathcal{D}$ be a global datum and $p \in \mathbb{N}$. If $\operatorname{HEv}(\mathcal{D}, p)$, then $\neg \operatorname{IsCs}(\mathcal{D}, p)$.

*Proof.* If $\operatorname{IsCs}(\mathcal{D}, p)$ held, then $\operatorname{ord}_+(h_P(\mathcal{D}, p))$ would be odd, contradicting the assumption that it is even. $\square$

<!-- lean: Formalism.MainNotions.G.class_zero_trichotomy -->
**Theorem 32 (Trichotomy for residue class zero).** Let $\mathcal{D}$ be a global datum and $p \in \mathbb{N}$. If $\operatorname{IsResidueClassZero}(\mathcal{D}, p)$, then at least one of the following holds:
\[
\operatorname{HEv}(\mathcal{D}, p), \qquad h_P(\mathcal{D}, p) = 0, \qquad\text{or}\qquad \operatorname{IsCs}(\mathcal{D}, p).
\]
(Moreover, these three cases are pairwise disjoint by Lemmas 30 and 31 and Definition 29.)

*Proof.* We perform a case split on the parity of $\operatorname{ord}_+(h_P(\mathcal{D}, p))$. If it is even, then $\operatorname{HEv}(\mathcal{D}, p)$ holds. Otherwise it is odd. We then split on whether $h_P(\mathcal{D}, p) = 0$: if so, the second alternative holds; if not, then combining the hypothesis $\operatorname{IsResidueClassZero}(\mathcal{D}, p)$ with oddness of the order and $h_P(\mathcal{D}, p) \ne 0$ gives $\operatorname{IsCs}(\mathcal{D}, p)$. $\square$

<!-- lean: Formalism.MainNotions.G.IsCs.three_le -->
**Lemma 33 (Lower bound on the odd nontrivial order).** Let $\mathcal{D}$ be a global datum and $p \in \mathbb{N}$. If $\operatorname{IsCs}(\mathcal{D}, p)$, then
\[
3 \le \operatorname{ord}_+(h_P(\mathcal{D}, p)).
\]

*Proof.* By assumption, $\operatorname{ord}_+(h_P(\mathcal{D}, p))$ is odd and $h_P(\mathcal{D}, p) \ne 0$. Write $\operatorname{ord}_+(h_P(\mathcal{D}, p)) = 2 q_1 + 1$ for some $q_1 \in \mathbb{N}$. If $q_1 = 0$, then $\operatorname{ord}_+(h_P(\mathcal{D}, p)) = 1$, which implies $h_P(\mathcal{D}, p) = 1 \cdot h_P(\mathcal{D}, p) = 0$ by the defining property of additive order, contradicting $h_P(\mathcal{D}, p) \ne 0$. Hence $q_1 \ge 1$, so $\operatorname{ord}_+(h_P(\mathcal{D}, p)) = 2 q_1 + 1 \ge 3$. $\square$

<!-- lean: Formalism.MainNotions.G.partner -->
**Definition 34 (Shifted partner place).** For a global datum $\mathcal{D}$, $p \in \mathbb{N}$, $t \in \mathcal{H}(\mathcal{D})$, and step count $e \in \mathbb{N}$, define
\[
\operatorname{partner}(\mathcal{D}, p, t, e) := \bigl(\mathbf{1}_{\mathrm{Bool}}[\operatorname{IsSg}(\mathcal{D}, p) \wedge \operatorname{Odd}(e)],\; t + e \cdot h_P(\mathcal{D}, p)\bigr) \in \{\mathrm{false}, \mathrm{true}\} \times \mathcal{H}(\mathcal{D}),
\]
where $\mathbf{1}_{\mathrm{Bool}}[\cdot]$ returns $\mathrm{true}$ if the condition holds and $\mathrm{false}$ otherwise.

<!-- lean: Formalism.MainNotions.G.IsTopPl -->
**Definition 35 (Top place indicator).** For a global datum $\mathcal{D}$ and $\zeta = (\beta, t) \in \{\mathrm{false}, \mathrm{true}\} \times \mathcal{H}(\mathcal{D})$, define $\operatorname{IsTopPl}(\mathcal{D}, \zeta)$ by
\[
\beta = \mathrm{false} \;\wedge\; t \in T_{\mathrm{top}}.
\]

<!-- lean: Formalism.MainNotions.G.IsThickPl -->
**Definition 36 (Thick place indicator).** For a global datum $\mathcal{D}$ and $\zeta = (\beta, t) \in \{\mathrm{false}, \mathrm{true}\} \times \mathcal{H}(\mathcal{D})$, define $\operatorname{IsThickPl}(\mathcal{D}, \zeta)$ by
\[
\beta = \mathrm{true} \;\wedge\; t \in \{ \operatorname{dig}(q) + u_0 : q \in T_2 \}.
\]

<!-- lean: Formalism.MainNotions.G.IsThinPl -->
**Definition 37 (Thin place indicator).** For a global datum $\mathcal{D}$ and $\zeta \in \{\mathrm{false}, \mathrm{true}\} \times \mathcal{H}(\mathcal{D})$, define $\operatorname{IsThinPl}(\mathcal{D}, \zeta)$ by
\[
\neg \operatorname{IsTopPl}(\mathcal{D}, \zeta) \;\wedge\; \neg \operatorname{IsThickPl}(\mathcal{D}, \zeta).
\]

<!-- lean: Formalism.MainNotions.G.Inst -->
**Definition 38 (Combinatorial instance data).** Given a global datum $\mathcal{D}$ and a size datum $\mathcal{L}$ over $\mathcal{D}$ with scale $\mathfrak{S} = \mathcal{L}.\mathrm{sc}$, an *instance* $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$ consists of:
1. a basepoint selector $\mathrm{bs} : \mathcal{H}(\mathcal{D}) \times \mathcal{H}(\mathcal{D}) \to \mathcal{H}(\mathcal{D})$ such that for all $h, t \in \mathcal{H}(\mathcal{D})$:
   - there exists $i \in \mathbb{N}$ with $\mathrm{bs}(h, t) + i \cdot h = t$ (orbit membership), and
   - $\mathrm{bs}(h, t + h) = \mathrm{bs}(h, t)$ (step invariance);
2. an offset function $\mathrm{off} : \mathbb{N} \times (\{\mathrm{false}, \mathrm{true}\} \times \mathcal{H}(\mathcal{D})) \to \mathbb{R}$ satisfying, for all $j \in \mathbb{N}$ and $\zeta \in \{\mathrm{false}, \mathrm{true}\} \times \mathcal{H}(\mathcal{D})$:
   - if $\operatorname{IsTopPl}(\mathcal{D}, \zeta)$, then $b'_{\mathfrak{S}} / x \le \mathrm{off}(j, \zeta) \le b'_{\mathfrak{S}} / x + \eta_{\mathcal{L}}$;
   - if $\operatorname{IsThinPl}(\mathcal{D}, \zeta)$, then $w''_{\mathfrak{S}}(n_{\mathrm{rk}}) \le \mathrm{off}(j, \zeta) \le w''_{\mathfrak{S}}(n_{\mathrm{rk}}) + \eta_{\mathcal{L}}$;
   - if $\operatorname{IsThickPl}(\mathcal{D}, \zeta)$, then $b_{\mathfrak{S}} \le \mathrm{off}(j, \zeta) \le b_{\mathfrak{S}} + \eta_{\mathcal{L}} + 1$;
3. a Type-I local density function $\kappa_{\mathrm{I}}(p, n', \mathcal{T}, \alpha_{\mathrm{loc}}, \beta_{\mathrm{loc}}) \in \mathbb{R}$, defined for all $p, n' \in \mathbb{N}$, $\mathcal{T} \subseteq \mathrm{Fin}\,n'$, and $\alpha_{\mathrm{loc}}, \beta_{\mathrm{loc}} : \mathrm{Fin}\,n' \to \mathbb{Z}$ (with no additional axioms imposed in `Inst`);
4. an auxiliary exponent function $\mathrm{ep} : \mathbb{N} \to \mathbb{N}$ (with no additional axioms imposed in `Inst`).

In what follows, we fix an implicit global datum $\mathcal{D}$ and size datum $\mathcal{L}$ over $\mathcal{D}$ (with scale $\mathfrak{S} = \mathcal{L}.\mathrm{sc}$) wherever they are omitted from the notation.

<!-- lean: Formalism.MainNotions.G.fill -->
**Definition 39 (Filled place value).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, $b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, $j \in \mathbb{N}$, and $\zeta = (\beta, t) \in \{\mathrm{false}, \mathrm{true}\} \times \mathcal{H}(\mathcal{D})$, define
\[
\operatorname{fill}(\mathcal{X}, b, j, \zeta) := \bigl(\text{if } \operatorname{IsTopPl}(\mathcal{D}, \zeta) \text{ then } (b(t))_{\mathbb{R}} \text{ else } 0\bigr) + \mathcal{X}.\mathrm{off}(j, \zeta) \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.kaJ -->
**Definition 40 (Lift shift constant).** For a global datum $\mathcal{D}$ and $j \in \mathbb{N}$, define
\[
\kappa_J(\mathcal{D}, j) := \frac{k_{\mathrm{rk}} + (2j - 1)(t_{\mathrm{rk}} + 1)}{2} \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.fillG -->
**Definition 41 (Shifted filled place value).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, $b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, $j \in \mathbb{N}$, and $\zeta \in \{\mathrm{false}, \mathrm{true}\} \times \mathcal{H}(\mathcal{D})$, define
\[
\operatorname{fill}_G(\mathcal{X}, b, j, \zeta) := \operatorname{fill}(\mathcal{X}, b, j, \zeta) - \kappa_J(\mathcal{D}, j) \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.stepP -->
**Definition 42 (Orbit generator step).** For a global datum $\mathcal{D}$ and $p \in \mathbb{N}$, define
\[
\operatorname{step}_P(\mathcal{D}, p) := \begin{cases} 2 \cdot h_P(\mathcal{D}, p) & \text{if } \operatorname{IsSg}(\mathcal{D}, p), \\ h_P(\mathcal{D}, p) & \text{otherwise}, \end{cases} \quad \in \mathcal{H}(\mathcal{D}).
\]

<!-- lean: Formalism.MainNotions.G.nP -->
**Definition 43 (Orbit length parameter).** For a global datum $\mathcal{D}$ and $p \in \mathbb{N}$, define
\[
n_P(\mathcal{D}, p) := \begin{cases} 2 \cdot \operatorname{ord}_+(2 \cdot h_P(\mathcal{D}, p)) & \text{if } \operatorname{IsSg}(\mathcal{D}, p), \\ \operatorname{ord}_+(h_P(\mathcal{D}, p)) & \text{otherwise}, \end{cases} \quad \in \mathbb{N}.
\]

<!-- lean: Formalism.MainNotions.G.reps -->
**Definition 44 (Orbit representatives).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$ and $p \in \mathbb{N}$, define the finite set of orbit representatives
\[
\operatorname{reps}(\mathcal{X}, p) := \bigl\{ \mathcal{X}.\mathrm{bs}(\operatorname{step}_P(\mathcal{D}, p), t) : t \in \mathcal{H}(\mathcal{D}) \bigr\} \subseteq \mathcal{H}(\mathcal{D}).
\]

<!-- lean: Formalism.MainNotions.G.topsOn -->
**Definition 45 (Top places in an orbit).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, $p \in \mathbb{N}$, and $t_0 \in \mathcal{H}(\mathcal{D})$, define
\[
\operatorname{topsOn}(\mathcal{X}, p, t_0) := \bigl\{ t \in T_{\mathrm{top}} : \mathcal{X}.\mathrm{bs}(\operatorname{step}_P(\mathcal{D}, p), t) = t_0 \bigr\} \subseteq \mathcal{H}(\mathcal{D}).
\]

<!-- lean: Formalism.MainNotions.G.Nv -->
**Definition 46 (Number of top places in an orbit).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, $p \in \mathbb{N}$, and $t_0 \in \mathcal{H}(\mathcal{D})$, define
\[
N_v(\mathcal{X}, p, t_0) := \operatorname{card}\!\bigl(\operatorname{topsOn}(\mathcal{X}, p, t_0)\bigr) \in \mathbb{N}.
\]

<!-- lean: Formalism.MainNotions.G.topsPos -->
**Definition 47 (Top positions along an orbit).** For a global datum $\mathcal{D}$, $p \in \mathbb{N}$, and $t_0 \in \mathcal{H}(\mathcal{D})$, define
\[
\operatorname{topsPos}(\mathcal{D}, p, t_0) := \bigl\{ i \in \mathrm{Fin}(\operatorname{ord}_+(h_P(\mathcal{D}, p))) : t_0 + i \cdot h_P(\mathcal{D}, p) \in T_{\mathrm{top}} \bigr\}.
\]

<!-- lean: Formalism.MainNotions.G.wPos -->
**Definition 48 (Weight restriction to an orbit).** For a global datum $\mathcal{D}$, $p \in \mathbb{N}$, $t_0 \in \mathcal{H}(\mathcal{D})$, and $a : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, define $\operatorname{wPos}(\mathcal{D}, p, t_0, a) : \mathrm{Fin}(\operatorname{ord}_+(h_P(\mathcal{D}, p))) \to \mathbb{Z}$ by
\[
\operatorname{wPos}(\mathcal{D}, p, t_0, a)(i) := a\bigl(t_0 + i \cdot h_P(\mathcal{D}, p)\bigr).
\]

<!-- lean: Formalism.MainNotions.G.IsV -->
**Definition 49 (Even-offset orbit position).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, $p \in \mathbb{N}$, and $t \in \mathcal{H}(\mathcal{D})$, define $\operatorname{IsV}(\mathcal{X}, p, t)$ to mean
\[
\exists\, i \in \mathbb{N},\; i < n_P(\mathcal{D}, p) \;\wedge\; \operatorname{Even}(i) \;\wedge\; \mathcal{X}.\mathrm{bs}(\operatorname{step}_P(\mathcal{D}, p), t) + i \cdot h_P(\mathcal{D}, p) = t.
\]

<!-- lean: Formalism.MainNotions.G.Good -->
**Definition 50 (Good orbit predicate).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, $p \in \mathbb{N}$, and $t_0 \in \mathcal{H}(\mathcal{D})$, define $\operatorname{Good}(\mathcal{X}, p, t_0)$ as
\[
\mathrm{IsGoodOrbit}\!\bigl(\operatorname{ord}_+(h_P(\mathcal{D}, p)),\; \operatorname{topsPos}(\mathcal{D}, p, t_0),\; L_2(\mathcal{D}, \mathfrak{S}),\; K_G(\mathfrak{S}),\; r_G(\mathfrak{S}),\; \delta_1(\mathfrak{S}),\; h_G(\mathfrak{S}),\; x\bigr).
\]
(Note that in the formalization, the argument $\mathcal{X}$ is unused; $\operatorname{Good}$ depends only on $\mathcal{D}$, $\mathfrak{S}$, $p$, and $t_0$.)

---

## Section 3. Local Bounds, Global Gain/Loss Functionals, and Served Orbits

<!-- lean: Formalism.MainNotions.G.NplusF -->
**Definition 51 (Upper top-count function).** For a scale $\mathfrak{S}$ and $n' \in \mathbb{N}$, define
\[
N_+(\mathfrak{S}, n') := 40 n' \delta_1(\mathfrak{S}) \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.DIIf -->
**Definition 52 (Type-II depth parameter).** For a constants package $K$, size datum $\mathcal{L}$, and $p, n' \in \mathbb{N}$, define
\[
D_{\mathrm{II}}(K, \mathcal{L}, p, n') := \left\lceil K_{\mathrm{DII}} N_+(\mathfrak{S}, n') \bigl(N_1(\mathfrak{S})^3 + r_G(\mathfrak{S})^5 + k_{\mathrm{rk}}^2\bigr) \log_p(a_{\mathfrak{S}}) + 2 r_G(\mathfrak{S}) n' c_G(\mathcal{L}) + r_G(\mathfrak{S}) N_+(\mathfrak{S}, n') c_{0,\mathrm{num}}(\mathcal{L}) \right\rceil_+ \in \mathbb{N}.
\]

<!-- lean: Formalism.MainNotions.G.DIf -->
**Definition 53 (Type-I depth parameter).** For a constants package $K$, size datum $\mathcal{L}$, and $p, n' \in \mathbb{N}$, define
\[
D_{\mathrm{I}}(K, \mathcal{L}, p, n') := \left\lceil K_{\mathrm{DI}} N_+(\mathfrak{S}, n') \bigl(x^{A_{\mathrm{sc}}/2}\bigr)^2 \bigl(N_1(\mathfrak{S})^5 + k_{\mathrm{rk}}^3\bigr) \log_p(a_{\mathfrak{S}}) \right\rceil_+ \in \mathbb{N}.
\]

<!-- lean: Formalism.MainNotions.G.tIIf -->
**Definition 54 (Type-II loss threshold).** For a constants package $K$, size datum $\mathcal{L}$, and $p, n', M_{\mathrm{top}} \in \mathbb{N}$, define
\[
t_{\mathrm{II}}(K, \mathcal{L}, p, n', M_{\mathrm{top}}) := K_{\mathrm{tII}} r_G(\mathfrak{S}) M_{\mathrm{top}} \left(\frac{\Lambda_a(K, \mathfrak{S}) a_{\mathfrak{S}}}{p k_{\mathrm{rk}}} + a_{\mathfrak{S}} p^{-L_1(\mathcal{D}, \mathfrak{S}, p)} + c_{0,\mathrm{num}}(\mathcal{L}) + k_{\mathrm{rk}} Q_p(\mathfrak{S}, p)\right) + 2 r_G(\mathfrak{S}) n' c_G(\mathcal{L}) \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.kapIIf -->
**Definition 55 (Type-II local density bound).** For a constants package $K$, size datum $\mathcal{L}$, and $M_{\mathrm{top}} \in \mathbb{N}$, define
\[
\kappa_{\mathrm{II}}(K, \mathcal{L}, M_{\mathrm{top}}) := \min\!\bigl(1,\; K_{\mathrm{kII}} M_{\mathrm{top}} r_G(\mathfrak{S})^2 k_{\mathrm{rk}} x^{-A_{\mathrm{sc}}}\bigr) \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.dMinus -->
**Definition 56 (Backward distance to an even top position).** For $n' \in \mathbb{N}$, $\mathcal{T} \subseteq \mathrm{Fin}\,n'$, and $y \in \mathrm{Fin}\,n'$, consider the condition on $d \in \mathbb{N}$:
\[
0 < d \;\wedge\; d \le n' \;\wedge\; \mathrm{posAdd}(y, n' - d) \in \mathcal{T} \;\wedge\; \mathrm{IsTypeV}\bigl(\mathrm{posAdd}(y, n' - d)\bigr).
\]
Define $d_-(\mathcal{T}, y) \in \mathbb{N}$ to be the least $d \in \mathbb{N}$ satisfying this condition if such a $d$ exists, and $0$ otherwise.

<!-- lean: Formalism.MainNotions.G.c6f -->
**Definition 57 (Auxiliary Type-I loss coefficient).** For a constants package $K$, size datum $\mathcal{L}$, and $p, n' \in \mathbb{N}$, define
\[
c_6(K, \mathcal{L}, p, n') := 8\bigl(D_{\mathrm{I}}(K, \mathcal{L}, p, n') + 1\bigr) + K_{\kappa,2} N_+(\mathfrak{S}, n') k_{\mathrm{rk}} \log_p(a_{\mathfrak{S}}) + 4 N_+(\mathfrak{S}, n') c_G(\mathcal{L}) + 2 n' c_G(\mathcal{L}) \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.tIf -->
**Definition 58 (Type-I loss threshold).** For a constants package $K$, size datum $\mathcal{L}$, $p, n' \in \mathbb{N}$, $\mathcal{T} \subseteq \mathrm{Fin}\,n'$, and $\alpha_{\mathrm{loc}}, \beta_{\mathrm{loc}} : \mathrm{Fin}\,n' \to \mathbb{Z}$, define
\[
\begin{aligned}
t_{\mathrm{I}}(K, \mathcal{L}, p, n', \mathcal{T}, \alpha_{\mathrm{loc}}, \beta_{\mathrm{loc}}) &:= \sum_{\substack{y \in \mathcal{T} \\ \neg \mathrm{IsTypeV}(y)}} \begin{cases} 0 & \text{if } d_-(\mathcal{T}, y) = 0, \\ \min\!\bigl(\beta_{\mathrm{loc}}(y),\; \alpha_{\mathrm{loc}}(\mathrm{posAdd}(y, n' - d_-(\mathcal{T}, y))) / p^{d_-(\mathcal{T}, y)}\bigr) & \text{otherwise} \end{cases} \\
&\quad + K_{\kappa,1} \operatorname{card}(\mathcal{T}) N_1(\mathfrak{S}) \left(\frac{a_{\mathfrak{S}}}{p^2} + \frac{\Lambda_a(K, \mathfrak{S}) a_{\mathfrak{S}}}{p k_{\mathrm{rk}}}\right) \\
&\quad + K_{\kappa,2} \operatorname{card}(\mathcal{T}) \bigl(Q_p(\mathfrak{S}, p)\, c_6(K, \mathcal{L}, p, n') + k_{\mathrm{rk}} Q_p(\mathfrak{S}, p) + k_{\mathrm{rk}} \log_p(a_{\mathfrak{S}}) + c_G(\mathcal{L})\bigr) \\
&\quad + 2 n' c_G(\mathcal{L}) \in \mathbb{R},
\end{aligned}
\]
where the integer values $\alpha_{\mathrm{loc}}(\cdot)$ and $\beta_{\mathrm{loc}}(y)$ are cast to $\mathbb{R}$.

<!-- lean: Formalism.MainNotions.G.kapLoc -->
**Definition 59 (Local density functional).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, $p, n' \in \mathbb{N}$, $\mathcal{T} \subseteq \mathrm{Fin}\,n'$, and $\alpha_{\mathrm{loc}}, \beta_{\mathrm{loc}} : \mathrm{Fin}\,n' \to \mathbb{Z}$, define
\[
\kappa_{\mathrm{loc}}(\mathcal{X}, K, p, n', \mathcal{T}, \alpha_{\mathrm{loc}}, \beta_{\mathrm{loc}}) := \begin{cases} \kappa_{\mathrm{II}}(K, \mathcal{L}, \operatorname{card}(\mathcal{T})) & \text{if } p < p_0(\mathfrak{S}, k_{\mathrm{rk}}), \\ \mathcal{X}.\kappa_{\mathrm{I}}(p, n', \mathcal{T}, \alpha_{\mathrm{loc}}, \beta_{\mathrm{loc}}) & \text{if } p_0(\mathfrak{S}, k_{\mathrm{rk}}) \le p. \end{cases}
\]

<!-- lean: Formalism.MainNotions.G.al -->
**Definition 60 (Lower-shifted top weight).** For a size datum $\mathcal{L}$, $a : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, and $h \in \mathcal{H}(\mathcal{D})$, define
\[
\mathfrak{a}(\mathcal{L}, a, h) := (a(h))_{\mathbb{R}} - 2 c_G(\mathcal{L}) \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.capU -->
**Definition 61 (Upper partner cap).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, $b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, $p, j \in \mathbb{N}$, $h \in \mathcal{H}(\mathcal{D})$, and $e \in \mathbb{N}$, define
\[
\operatorname{capU}(\mathcal{X}, b, p, j, h, e) := \operatorname{fill}_G\bigl(\mathcal{X}, b, j, \operatorname{partner}(\mathcal{D}, p, h, e)\bigr) + c_G(\mathcal{L}) \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.IsDist -->
**Definition 62 (Minimal positive step to a top place).** For a global datum $\mathcal{D}$, $p \in \mathbb{N}$, $h, h' \in \mathcal{H}(\mathcal{D})$, and $e \in \mathbb{N}$, define $\operatorname{IsDist}(\mathcal{D}, p, h, h', e)$ to mean:
\[
0 < e \;\wedge\; \operatorname{partner}(\mathcal{D}, p, h, e) = (\mathrm{false}, h') \;\wedge\; \forall\, e' \in \mathbb{N},\; 0 < e' < e \implies \operatorname{partner}(\mathcal{D}, p, h, e') \ne (\mathrm{false}, h').
\]

<!-- lean: Formalism.MainNotions.G.Excl -->
**Definition 63 (Excluded odd step).** For a global datum $\mathcal{D}$, $p \in \mathbb{N}$, $h \in \mathcal{H}(\mathcal{D})$, and $e \in \mathbb{N}$, define $\operatorname{Excl}(\mathcal{D}, p, h, e)$ to mean:
\[
\operatorname{Odd}(e) \;\wedge\; \exists\, h' \in T_{\mathrm{top}},\; h' \ne h \;\wedge\; \operatorname{IsDist}(\mathcal{D}, p, h, h', e).
\]

<!-- lean: Formalism.MainNotions.G.dl -->
**Definition 64 (Orbit defect term).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, $p \in \mathbb{N}$, and $t_0 \in \mathcal{H}(\mathcal{D})$, define
\[
\operatorname{dl}(\mathcal{X}, K, p, t_0) := K_{\mathrm{dl1}} n_P(\mathcal{D}, p) N_m(\mathcal{D})^2 \log_p(2 a_{\mathfrak{S}}) + K_{\mathrm{dl2}} N_v(\mathcal{X}, p, t_0) \bigl(\log_p(2 a_{\mathfrak{S}})\bigr)^2 \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.g0 -->
**Definition 65 (Lower gain functional on an orbit).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, $p, j \in \mathbb{N}$, and $t_0 \in \mathcal{H}(\mathcal{D})$, define
\[
g_0(\mathcal{X}, K, a, b, p, j, t_0) := \left(\sum_{h \in \operatorname{topsOn}(\mathcal{X}, p, t_0)} \sum'_{e \in \mathbb{N}} \mathbf{1}\bigl[\operatorname{Odd}(e) \wedge \neg \operatorname{Excl}(\mathcal{D}, p, h, e)\bigr] \max\!\left(0,\; \frac{\mathfrak{a}(\mathcal{L}, a, h)}{p^e} - \operatorname{capU}(\mathcal{X}, b, p, j, h, e)\right)\right) - \operatorname{dl}(\mathcal{X}, K, p, t_0).
\]
(Here $\mathbf{1}[\cdot] \in \{0, 1\}$ is the indicator function, and the inner infinite sum uses the topological sum convention returning $0$ if not summable.)

<!-- lean: Formalism.MainNotions.G.gU -->
**Definition 66 (Upper gain functional on an orbit).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, $p, j \in \mathbb{N}$, and $t_0 \in \mathcal{H}(\mathcal{D})$, define
\[
g_U(\mathcal{X}, K, a, b, p, j, t_0) := \gamma_{\mathrm{ser}}(p) \sum_{h \in \operatorname{topsOn}(\mathcal{X}, p, t_0)} \mathfrak{a}(\mathcal{L}, a, h) - \sum_{\substack{h \in \operatorname{topsOn}(\mathcal{X}, p, t_0) \\ \neg \operatorname{IsV}(\mathcal{X}, p, h)}} \sum'_{e \in \mathbb{N}} \mathbf{1}[\operatorname{Odd}(e)] \min\!\left(\frac{\mathfrak{a}(\mathcal{L}, a, h)}{p^e},\; \operatorname{capU}(\mathcal{X}, b, p, j, h, e)\right) - \operatorname{dl}(\mathcal{X}, K, p, t_0).
\]

<!-- lean: Formalism.MainNotions.G.Pr -->
**Definition 67 (Price/penalty functional on an orbit).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, $b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, $p, j \in \mathbb{N}$, and $t_0 \in \mathcal{H}(\mathcal{D})$, define
\[
\operatorname{Pr}(\mathcal{X}, K, b, p, j, t_0) := \begin{cases}
\displaystyle\sum_{\substack{h \in \operatorname{topsOn}(\mathcal{X}, p, t_0) \\ \neg \operatorname{IsV}(\mathcal{X}, p, h)}} \bigl(\operatorname{fill}_G(\mathcal{X}, b, j, (\mathrm{false}, h)) - (b(h))_{\mathbb{R}}\bigr) + K_{\mathrm{Pr1}} n_P(\mathcal{D}, p)\bigl(w''_{\mathfrak{S}}(n_{\mathrm{rk}}) + \eta_{\mathcal{L}} + c_G(\mathcal{L}) + N_m(\mathcal{D})\bigr) & \text{if } p_0(\mathfrak{S}, k_{\mathrm{rk}}) \le p, \\[10pt]
r_G(\mathfrak{S})\Bigl(N_v(\mathcal{X}, p, t_0)\bigl(2 b'_{\mathfrak{S}} + c_G(\mathcal{L})\bigr) + n_P(\mathcal{D}, p)\bigl(w''_{\mathfrak{S}}(n_{\mathrm{rk}}) + \eta_{\mathcal{L}} + c_G(\mathcal{L}) + N_m(\mathcal{D})\bigr)\Bigr) & \text{if } p < p_0(\mathfrak{S}, k_{\mathrm{rk}}).
\end{cases}
\]

<!-- lean: Formalism.MainNotions.G.Dp -->
**Definition 68 (Prime depth parameter).** For a constants package $K$, size datum $\mathcal{L}$, and $p \in \mathbb{N}$, define
\[
D_p(K, \mathcal{L}, p) := \begin{cases} D_{\mathrm{II}}(K, \mathcal{L}, p, n_P(\mathcal{D}, p)) & \text{if } p < p_0(\mathfrak{S}, k_{\mathrm{rk}}), \\ D_{\mathrm{I}}(K, \mathcal{L}, p, n_P(\mathcal{D}, p)) & \text{if } p_0(\mathfrak{S}, k_{\mathrm{rk}}) \le p, \end{cases} \quad \in \mathbb{N}.
\]

<!-- lean: Formalism.MainNotions.G.tv -->
**Definition 69 (Orbit loss threshold).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, $p \in \mathbb{N}$, and $t_0 \in \mathcal{H}(\mathcal{D})$, define
\[
t_v(\mathcal{X}, K, a, b, p, t_0) := \begin{cases}
t_{\mathrm{II}}(K, \mathcal{L}, p, n_P(\mathcal{D}, p), N_v(\mathcal{X}, p, t_0)) & \text{if } p < p_0(\mathfrak{S}, k_{\mathrm{rk}}), \\
t_{\mathrm{I}}\!\bigl(K, \mathcal{L}, p, \operatorname{ord}_+(h_P(\mathcal{D}, p)), \operatorname{topsPos}(\mathcal{D}, p, t_0), \operatorname{wPos}(\mathcal{D}, p, t_0, a), \operatorname{wPos}(\mathcal{D}, p, t_0, b)\bigr) & \text{if } p_0(\mathfrak{S}, k_{\mathrm{rk}}) \le p.
\end{cases}
\]

<!-- lean: Formalism.MainNotions.G.kapv -->
**Definition 70 (Orbit density value).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, $p \in \mathbb{N}$, and $t_0 \in \mathcal{H}(\mathcal{D})$, define
\[
\kappa_v(\mathcal{X}, K, a, b, p, t_0) := \kappa_{\mathrm{loc}}\!\bigl(\mathcal{X}, K, p, \operatorname{ord}_+(h_P(\mathcal{D}, p)), \operatorname{topsPos}(\mathcal{D}, p, t_0), \operatorname{wPos}(\mathcal{D}, p, t_0, a), \operatorname{wPos}(\mathcal{D}, p, t_0, b)\bigr) \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.Cand -->
**Definition 71 (Candidate prime predicate).** For a global datum $\mathcal{D}$, size datum $\mathcal{L}$, constants package $K$, and $p \in \mathbb{N}$, define $\operatorname{Cand}(\mathcal{D}, \mathcal{L}, K, p)$ to mean:
1. $p$ is prime;
2. $p < X'_{\mathfrak{S}}$;
3. $\operatorname{IsResidueClassZero}(\mathcal{D}, p)$;
4. $x^{\varepsilon/4} \le \operatorname{ord}_+(h_P(\mathcal{D}, p))$; and
5. if $p_0(\mathfrak{S}, k_{\mathrm{rk}}) \le p$, then $\neg \operatorname{InBand}(\mathcal{D}, K, \mathfrak{S}, p)$.

<!-- lean: Formalism.MainNotions.G.goodReps -->
**Definition 72 (Good orbit representatives).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$ and $p \in \mathbb{N}$, define
\[
\operatorname{goodReps}(\mathcal{X}, p) := \bigl\{ t_0 \in \operatorname{reps}(\mathcal{X}, p) : \operatorname{Good}(\mathcal{X}, p, t_0) \bigr\} \subseteq \mathcal{H}(\mathcal{D}).
\]

<!-- lean: Formalism.MainNotions.G.Sig -->
**Definition 73 (Total density sum).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, and $p \in \mathbb{N}$, define
\[
\operatorname{Sig}(\mathcal{X}, K, a, b, p) := m_{\mathrm{rk}} \sum_{t_0 \in \operatorname{goodReps}(\mathcal{X}, p)} \kappa_v(\mathcal{X}, K, a, b, p, t_0) \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.VV -->
**Definition 74 (Served orbit representatives).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, and $p \in \mathbb{N}$, define
\[
\operatorname{VV}(\mathcal{X}, K, a, b, p) := \begin{cases} \operatorname{goodReps}(\mathcal{X}, p) & \text{if } \operatorname{Cand}(\mathcal{D}, \mathcal{L}, K, p) \wedge \operatorname{Sig}(\mathcal{X}, K, a, b, p) \le x^{-\varepsilon}, \\ \emptyset & \text{otherwise}. \end{cases}
\]

---

## Section 4. Averaging Boxes, Prime-Level Functionals, and Parameter Compatibility

<!-- lean: Formalism.MainNotions.G.ServedOrbitsContained -->
**Definition 75 (Served-orbit containment predicate).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, and $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, define $\operatorname{ServedOrbitsContained}(\mathcal{X}, K, a, b)$ to mean:
\[
\forall\, p \in \mathbb{N},\quad \operatorname{Cand}(\mathcal{D}, \mathcal{L}, K, p) \;\wedge\; \operatorname{Sig}(\mathcal{X}, K, a, b, p) \le x^{-\varepsilon} \implies \operatorname{goodReps}(\mathcal{X}, p) \subseteq \operatorname{VV}(\mathcal{X}, K, a, b, p).
\]

<!-- lean: Formalism.MainNotions.G.served_orbits_in_set -->
**Theorem 76 (Containment of served orbits).** For every $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, and $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, the predicate $\operatorname{ServedOrbitsContained}(\mathcal{X}, K, a, b)$ holds.

*Proof.* Let $p \in \mathbb{N}$ satisfy $\operatorname{Cand}(\mathcal{D}, \mathcal{L}, K, p)$ and $\operatorname{Sig}(\mathcal{X}, K, a, b, p) \le x^{-\varepsilon}$. By Definition 74, the condition in the definition of $\operatorname{VV}(\mathcal{X}, K, a, b, p)$ is satisfied, so $\operatorname{VV}(\mathcal{X}, K, a, b, p) = \operatorname{goodReps}(\mathcal{X}, p)$. By reflexivity of set inclusion, $\operatorname{goodReps}(\mathcal{X}, p) \subseteq \operatorname{VV}(\mathcal{X}, K, a, b, p)$. $\square$

<!-- lean: Formalism.MainNotions.G.winA -->
**Definition 77 (Weight window for $a$).** For a global datum $\mathcal{D}$ and scale $\mathfrak{S}$, define the finite integer interval
\[
\operatorname{win}_A(\mathcal{D}, \mathfrak{S}) := \left[\lceil a_{\mathfrak{S}} \rceil,\; \left\lfloor a_{\mathfrak{S}} + \frac{a_{\mathfrak{S}}}{k_{\mathrm{rk}} x^{A_{\mathrm{sc}}/2}} \right\rfloor\right]_{\mathbb{Z}}.
\]
(If the upper endpoint is strictly smaller than the lower endpoint, this set is empty.)

<!-- lean: Formalism.MainNotions.G.winB -->
**Definition 78 (Weight window for $b$).** For a global datum $\mathcal{D}$, constants package $K$, and scale $\mathfrak{S}$, define the finite integer interval
\[
\operatorname{win}_B(\mathcal{D}, K, \mathfrak{S}) := \left[\lceil b'_{\mathfrak{S}} \rceil,\; \left\lfloor b'_{\mathfrak{S}} + \frac{N_*(\mathcal{D}, \mathfrak{S}) x^\varepsilon \Lambda_a(K, \mathfrak{S}) b'_{\mathfrak{S}}}{k_{\mathrm{rk}}} \right\rfloor\right]_{\mathbb{Z}}.
\]

<!-- lean: Formalism.MainNotions.G.box -->
**Definition 79 (Global weight box).** For a global datum $\mathcal{D}$ and a finite set $W \subseteq \mathbb{Z}$, define the finite set of functions
\[
\operatorname{box}(\mathcal{D}, W) := \bigl\{ \psi : \mathcal{H}(\mathcal{D}) \to \mathbb{Z} : \forall\, t \in \mathcal{H}(\mathcal{D}),\; (t \in T_{\mathrm{top}} \implies \psi(t) \in W) \;\wedge\; (t \notin T_{\mathrm{top}} \implies \psi(t) = 0) \bigr\}.
\]

<!-- lean: Formalism.MainNotions.G.meanW -->
**Definition 80 (Global box average).** For a global datum $\mathcal{D}$, constants package $K$, scale $\mathfrak{S}$, and function $\Phi : (\mathcal{H}(\mathcal{D}) \to \mathbb{Z}) \times (\mathcal{H}(\mathcal{D}) \to \mathbb{Z}) \to \mathbb{R}$, define
\[
\operatorname{mean}_W(\mathcal{D}, K, \mathfrak{S}, \Phi) := \frac{\displaystyle\sum_{a \in \operatorname{box}(\mathcal{D}, \operatorname{win}_A(\mathcal{D}, \mathfrak{S}))} \sum_{b \in \operatorname{box}(\mathcal{D}, \operatorname{win}_B(\mathcal{D}, K, \mathfrak{S}))} \Phi(a, b)}{\operatorname{card}\!\bigl(\operatorname{box}(\mathcal{D}, \operatorname{win}_A(\mathcal{D}, \mathfrak{S}))\bigr) \cdot \operatorname{card}\!\bigl(\operatorname{box}(\mathcal{D}, \operatorname{win}_B(\mathcal{D}, K, \mathfrak{S}))\bigr)} \in \mathbb{R}.
\]
(If either box is empty, division by $0$ in $\mathbb{R}$ yields $0$.)

<!-- lean: Formalism.MainNotions.G.boxLoc -->
**Definition 81 (Local weight box).** For $n' \in \mathbb{N}$, $\mathcal{T} \subseteq \mathrm{Fin}\,n'$, and a finite set $W \subseteq \mathbb{Z}$, define
\[
\operatorname{box}_{\mathrm{loc}}(n', \mathcal{T}, W) := \bigl\{ \psi : \mathrm{Fin}\,n' \to \mathbb{Z} : \forall\, i \in \mathrm{Fin}\,n',\; (i \in \mathcal{T} \implies \psi(i) \in W) \;\wedge\; (i \notin \mathcal{T} \implies \psi(i) = 0) \bigr\}.
\]

<!-- lean: Formalism.MainNotions.G.meanLoc -->
**Definition 82 (Local box average).** For a global datum $\mathcal{D}$, constants package $K$, scale $\mathfrak{S}$, $n' \in \mathbb{N}$, $\mathcal{T} \subseteq \mathrm{Fin}\,n'$, and $\Phi_{\mathrm{loc}} : (\mathrm{Fin}\,n' \to \mathbb{Z}) \times (\mathrm{Fin}\,n' \to \mathbb{Z}) \to \mathbb{R}$, define
\[
\operatorname{mean}_{\mathrm{loc}}(\mathcal{D}, K, \mathfrak{S}, n', \mathcal{T}, \Phi_{\mathrm{loc}}) := \frac{\displaystyle\sum_{\alpha_{\mathrm{loc}} \in \operatorname{box}_{\mathrm{loc}}(n', \mathcal{T}, \operatorname{win}_A(\mathcal{D}, \mathfrak{S}))} \sum_{\beta_{\mathrm{loc}} \in \operatorname{box}_{\mathrm{loc}}(n', \mathcal{T}, \operatorname{win}_B(\mathcal{D}, K, \mathfrak{S}))} \Phi_{\mathrm{loc}}(\alpha_{\mathrm{loc}}, \beta_{\mathrm{loc}})}{\operatorname{card}\!\bigl(\operatorname{box}_{\mathrm{loc}}(n', \mathcal{T}, \operatorname{win}_A(\mathcal{D}, \mathfrak{S}))\bigr) \cdot \operatorname{card}\!\bigl(\operatorname{box}_{\mathrm{loc}}(n', \mathcal{T}, \operatorname{win}_B(\mathcal{D}, K, \mathfrak{S}))\bigr)} \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.MeanKappaBound -->
**Definition 83 (Mean local density bound predicate).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$ and constants package $K$, define the specification predicate $\operatorname{MeanKappaBound}(\mathcal{X}, K)$ (not proved in this module) to assert that for every $p \in \mathbb{N}$ with $\operatorname{Cand}(\mathcal{D}, \mathcal{L}, K, p)$ and every $t_0 \in \operatorname{goodReps}(\mathcal{X}, p)$, both of the following hold:
1.
   \[
   \operatorname{mean}_{\mathrm{loc}}\!\Bigl(\mathcal{D}, K, \mathfrak{S}, \operatorname{ord}_+(h_P(\mathcal{D}, p)), \operatorname{topsPos}(\mathcal{D}, p, t_0),\; (\alpha_{\mathrm{loc}}, \beta_{\mathrm{loc}}) \mapsto \kappa_{\mathrm{loc}}\!\bigl(\mathcal{X}, K, p, \operatorname{ord}_+(h_P(\mathcal{D}, p)), \operatorname{topsPos}(\mathcal{D}, p, t_0), \alpha_{\mathrm{loc}}, \beta_{\mathrm{loc}}\bigr)\Bigr) \le N_v(\mathcal{X}, p, t_0) \cdot x^{-12};
   \]
2. if $p < p_0(\mathfrak{S}, k_{\mathrm{rk}})$, then for all $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$,
   \[
   \kappa_v(\mathcal{X}, K, a, b, p, t_0) \le N_v(\mathcal{X}, p, t_0) \cdot x^{-12}.
   \]

<!-- lean: Formalism.MainNotions.G.Sv -->
**Definition 84 (Orbit discrepancy ceiling).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, $p \in \mathbb{N}$, and $t_0 \in \mathcal{H}(\mathcal{D})$, define
\[
S_v(\mathcal{X}, K, a, b, p, t_0) := \left(\left\lceil \sum_{j \in \mathrm{lifts}(\mathcal{D})} \max\!\Bigl(0,\; g_U(\mathcal{X}, K, a, b, p, j, t_0) - \operatorname{Pr}(\mathcal{X}, K, b, p, j, t_0) - \max\!\bigl(g_0(\mathcal{X}, K, a, b, p, j, t_0), 0\bigr)\Bigr) \right\rceil\right)_{\mathbb{R}} \in \mathbb{R},
\]
i.e., the integer ceiling of the sum over lifts $j \in \{1, \dots, m_{\mathrm{rk}}\}$, cast to $\mathbb{R}$.

<!-- lean: Formalism.MainNotions.G.tauP -->
**Definition 85 (Prime-level loss term).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, and $p \in \mathbb{N}$, define
\[
\tau_P(\mathcal{X}, K, a, b, p) := \begin{cases}
0 & \text{if } \operatorname{VV}(\mathcal{X}, K, a, b, p) = \emptyset, \\[4pt]
\mathcal{X}.\mathrm{ep}(p) + \displaystyle\sum_{t_0 \in \operatorname{VV}(\mathcal{X}, K, a, b, p)} m_{\mathrm{rk}} \Bigl(\bigl\lceil t_v(\mathcal{X}, K, a, b, p, t_0) \bigr\rceil_+ + D_p(K, \mathcal{L}, p) + 1\Bigr) & \text{otherwise},
\end{cases}
\]
with all natural-number quantities cast to $\mathbb{R}$.

<!-- lean: Formalism.MainNotions.G.ioP -->
**Definition 86 (Prime-level interaction-overhead term).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, and $p \in \mathbb{N}$, define
\[
\operatorname{io}_P(\mathcal{X}, K, a, b, p) := \begin{cases}
2 \cdot \operatorname{Sig}(\mathcal{X}, K, a, b, p) \cdot \displaystyle\max_{t_0 \in \operatorname{VV}(\mathcal{X}, K, a, b, p)} S_v(\mathcal{X}, K, a, b, p, t_0) & \text{if } \operatorname{VV}(\mathcal{X}, K, a, b, p) \ne \emptyset, \\
0 & \text{otherwise}.
\end{cases}
\]

<!-- lean: Formalism.MainNotions.G.gainP -->
**Definition 87 (Prime-level gain functional).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, and $p, j \in \mathbb{N}$, define
\[
\operatorname{gain}_P(\mathcal{X}, K, a, b, p, j) := \begin{cases}
0 & \text{if } \bigl(\operatorname{IsResidueClassZero}(\mathcal{D}, p) \wedge h_P(\mathcal{D}, p) = 0\bigr) \;\vee\; X''_{\mathfrak{S}}(n_{\mathrm{rk}}) < p, \\[6pt]
\displaystyle\sum_{t_0 \in \operatorname{VV}(\mathcal{X}, K, a, b, p)} \max\!\Bigl(g_U(\mathcal{X}, K, a, b, p, j, t_0) - \operatorname{Pr}(\mathcal{X}, K, b, p, j, t_0),\; \max\!\bigl(g_0(\mathcal{X}, K, a, b, p, j, t_0), 0\bigr)\Bigr) \\[10pt]
\quad + \displaystyle\sum_{t_0 \in \operatorname{reps}(\mathcal{X}, p) \setminus \operatorname{VV}(\mathcal{X}, K, a, b, p)} \max\!\bigl(g_0(\mathcal{X}, K, a, b, p, j, t_0), 0\bigr) & \text{otherwise}.
\end{cases}
\]

<!-- lean: Formalism.MainNotions.G.TTP -->
**Definition 88 (Active top places at a prime).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, and $p \in \mathbb{N}$, define
\[
\operatorname{TTP}(\mathcal{X}, K, a, b, p) := \begin{cases}
T_{\mathrm{top}} & \text{if } \operatorname{IsSg}(\mathcal{D}, p) \vee X'_{\mathfrak{S}} \le p, \\
\bigl\{ t \in T_{\mathrm{top}} : \mathcal{X}.\mathrm{bs}(\operatorname{step}_P(\mathcal{D}, p), t) \in \operatorname{VV}(\mathcal{X}, K, a, b, p) \bigr\} & \text{otherwise}.
\end{cases}
\]

<!-- lean: Formalism.MainNotions.G.askG -->
**Definition 89 (Shifted odd-step demand sum).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, $p, j \in \mathbb{N}$, and $h \in \mathcal{H}(\mathcal{D})$, define
\[
\operatorname{ask}_G(\mathcal{X}, a, b, p, j, h) := \sum'_{e \in \mathbb{N}} \mathbf{1}[\operatorname{Odd}(e)] \max\!\left(0,\; \frac{(a(h))_{\mathbb{R}}}{p^e} - \operatorname{fill}_G\bigl(\mathcal{X}, b, j, \operatorname{partner}(\mathcal{D}, p, h, e)\bigr)\right).
\]

<!-- lean: Formalism.MainNotions.G.askP -->
**Definition 90 (Unshifted odd-step demand sum).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, $a, b : \mathcal{H}(\mathcal{D}) \to \mathbb{Z}$, $p, j \in \mathbb{N}$, and $h \in \mathcal{H}(\mathcal{D})$, define
\[
\operatorname{ask}_P(\mathcal{X}, a, b, p, j, h) := \sum'_{e \in \mathbb{N}} \mathbf{1}[\operatorname{Odd}(e)] \max\!\left(0,\; \frac{(a(h))_{\mathbb{R}}}{p^e} - \operatorname{fill}\bigl(\mathcal{X}, b, j, \operatorname{partner}(\mathcal{D}, p, h, e)\bigr)\right).
\]

<!-- lean: Formalism.MainNotions.G.lo -->
**Definition 91 (Local loss envelope).** For a constants package $K$, size datum $\mathcal{L}$ (with scale $\mathfrak{S} = \mathcal{L}.\mathrm{sc}$), real parameters $C_{\mathrm{lo}}, b_{\mathrm{off}} \in \mathbb{R}$, and $p \in \mathbb{N}$, define
\[
\operatorname{lo}(K, \mathcal{L}, C_{\mathrm{lo}}, b_{\mathrm{off}}, p) := c_p + p_r + o_{rr} \in \mathbb{R},
\]
where
\[
\begin{aligned}
c_p &:= C_{\mathrm{lo}}\bigl(c_G(\mathcal{L}) + \eta_{\mathcal{L}}\bigr) \log_p(2 a_{\mathfrak{S}}), \\[4pt]
p_r &:= \begin{cases}
C_{\mathrm{lo}} r_G(\mathfrak{S}) b'_{\mathfrak{S}} \log(x) & \text{if } \operatorname{IsResidueClassZero}(\mathcal{D}, p) \wedge p < p_0(\mathfrak{S}, k_{\mathrm{rk}}), \\
b'_{\mathfrak{S}} / x + \eta_{\mathcal{L}} + C_{\mathrm{lo}} w''_{\mathfrak{S}}(n_{\mathrm{rk}}) \log(x) / \delta_1(\mathfrak{S}) + b_{\mathrm{off}} & \text{if } \operatorname{IsResidueClassZero}(\mathcal{D}, p) \wedge p_0(\mathfrak{S}, k_{\mathrm{rk}}) \le p < X'_{\mathfrak{S}}, \\
0 & \text{otherwise},
\end{cases} \\[4pt]
o_{rr} &:= \begin{cases}
C_{\mathrm{lo}} \log(x) \left(\dfrac{\Lambda_a(K, \mathfrak{S}) a_{\mathfrak{S}}}{p k_{\mathrm{rk}}} + a_{\mathfrak{S}} p^{-L_1(\mathcal{D}, \mathfrak{S}, p)}\right) & \text{if } \operatorname{IsResidueClassZero}(\mathcal{D}, p) \wedge p < p_0(\mathfrak{S}, k_{\mathrm{rk}}) \wedge p < X'_{\mathfrak{S}}, \\[8pt]
C_{\mathrm{lo}} \log(x) \left(\dfrac{\Lambda_a(K, \mathfrak{S}) a_{\mathfrak{S}}}{p k_{\mathrm{rk}}} + \dfrac{a_{\mathfrak{S}}}{p^2}\right) & \text{if } \operatorname{IsResidueClassZero}(\mathcal{D}, p) \wedge p_0(\mathfrak{S}, k_{\mathrm{rk}}) \le p < X'_{\mathfrak{S}}, \\[4pt]
0 & \text{otherwise}.
\end{cases}
\end{aligned}
\]

<!-- lean: Formalism.MainNotions.G.fl -->
**Definition 92 (Floor defect envelope).** For a global datum $\mathcal{D}$, scale $\mathfrak{S}$, real number $C_{\mathrm{fl}} \in \mathbb{R}$, and $p \in \mathbb{N}$, define
\[
\operatorname{fl}(\mathcal{D}, \mathfrak{S}, C_{\mathrm{fl}}, p) := C_{\mathrm{fl}} f_{\mathrm{rk}} N_m(\mathcal{D})^2 \log_p(a_{\mathfrak{S}}) + C_{\mathrm{fl}} f_{\mathrm{rk}} \bigl(\log_p(a_{\mathfrak{S}})\bigr)^2 \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.aL -->
**Definition 93 (Zero-extended $a$-weight).** For a size datum $\mathcal{L}$ over $\mathcal{D}$ and $t \in \mathcal{H}(\mathcal{D})$, define
\[
a_L(\mathcal{L}, t) := \begin{cases} a_T(t) & \text{if } t \in T_{\mathrm{top}}, \\ 0 & \text{if } t \notin T_{\mathrm{top}}, \end{cases} \quad \in \mathbb{Z}.
\]

<!-- lean: Formalism.MainNotions.G.bL -->
**Definition 94 (Zero-extended $b$-weight).** For a size datum $\mathcal{L}$ over $\mathcal{D}$ and $t \in \mathcal{H}(\mathcal{D})$, define
\[
b_L(\mathcal{L}, t) := \begin{cases} b_T(t) & \text{if } t \in T_{\mathrm{top}}, \\ 0 & \text{if } t \notin T_{\mathrm{top}}, \end{cases} \quad \in \mathbb{Z}.
\]

<!-- lean: Formalism.MainNotions.G.plGG -->
**Definition 95 (Embedding of tagged group elements).** For a global datum $\mathcal{D}$ and $\zeta = (\beta, t) \in \{\mathrm{false}, \mathrm{true}\} \times \mathcal{H}(\mathcal{D})$, define
\[
\operatorname{plGG}(\mathcal{D}, \zeta) := \begin{cases} \tau_2(t) & \text{if } \beta = \mathrm{true}, \\ \tau_1(t) & \text{if } \beta = \mathrm{false}, \end{cases} \quad \in \Gamma_{\mathcal{R}}.
\]

<!-- lean: Formalism.MainNotions.G.ParametersFill -->
**Definition 96 (Parameter-filling compatibility predicate).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, constants package $K$, and a place $w \in \mathrm{Pl}$, let $p_w := \mathrm{resChar}(w) \in \mathbb{N}$. Define the specification predicate $\operatorname{ParametersFill}(\mathcal{X}, K, w)$ (not proved in this module) as the conjunction of the following seven conditions:
1. for all $j \in \mathrm{lifts}(\mathcal{D})$, $\tau \in \mathrm{Tau}$, and $\zeta \in \{\mathrm{false}, \mathrm{true}\} \times \mathcal{H}(\mathcal{D})$, if $e_{\mathrm{Tau}}(\tau) = \operatorname{plGG}(\mathcal{D}, \zeta)$ in $\Gamma_{\mathcal{R}}$, then $\operatorname{fill}(\mathcal{X}, b_L(\mathcal{L}), j, \zeta) = \mathrm{wj}(\mathcal{D}, j, \tau)$;
2. for all $j \in \mathbb{N}$, $t \in T_{\mathrm{top}}$, and $e \in \mathbb{N}$, $w_{\mathrm{part}}(j, t, p_w, e) = \operatorname{fill}(\mathcal{X}, b_L(\mathcal{L}), j, \operatorname{partner}(\mathcal{D}, p_w, t, e))$;
3. the image of $\mathrm{TT}_w(w) \subseteq T_{\mathrm{top}}$ in $\mathcal{H}(\mathcal{D})$ equals $\operatorname{TTP}(\mathcal{X}, K, a_L(\mathcal{L}), b_L(\mathcal{L}), p_w)$;
4. if $w \in \mathrm{supp}(\mathcal{L})$ and $\operatorname{IsResidueClassZero}(\mathcal{D}, p_w) \vee \operatorname{IsSg}(\mathcal{D}, p_w)$, then for all $j \in \mathrm{lifts}(\mathcal{D})$, $\mathrm{gain}_{\mathcal{L}}(j, w) = \operatorname{gain}_P(\mathcal{X}, K, a_L(\mathcal{L}), b_L(\mathcal{L}), p_w, j)$;
5. $\tau_{\mathcal{L}}(w) = \tau_P(\mathcal{X}, K, a_L(\mathcal{L}), b_L(\mathcal{L}), p_w)$;
6. $\mathrm{io}_{\mathcal{L}}(w) = \operatorname{io}_P(\mathcal{X}, K, a_L(\mathcal{L}), b_L(\mathcal{L}), p_w)$; and
7. $\Lambda_a(K, \mathfrak{S}) = L_{a,G}$.

---

## Section 5. Local Lattice Instantiation and Quotient Lengths

<!-- lean: Formalism.MainNotions.G.vUnit -->
**Definition 97 (Normalized valuation of $p$).** For $p \in \mathbb{N}$ and a local automorphic datum $\mathcal{G} \in \mathrm{GAtP}(p)$, define
\[
v_{\mathrm{unit}}(\mathcal{G}) := \bigl(\operatorname{addVal}_{O_{\mathcal{G}}}(p)\bigr)_{\mathrm{nat},\mathbb{R}} \in \mathbb{R},
\]
where $\operatorname{addVal}_{O_{\mathcal{G}}}(p) \in \mathbb{N} \cup \{\infty\}$ is the discrete valuation of the image of $p$ in the discrete valuation ring $O_{\mathcal{G}}$, converted to $\mathbb{N}$ via `ENat.toNat` ($\infty \mapsto 0$ and $k \mapsto k$ for $k \in \mathbb{N}$) and then cast to $\mathbb{R}$.

<!-- lean: Formalism.MainNotions.G.vGeLat -->
**Definition 98 (Lattice valuation lower bound).** Let $p \in \mathbb{N}$, $\mathcal{G} \in \mathrm{GAtP}(p)$, and let $\mathcal{V}$ be an additive commutative group equipped with compatible module structures over $O_{\mathcal{G}}$ and $K_{f,\mathcal{G}}$ (i.e., a scalar tower $O_{\mathcal{G}} \to K_{f,\mathcal{G}} \curvearrowright \mathcal{V}$). For an $O_{\mathcal{G}}$-submodule $\mathcal{N} \subseteq \mathcal{V}$, a vector $F \in \mathcal{V}$, and a real threshold $\gamma \in \mathbb{R}$, define $\operatorname{vGeLat}(\mathcal{G}, \mathcal{N}, F, \gamma)$ to mean:
\[
\exists\, \varpi \in O_{\mathcal{G}},\quad \varpi \text{ is irreducible (a uniformizer)} \;\wedge\; F \in \bigl(\iota_{O_{\mathcal{G}}}(\varpi)^{\lceil \gamma \cdot v_{\mathrm{unit}}(\mathcal{G}) \rceil}\bigr)\,\mathcal{N},
\]
where $\iota_{O_{\mathcal{G}}} : O_{\mathcal{G}} \to K_{f,\mathcal{G}}$ is the structure map and the exponent is the integer ceiling $\lceil \gamma \cdot v_{\mathrm{unit}}(\mathcal{G}) \rceil \in \mathbb{Z}$.

<!-- lean: Formalism.MainNotions.G.LatInst -->
**Definition 99 (Lattice instantiation data).** Given a global datum $\mathcal{D}$, a *lattice instantiation* $\mathcal{Y} \in \mathrm{LatInst}(\mathcal{D})$ assigns to every triple $(u, w, \mathfrak{h}_G)$—where $u \in \mathrm{Word}$, $w \in \mathrm{Pl}$, and $\mathfrak{h}_G : \operatorname{GIdx}(H, T(u), \mathrm{resChar}(w))$—writing $\mathcal{G} := \mathcal{D}.\mathrm{gat}(u, w, \mathfrak{h}_G)$, the following data:
1. a place-index map $\mathrm{vOf}(u, w, \mathfrak{h}_G) : \mathcal{H}(\mathcal{D}) \to \mathrm{Fin}\,P_{\mathcal{G}}.n_V$;
2. a filling $\mathrm{Fl}(u, w, \mathfrak{h}_G) \in \mathrm{Fills}(\mathcal{G})$;
3. a levels datum $\mathrm{Lv}(u, w, \mathfrak{h}_G) \in \mathrm{Levels}(\mathrm{Fl}(u, w, \mathfrak{h}_G))$;
4. a chain $\mathrm{Ch}(u, w, \mathfrak{h}_G) \in \mathrm{Chain}(\mathrm{Lv}(u, w, \mathfrak{h}_G))$; and
5. an $O_{\mathcal{G}}$-submodule $\mathrm{Vram}(u, w, \mathfrak{h}_G) \subseteq \mathrm{Fn}(\mathcal{G})$.

<!-- lean: Formalism.MainNotions.G.LatInst.vKge -->
**Definition 100 (Chain-level valuation lower bound).** For $\mathcal{Y} \in \mathrm{LatInst}(\mathcal{D})$, a valid triple $(u, w, \mathfrak{h}_G)$ with $\mathcal{G} := \mathcal{D}.\mathrm{gat}(u, w, \mathfrak{h}_G)$, a form $F \in \mathrm{Fn}(\mathcal{G})$, and $\gamma \in \mathbb{R}$, define
\[
\mathcal{Y}.\mathrm{vKge}(u, w, \mathfrak{h}_G, F, \gamma) := \operatorname{vGeLat}\!\Bigl(\mathcal{G},\; \bigl(\mathcal{Y}.\mathrm{Lv}(u, w, \mathfrak{h}_G)\bigr).\mathrm{Int}(m_{\mathrm{rk}}),\; \bigl(\mathcal{Y}.\mathrm{Ch}(u, w, \mathfrak{h}_G)\bigr).\mathrm{chainK}(m_{\mathrm{rk}})(F),\; \gamma\Bigr).
\]

<!-- lean: Formalism.MainNotions.G.LatTied -->
**Definition 101 (Compatibility of lattice and combinatorial instantiations).** Given a tie datum $h_T \in \mathrm{GatTies}(\mathcal{D})$, a combinatorial instance $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, and a lattice instantiation $\mathcal{Y} \in \mathrm{LatInst}(\mathcal{D})$, define the specification predicate $\operatorname{LatTied}(h_T, \mathcal{X}, \mathcal{Y})$ (not proved in this module) to assert that for every triple $(u, w, \mathfrak{h}_G)$—writing $p_w := \mathrm{resChar}(w)$, $\mathcal{G} := \mathcal{D}.\mathrm{gat}(u, w, \mathfrak{h}_G)$, $\mathrm{Fl} := \mathcal{Y}.\mathrm{Fl}(u, w, \mathfrak{h}_G)$, and $\mathrm{vOf} := \mathcal{Y}.\mathrm{vOf}(u, w, \mathfrak{h}_G)$—all of the following hold:
1. $\mathrm{Fl}.m_{\mathrm{Fl}} = m_{\mathrm{rk}}$ and $\mathrm{Fl}.t_{\mathrm{Fl}} = t_{\mathrm{rk}}$;
2. $(\mathrm{Fl}.c)_{\mathbb{R}} \le c_G(\mathcal{L})$;
3. $P_{\mathcal{G}}.r_{\mathrm{P}} = r_G(\mathfrak{S})$ if $p_w < p_0(\mathfrak{S}, k_{\mathrm{rk}})$, and $P_{\mathcal{G}}.r_{\mathrm{P}} = 1$ otherwise;
4. $\mathrm{vOf}$ is injective on $\operatorname{reps}(\mathcal{X}, p_w)$;
5. for all $v \in \mathrm{Fin}\,P_{\mathcal{G}}.n_V$, $\theta \in \mathrm{Fin}\,P_{\mathcal{G}}.n'(v)$, and $t \in \mathcal{H}(\mathcal{D})$, if $e_{\mathrm{Tau}}(h_T.\mathrm{gat\_pos}(u, w, \mathfrak{h}_G, (v, \theta))) = \tau_2(t)$ in $\Gamma_{\mathcal{R}}$, then $\theta \notin \mathrm{Fl}.\mathrm{TT}(v)$ and for every $j \in \mathrm{lifts}(\mathcal{D})$,
   \[
   \bigl(\mathrm{Fl}.w_{\mathrm{Fl}}(v, j, \theta)\bigr)_{\mathbb{R}} = \operatorname{fill}_G\bigl(\mathcal{X}, b_L(\mathcal{L}), j, (\mathrm{true}, t)\bigr);
   \]
6. for every $t_0 \in \operatorname{reps}(\mathcal{X}, p_w)$, setting $v_0 := \mathrm{vOf}(t_0)$:
   - $P_{\mathcal{G}}.n'(v_0) = \operatorname{ord}_+(h_P(\mathcal{D}, p_w))$, and
   - for every $\theta \in \mathrm{Fin}\,P_{\mathcal{G}}.n'(v_0)$, writing $t_\theta := t_0 + \theta \cdot h_P(\mathcal{D}, p_w) \in \mathcal{H}(\mathcal{D})$:
     - $e_{\mathrm{Tau}}(h_T.\mathrm{gat\_pos}(u, w, \mathfrak{h}_G, (v_0, \theta))) = \tau_1(t_\theta)$ in $\Gamma_{\mathcal{R}}$;
     - $\theta \in \mathrm{Fl}.\mathrm{TT}(v_0) \iff t_\theta \in T_{\mathrm{top}}$;
     - if $\theta \in \mathrm{Fl}.\mathrm{TT}(v_0)$, then $\mathrm{Fl}.a(v_0, \theta) = a_L(\mathcal{L}, t_\theta)$ and $\mathrm{Fl}.b(v_0, \theta) = b_L(\mathcal{L}, t_\theta)$; and
     - for every $j \in \mathrm{lifts}(\mathcal{D})$, $\bigl(\mathrm{Fl}.w_{\mathrm{Fl}}(v_0, j, \theta)\bigr)_{\mathbb{R}} = \operatorname{fill}_G\bigl(\mathcal{X}, b_L(\mathcal{L}), j, (\mathrm{false}, t_\theta)\bigr)$.

<!-- lean: Formalism.MainNotions.G.yProd -->
**Definition 102 (Iterated Hecke operator product).** For $\mathcal{Y} \in \mathrm{LatInst}(\mathcal{D})$, a valid triple $(u, w, \mathfrak{h}_G)$ with $\mathcal{G} := \mathcal{D}.\mathrm{gat}(u, w, \mathfrak{h}_G)$, a finite subset $U \subseteq \mathcal{H}(\mathcal{D})$, and $F \in \mathrm{Fn}(\mathcal{G})$, define
\[
\operatorname{yProd}(\mathcal{Y}, u, w, \mathfrak{h}_G, U, F) := \Bigl(\bigl(\mathcal{G}.y_{\mathcal{Y}.\mathrm{vOf}(u, w, \mathfrak{h}_G)(t_1)}\bigr)^{m_{\mathrm{rk}}} \circ \cdots \circ \bigl(\mathcal{G}.y_{\mathcal{Y}.\mathrm{vOf}(u, w, \mathfrak{h}_G)(t_{\ell_{\mathrm{len}}})}\bigr)^{m_{\mathrm{rk}}}\Bigr)(F) \in \mathrm{Fn}(\mathcal{G}),
\]
where $[t_1, \dots, t_{\ell_{\mathrm{len}}}]$ is the list enumeration of $U$ (via `Finset.toList`, which chooses a fixed but unspecified ordering; if $U = \emptyset$, the result is $F$).

<!-- lean: Formalism.MainNotions.G.lowFE -->
**Definition 103 (Net $F - E$ contribution at a place).** For a size datum $\mathcal{L}$ over $\mathcal{D}$, $u \in \mathrm{Word}$, and $w \in \mathrm{Pl}$, define
\[
\operatorname{lowFE}(\mathcal{L}, u, w) := \sum_{j \in \mathrm{lifts}(\mathcal{D})} \bigl(F_{\mathcal{L}}(j, w) - E_{\mathcal{L}}(u, j, w)\bigr) \in \mathbb{R}.
\]

<!-- lean: Formalism.MainNotions.G.NP -->
**Definition 104 (Prime-level comparison submodule).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, $\mathcal{Y} \in \mathrm{LatInst}(\mathcal{D})$, constants package $K$, and a valid triple $(u, w, \mathfrak{h}_G)$, let $p_w := \mathrm{resChar}(w)$, $\mathcal{G} := \mathcal{D}.\mathrm{gat}(u, w, \mathfrak{h}_G)$, and $V_p := \operatorname{VV}(\mathcal{X}, K, a_L(\mathcal{L}), b_L(\mathcal{L}), p_w)$. Define the $O_{\mathcal{G}}$-submodule $\operatorname{NP}(\mathcal{X}, \mathcal{Y}, K, u, w, \mathfrak{h}_G) \subseteq \mathrm{Fn}(\mathcal{G})$ as the intersection of three $O_{\mathcal{G}}$-submodules:
\[
\operatorname{NP}(\mathcal{X}, \mathcal{Y}, K, u, w, \mathfrak{h}_G) := \mathcal{N}_{\mathrm{Hecke}} \;\cap\; \bigl(p_w^{\lceil \tau_P(\mathcal{X}, K, a_L(\mathcal{L}), b_L(\mathcal{L}), p_w) \rceil_+} \mathcal{G}.\mathrm{M}\bigr) \;\cap\; \mathcal{Y}.\mathrm{Vram}(u, w, \mathfrak{h}_G),
\]
where
\[
\mathcal{N}_{\mathrm{Hecke}} := \operatorname{span}_{O_{\mathcal{G}}}\!\left\{ \operatorname{yProd}\!\left(\mathcal{Y}, u, w, \mathfrak{h}_G, U,\; p_w^{\sum_{t_0 \in V_p \setminus U} \lceil S_v(\mathcal{X}, K, a_L(\mathcal{L}), b_L(\mathcal{L}), p_w, t_0) \rceil_+} \cdot F\right) : U \subseteq V_p,\; F \in \mathcal{G}.\mathrm{M} \right\}.
\]
(Notice that the exponents use the nonnegative part of the integer ceiling, i.e., $\max(0, \lceil \cdot \rceil) \in \mathbb{N}$; and $p_w$ is cast to $O_{\mathcal{G}}$.)

<!-- lean: Formalism.MainNotions.G.LatticeLengthsAtPlace -->
**Definition 105 (Lattice quotient-length specification at a place).** For $\mathcal{X} \in \mathrm{Inst}(\mathcal{D}, \mathcal{L})$, $\mathcal{Y} \in \mathrm{LatInst}(\mathcal{D})$, constants package $K$, and a place $w \in \mathrm{Pl}$, define the specification predicate $\operatorname{LatticeLengthsAtPlace}(\mathcal{X}, \mathcal{Y}, K, w)$ (not proved in this module) as the conjunction of:
1. if $w \in \mathrm{supp}(\mathcal{L})$, then for every $u \in \mathrm{Word}$ and every $\mathfrak{h}_G : \operatorname{GIdx}(H, T(u), \mathrm{resChar}(w))$, setting $\mathcal{G} := \mathcal{D}.\mathrm{gat}(u, w, \mathfrak{h}_G)$ and $\mathcal{M}_{\mathrm{ram}} := \mathcal{G}.\mathrm{M} \cap \mathcal{Y}.\mathrm{Vram}(u, w, \mathfrak{h}_G)$, there exists $\ell_0 \in \mathbb{N}$ such that
   \[
   \operatorname{length}_{O_{\mathcal{G}}}\!\Bigl(\mathcal{M}_{\mathrm{ram}} \big/ \bigl(\mathcal{M}_{\mathrm{ram}} \cap \operatorname{NP}(\mathcal{X}, \mathcal{Y}, K, u, w, \mathfrak{h}_G)\bigr)\Bigr) = \ell_0
   \qquad\text{and}\qquad
   (\ell_0)_{\mathbb{R}} = \bigl(\mathrm{len}_{MN}(u, w)\bigr)_{\mathbb{R}} \cdot v_{\mathrm{unit}}(\mathcal{G});
   \]
2. for every $u \in \mathrm{Word}$, if $\operatorname{VV}(\mathcal{X}, K, a_L(\mathcal{L}), b_L(\mathcal{L}), \mathrm{resChar}(w)) = \emptyset$ and $\mathrm{resChar}(w) \ne T(u)$, then $\mathrm{len}_{MN}(u, w) = 0$.
