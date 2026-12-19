---
module: "src/Formalism/SharpRestriction/LevelLetterCocycles/DataNLoc.lean"
declarations: []
author: "dial481"
writer: "Gemini Helium (High)"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the foundational axiomatic and algebraic interface for local $p$-adic Galois representations, their integral lattices, letter-indexed Wach modules, local fields over $\mathbb Q_\ell$, period rings, tilts, Fontaine's ring $\mathbf A_{\inf}$, étale and crystalline comparison ties, and global families of local data indexed by primes $\ell$. Most declarations are definitions of data structures, derived algebraic objects, canonical maps, and specification propositions (whose mathematical properties are stored as structure fields rather than proved inside this file); a small number of self-contained theorems establish basic properties such as restriction of cocycles and coboundaries, commutation and Frobenius identities in letter rings, non-invertibility of $\ell$ in $\mathcal O_{\mathbb C_\ell}$, functoriality of Witt vector actions, primitivity of $\zeta_2$, non-triviality of $\varepsilon$, and invertibility of $\xi$ in $W_\ell(\mathbb C_\ell^\flat)$.

Where a declaration defines a proposition, a canonical algebraic structure, or a structure packaging conditions as fields (rather than proving them in this module), this exposition states so explicitly and records every field and hypothesis verbatim in mathematical form.

## Background Notions

We summarize the prerequisite notions used below so the exposition is self-contained.

### Coboundary-Transfer Base Data and Wach Modules

1. **Base ring data (`Base O A`).** Given commutative rings $O$ and $A$ with an $O$-algebra structure on $A$, a base datum $\mathcal B = (p, \varphi, \gamma, X, Q)$ consists of a prime $p \in \mathbb N$, $O$-algebra endomorphisms $\varphi, \gamma : A \to A$ satisfying $\varphi(\gamma(a)) = \gamma(\varphi(a))$ for all $a \in A$, and elements $X, Q \in A$ such that $\varphi(X) = X w$ for some $w \in A$.
2. **Wach module (`WachMod B M D`).** Given a base datum $\mathcal B$ over $(O, A)$, a natural number $M \in \mathbb N$, and an $A$-module $D$ with compatible $O$-module structure (i.e. $O \to A \to D$ is a scalar tower), a Wach module of height bound $M$ consists of an $A$-submodule $N \subseteq D$ and $O$-linear maps $\varphi_D, \gamma_D : D \to D$ such that:
   - $\varphi_D(a \cdot x) = \varphi(a) \cdot \varphi_D(x)$ and $\gamma_D(a \cdot x) = \gamma(a) \cdot \gamma_D(x)$ for all $a \in A$ and $x \in D$;
   - $\varphi_D(\gamma_D(x)) = \gamma_D(\varphi_D(x))$ for all $x \in D$;
   - multiplication by $X$ is injective on $D$ ($X \cdot x = 0 \implies x = 0$);
   - multiplication by $Q$ is bijective on $D$;
   - for all $x \in N$, $Q^M \cdot \varphi_D(x) \in N$;
   - for all $x \in N$, there exists $x' \in N$ with $\gamma_D(x) - x = X \cdot x'$;
   - for all $y \in D$ with $Q^M \cdot y \in N$, there exists $y' \in D$ with $Q^M \cdot y' \in N$ and $\gamma_D(y) - y = X \cdot y'$.

### Period Data, Filtered $\varphi$-Modules, and Lattice Cohomology

1. **Period data (`PeriodData G Q_p K_0 K B B_dR`).** Let $G$ be a group, $Q_p, K_0, K$ fields with a tower of field extensions $Q_p \to K_0 \to K$, and $B, B_{\mathrm{dR}}$ commutative rings with compatible algebra towers $Q_p \to K_0 \to B$ and $Q_p \to K_0 \to K \to B_{\mathrm{dR}}$. A period datum $\mathcal P$ consists of:
   - a prime $p = \mathcal P.p$;
   - finite-dimensionality of $K_0$ and $K$ over $Q_p$;
   - a bijective $Q_p$-algebra endomorphism $\sigma : K_0 \to K_0$;
   - a group action $\mathrm{act}_B : G \to \operatorname{Aut}_{K_0\text{-alg}}(B)$ with invariants exactly the image of $K_0$ in $B$;
   - an injective $Q_p$-algebra endomorphism $\varphi_B : B \to B$ commuting with $G$ and satisfying $\varphi_B(c) = \sigma(c)$ for $c \in K_0$ (suppressing the algebra map $K_0 \to B$);
   - a group action $\mathrm{act}_{B_{\mathrm{dR}}} : G \to \operatorname{Aut}_{K\text{-alg}}(B_{\mathrm{dR}})$ with invariants exactly the image of $K$ in $B_{\mathrm{dR}}$;
   - an injective $K_0$-algebra homomorphism $\iota_B : B \to B_{\mathrm{dR}}$ commuting with the $G$-actions;
   - a decreasing, exhaustive, separated, multiplicative, $G$-stable $\mathbb Z$-indexed filtration $\{\mathrm{Fil}^a B_{\mathrm{dR}}\}_{a \in \mathbb Z}$ by $K$-submodules, with $1 \in \mathrm{Fil}^0 B_{\mathrm{dR}}$;
   - a character $\chi : G \to Q_p^\times$ and a unit $t \in B^\times$ such that $g(t) = \chi(g) t$ for all $g \in G$, $\varphi_B(t) = p t$, $\iota_B(t) \in \mathrm{Fil}^1 B_{\mathrm{dR}}$, and $\iota_B(t) \notin \mathrm{Fil}^2 B_{\mathrm{dR}}$;
   - the fundamental exactness condition: if $b \in B$ satisfies $\varphi_B(b) = b$ and $\iota_B(b) \in \mathrm{Fil}^0 B_{\mathrm{dR}}$, then $b$ lies in the image of $Q_p$ in $B$.

2. **Associated filtered $\varphi$-modules and crystalline/de Rham functors.** Let $F$ be a field over $Q_p$, $V$ an $F$-vector space (hence a $Q_p$-vector space via the scalar tower), and $\rho : G \to \operatorname{GL}_F(V)$ an $F$-linear representation of $G$. Define the following $F$-linear operators and $F$-subspaces:
   - $\mathrm{act}_{V,B}(g) = \rho(g) \otimes \mathrm{act}_B(g)$ on $V \otimes_{Q_p} B$, and $\mathrm{act}_{V,B_{\mathrm{dR}}}(g) = \rho(g) \otimes \mathrm{act}_{B_{\mathrm{dR}}}(g)$ on $V \otimes_{Q_p} B_{\mathrm{dR}}$.
   - $D_{\mathrm{cris}}(\mathcal P, \rho) = (V \otimes_{Q_p} B)^G = \bigcap_{g \in G} \ker(\mathrm{act}_{V,B}(g) - \mathrm{id})$.
   - $D_{\mathrm{dR}}(\mathcal P, \rho) = (V \otimes_{Q_p} B_{\mathrm{dR}})^G = \bigcap_{g \in G} \ker(\mathrm{act}_{V,B_{\mathrm{dR}}}(g) - \mathrm{id})$.
   - For $c \in K_0$, $\mathrm{mul}_{V,B}(c) = \mathrm{id}_V \otimes (b \mapsto c b)$ on $V \otimes_{Q_p} B$; for $c \in K$, $\mathrm{mul}_{V,B_{\mathrm{dR}}}^K(c) = \mathrm{id}_V \otimes (b \mapsto c b)$ on $V \otimes_{Q_p} B_{\mathrm{dR}}$.
   - For a $Q_p$-algebra embedding $\tau_0 : K_0 \to F$, the $\tau_0$-isotypic component is
     \[D_{\mathrm{cris}, \tau_0}(\mathcal P, \rho) = D_{\mathrm{cris}}(\mathcal P, \rho) \cap \bigcap_{c \in K_0} \ker\big(\mathrm{mul}_{V,B}(c) - \tau_0(c)\,\mathrm{id}\big).\]
   - For a $Q_p$-algebra embedding $\tau : K \to F$, the $\tau$-isotypic component is
     \[D_{\mathrm{dR}, \tau}(\mathcal P, \rho) = D_{\mathrm{dR}}(\mathcal P, \rho) \cap \bigcap_{c \in K} \ker\big(\mathrm{mul}_{V,B_{\mathrm{dR}}}^K(c) - \tau(c)\,\mathrm{id}\big).\]
   - For $a \in \mathbb Z$, $\mathrm{Fil}^a(V \otimes_{Q_p} B_{\mathrm{dR}})$ (`FilV`) is the image of $V \otimes_{Q_p} \mathrm{Fil}^a B_{\mathrm{dR}} \to V \otimes_{Q_p} B_{\mathrm{dR}}$, and $\mathrm{Fil}^a D_{\mathrm{dR}, \tau}(\mathcal P, \rho) = D_{\mathrm{dR}, \tau}(\mathcal P, \rho) \cap \mathrm{Fil}^a(V \otimes_{Q_p} B_{\mathrm{dR}})$.
   - An integer $a \in \mathbb Z$ is a *Hodge–Tate jump* at $\tau$ (`IsJumpV`) if $\mathrm{Fil}^{a+1} D_{\mathrm{dR}, \tau}(\mathcal P, \rho) \neq \mathrm{Fil}^a D_{\mathrm{dR}, \tau}(\mathcal P, \rho)$.
   - $\iota_V = \mathrm{id}_V \otimes \iota_B : V \otimes_{Q_p} B \to V \otimes_{Q_p} B_{\mathrm{dR}}$, and $\varphi_{V,B} = \mathrm{id}_V \otimes \varphi_B : V \otimes_{Q_p} B \to V \otimes_{Q_p} B$.
   - The representation $\rho$ is *crystalline* (`IsCrys`) if $\dim_F D_{\mathrm{cris}}(\mathcal P, \rho) = [K_0 : Q_p] \cdot \dim_F V$.

3. **Lattices, lattice homomorphisms, and continuous cohomology.** Suppose $G$ is a group equipped with a topology, $O$ is a commutative ring with an $O$-algebra structure on $F$, and $V$ is a topological $F$-vector space with continuous addition and continuous constant scalar multiplication by $F$, with compatible $O$-module structure ($O \to F \to V$ is a scalar tower).
   - A *lattice* $\Lambda$ for $\rho$ (`Lattice`) is an $O$-submodule $M \subseteq V$ that is $G$-stable ($\rho(g)(x) \in M$ for all $g \in G$, $x \in M$), finitely generated and free over $O$, and spans $V$ over $F$.
   - The $F$-submodule of *continuous $1$-cocycles* (`continuousCocycles`) consists of continuous maps $c : G \to V$ such that $c(gh) = c(g) + \rho(g)(c(h))$ for all $g, h \in G$.
   - The *coboundary map* $\mathrm{cob}_\rho : V \to (G \to V)$ sends $x$ to $(g \mapsto \rho(g)(x) - x)$.
   - For a lattice $\Lambda$ with underlying $O$-submodule $M$:
     - the $O$-submodule of *lattice $1$-cocycles* is $Z^1(\Lambda) = Z^1_{\mathrm{cont}}(\rho) \cap \{c : G \to V \mid c(G) \subseteq M\}$ (`latticeCocycles`);
     - the $O$-submodule of *lattice $1$-coboundaries* is $B^1(\Lambda) = \mathrm{cob}_\rho(M)$ (`latticeCoboundaries`);
     - the *lattice cohomology* is the $O$-module quotient $H^1(\Lambda) = Z^1(\Lambda) / (B^1(\Lambda) \cap Z^1(\Lambda))$ (`LatticeCohomology`).
   - A *lattice homomorphism* (`LatHom`) $f : \Lambda \to \Lambda'$ between lattices for $\rho : G \to \operatorname{GL}_F(V)$ and $\rho' : G \to \operatorname{GL}_F(V')$ consists of a continuous $G$-equivariant $F$-linear map $f : V \to V'$ sending the underlying $O$-submodule of $\Lambda$ into that of $\Lambda'$.
   - Post-composition with $f$ maps $Z^1(\Lambda)$ to $Z^1(\Lambda')$ and $B^1(\Lambda)$ to $B^1(\Lambda')$, inducing an $O$-linear map $H^1(f) : H^1(\Lambda) \to H^1(\Lambda')$ (`LatHom.H1map`).

### Potentially Crystalline Data

- **Potentially crystalline data (`PotCrysData`).** Given a group $G$, towers $Q_p \to K_0 \to K$ and $Q_p \to K_0' \to K'$, and rings $B, B_{\mathrm{dR}}$ with compatible algebra towers over both $(Q_p, K_0, K)$ and $(Q_p, K_0', K')$, a datum consists of:
  - a normal finite-index subgroup $H \trianglelefteq G$;
  - period data $\mathcal P$ for $(G, Q_p, K_0, K, B, B_{\mathrm{dR}})$ and $\mathcal P'$ for $(H, Q_p, K_0', K', B, B_{\mathrm{dR}})$ whose $G$-actions (restricted to $H$), $\varphi$, $\iota$, filtrations (as subsets of $B_{\mathrm{dR}}$), primes $p$, period elements $t$, and cyclotomic characters $\chi$ (restricted to $H$) agree;
  - $G$-stability of the image of $K_0'$ in $B$: for every $g \in G$ and $c \in K_0'$, there exists $c' \in K_0'$ with $\mathcal P.\mathrm{act}_B(g)(c) = c'$ (suppressing the algebra map $K_0' \to B$).

### Standard Algebraic and $p$-adic Notions

- For a prime $\ell$, $\mathbb Q_\ell$ and $\mathbb Z_\ell$ denote the $\ell$-adic numbers and integers; `PadicAlgCl l` denotes an algebraic closure $\overline{\mathbb Q}_\ell$ equipped with its unique extension of the $\ell$-adic norm; `PadicComplex l` denotes its metric completion $\mathbb C_\ell$; and `PadicComplexInt l` denotes the valuation subring $\mathcal O_{\mathbb C_\ell} = \{x \in \mathbb C_\ell : v_{\mathbb C_\ell}(x) \le 1\}$, where the multiplicative valuation satisfies $v_{\mathbb C_\ell}(\ell) = 1/\ell$.
- For a commutative ring $R$ and prime $\ell$ with $\ell$ not a unit in $R$, `PreTilt R l` denotes the perfection $\varprojlim_{x \mapsto x^\ell} (R/\ell R)$ of the mod-$\ell$ quotient, which is a perfect commutative ring of characteristic $\ell$. Its $k$-th projection ring homomorphism is $\operatorname{proj}_k : \operatorname{PreTilt}(R, \ell) \to R/\ell R$, satisfying $\operatorname{proj}_{k+1}(x)^\ell = \operatorname{proj}_k(x)$.
- For a commutative ring $R$ and prime $\ell$, `WittVector l R` (written $W_\ell(R)$) is the ring of $\ell$-typical Witt vectors over $R$, with coordinate projections $x \mapsto x_k \in R$ ($k \in \mathbb N$). When $R$ has characteristic $\ell$, the Frobenius endomorphism `WittVector.frobenius` equals `WittVector.map (frobenius R l)`. The canonical ring isomorphism `WittVector.equiv` identifies $W_\ell(\mathbb Z/\ell\mathbb Z) \cong \mathbb Z_\ell$. The Teichmüller lift is written $[\,\cdot\,] : R \to W_\ell(R)$ and is multiplicative with $0$-th coordinate $[r]_0 = r$.
- For a perfect ring $R$ of characteristic $\ell$, `frobeniusEquiv R l` is the Frobenius ring automorphism $x \mapsto x^\ell$, whose inverse $x \mapsto x^{1/\ell}$ satisfies $(\operatorname{Frob}^{-1}(x))^\ell = x$.
- For a commutative ring $R$, $R[\![u]\!]$ denotes the ring of formal power series in one variable $u$ (Lean's `PowerSeries.X`). Its constant-term map is $\operatorname{const}$, its constant power series inclusion is $C : R \to R[\![u]\!]$ (`PowerSeries.C`), its $k$-th coefficient map is $\operatorname{coeff}_k$, its formal derivative is $\frac{d}{du}$, its degree-$< m$ polynomial truncation is $\operatorname{trunc}_m$, and for $a \in R$, the rescaling ring endomorphism `PowerSeries.rescale a` sends $\sum_{k \ge 0} c_k u^k \mapsto \sum_{k \ge 0} c_k a^k u^k$.
- For a field $F$, an additive valuation $v : F \to \mathbb Q \cup \{\infty\}$ (`AddValuation F (WithTop ℚ)`) satisfies $v(0) = \infty$, $v(1) = 0$, $v(xy) = v(x) + v(y)$, and $v(x + y) \ge \min(v(x), v(y))$.
- For a module $M$ over a ring $R$ and an $R$-algebra $S$, `IsBaseChange S f` for an $R$-linear map $f : M \to N$ (where $N$ is an $S$-module) means that the induced $S$-linear map $S \otimes_R M \to N$ is an isomorphism.
- `IsAdicComplete I R` asserts that the ring $R$ is $I$-adically separated and complete.
- For a subgroup $H \le G$ and a subgroup $K \le G$, `K.subgroupOf H` is the preimage of $K$ under the inclusion $H \hookrightarrow G$.
- For a field extension $K/\mathbb Q_\ell$ inside $\Omega_\ell$, `K.fixingSubgroup` is the subgroup of $\operatorname{Aut}_{\mathbb Q_\ell}(\Omega_\ell)$ fixing $K$ pointwise.
- The integral closure of $\mathbb Z_\ell$ in a field $L$ is written `integralClosure ℤ_[l] L`.
- The symbol $\sum'_{j \in \mathbb N}$ denotes the finitely supported sum (`finsum`), which equals the sum over the support when the support is finite and $0$ otherwise.
- In a group or ring, an element $x$ is a *primitive $m$-th root of unity* (`IsPrimitiveRoot x m`) if $x^m = 1$ and $m$ divides $k$ for every natural number $k \in \mathbb N$ with $x^k = 1$.

## Unified Notation Table

To avoid symbol collisions across the entire exposition, we fix the following notation:

| Object | Symbol | Role |
|---|---|---|
| Prime for generic `PeriodData` | $p$ | $\mathcal P.p$ |
| Prime for local family | $\ell$ | Prime indexing `Loc`, `LocPrime`, etc. |
| Generic group and fields | $G, Q_p, K_0, K$ | With tower $Q_p \to K_0 \to K$ |
| Generic period rings & datum | $B, B_{\mathrm{dR}}, \mathcal P$ | `PeriodData G Qp K₀ K B BdR` |
| Generic coeff. field, ring, valuation | $F, O, v$ | Lean's `LL`, `O`, `v` |
| Generic lattice representation | $\mathcal T = (V_{\mathcal T}, \rho_{\mathcal T}, \Lambda_{\mathcal T})$ | Element of `LocLat`, with $O$-submodule $M_{\mathcal T} \subseteq V_{\mathcal T}$ |
| Number of letters & letter ring | $n$, $\mathcal A_n(O) = (\mathbb Z/n\mathbb Z \to O[\![u]\!])$ | Formal variable $u$ (`PowerSeries.X`) |
| Letter idempotents, uniformizer, ops | $\mathbf e_i, \varpi_n, \operatorname{let}\varphi(\varphi_0), \operatorname{let}\gamma(g_0)$ | On $\mathcal A_n(O)$ |
| Generic Wach datum | $\mathcal W$ | Element of `LocWach` |
| Wach derived elements | $\varphi_{\mathcal A}, \gamma_{\mathcal A}, q_{\mathcal W}, X_{\mathcal W}, Q_{\mathcal W}, \mathrm{lvl}_j$ | In $\mathcal A_n(O)$ |
| Generic étale/comp. rings | $R_A, R_W, \pi_A, Z_\ell, A_{\inf}^{\mathrm{abs}}$ | Generic parameters of `EtTie`, `CmpTie` |
| Algebraic closure & abs. Galois group | $\Omega_\ell, G_{\mathbb Q_\ell}$ | `PadicAlgCl l`, $\operatorname{Aut}_{\mathbb Q_\ell}(\Omega_\ell)$ |
| Maximal unramified extension | $\mathbb Q_\ell^{\mathrm{ur}}$ | Inside $\Omega_\ell$ |
| Finite extensions in $\Omega_\ell$ | $K, K', L$ | Elements of `FinExt l` |
| Integers & local subgroups | $\mathcal O_L, G_K, I_K, K_s, K_0$ | Associated to $K, L \in \operatorname{FinExt}(\ell)$ |
| Local ring / prime / theory data | $\mathcal R_\ell, \mathfrak P_\ell, \mathfrak L$ | `LocRings l`, `LocPrime l`, `LocTheory` |
| Bridge fields & groups | $E_w, \Omega_w, G_w, O_w, K_w, L_w, \mathcal B_w$ | Parameters/fields of `LocBridge` |
| Complex $\ell$-adic field, tilt, Witt rings | $\mathbb C_\ell, \mathcal O_{\mathbb C_\ell}, \mathcal O_{\mathbb C_\ell}^\flat, \mathbb C_\ell^\flat, \mathbf A_{\inf,\ell}, W_\ell(\mathbb C_\ell^\flat)$ | `PadicComplex`, `OC`, `OCb`, `Cb`, `Ainf`, `WCb` |
| Local $\mathbf A_{\inf}$ datum | $\mathfrak A$ | `LocAinf l P` |
| Local ties and situations | $\mathcal E_{\text{ét}}, \mathcal S_{\text{ét}}, \mathcal E_{\text{cmp}}, \mathcal S_{\text{cmp}}$ | `EtTie`, `EtSit`, `CmpTie`, `CmpSit` |
| Local & global package hierarchies | $\mathcal H, \mathcal F, \mathcal C$ and $\mathfrak H, \mathfrak F, \mathfrak C$ | `LocHW`, `LocFon`, `LocCmpT`, `HWOf`, `FonOf`, `CmpOf` |
| Power series maps | $\operatorname{const}$, $C(\cdot)$, $\operatorname{coeff}_k$, $\operatorname{trunc}_m$ | `constantCoeff`, `PowerSeries.C`, `PowerSeries.coeff`, `PowerSeries.trunc` |
| Pre-tilt projection | $\operatorname{proj}_k$ | `PreTilt.coeff` (distinct from `PowerSeries.coeff`) |
| Right-multiplication operators on $V \otimes_{Q_p} B_{\mathrm{dR}}$ | $\mathrm{mul}_{V,B_{\mathrm{dR}}}^K(c)$, $\mathrm{mul}_{V,B_{\mathrm{dR}}}(b)$ | `mulVdR` (domain $K$), `mulVR` (domain $B_{\mathrm{dR}}$) |
| Distinct embeddings | $\iota_{\mathrm{frac}}$, $\iota$ | $\mathcal O_{\mathbb C_\ell}^\flat \hookrightarrow \mathbb C_\ell^\flat$; and $F \to B_{\mathrm{dR}}$ |
| Galois action on $W_\ell(\mathbb C_\ell^\flat)$ | $\mathrm{act}_{W,\mathbb C_\ell^\flat}(g)$, $\mathrm{act}^{\mathrm{alg}}_{W,\mathbb C_\ell^\flat}(g)$ | `actWCb` (ring hom.), `actWCbHom` ($\mathbb Z_\ell$-alg. equiv.) |
| Euler totient function | $\varphi_{\mathrm{Euler}}$ | Distinct from Frobenius $\varphi$ |

---

## Section 1. Lattice Representations, Letter Rings, and Restriction

Throughout Sections 1 and 2, fix a group $G$ equipped with a topology, fields $Q_p, K_0, K$ with a tower $Q_p \to K_0 \to K$, commutative rings $B, B_{\mathrm{dR}}$ with compatible algebra towers $Q_p \to K_0 \to B$, $Q_p \to K_0 \to K \to B_{\mathrm{dR}}$, and a period datum $\mathcal P$ on $(G, Q_p, K_0, K, B, B_{\mathrm{dR}})$. Also fix a field $F$ over $Q_p$ equipped with a topology, a commutative ring $O$ with an $O$-algebra structure on $F$, an additive valuation $v : F \to \mathbb Q \cup \{\infty\}$, and a natural number $n \in \mathbb N$. (In particular, $n = 0$ is permitted; in that case $\mathbb Z/0\mathbb Z = \mathbb Z$.)

<!-- lean: Formalism.BasicNotions.LocLat -->
**Definition 1 (Local lattice representation).** A *local lattice representation* $\mathcal T$ over $(G, Q_p, F, O)$ consists of:
- a type $V_{\mathcal T}$ equipped with the structure of a finite-dimensional topological $F$-vector space (having continuous addition, continuous constant $F$-scalar multiplication, and the module topology over $F$), together with a $Q_p$-module structure compatible with $Q_p \to F$ and an $O$-module structure compatible with $O \to F$;
- an $F$-linear representation $\rho_{\mathcal T} : G \to \operatorname{GL}_F(V_{\mathcal T})$ that is strongly continuous, i.e., for every $x \in V_{\mathcal T}$, the orbit map $g \mapsto \rho_{\mathcal T}(g)(x)$ is continuous from $G$ to $V_{\mathcal T}$;
- a lattice $\Lambda_{\mathcal T}$ for $\rho_{\mathcal T}$ over $O$, whose underlying $O$-submodule of $V_{\mathcal T}$ we denote by $M_{\mathcal T}$.

<!-- lean: Formalism.BasicNotions.LocLat.modFun -->
**Definition 2 ($O$-module structure on function spaces).** Given a local lattice representation $\mathcal T$ and any type $X$, the function space $X \to V_{\mathcal T}$ inherits its pointwise $O$-module structure from the $O$-module structure on $V_{\mathcal T}$.

<!-- lean: Formalism.BasicNotions.LocLat.modSubFun -->
**Definition 3 ($O$-module structure on submodules of function spaces).** Given a local lattice representation $\mathcal T$, any type $X$, and any $O$-submodule $S \subseteq (X \to V_{\mathcal T})$, the carrier of $S$ inherits its restricted $O$-module structure from Definition 2.

<!-- lean: Formalism.BasicNotions.LocLat.modT -->
**Definition 4 ($O$-module structure on the lattice submodule).** Given a local lattice representation $\mathcal T$, the carrier of the underlying lattice $O$-submodule $M_{\mathcal T} \subseteq V_{\mathcal T}$ inherits its restricted $O$-module structure from $V_{\mathcal T}$.

<!-- lean: Formalism.BasicNotions.LetA -->
**Definition 5 (Letter ring).** For a commutative ring $O$ and a natural number $n \in \mathbb N$, the *letter ring* is the product ring of formal power series indexed by $\mathbb Z/n\mathbb Z$:
\[\mathcal A_n(O) = \prod_{i \in \mathbb Z/n\mathbb Z} O[\![u]\!].\]
We view an element $a \in \mathcal A_n(O)$ as a function $i \mapsto a(i) \in O[\![u]\!]$, with pointwise ring operations and $O$-algebra structure (via constant power series in each coordinate).

<!-- lean: Formalism.BasicNotions.letE -->
**Definition 6 (Letter idempotents).** For each $i \in \mathbb Z/n\mathbb Z$, define $\mathbf e_i \in \mathcal A_n(O)$ by
\[\mathbf e_i(j) = \begin{cases} 1, & j = i, \\ 0, & j \neq i. \end{cases}\]

<!-- lean: Formalism.BasicNotions.letπ -->
**Definition 7 (Diagonal uniformizer).** Define $\varpi_n \in \mathcal A_n(O)$ to be the constant tuple $\varpi_n(i) = u$ for all $i \in \mathbb Z/n\mathbb Z$.

<!-- lean: Formalism.BasicNotions.letφ -->
**Definition 8 (Shifted Frobenius on the letter ring).** Given an $O$-algebra endomorphism $\varphi_0 : O[\![u]\!] \to O[\![u]\!]$, define the $O$-algebra endomorphism $\operatorname{let}\varphi(\varphi_0) : \mathcal A_n(O) \to \mathcal A_n(O)$ by
\[\big(\operatorname{let}\varphi(\varphi_0)(a)\big)(i) = \varphi_0\big(a(i - 1)\big) \qquad (i \in \mathbb Z/n\mathbb Z).\]
Since $\varphi_0$ and each coordinate evaluation are $O$-algebra homomorphisms, so is $\operatorname{let}\varphi(\varphi_0)$.

<!-- lean: Formalism.BasicNotions.letγ -->
**Definition 9 (Diagonal action on the letter ring).** Given an $O$-algebra endomorphism $g_0 : O[\![u]\!] \to O[\![u]\!]$, define the $O$-algebra endomorphism $\operatorname{let}\gamma(g_0) : \mathcal A_n(O) \to \mathcal A_n(O)$ by
\[\big(\operatorname{let}\gamma(g_0)(a)\big)(i) = g_0\big(a(i)\big) \qquad (i \in \mathbb Z/n\mathbb Z).\]

<!-- lean: Formalism.BasicNotions.resLat -->
**Definition 10 (Restriction of a lattice to a subgroup).** For a local lattice representation $\mathcal T$ and a subgroup $H \le G$, define $\operatorname{res}_H(\Lambda_{\mathcal T})$ to be the lattice for the restricted representation $\rho_{\mathcal T}|_H : H \to \operatorname{GL}_F(V_{\mathcal T})$ having the exact same underlying $O$-submodule $M_{\mathcal T}$. It is $H$-stable because it is $G$-stable, and finite generation, freeness over $O$, and spanning $V_{\mathcal T}$ over $F$ are unchanged.

<!-- lean: Formalism.BasicNotions.latId -->
**Definition 11 (Identity lattice homomorphism).** For a local lattice representation $\mathcal T$, the *identity lattice homomorphism* $\mathrm{id}_{\mathcal T} : \Lambda_{\mathcal T} \to \Lambda_{\mathcal T}$ has underlying map $\mathrm{id}_{V_{\mathcal T}}$. It is trivially $G$-equivariant, continuous, and preserves $M_{\mathcal T}$.

<!-- lean: Formalism.BasicNotions.latComp -->
**Definition 12 (Composition of lattice homomorphisms).** Given lattice homomorphisms $f : \Lambda_{\mathcal T} \to \Lambda_{\mathcal T'}$ and $g : \Lambda_{\mathcal T'} \to \Lambda_{\mathcal T''}$, their composite $g \circ f : \Lambda_{\mathcal T} \to \Lambda_{\mathcal T''}$ has underlying $F$-linear map $g \circ f$. It is $G$-equivariant because
\[g(f(\rho_{\mathcal T}(a)(x))) = g(\rho_{\mathcal T'}(a)(f(x))) = \rho_{\mathcal T''}(a)(g(f(x)))\]
for all $a \in G$ and $x \in V_{\mathcal T}$, continuous as a composite of continuous maps, and maps $M_{\mathcal T}$ into $M_{\mathcal T''}$ since $f(M_{\mathcal T}) \subseteq M_{\mathcal T'}$ and $g(M_{\mathcal T'}) \subseteq M_{\mathcal T''}$.

<!-- lean: Formalism.BasicNotions.latAdd -->
**Definition 13 (Sum of lattice homomorphisms).** Given lattice homomorphisms $f, g : \Lambda_{\mathcal T} \to \Lambda_{\mathcal T'}$, their sum $f + g : \Lambda_{\mathcal T} \to \Lambda_{\mathcal T'}$ has underlying $F$-linear map $f + g$. Equivariance follows from additivity of $\rho_{\mathcal T'}(a)$ and equivariance of $f$ and $g$; continuity follows from continuity of addition in $V_{\mathcal T'}$; and $(f + g)(x) = f(x) + g(x) \in M_{\mathcal T'}$ for $x \in M_{\mathcal T}$ because $M_{\mathcal T'}$ is closed under addition.

<!-- lean: Formalism.BasicNotions.latSmul -->
**Definition 14 (Scalar multiplication lattice endomorphism).** For a local lattice representation $\mathcal T$ and a scalar $c \in O$, define $c \cdot \mathrm{id}_{\mathcal T} : \Lambda_{\mathcal T} \to \Lambda_{\mathcal T}$ to have underlying $F$-linear map given by scalar multiplication by the image of $c$ in $F$. It is $G$-equivariant by $F$-linearity of $\rho_{\mathcal T}(a)$, continuous by continuity of constant $F$-scalar multiplication on $V_{\mathcal T}$, and preserves $M_{\mathcal T}$ because multiplication by the image of $c$ in $F$ agrees with the $O$-action of $c$ on $V_{\mathcal T}$ (by compatibility of the scalar tower $O \to F \to V_{\mathcal T}$).

<!-- lean: Formalism.BasicNotions.resHom -->
**Definition 15 (Restriction of a lattice homomorphism).** Given a lattice homomorphism $f : \Lambda_{\mathcal T} \to \Lambda_{\mathcal T'}$ and a subgroup $H \le G$, define $\operatorname{res}_H(f) : \operatorname{res}_H(\Lambda_{\mathcal T}) \to \operatorname{res}_H(\Lambda_{\mathcal T'})$ with the same underlying map $f$. $H$-equivariance follows from $G$-equivariance, and continuity and preservation of lattice submodules are unchanged.

<!-- lean: Formalism.BasicNotions.resFun -->
**Definition 16 (Restriction map on cochains).** For a local lattice representation $\mathcal T$ and a subgroup $H \le G$, define the $O$-linear map
\[\operatorname{res}^{\mathrm{fun}}_H : (G \to V_{\mathcal T}) \longrightarrow (H \to V_{\mathcal T}), \qquad (\operatorname{res}^{\mathrm{fun}}_H c)(h) = c(h).\]

<!-- lean: Formalism.BasicNotions.resFun_Z1T -->
**Lemma 17 (Restriction preserves lattice cocycles).** Let $\mathcal T$ be a local lattice representation, $H \le G$ a subgroup, and $c : G \to V_{\mathcal T}$. If $c \in Z^1(\Lambda_{\mathcal T})$, then $\operatorname{res}^{\mathrm{fun}}_H c \in Z^1(\operatorname{res}_H(\Lambda_{\mathcal T}))$.

*Proof.* By assumption, $c$ is continuous, satisfies $c(ab) = c(a) + \rho_{\mathcal T}(a)(c(b))$ for all $a, b \in G$, and satisfies $c(a) \in M_{\mathcal T}$ for all $a \in G$. Precomposing $c$ with the continuous inclusion $H \hookrightarrow G$ shows that $\operatorname{res}^{\mathrm{fun}}_H c$ is continuous. For any $g, h \in H$, since multiplication in $H$ agrees with multiplication in $G$,
\[(\operatorname{res}^{\mathrm{fun}}_H c)(gh) = c(gh) = c(g) + \rho_{\mathcal T}(g)(c(h)) = (\operatorname{res}^{\mathrm{fun}}_H c)(g) + (\rho_{\mathcal T}|_H)(g)\big((\operatorname{res}^{\mathrm{fun}}_H c)(h)\big).\]
Finally, for every $g \in H$, $(\operatorname{res}^{\mathrm{fun}}_H c)(g) = c(g) \in M_{\mathcal T}$. Thus $\operatorname{res}^{\mathrm{fun}}_H c \in Z^1(\operatorname{res}_H(\Lambda_{\mathcal T}))$. $\square$

<!-- lean: Formalism.BasicNotions.resFun_B1T -->
**Lemma 18 (Restriction preserves lattice coboundaries).** Let $\mathcal T$ be a local lattice representation, $H \le G$ a subgroup, and $c : G \to V_{\mathcal T}$. If $c \in B^1(\Lambda_{\mathcal T})$, then $\operatorname{res}^{\mathrm{fun}}_H c \in B^1(\operatorname{res}_H(\Lambda_{\mathcal T}))$.

*Proof.* Since $c \in B^1(\Lambda_{\mathcal T})$, there exists $x \in M_{\mathcal T}$ such that $c(a) = \rho_{\mathcal T}(a)(x) - x$ for all $a \in G$. For every $g \in H$, we then have $(\operatorname{res}^{\mathrm{fun}}_H c)(g) = c(g) = (\rho_{\mathcal T}|_H)(g)(x) - x$, so $\operatorname{res}^{\mathrm{fun}}_H c$ is the coboundary of $x \in M_{\mathcal T}$ for $\rho_{\mathcal T}|_H$. $\square$

<!-- lean: Formalism.BasicNotions.resH1 -->
**Definition 19 (Restriction on lattice cohomology).** For a local lattice representation $\mathcal T$ and a subgroup $H \le G$, Lemmas 17 and 18 imply that $\operatorname{res}^{\mathrm{fun}}_H$ restricts to an $O$-linear map $Z^1(\Lambda_{\mathcal T}) \to Z^1(\operatorname{res}_H(\Lambda_{\mathcal T}))$ carrying $B^1(\Lambda_{\mathcal T}) \cap Z^1(\Lambda_{\mathcal T})$ into $B^1(\operatorname{res}_H(\Lambda_{\mathcal T})) \cap Z^1(\operatorname{res}_H(\Lambda_{\mathcal T}))$. Passing to quotients defines the $O$-linear restriction map
\[\operatorname{res}^{H^1}_H : H^1(\Lambda_{\mathcal T}) \longrightarrow H^1(\operatorname{res}_H(\Lambda_{\mathcal T})).\]

<!-- lean: Formalism.BasicNotions.herrCocycles -->
**Definition 20 (Herr cocycles).** For a commutative ring $O$, an $O$-module $D$, and $O$-linear endomorphisms $\gamma, \varphi : D \to D$, define the $O$-submodule of *Herr cocycles* by
\[Z^1_{\mathrm{Herr}}(\gamma, \varphi) = \ker\big((y, z) \longmapsto (\gamma(y) - y) - (\varphi(z) - z)\big) \subseteq D \times D.\]
Equivalently, $(y, z) \in Z^1_{\mathrm{Herr}}(\gamma, \varphi)$ if and only if $\gamma(y) - y = \varphi(z) - z$.

<!-- lean: Formalism.BasicNotions.herrZ1Δ -->
**Definition 21 ($\Delta$-invariant Herr cocycles).** Keeping the setup of Definition 20, let $I$ be an index type, $S$ a finite subset of $I$, and let $\delta : I \to \operatorname{End}_O(D)$ be a family of $O$-linear endomorphisms. Define
\[Z^{1,\Delta}_{\mathrm{Herr}}(\gamma, \varphi; S, \delta) = Z^1_{\mathrm{Herr}}(\gamma, \varphi) \cap \bigcap_{d \in S} \ker\big((\delta_d \times \delta_d) - \mathrm{id}_{D \times D}\big) \subseteq D \times D.\]
Thus $(y, z)$ belongs to $Z^{1,\Delta}_{\mathrm{Herr}}(\gamma, \varphi; S, \delta)$ if and only if $\gamma(y) - y = \varphi(z) - z$ and $\delta_d(y) = y$, $\delta_d(z) = z$ for every $d \in S$.

## Section 2. Abstract Letter-Indexed Wach Module Data

<!-- lean: Formalism.BasicNotions.LocWach -->
**Definition 22 (Abstract local Wach module package).** A *local Wach module package* $\mathcal W$ over $(\mathcal P, F, O, v, n)$ packages the following data and axioms (all properties below are structure fields assumed as part of the package, not proved in this file):

1. *Embeddings and valuation:*
   - a bijection $\mathrm{emb} : \mathbb Z/n\mathbb Z \xrightarrow{\sim} \operatorname{Hom}_{Q_p\text{-alg}}(K_0, F)$ satisfying $\mathrm{emb}(i + 1) \circ \mathcal P.\sigma = \mathrm{emb}(i)$ for all $i \in \mathbb Z/n\mathbb Z$;
   - $n = [K_0 : Q_p]$ and $v(p) = 1$ (where $p = \mathcal P.p$ is viewed in $F$).
2. *Level parameter:* a natural number $s_{\mathcal W} \in \mathbb N$ with $s_{\mathcal W} \ge 1$, and $s_{\mathcal W} \ge 2$ if $p = 2$.
3. *Power series Frobenius:* an $O$-algebra endomorphism $\varphi_0 : O[\![u]\!] \to O[\![u]\!]$ and an element $q_0 \in O[\![u]\!]$ satisfying $u q_0 = (1 + u)^p - 1$ and $\varphi_0(u) = u q_0$.
4. *Cyclotomic group $\Gamma_{\mathcal W}$:*
   - a commutative group $\Gamma_{\mathcal W}$ with a surjective group homomorphism $\mathrm{res}_\Gamma : G \to \Gamma_{\mathcal W}$;
   - an injective group homomorphism $\chi_\Gamma : \Gamma_{\mathcal W} \hookrightarrow O^\times$ such that the image of $\chi_\Gamma(\mathrm{res}_\Gamma(g))$ in $F$ equals the image of $\mathcal P.\chi(g) \in Q_p^\times$ in $F$ for all $g \in G$;
   - a group action $\gamma_0 : \Gamma_{\mathcal W} \to \operatorname{End}_{O\text{-alg}}(O[\![u]\!])$ commuting with $\varphi_0$ such that for every $g \in \Gamma_{\mathcal W}$, $\operatorname{const}(\gamma_0(g)(u)) = 0$ and $\operatorname{coeff}_1(\gamma_0(g)(u)) = \chi_\Gamma(g)$ (viewed in $O$);
   - a distinguished element $\gamma_{\mathcal W} \in \Gamma_{\mathcal W}$ with $v(\chi_\Gamma(\gamma_{\mathcal W}) - 1) = s_{\mathcal W}$ (viewing $\chi_\Gamma(\gamma_{\mathcal W})$ in $F$);
   - a finite subset $\Delta_{\mathcal W} \subseteq \Gamma_{\mathcal W}$ consisting of precisely the torsion elements of $\Gamma_{\mathcal W}$: $g \in \Delta_{\mathcal W} \iff \exists k > 0,\ g^k = 1$;
   - a distinguished element $\gamma_{K,\mathcal W} \in \Gamma_{\mathcal W}$ minimizing $v(\chi_\Gamma(g)^{|\Delta_{\mathcal W}|} - 1)$ over all $g \in \Gamma_{\mathcal W}$, satisfying $\gamma_{K,\mathcal W} = \gamma_{\mathcal W}$ whenever $\gamma_{\mathcal W}$ itself achieves that minimum, and also satisfying $\gamma_{K,\mathcal W} = \gamma_{\mathcal W}$ whenever $s_{\mathcal W} = 1$ and $p \neq 2$;
   - a subgroup $G_{K_s,\mathcal W} \le G$ characterized by $g \in G_{K_s,\mathcal W} \iff s_{\mathcal W} \le v(\mathcal P.\chi(g) - 1)$ (viewing $\mathcal P.\chi(g)$ in $F$).
5. *Period ring $\mathcal E_{\mathcal W}$:* a commutative ring $\mathcal E_{\mathcal W}$ with an algebra tower $O \to \mathcal A_n(O) \to \mathcal E_{\mathcal W}$ such that:
   - the structure map $\mathcal A_n(O) \to \mathcal E_{\mathcal W}$ is injective and sends $\varpi_n$ to a unit in $\mathcal E_{\mathcal W}$;
   - $\mathcal E_{\mathcal W}$ is $(p)$-adically complete;
   - *density:* for every $x \in \mathcal E_{\mathcal W}$ and $k \in \mathbb N$, there exist $a \in \mathcal A_n(O)$ and $m \in \mathbb N$ with $x \varpi_n^m - a \in (p^k)\mathcal E_{\mathcal W}$;
   - *saturation:* for every $a \in \mathcal A_n(O)$ and $k \in \mathbb N$, if the image of $a$ lies in $(p^k)\mathcal E_{\mathcal W}$, then $a = p^k b$ for some $b \in \mathcal A_n(O)$;
   - $O$-algebra endomorphisms $\varphi_{\mathcal E} : \mathcal E_{\mathcal W} \to \mathcal E_{\mathcal W}$ and $\gamma_{\mathcal E} : \Gamma_{\mathcal W} \to \operatorname{End}_{O\text{-alg}}(\mathcal E_{\mathcal W})$ (the latter a group homomorphism) extending $\operatorname{let}\varphi(\varphi_0)$ and $\operatorname{let}\gamma(\gamma_0(g))$ along $\mathcal A_n(O) \to \mathcal E_{\mathcal W}$.
6. *$(\varphi, \Gamma)$-modules and Wach lattices:* for every local lattice representation $\mathcal T$ over $(G, Q_p, F, O)$:
   - a module $D_{\mathcal W}(\mathcal T)$ over $\mathcal E_{\mathcal W}$ with compatible scalar tower $O \to \mathcal A_n(O) \to \mathcal E_{\mathcal W} \to D_{\mathcal W}(\mathcal T)$, free over $\mathcal E_{\mathcal W}$ of rank equal to $\operatorname{rank}_O(M_{\mathcal T})$;
   - an $O$-linear map $\varphi_D(\mathcal T) : D_{\mathcal W}(\mathcal T) \to D_{\mathcal W}(\mathcal T)$ that is $\varphi_{\mathcal E}$-semilinear, and a group action $\gamma_D(\mathcal T) : \Gamma_{\mathcal W} \to \operatorname{End}_O(D_{\mathcal W}(\mathcal T))$ that is $\gamma_{\mathcal E}$-semilinear, such that $\varphi_D(\mathcal T)$ commutes with every $\gamma_D(\mathcal T)(g)$;
   - a finitely generated $\mathcal A_n(O)$-submodule $N_{\mathcal W}(\mathcal T) \subseteq D_{\mathcal W}(\mathcal T)$ such that:
     - if $\rho_{\mathcal T}$ is crystalline, the inclusion $N_{\mathcal W}(\mathcal T) \hookrightarrow D_{\mathcal W}(\mathcal T)$ satisfies base change along $\mathcal A_n(O) \to \mathcal E_{\mathcal W}$ (i.e. $\mathcal E_{\mathcal W} \otimes_{\mathcal A_n(O)} N_{\mathcal W}(\mathcal T) \xrightarrow{\sim} D_{\mathcal W}(\mathcal T)$);
     - for every $x \in N_{\mathcal W}(\mathcal T)$, there exists $k \in \mathbb N$ with $\big(\operatorname{let}\varphi(\varphi_0)^{s_{\mathcal W}-1}(q_{\mathcal W})\big)^k \cdot \varphi_D(\mathcal T)(x) \in N_{\mathcal W}(\mathcal T)$, where $q_{\mathcal W}(i) = q_0$ for all $i$;
     - for every $y \in N_{\mathcal W}(\mathcal T)$, there exists $k \in \mathbb N$ with $\big(\operatorname{let}\varphi(\varphi_0)^{s_{\mathcal W}-1}(q_{\mathcal W})\big)^k \cdot y \in \operatorname{span}_{\mathcal A_n(O)}\big(\varphi_D(\mathcal T)(N_{\mathcal W}(\mathcal T))\big)$;
     - $N_{\mathcal W}(\mathcal T)$ is stable under $\gamma_D(\mathcal T)(g)$ for all $g \in \Gamma_{\mathcal W}$, and for every $x \in N_{\mathcal W}(\mathcal T)$ and $g \in \Gamma_{\mathcal W}$, there exists $y \in N_{\mathcal W}(\mathcal T)$ with $\gamma_D(\mathcal T)(g)(x) - x = \varpi_n \cdot y$.
7. *Functoriality:* for every lattice homomorphism $f : \Lambda_{\mathcal T} \to \Lambda_{\mathcal T'}$, an $\mathcal E_{\mathcal W}$-linear map $\mathrm{map}_{\mathcal W}(f) : D_{\mathcal W}(\mathcal T) \to D_{\mathcal W}(\mathcal T')$ commuting with $\varphi_D$ and $\gamma_D(g)$, preserving $N_{\mathcal W}$ whenever both $\rho_{\mathcal T}$ and $\rho_{\mathcal T'}$ are crystalline, respecting identities and compositions, and satisfying $\mathrm{map}_{\mathcal W}(f + g) = \mathrm{map}_{\mathcal W}(f) + \mathrm{map}_{\mathcal W}(g)$ and $\mathrm{map}_{\mathcal W}(c \cdot \mathrm{id}_{\mathcal T}) = c \cdot \mathrm{id}_{D_{\mathcal W}(\mathcal T)}$ for $c \in O$.
8. *Class maps:* for every $\mathcal T$, $O$-linear maps
   \[\mathrm{cl}_{\mathcal W}(\mathcal T) : Z^1_{\mathrm{Herr}}\big(\gamma_D(\mathcal T)(\gamma_{\mathcal W}), \varphi_D(\mathcal T)\big) \longrightarrow H^1(\operatorname{res}_{G_{K_s,\mathcal W}}(\Lambda_{\mathcal T})),\]
   \[\mathrm{cl}_{K,\mathcal W}(\mathcal T) : Z^{1,\Delta}_{\mathrm{Herr}}\big(\gamma_D(\mathcal T)(\gamma_{K,\mathcal W}), \varphi_D(\mathcal T); \Delta_{\mathcal W}, \gamma_D(\mathcal T)\big) \longrightarrow H^1(\Lambda_{\mathcal T}).\]
9. *Level maps:* for each $i \in \mathbb Z/n\mathbb Z$ and $\zeta \in F$, an $O$-algebra homomorphism $\mathrm{lev}(i, \zeta) : \mathcal A_n(O) \to F[\![u]\!]$ such that:
   - if $a(i) = 0$, then $\mathrm{lev}(i, \zeta)(a) = 0$;
   - if $\zeta$ is a primitive $p^j$-th root of unity for some $j \in \mathbb N$, then there exists $E \in F[\![u]\!]$ with $\operatorname{const}(E) = 1$, $E' = E$, and $1 + \mathrm{lev}(i, \zeta)(\varpi_n) = C(\zeta) \cdot E$ (with $C(\zeta)$ the constant power series);
   - *coefficientwise continuity:* for all $i \in \mathbb Z/n\mathbb Z$, $\zeta \in F$, $a \in \mathcal A_n(O)$, and $k, r \in \mathbb N$, there exists $m_0 \in \mathbb N$ such that for all $m \ge m_0$,
     \[r \le v\!\Big(\operatorname{coeff}_k\big(\mathrm{lev}(i, \zeta)(a)\big) - \operatorname{coeff}_k\big(\mathrm{lev}(i, \zeta)(j \mapsto \operatorname{trunc}_m(a(j)))\big)\Big).\]
10. *Comparison map $\mathrm{cmp}$:* for every $\mathcal T$, an additive group homomorphism $\mathrm{cmp}(\mathcal T) : N_{\mathcal W}(\mathcal T) \to V_{\mathcal T} \otimes_{Q_p} B$ that is $O$-linear (via $O \to F$), annihilates $\varpi_n \cdot N_{\mathcal W}(\mathcal T)$, lands in $D_{\mathrm{cris}}(\mathcal P, \rho_{\mathcal T})$, sends $\mathbf e_i \cdot x$ into $D_{\mathrm{cris},\mathrm{emb}(i)}(\mathcal P, \rho_{\mathcal T})$, and is functorial under lattice homomorphisms between crystalline representations via $f \otimes \mathrm{id}_B$.
11. *de Rham level maps $\mathrm{lev}_N$:* for every $\mathcal T$, $i \in \mathbb Z/n\mathbb Z$, and $\zeta \in F$, an additive group homomorphism $\mathrm{lev}_N(\mathcal T, i, \zeta) : N_{\mathcal W}(\mathcal T) \to (\mathbb Z \to V_{\mathcal T} \otimes_{Q_p} B_{\mathrm{dR}})$ such that:
    - for every $x \in N_{\mathcal W}(\mathcal T)$, there exists $m \in \mathbb Z$ with $\mathrm{lev}_N(\mathcal T, i, \zeta)(x)(k) = 0$ for all $k < m$;
    - for all $a \in \mathcal A_n(O)$, $x \in N_{\mathcal W}(\mathcal T)$, and $k \in \mathbb Z$,
      \[\mathrm{lev}_N(\mathcal T, i, \zeta)(a \cdot x)(k) = \sum'_{j \in \mathbb N} \operatorname{coeff}_j\big(\mathrm{lev}(i, \zeta)(a)\big) \cdot \mathrm{lev}_N(\mathcal T, i, \zeta)(x)(k - j);\]
    - $\mathrm{lev}_N$ is functorial under lattice homomorphisms between crystalline representations via $f \otimes \mathrm{id}_{B_{\mathrm{dR}}}$.
12. *Unit representation:* a distinguished local lattice representation $\mathbf 1_{\mathcal W}$ whose $G$-action is trivial ($\rho_{\mathbf 1_{\mathcal W}}(g)(x) = x$ for all $g, x$) and whose lattice submodule $M_{\mathbf 1_{\mathcal W}}$ is spanned over $O$ by a single nonzero element $e \in V_{\mathbf 1_{\mathcal W}}$.

In the remainder of Section 2, fix a local Wach module package $\mathcal W$.

<!-- lean: Formalism.BasicNotions.LocWach.towOE -->
**Definition 23 (Scalar tower $O \to \mathcal E_{\mathcal W} \to D_{\mathcal W}(\mathcal T)$).** For every local lattice representation $\mathcal T$, the module $D_{\mathcal W}(\mathcal T)$ satisfies the scalar tower identity $c \cdot (e \cdot x) = (c \cdot e) \cdot x$ for all $c \in O$, $e \in \mathcal E_{\mathcal W}$, and $x \in D_{\mathcal W}(\mathcal T)$.

*Proof.* Letting $\iota_{\mathcal A} : O \to \mathcal A_n(O)$ and $\iota_{\mathcal E} : \mathcal A_n(O) \to \mathcal E_{\mathcal W}$ be the structure maps, compatibility of the scalar towers $O \to \mathcal A_n(O) \to D_{\mathcal W}(\mathcal T)$, $\mathcal A_n(O) \to \mathcal E_{\mathcal W} \to D_{\mathcal W}(\mathcal T)$, and $O \to \mathcal A_n(O) \to \mathcal E_{\mathcal W}$ gives
\[c \cdot (e \cdot x) = \iota_{\mathcal A}(c) \cdot (e \cdot x) = \iota_{\mathcal E}(\iota_{\mathcal A}(c)) \cdot (e \cdot x) = \big(\iota_{\mathcal E}(\iota_{\mathcal A}(c))\,e\big) \cdot x = (c \cdot e) \cdot x. \quad \square\]

<!-- lean: Formalism.BasicNotions.LocWach.φA -->
**Definition 24 (Frobenius on $\mathcal A_n(O)$).** Define $\varphi_{\mathcal A} = \operatorname{let}\varphi(\varphi_0) : \mathcal A_n(O) \to \mathcal A_n(O)$.

<!-- lean: Formalism.BasicNotions.LocWach.γA -->
**Definition 25 ($\Gamma_{\mathcal W}$-action on $\mathcal A_n(O)$).** For each $g \in \Gamma_{\mathcal W}$, define $\gamma_{\mathcal A}(g) = \operatorname{let}\gamma(\gamma_0(g)) : \mathcal A_n(O) \to \mathcal A_n(O)$.

<!-- lean: Formalism.BasicNotions.LocWach.q -->
**Definition 26 (Diagonal $q$-element).** Define $q_{\mathcal W} \in \mathcal A_n(O)$ to be the constant tuple $q_{\mathcal W}(i) = q_0$ for all $i \in \mathbb Z/n\mathbb Z$.

<!-- lean: Formalism.BasicNotions.LocWach.X -->
**Definition 27 (Level-shifted uniformizer).** Define $X_{\mathcal W} = \varphi_{\mathcal A}^{s_{\mathcal W} - 1}(\varpi_n) \in \mathcal A_n(O)$.

<!-- lean: Formalism.BasicNotions.LocWach.Q -->
**Definition 28 (Level-shifted $q$-element).** Define $Q_{\mathcal W} = \varphi_{\mathcal A}^{s_{\mathcal W} - 1}(q_{\mathcal W}) \in \mathcal A_n(O)$.

<!-- lean: Formalism.BasicNotions.LocWach.lvl -->
**Definition 29 (Iterated $q$-elements).** For each $j \in \mathbb N$, define $\mathrm{lvl}_{\mathcal W}(j) = \varphi_{\mathcal A}^j(q_{\mathcal W}) \in \mathcal A_n(O)$.

<!-- lean: Formalism.BasicNotions.LocWach.Nl -->
**Definition 30 (Letter component of $N_{\mathcal W}(\mathcal T)$).** For a local lattice representation $\mathcal T$ and $i \in \mathbb Z/n\mathbb Z$, define the $\mathcal A_n(O)$-submodule
\[N_{\mathcal W, i}(\mathcal T) = \mathbf e_i \cdot N_{\mathcal W}(\mathcal T) \subseteq D_{\mathcal W}(\mathcal T),\]
the image of $N_{\mathcal W}(\mathcal T)$ under scalar multiplication by $\mathbf e_i$.

<!-- lean: Formalism.BasicNotions.LocWach.φpull -->
**Definition 31 (Linearized Frobenius image).** For a local lattice representation $\mathcal T$, define the $\mathcal A_n(O)$-submodule
\[\varphi^*\!N_{\mathcal W}(\mathcal T) = \operatorname{span}_{\mathcal A_n(O)}\big(\varphi_D(\mathcal T)(N_{\mathcal W}(\mathcal T))\big) \subseteq D_{\mathcal W}(\mathcal T).\]

<!-- lean: Formalism.BasicNotions.LocWach.InvN -->
**Definition 32 (Membership after inverting an element).** For a local lattice representation $\mathcal T$, $a \in \mathcal A_n(O)$, and $x \in D_{\mathcal W}(\mathcal T)$, define the proposition $\mathrm{InvN}_{\mathcal W}(\mathcal T, a, x)$ to hold if there exists $k \in \mathbb N$ such that $a^k \cdot x \in N_{\mathcal W}(\mathcal T)$. (This is a predicate definition, not a theorem.)

<!-- lean: Formalism.BasicNotions.LocWach.γ -->
**Definition 33 (Distinguished $\gamma$-operator).** For a local lattice representation $\mathcal T$, define the $O$-linear endomorphism $\gamma_{D,\mathcal W}(\mathcal T) = \gamma_D(\mathcal T)(\gamma_{\mathcal W}) : D_{\mathcal W}(\mathcal T) \to D_{\mathcal W}(\mathcal T)$.

<!-- lean: Formalism.BasicNotions.LocWach.π₀₁ -->
**Definition 34 (Single-coordinate averaged uniformizer).** Define $\pi_{0,1} \in O[\![u]\!]$ by
\[\pi_{0,1} = 1 - p + \sum_{\delta \in \Delta_{\mathcal W}} \gamma_0(\delta)(1 + u),\]
where $p = \mathcal P.p$ is cast to $O[\![u]\!]$.

<!-- lean: Formalism.BasicNotions.LocWach.π₀ -->
**Definition 35 (Diagonal averaged uniformizer).** Define $\pi_0 \in \mathcal A_n(O)$ to be the constant tuple $\pi_0(i) = \pi_{0,1}$ for all $i \in \mathbb Z/n\mathbb Z$.

<!-- lean: Formalism.BasicNotions.LocWach.AΔ -->
**Definition 36 ($\Delta_{\mathcal W}$-invariant subalgebra of $\mathcal A_n(O)$).** Define the $O$-subalgebra
\[\mathcal A_n(O)^{\Delta_{\mathcal W}} = \{a \in \mathcal A_n(O) : \forall \delta \in \Delta_{\mathcal W},\ \gamma_{\mathcal A}(\delta)(a) = a\} \subseteq \mathcal A_n(O).\]
It is closed under multiplication and addition because each $\gamma_{\mathcal A}(\delta)$ is a ring homomorphism, and contains the image of $O$ because each $\gamma_{\mathcal A}(\delta)$ is an $O$-algebra homomorphism.

<!-- lean: Formalism.BasicNotions.LocWach.NΔ -->
**Definition 37 ($\Delta_{\mathcal W}$-invariant submodule of $N_{\mathcal W}(\mathcal T)$).** For a local lattice representation $\mathcal T$, define the $O$-submodule
\[N_{\mathcal W}(\mathcal T)^{\Delta_{\mathcal W}} = \{x \in N_{\mathcal W}(\mathcal T) : \forall \delta \in \Delta_{\mathcal W},\ \gamma_D(\mathcal T)(\delta)(x) = x\} \subseteq D_{\mathcal W}(\mathcal T).\]
It contains $0$ and is closed under addition by linearity of $\gamma_D(\mathcal T)(\delta)$, and is closed under $O$-scalar multiplication because $\gamma_D(\mathcal T)(\delta)$ is $O$-linear and $N_{\mathcal W}(\mathcal T)$ is an $\mathcal A_n(O)$-submodule (hence an $O$-submodule via $O \to \mathcal A_n(O)$).

<!-- lean: Formalism.BasicNotions.LocWach.φA_π -->
**Lemma 38 (Action of $\varphi_{\mathcal A}$ on $\varpi_n$).** We have $\varphi_{\mathcal A}(\varpi_n) = \varpi_n q_{\mathcal W}$.

*Proof.* For each $i \in \mathbb Z/n\mathbb Z$,
\[\varphi_{\mathcal A}(\varpi_n)(i) = \varphi_0\big(\varpi_n(i - 1)\big) = \varphi_0(u) = u q_0 = \varpi_n(i)\, q_{\mathcal W}(i) = (\varpi_n q_{\mathcal W})(i),\]
using the axiom $\varphi_0(u) = u q_0$ of $\mathcal W$. $\square$

<!-- lean: Formalism.BasicNotions.LocWach.φA_γA -->
**Lemma 39 (Commutation of $\varphi_{\mathcal A}$ and $\gamma_{\mathcal A}$).** For all $g \in \Gamma_{\mathcal W}$ and $a \in \mathcal A_n(O)$,
\[\varphi_{\mathcal A}\big(\gamma_{\mathcal A}(g)(a)\big) = \gamma_{\mathcal A}(g)\big(\varphi_{\mathcal A}(a)\big).\]

*Proof.* For each $i \in \mathbb Z/n\mathbb Z$, using the axiom $\varphi_0 \circ \gamma_0(g) = \gamma_0(g) \circ \varphi_0$,
\[\varphi_{\mathcal A}\big(\gamma_{\mathcal A}(g)(a)\big)(i) = \varphi_0\big(\gamma_0(g)(a(i - 1))\big) = \gamma_0(g)\big(\varphi_0(a(i - 1))\big) = \gamma_{\mathcal A}(g)\big(\varphi_{\mathcal A}(a)\big)(i). \quad \square\]

<!-- lean: Formalism.BasicNotions.LocWach.φA_X -->
**Lemma 40 (Action of $\varphi_{\mathcal A}$ on $X_{\mathcal W}$).** We have $\varphi_{\mathcal A}(X_{\mathcal W}) = X_{\mathcal W} Q_{\mathcal W}$.

*Proof.* In the endomorphism monoid of $\mathcal A_n(O)$, $\varphi_{\mathcal A}$ commutes with its iterate $\varphi_{\mathcal A}^{s_{\mathcal W} - 1}$. Applying this commutation to $\varpi_n$, then using Lemma 38 and the multiplicativity of the algebra endomorphism $\varphi_{\mathcal A}^{s_{\mathcal W} - 1}$, we obtain
\[\varphi_{\mathcal A}(X_{\mathcal W}) = \varphi_{\mathcal A}\big(\varphi_{\mathcal A}^{s_{\mathcal W} - 1}(\varpi_n)\big) = \varphi_{\mathcal A}^{s_{\mathcal W} - 1}\big(\varphi_{\mathcal A}(\varpi_n)\big) = \varphi_{\mathcal A}^{s_{\mathcal W} - 1}(\varpi_n q_{\mathcal W}) = \varphi_{\mathcal A}^{s_{\mathcal W} - 1}(\varpi_n)\,\varphi_{\mathcal A}^{s_{\mathcal W} - 1}(q_{\mathcal W}) = X_{\mathcal W} Q_{\mathcal W}. \quad \square\]

<!-- lean: Formalism.BasicNotions.LocWach.base -->
**Definition 41 (Induced coboundary-transfer base datum).** Define the base datum $\mathcal B_{\mathcal W}$ over $(O, \mathcal A_n(O))$ (in the sense of `Formalism.CoboundaryTransfers.Base`) by setting $p_{\mathcal B} = \mathcal P.p$ (prime by $\mathcal P$), $\varphi_{\mathcal B} = \varphi_{\mathcal A}$, $\gamma_{\mathcal B} = \gamma_{\mathcal A}(\gamma_{\mathcal W})$, $X_{\mathcal B} = X_{\mathcal W}$, and $Q_{\mathcal B} = Q_{\mathcal W}$. Commutation of $\varphi_{\mathcal B}$ and $\gamma_{\mathcal B}$ holds by Lemma 39, and the divisibility $\varphi_{\mathcal B}(X_{\mathcal B}) = X_{\mathcal B} Q_{\mathcal B}$ holds by Lemma 40.

<!-- lean: Formalism.BasicNotions.LocWach.divisibleCocycles -->
**Definition 42 (Divisible Herr cocycles).** For a local lattice representation $\mathcal T$, define
\[Z^1_{\mathrm{div}}(\mathcal W, \mathcal T) = Z^1_{\mathrm{Herr}}\big(\gamma_{D,\mathcal W}(\mathcal T), \varphi_D(\mathcal T)\big) \subseteq D_{\mathcal W}(\mathcal T) \times D_{\mathcal W}(\mathcal T).\]

<!-- lean: Formalism.BasicNotions.LocWach.wachCocyclesDelta -->
**Definition 43 ($\Delta_{\mathcal W}$-invariant Wach cocycles).** For a local lattice representation $\mathcal T$, define
\[Z^{1,\Delta}_{\mathrm{Wach}}(\mathcal W, \mathcal T) = Z^{1,\Delta}_{\mathrm{Herr}}\big(\gamma_D(\mathcal T)(\gamma_{K,\mathcal W}), \varphi_D(\mathcal T); \Delta_{\mathcal W}, \gamma_D(\mathcal T)\big) \subseteq D_{\mathcal W}(\mathcal T) \times D_{\mathcal W}(\mathcal T).\]

<!-- lean: Formalism.BasicNotions.LocWach.ClNat -->
**Definition 44 (Naturality specification for $\mathrm{cl}_{\mathcal W}$).** Define the proposition `LocWach.ClNat` to assert that for all local lattice representations $\mathcal T, \mathcal T'$, every lattice homomorphism $f : \Lambda_{\mathcal T} \to \Lambda_{\mathcal T'}$, and all cocycles $(y, z) \in Z^1_{\mathrm{div}}(\mathcal W, \mathcal T)$ and $(y', z') \in Z^1_{\mathrm{div}}(\mathcal W, \mathcal T')$ with $(y', z') = (\mathrm{map}_{\mathcal W}(f)(y), \mathrm{map}_{\mathcal W}(f)(z))$,
\[H^1(\operatorname{res}_{G_{K_s,\mathcal W}}(f))\big(\mathrm{cl}_{\mathcal W}(\mathcal T)(y, z)\big) = \mathrm{cl}_{\mathcal W}(\mathcal T')(y', z') \quad \text{in } H^1(\operatorname{res}_{G_{K_s,\mathcal W}}(\Lambda_{\mathcal T'})).\]
(This is a specification proposition, not a proved theorem.)

<!-- lean: Formalism.BasicNotions.LocWach.ClKNat -->
**Definition 45 (Naturality specification for $\mathrm{cl}_{K,\mathcal W}$).** Define the proposition `LocWach.ClKNat` to assert that for all local lattice representations $\mathcal T, \mathcal T'$, every lattice homomorphism $f : \Lambda_{\mathcal T} \to \Lambda_{\mathcal T'}$, and all cocycles $(y, z) \in Z^{1,\Delta}_{\mathrm{Wach}}(\mathcal W, \mathcal T)$ and $(y', z') \in Z^{1,\Delta}_{\mathrm{Wach}}(\mathcal W, \mathcal T')$ with $(y', z') = (\mathrm{map}_{\mathcal W}(f)(y), \mathrm{map}_{\mathcal W}(f)(z))$,
\[H^1(f)\big(\mathrm{cl}_{K,\mathcal W}(\mathcal T)(y, z)\big) = \mathrm{cl}_{K,\mathcal W}(\mathcal T')(y', z') \quad \text{in } H^1(\Lambda_{\mathcal T'}).\]
(This is a specification proposition, not a proved theorem.)

<!-- lean: Formalism.BasicNotions.LocWach.wachOf -->
**Definition 46 (Constructed Wach module over $\mathcal B_{\mathcal W}$).** Given a local lattice representation $\mathcal T$, a natural number $M \in \mathbb N$, and hypotheses:
- multiplication by $X_{\mathcal W}$ is injective on $D_{\mathcal W}(\mathcal T)$;
- multiplication by $Q_{\mathcal W}$ is bijective on $D_{\mathcal W}(\mathcal T)$;
- for all $x \in N_{\mathcal W}(\mathcal T)$, $Q_{\mathcal W}^M \cdot \varphi_D(\mathcal T)(x) \in N_{\mathcal W}(\mathcal T)$;
- for all $x \in N_{\mathcal W}(\mathcal T)$, there exists $x' \in N_{\mathcal W}(\mathcal T)$ with $\gamma_{D,\mathcal W}(\mathcal T)(x) - x = X_{\mathcal W} \cdot x'$;
- for all $y \in D_{\mathcal W}(\mathcal T)$ with $Q_{\mathcal W}^M \cdot y \in N_{\mathcal W}(\mathcal T)$, there exists $y' \in D_{\mathcal W}(\mathcal T)$ with $Q_{\mathcal W}^M \cdot y' \in N_{\mathcal W}(\mathcal T)$ and $\gamma_{D,\mathcal W}(\mathcal T)(y) - y = X_{\mathcal W} \cdot y'$;

we obtain a `Formalism.CoboundaryTransfers.WachMod` over $\mathcal B_{\mathcal W}$ of height bound $M$ on $D_{\mathcal W}(\mathcal T)$ with underlying submodule $N_{\mathcal W}(\mathcal T)$ and operators $\varphi_D(\mathcal T)$ and $\gamma_{D,\mathcal W}(\mathcal T)$. The required $\varphi_{\mathcal A}$- and $\gamma_{\mathcal A}(\gamma_{\mathcal W})$-semilinearity follow directly from the $\varphi_{\mathcal E}$- and $\gamma_{\mathcal E}(\gamma_{\mathcal W})$-semilinearity axioms of $\mathcal W$ together with the fact that $\varphi_{\mathcal E}$ and $\gamma_{\mathcal E}(\gamma_{\mathcal W})$ extend $\varphi_{\mathcal A}$ and $\gamma_{\mathcal A}(\gamma_{\mathcal W})$ along $\mathcal A_n(O) \to \mathcal E_{\mathcal W}$; commutation of $\varphi_D(\mathcal T)$ and $\gamma_{D,\mathcal W}(\mathcal T)$ is an axiom of $\mathcal W$; and the remaining five axioms are the given hypotheses.

## Section 3. Local Fields, Period Rings, Bridges, and Potential Crystalline Data

Throughout Sections 3–5, whenever a prime $\ell \in \mathbb N$ is fixed, we assume $\ell$ is prime (`Fact l.Prime`).

<!-- lean: Formalism.BasicNotions.Loc.Om -->
**Definition 47 (Algebraic closure of $\mathbb Q_\ell$).** Define $\Omega_\ell = \overline{\mathbb Q}_\ell$ (`PadicAlgCl l`), the fixed algebraic closure of $\mathbb Q_\ell$ with its canonical $\ell$-adic norm.

<!-- lean: Formalism.BasicNotions.Loc.GQ -->
**Definition 48 (Absolute Galois group of $\mathbb Q_\ell$).** Define $G_{\mathbb Q_\ell} = \operatorname{Aut}_{\mathbb Q_\ell}(\Omega_\ell)$, the group of $\mathbb Q_\ell$-algebra automorphisms of $\Omega_\ell$.

<!-- lean: Formalism.BasicNotions.Loc.MaximalUnramifiedExtension -->
**Definition 49 (Maximal unramified extension of $\mathbb Q_\ell$).** Define the intermediate field $\mathbb Q_\ell^{\mathrm{ur}} \subseteq \Omega_\ell$ to be the subfield over $\mathbb Q_\ell$ generated by all prime-to-$\ell$ roots of unity in $\Omega_\ell$:
\[\mathbb Q_\ell^{\mathrm{ur}} = \mathbb Q_\ell\big(\{x \in \Omega_\ell : \exists m \in \mathbb N,\ m > 0,\ \ell \nmid m,\ x^m = 1\}\big).\]

<!-- lean: Formalism.BasicNotions.Loc.FinExt -->
**Definition 50 (Finite extensions of $\mathbb Q_\ell$).** Define $\operatorname{FinExt}(\ell)$ to be the subtype of intermediate fields $K$ with $\mathbb Q_\ell \subseteq K \subseteq \Omega_\ell$ that are finite-dimensional over $\mathbb Q_\ell$. (We write $K$ both for an element of $\operatorname{FinExt}(\ell)$ and for its underlying intermediate field.)

<!-- lean: Formalism.BasicNotions.Loc.K0 -->
**Definition 51 (Maximal unramified subfield).** For $K \in \operatorname{FinExt}(\ell)$, define its maximal unramified subfield as the intersection
\[K_0 = K \cap \mathbb Q_\ell^{\mathrm{ur}}.\]

<!-- lean: Formalism.BasicNotions.Loc.GK -->
**Definition 52 (Absolute Galois group of $K$).** For $K \in \operatorname{FinExt}(\ell)$, define $G_K \le G_{\mathbb Q_\ell}$ to be the subgroup of automorphisms fixing every element of $K$.

<!-- lean: Formalism.BasicNotions.Loc.IK -->
**Definition 53 (Inertia subgroup of $K$).** For $K \in \operatorname{FinExt}(\ell)$, define $I_K \le G_K$ to be the subgroup generated by all $\sigma \in G_K$ that act trivially on the residue field, i.e.,
\[I_K = \big\langle \sigma \in G_K : \forall x \in \Omega_\ell,\ \|x\| \le 1 \implies \|\sigma(x) - x\| < 1 \big\rangle.\]

<!-- lean: Formalism.BasicNotions.Loc.Ks -->
**Definition 54 (Cyclotomic-level extension $K_s$).** For $K \in \operatorname{FinExt}(\ell)$ and $s \in \mathbb N$, define the intermediate field
\[K_s = K_0 \cdot \mathbb Q_\ell\big(\{x \in \Omega_\ell : x^{\ell^s} = 1\}\big) \subseteq \Omega_\ell,\]
the compositum of $K_0$ and the subfield generated by all $\ell^s$-th roots of unity in $\Omega_\ell$.

<!-- lean: Formalism.BasicNotions.Loc.OL -->
**Definition 55 (Ring of integers of a finite extension).** For $L \in \operatorname{FinExt}(\ell)$, define $\mathcal O_L$ to be the integral closure of $\mathbb Z_\ell$ in $L$ (viewed as a $\mathbb Z_\ell$-subalgebra of $L$).

<!-- lean: Formalism.BasicNotions.Loc.Good -->
**Definition 56 (Good level and coefficient field).** For $K, L \in \operatorname{FinExt}(\ell)$ and $s \in \mathbb N$, define the proposition $\mathrm{Good}(K, s, L)$ to hold if:
1. $s \ge 1$, and $s \ge 2$ if $\ell = 2$;
2. $K \subseteq K_s$;
3. for every $\mathbb Q_\ell$-algebra embedding $\tau : K_s \to \Omega_\ell$ and every $x \in K_s$, $\tau(x) \in L$.

(This is a predicate definition, not a theorem.)

<!-- lean: Formalism.BasicNotions.Loc.CaseA -->
**Definition 57 (Unramified odd-prime case).** For $K, L \in \operatorname{FinExt}(\ell)$, define the proposition $\mathrm{CaseA}(K, L)$ to hold if $K \subseteq \mathbb Q_\ell^{\mathrm{ur}}$, $\ell \neq 2$, and $\mathrm{Good}(K, 1, L)$. (This is a predicate definition, not a theorem.)

<!-- lean: Formalism.BasicNotions.Loc.maxUnramifiedAlgebra -->
**Definition 58 ($K_0$-algebra structure on $K$).** For $K \in \operatorname{FinExt}(\ell)$, the inclusion $K_0 = K \cap \mathbb Q_\ell^{\mathrm{ur}} \hookrightarrow K$ endows $K$ with the structure of a $K_0$-algebra.

<!-- lean: Formalism.BasicNotions.Loc.maxUnramifiedScalarTower -->
**Lemma 59 (Scalar tower $\mathbb Q_\ell \to K_0 \to K$).** For every $K \in \operatorname{FinExt}(\ell)$, the algebra structures give a scalar tower $\mathbb Q_\ell \to K_0 \to K$.

*Proof.* For any $x \in \mathbb Q_\ell$, the image of $x$ under $\mathbb Q_\ell \to K_0 \to K$ and under $\mathbb Q_\ell \to K$ have the exact same underlying element in $\Omega_\ell$, so they are equal by injectivity of the subtype coercion $K \hookrightarrow \Omega_\ell$. $\square$

<!-- lean: Formalism.BasicNotions.Loc.zlA -->
**Definition 60 (Diagonal embedding of $\mathbb Z_\ell[\![u]\!]$ into $\mathcal A_n(\mathcal O_L)$).** For $L \in \operatorname{FinExt}(\ell)$ and $n \in \mathbb N$, define the ring homomorphism
\[\mathrm{zl}_{\mathcal A}(L, n) : \mathbb Z_\ell[\![u]\!] \longrightarrow \mathcal A_n(\mathcal O_L)\]
by applying the coefficientwise map $\mathbb Z_\ell[\![u]\!] \to \mathcal O_L[\![u]\!]$ induced by $\mathbb Z_\ell \to \mathcal O_L$ in every coordinate $i \in \mathbb Z/n\mathbb Z$.

<!-- lean: Formalism.BasicNotions.LocRings -->
**Definition 61 (Local period rings).** A *local period ring pair* $\mathcal R_\ell$ at prime $\ell$ consists of two commutative rings $B$ and $B_{\mathrm{dR}}$ equipped with a $\mathbb Q_\ell$-algebra structure on $B$, a $\mathbb Q_\ell^{\mathrm{ur}}$-algebra structure on $B$ forming a scalar tower $\mathbb Q_\ell \to \mathbb Q_\ell^{\mathrm{ur}} \to B$, and $\mathbb Q_\ell$- and $\Omega_\ell$-algebra structures on $B_{\mathrm{dR}}$ forming a scalar tower $\mathbb Q_\ell \to \Omega_\ell \to B_{\mathrm{dR}}$.

<!-- lean: Formalism.BasicNotions.maxUnramifiedCrisAlgebra -->
**Definition 62 ($K_0$-algebra structure on $B$).** Given $\mathcal R_\ell = (B, B_{\mathrm{dR}})$ and $K \in \operatorname{FinExt}(\ell)$, the composite ring homomorphism $K_0 \hookrightarrow \mathbb Q_\ell^{\mathrm{ur}} \to B$ endows $B$ with a $K_0$-algebra structure.

<!-- lean: Formalism.BasicNotions.maxUnramifiedCrisTower -->
**Lemma 63 (Scalar tower $\mathbb Q_\ell \to K_0 \to B$).** Given $\mathcal R_\ell = (B, B_{\mathrm{dR}})$ and $K \in \operatorname{FinExt}(\ell)$, the algebra maps form a scalar tower $\mathbb Q_\ell \to K_0 \to B$.

*Proof.* For any $x \in \mathbb Q_\ell$, the image of $x$ under $\mathbb Q_\ell \to K_0 \to \mathbb Q_\ell^{\mathrm{ur}} \to B$ equals the image of $x$ under $\mathbb Q_\ell \to \mathbb Q_\ell^{\mathrm{ur}} \to B$, which equals the image under $\mathbb Q_\ell \to B$ by the scalar tower axiom of $\mathcal R_\ell$. $\square$

<!-- lean: Formalism.BasicNotions.maxUnramifiedDeRhamTower -->
**Lemma 64 (Scalar tower $K_0 \to K \to B_{\mathrm{dR}}$).** Given $\mathcal R_\ell = (B, B_{\mathrm{dR}})$ and $K \in \operatorname{FinExt}(\ell)$, the algebra maps form a scalar tower $K_0 \to K \to B_{\mathrm{dR}}$.

*Proof.* Both $K_0 \to K \to B_{\mathrm{dR}}$ and $K_0 \to B_{\mathrm{dR}}$ are obtained by restricting the structure map $\Omega_\ell \to B_{\mathrm{dR}}$, so they agree on every element of $K_0$. $\square$

<!-- lean: Formalism.BasicNotions.LocPrime -->
**Definition 65 (Local period datum package at a prime $\ell$).** A *local prime package* $\mathfrak P_\ell$ at prime $\ell$ consists of the following data and axioms (all assumed as structure fields, not proved here):
- a local period ring pair $\mathcal R_\ell = (B, B_{\mathrm{dR}})$;
- for every $K \in \operatorname{FinExt}(\ell)$, a period datum $\mathcal P_K$ on $(G_K, \mathbb Q_\ell, K_0, K, B, B_{\mathrm{dR}})$;
- global group actions $\mathrm{act}_{\mathbb Q_\ell} : G_{\mathbb Q_\ell} \to \operatorname{Aut}_{\mathbb Q_\ell\text{-alg}}(B)$ and $\mathrm{act}_{\mathbb Q_\ell, \mathrm{dR}} : G_{\mathbb Q_\ell} \to \operatorname{Aut}_{\mathbb Q_\ell\text{-alg}}(B_{\mathrm{dR}})$, a $\mathbb Q_\ell$-algebra endomorphism $\varphi_B : B \to B$, a $\mathbb Q_\ell$-algebra homomorphism $\iota_B : B \to B_{\mathrm{dR}}$, an element $t_B \in B$, and a character $\chi_{\mathbb Q_\ell} : G_{\mathbb Q_\ell} \to \mathbb Q_\ell^\times$;
- *compatibility:* for every $K \in \operatorname{FinExt}(\ell)$, $\mathcal P_K.p = \ell$, $\mathcal P_K.\mathrm{act}_B(g) = \mathrm{act}_{\mathbb Q_\ell}(g)$ and $\mathcal P_K.\mathrm{act}_{B_{\mathrm{dR}}}(g) = \mathrm{act}_{\mathbb Q_\ell, \mathrm{dR}}(g)$ and $\mathcal P_K.\chi(g) = \chi_{\mathbb Q_\ell}(g)$ for all $g \in G_K$, $\mathcal P_K.\varphi = \varphi_B$, $\mathcal P_K.\iota = \iota_B$, $\mathcal P_K.t = t_B$, and for all $K, K' \in \operatorname{FinExt}(\ell)$ and $a \in \mathbb Z$, $\mathcal P_K.\mathrm{Fil}^a = \mathcal P_{K'}.\mathrm{Fil}^a$ as subsets of $B_{\mathrm{dR}}$;
- *semilinearity over $\mathbb Q_\ell^{\mathrm{ur}}$ and $\Omega_\ell$:* for all $g \in G_{\mathbb Q_\ell}$ and $c, c' \in \mathbb Q_\ell^{\mathrm{ur}}$ with $g(c) = c'$, $\mathrm{act}_{\mathbb Q_\ell}(g)(c) = c'$ in $B$; and for all $g \in G_{\mathbb Q_\ell}$ and $x \in \Omega_\ell$, $\mathrm{act}_{\mathbb Q_\ell,\mathrm{dR}}(g)(x) = g(x)$ in $B_{\mathrm{dR}}$;
- *Frobenius lift:* for every $K \in \operatorname{FinExt}(\ell)$ and $x \in K_0$ with $\|x\| \le 1$, $\|\mathcal P_K.\sigma(x) - x^\ell\| < 1$;
- *cyclotomic character:* for all $g \in G_{\mathbb Q_\ell}$, $m \in \mathbb N$, and $\zeta \in \Omega_\ell$ with $\zeta^{\ell^m} = 1$, there exists $a \in \mathbb N$ with $\|\chi_{\mathbb Q_\ell}(g) - a\| \le \ell^{-m}$ and $g(\zeta) = \zeta^a$;
- *compatible system of roots of unity:* a sequence $(\zeta_{\mathbb Q_\ell, m})_{m \in \mathbb N}$ in $\Omega_\ell$ with $\zeta_{\mathbb Q_\ell, 0} = 1$, $\zeta_{\mathbb Q_\ell, m+1}^\ell = \zeta_{\mathbb Q_\ell, m}$ for all $m \in \mathbb N$, and $\zeta_{\mathbb Q_\ell, 1} \neq 1$;
- *normalized valuations:* for every $L \in \operatorname{FinExt}(\ell)$, an additive valuation $v_L : L \to \mathbb Q \cup \{\infty\}$ with $v_L(\ell) = 1$ and $0 \le v_L(x) \iff x \in \mathcal O_L$ for all $x \in L$.

<!-- lean: Formalism.BasicNotions.LocTheory -->
**Definition 66 (Global local theory).** Define `LocTheory` to be the type of dependent functions assigning to every prime $\ell$ a local prime package $\mathfrak P_\ell$.

<!-- lean: Formalism.BasicNotions.LocBridge -->
**Definition 67 (Bridge from an abstract local field to $\operatorname{FinExt}(\ell)$).** Let $E_w, \Omega_w$ be fields with $E_w \to \Omega_w$, $G_w \le \operatorname{Aut}_{E_w}(\Omega_w)$ a subgroup, and $O_w$ a topological commutative $\mathbb Z_\ell$-algebra. (Here $G_w$ and $G_{K_w}$ carry the subspace topologies inherited from the Krull topologies on $\operatorname{Aut}_{E_w}(\Omega_w)$ and $G_{\mathbb Q_\ell}$, respectively, and $\mathcal O_{L_w}$ carries the subspace topology inherited from the $\ell$-adic norm topology on $\Omega_\ell$.) A *local bridge* $\mathcal B_w$ consists of:
- a finite extension $K_w \in \operatorname{FinExt}(\ell)$ and a ring homomorphism $j : \Omega_w \to \Omega_\ell$ mapping the image of $E_w$ into $K_w$ such that $K_w \subseteq \overline{j(E_w)}$ (in the topology of $\Omega_\ell$);
- a group isomorphism $e_G : G_w \xrightarrow{\sim} G_{K_w}$ that is a homeomorphism (both $e_G$ and $e_G^{-1}$ continuous) and satisfies $e_G(g)(j(x)) = j(g(x))$ for all $g \in G_w$ and $x \in \Omega_w$;
- a finite extension $L_w \in \operatorname{FinExt}(\ell)$ such that $\tau(x) \in L_w$ for every $\mathbb Q_\ell$-algebra embedding $\tau : K_w \to \Omega_\ell$ and every $x \in K_w$;
- a ring isomorphism $e_O : O_w \xrightarrow{\sim} \mathcal O_{L_w}$ that is a homeomorphism and a $\mathbb Z_\ell$-algebra map ($e_O(z) = z$ for all $z \in \mathbb Z_\ell$, suppressing the algebra maps).

<!-- lean: Formalism.BasicNotions.pullPD -->
**Definition 68 (Pullback of period data along a surjection).** Given a period datum $\mathcal P$ on $(G, Q_p, K_0, K, B, B_{\mathrm{dR}})$, a group $H$, and a surjective group homomorphism $f : H \twoheadrightarrow G$, define the pulled-back period datum $f^*\mathcal P$ on $(H, Q_p, K_0, K, B, B_{\mathrm{dR}})$ by precomposing $\mathrm{act}_B$, $\mathrm{act}_{B_{\mathrm{dR}}}$, and $\chi$ with $f$, leaving $p, K_0, K, \sigma, \varphi, \iota, \mathrm{Fil}, t$ unchanged. The invariant conditions hold because $f$ is surjective: an element fixed by all $h \in H$ is fixed by all $g = f(h) \in G$, hence lies in the image of $K_0$ (resp. $K$). All remaining axioms follow immediately by applying the corresponding axiom of $\mathcal P$ at $f(h)$.

<!-- lean: Formalism.BasicNotions.GKin -->
**Definition 69 (Subgroup embedding for field extensions).** For $K, K' \in \operatorname{FinExt}(\ell)$ with $K \subseteq K'$, define $G_{K' \subseteq K} \le G_K$ to be the preimage of $G_{K'}$ under the inclusion $G_K \hookrightarrow G_{\mathbb Q_\ell}$.

<!-- lean: Formalism.BasicNotions.GKinEquiv -->
**Definition 70 (Isomorphism $G_{K' \subseteq K} \cong G_{K'}$).** For $K, K' \in \operatorname{FinExt}(\ell)$ with $K \subseteq K'$, since every automorphism fixing $K'$ pointwise also fixes $K$ pointwise, we have $G_{K'} \le G_K$. The canonical subgroup-of isomorphism gives a group isomorphism $G_{K' \subseteq K} \xrightarrow{\sim} G_{K'}$.

<!-- lean: Formalism.BasicNotions.pc -->
**Definition 71 (Constructed potentially crystalline datum).** Given a local prime package $\mathfrak P_\ell$, finite extensions $K, K' \in \operatorname{FinExt}(\ell)$ with $K \subseteq K'$, and hypotheses:
- $G_{K' \subseteq K}$ is normal and of finite index in $G_K$;
- for every $g \in G_K$ and $c \in K_0'$, there exists $c' \in K_0'$ with $\mathcal P_K.\mathrm{act}_B(g)(c) = c'$ (suppressing $K_0' \to B$);

we construct a `PotCrysData` datum on $(G_K, \mathbb Q_\ell, K_0, K, K_0', K', B, B_{\mathrm{dR}})$ by setting $H = G_{K' \subseteq K}$, $\mathcal P = \mathcal P_K$, and $\mathcal P' = e^* \mathcal P_{K'}$ where $e : G_{K' \subseteq K} \xrightarrow{\sim} G_{K'}$ is the isomorphism of Definition 70 (surjective since it is a bijection). Agreement of $\mathrm{act}_B$, $\mathrm{act}_{B_{\mathrm{dR}}}$, $\varphi$, $\iota$, $\mathrm{Fil}$, $p$, $t$, and $\chi$ follows directly from the compatibility axioms of $\mathfrak P_\ell$ (since $e(x)$ has the same underlying element in $G_{\mathbb Q_\ell}$ as $x$).

<!-- lean: Formalism.BasicNotions.GK_le -->
**Lemma 72 (Contravariance of Galois groups).** If $K, K' \in \operatorname{FinExt}(\ell)$ satisfy $K \subseteq K'$, then $G_{K'} \le G_K$.

*Proof.* If $g \in G_{K'}$, then $g$ fixes every element of $K'$. For any $x \in K$, since $K \subseteq K'$, we have $x \in K'$, so $g(x) = x$. Hence $g \in G_K$. $\square$

In Definitions 73–78, fix a local bridge $\mathcal B_w$ over $(E_w, \Omega_w, G_w, O_w)$ and a natural number $m \in \mathbb N$.

<!-- lean: Formalism.BasicNotions.LocBridge.toLL -->
**Definition 73 (Coefficient ring embedding into $L_w$).** Define the ring homomorphism $\mathrm{to}_{L_w} : O_w \to L_w$ as the composite $O_w \xrightarrow{e_O} \mathcal O_{L_w} \hookrightarrow L_w$.

<!-- lean: Formalism.BasicNotions.LocBridge.rep -->
**Definition 74 (Induced Galois representation over $L_w$).** Given a matrix representation $r : G_w \to \operatorname{GL}_m(O_w)$, define the $L_w$-linear representation $\mathrm{rep}_{\mathcal B_w}(r) : G_{K_w} \to \operatorname{GL}_{L_w}(L_w^m)$ as the composite
\[G_{K_w} \xrightarrow{e_G^{-1}} G_w \xrightarrow{r} \operatorname{GL}_m(O_w) \xrightarrow{\operatorname{map}(\mathrm{to}_{L_w})} \operatorname{GL}_m(L_w) \hookrightarrow \operatorname{End}_{L_w}(L_w^m),\]
where the last map interprets a matrix as a linear endomorphism of $L_w^m$.

<!-- lean: Formalism.BasicNotions.LocBridge.IsCrysW -->
**Definition 75 (Crystallinity predicate via a bridge).** For a local prime package $\mathfrak P_\ell$ and $r : G_w \to \operatorname{GL}_m(O_w)$, define $\operatorname{IsCrysW}$ to assert that $\mathrm{rep}_{\mathcal B_w}(r)$ is crystalline for $\mathcal P_{K_w}$. (Predicate definition.)

<!-- lean: Formalism.BasicNotions.LocBridge.IsJumpW -->
**Definition 76 (Hodge–Tate jump predicate via a bridge).** For $\mathfrak P_\ell$, $r : G_w \to \operatorname{GL}_m(O_w)$, a $\mathbb Q_\ell$-algebra embedding $\tau : K_w \to L_w$, and $a \in \mathbb Z$, define $\operatorname{IsJumpW}$ to assert that $a$ is a Hodge–Tate jump of $\mathrm{rep}_{\mathcal B_w}(r)$ at $\tau$ for $\mathcal P_{K_w}$. (Predicate definition.)

<!-- lean: Formalism.BasicNotions.LocBridge.IsdRW -->
**Definition 77 (de Rham predicate via a bridge).** For $\mathfrak P_\ell$ and $r : G_w \to \operatorname{GL}_m(O_w)$, define `IsdRW` to assert
\[\dim_{L_w} D_{\mathrm{dR}}\big(\mathcal P_{K_w}, \mathrm{rep}_{\mathcal B_w}(r)\big) = [K_w : \mathbb Q_\ell] \cdot m.\]
(Predicate definition.)

<!-- lean: Formalism.BasicNotions.LocBridge.IsPotCrysW -->
**Definition 78 (Potential crystallinity predicate via a bridge).** For $\mathfrak P_\ell$ and $r : G_w \to \operatorname{GL}_m(O_w)$, define `IsPotCrysW` to assert that there exist $K' \in \operatorname{FinExt}(\ell)$ and an inclusion $h : K_w \subseteq K'$ such that the restriction of $\mathrm{rep}_{\mathcal B_w}(r)$ along the inclusion $G_{K'} \hookrightarrow G_{K_w}$ (Lemma 72) is crystalline for $\mathcal P_{K'}$. (Predicate definition.)

## Section 4. Tilts, Witt Vectors, and Fontaine's Ring $\mathbf A_{\inf}$

Fix a prime $\ell$.

<!-- lean: Formalism.BasicNotions.Loc.OC_l_not_unit -->
**Lemma 79 (Non-invertibility of $\ell$ in $\mathcal O_{\mathbb C_\ell}$).** The natural image of $\ell$ in $\mathcal O_{\mathbb C_\ell} = \mathrm{PadicComplexInt}\ \ell$ is not a unit.

*Proof.* Suppose for contradiction that $\ell$ is a unit in $\mathcal O_{\mathbb C_\ell}$. Since $\mathcal O_{\mathbb C_\ell}$ is the valuation subring of $\mathbb C_\ell$, a unit has multiplicative valuation $1$. On the other hand, the valuation of $\ell$ in $\mathbb C_\ell$ is $1/\ell$. Since $\ell$ is prime, $\ell \ge 2$, whence $1/\ell < 1$, contradicting $1/\ell = 1$. $\square$

<!-- lean: Formalism.BasicNotions.Loc.factOC -->
**Definition 80 (Typeclass witness that $\ell$ is not a unit in $\mathcal O_{\mathbb C_\ell}$).** By Lemma 79, $\ell \notin \mathcal O_{\mathbb C_\ell}^\times$ holds as a `Fact` instance, enabling the construction of `PreTilt` over $\mathcal O_{\mathbb C_\ell}$.

<!-- lean: Formalism.BasicNotions.Loc.OC -->
**Definition 81 (Ring of integers of $\mathbb C_\ell$).** Define $\mathcal O_{\mathbb C_\ell}$ to be the carrier type of `PadicComplexInt l`.

<!-- lean: Formalism.BasicNotions.Loc.OCb -->
**Definition 82 (Tilt of $\mathcal O_{\mathbb C_\ell}$).** Define $\mathcal O_{\mathbb C_\ell}^\flat = \operatorname{PreTilt}(\mathcal O_{\mathbb C_\ell}, \ell) = \varprojlim_{x \mapsto x^\ell} \mathcal O_{\mathbb C_\ell}/(\ell)$, a perfect commutative ring of characteristic $\ell$.

<!-- lean: Formalism.BasicNotions.Loc.Ainf -->
**Definition 83 (Fontaine's ring $\mathbf A_{\inf,\ell}$).** Define $\mathbf A_{\inf,\ell} = W_\ell(\mathcal O_{\mathbb C_\ell}^\flat)$, the ring of $\ell$-typical Witt vectors over $\mathcal O_{\mathbb C_\ell}^\flat$.

<!-- lean: Formalism.BasicNotions.Loc.domOCb -->
**Definition 84 (Integral domain structure on $\mathcal O_{\mathbb C_\ell}^\flat$).** Since $\mathcal O_{\mathbb C_\ell}$ is the ring of integers of the valued field $\mathbb C_\ell$, the pre-tilt $\mathcal O_{\mathbb C_\ell}^\flat$ is an integral domain (`PreTilt.isDomain`).

<!-- lean: Formalism.BasicNotions.Loc.Cb -->
**Definition 85 (Tilt of $\mathbb C_\ell$).** Define $\mathbb C_\ell^\flat = \operatorname{Frac}(\mathcal O_{\mathbb C_\ell}^\flat)$, the fraction field of the integral domain $\mathcal O_{\mathbb C_\ell}^\flat$.

<!-- lean: Formalism.BasicNotions.Loc.charCb -->
**Definition 86 (Characteristic of $\mathbb C_\ell^\flat$).** Because the localization map $\mathcal O_{\mathbb C_\ell}^\flat \hookrightarrow \mathbb C_\ell^\flat$ is injective and $\mathcal O_{\mathbb C_\ell}^\flat$ has characteristic $\ell$, the field $\mathbb C_\ell^\flat$ also has characteristic $\ell$.

<!-- lean: Formalism.BasicNotions.Loc.WCb -->
**Definition 87 (Witt vectors over $\mathbb C_\ell^\flat$).** Define $W_\ell(\mathbb C_\ell^\flat) = \mathrm{WittVector}\ \ell\ \mathbb C_\ell^\flat$.

<!-- lean: Formalism.BasicNotions.Loc.inclW -->
**Definition 88 (Inclusion $\mathbf A_{\inf,\ell} \to W_\ell(\mathbb C_\ell^\flat)$).** Define the ring homomorphism $\mathrm{incl}_W : \mathbf A_{\inf,\ell} \to W_\ell(\mathbb C_\ell^\flat)$ by applying `WittVector.map` to the canonical embedding $\mathcal O_{\mathbb C_\ell}^\flat \hookrightarrow \mathbb C_\ell^\flat$.

<!-- lean: Formalism.BasicNotions.Loc.autCb -->
**Definition 89 (Extension of automorphisms to $\mathbb C_\ell^\flat$).** Given a ring automorphism $g : \mathcal O_{\mathbb C_\ell}^\flat \xrightarrow{\sim} \mathcal O_{\mathbb C_\ell}^\flat$, define $\mathrm{aut}_{\mathbb C_\ell^\flat}(g) : \mathbb C_\ell^\flat \xrightarrow{\sim} \mathbb C_\ell^\flat$ to be the induced ring automorphism of the fraction field $\mathbb C_\ell^\flat$ (via `IsLocalization.ringEquivOfRingEquiv`, using that $g$ preserves non-zero-divisors).

<!-- lean: Formalism.BasicNotions.LocAinf -->
**Definition 90 (Local $\mathbf A_{\inf}$ datum).** Given a local prime package $\mathfrak P_\ell$ at prime $\ell$, a *local $\mathbf A_{\inf}$ datum* $\mathfrak A$ consists of the following data and axioms (all assumed as structure fields, not proved here):
- a group homomorphism $\mathrm{act}_C : G_{\mathbb Q_\ell} \to \operatorname{Aut}_{\mathrm{ring}}(\mathbb C_\ell)$ extending the Galois action on $\Omega_\ell$ (i.e., $\mathrm{act}_C(g)(x) = g(x)$ for $x \in \Omega_\ell$) and acting by isometries ($\|\mathrm{act}_C(g)(y)\| = \|y\|$ for all $y \in \mathbb C_\ell$);
- a group homomorphism $\mathrm{act}_T : G_{\mathbb Q_\ell} \to \operatorname{Aut}_{\mathrm{ring}}(\mathcal O_{\mathbb C_\ell}^\flat)$ compatible with $\mathrm{act}_C$ on coefficients: whenever $\operatorname{proj}_k(x) = y \bmod \ell$ with $y \in \mathcal O_{\mathbb C_\ell}$, there exists $y' \in \mathcal O_{\mathbb C_\ell}$ whose image in $\mathbb C_\ell$ is $\mathrm{act}_C(g)(y)$ and such that $\operatorname{proj}_k(\mathrm{act}_T(g)(x)) = y' \bmod \ell$;
- a compatible system of roots of unity $(\zeta_m)_{m \in \mathbb N}$ in $\mathcal O_{\mathbb C_\ell}$ with $\zeta_0 = 1$, $\zeta_{m+1}^\ell = \zeta_m$ for all $m \in \mathbb N$, $\zeta_1 \neq 1$, and whose image in $\mathbb C_\ell$ equals that of $\mathfrak P_\ell.\zeta_{\mathbb Q_\ell, m}$ for every $m \in \mathbb N$;
- an element $\varepsilon \in \mathcal O_{\mathbb C_\ell}^\flat$ satisfying $\operatorname{proj}_k(\varepsilon) = \zeta_k \bmod \ell$ for all $k \in \mathbb N$;
- an injective ring homomorphism $\iota_{\mathbf A} : \mathbf A_{\inf,\ell} \hookrightarrow B$ (where $B = \mathfrak P_\ell.\mathcal R_\ell.B$) that is $G_{\mathbb Q_\ell}$-equivariant (intertwining the induced Witt-vector map $W_\ell(\mathrm{act}_T(g))$ with $\mathfrak P_\ell.\mathrm{act}_{\mathbb Q_\ell}(g)$) and Frobenius-equivariant (intertwining the Witt-vector Frobenius on $\mathbf A_{\inf,\ell}$ with $\mathfrak P_\ell.\varphi_B$);
- *filtration compatibility:* for every $K \in \operatorname{FinExt}(\ell)$ and $a \in \mathbf A_{\inf,\ell}$, $\mathfrak P_\ell.\iota_B(\iota_{\mathbf A}(a)) \in \mathcal P_K.\mathrm{Fil}^0$, and $\mathfrak P_\ell.\iota_B(\iota_{\mathbf A}(a)) \in \mathcal P_K.\mathrm{Fil}^1$ if and only if $a$ is divisible in $\mathbf A_{\inf,\ell}$ by $\sum_{i=0}^{\ell-1} [\operatorname{Frob}^{-1}(\varepsilon)]^i$;
- *Teichmüller compatibility:* for every $c \in \mathbb Q_\ell^{\mathrm{ur}}$, every integer $m > 0$ with $\ell \nmid m$ and $c^m = 1$ in $\Omega_\ell$, and every $x^\flat \in \mathcal O_{\mathbb C_\ell}^\flat$ such that for each $k \in \mathbb N$ there exists $y \in \mathcal O_{\mathbb C_\ell}$ with $y^{\ell^k} = c$ in $\mathbb C_\ell$, $y^m = 1$, and $\operatorname{proj}_k(x^\flat) = y \bmod \ell$, we have $\iota_{\mathbf A}([x^\flat]) = c$ in $B$ (suppressing the algebra map $\mathbb Q_\ell^{\mathrm{ur}} \to B$).

In Definitions 91–98 and 110–114, fix a local $\mathbf A_{\inf}$ datum $\mathfrak A$ over $\mathfrak P_\ell$.

<!-- lean: Formalism.BasicNotions.LocAinf.actW -->
**Definition 91 (Galois ring endomorphism on $\mathbf A_{\inf,\ell}$).** For $g \in G_{\mathbb Q_\ell}$, define $\mathrm{act}_W(g) : \mathbf A_{\inf,\ell} \to \mathbf A_{\inf,\ell}$ to be the ring endomorphism induced functorially on Witt vectors by $\mathrm{act}_T(g)$.

<!-- lean: Formalism.BasicNotions.LocAinf.actWCb -->
**Definition 92 (Galois ring endomorphism on $W_\ell(\mathbb C_\ell^\flat)$).** For $g \in G_{\mathbb Q_\ell}$, define $\mathrm{act}_{W,\mathbb C_\ell^\flat}(g) : W_\ell(\mathbb C_\ell^\flat) \to W_\ell(\mathbb C_\ell^\flat)$ to be the ring endomorphism induced functorially on Witt vectors by $\mathrm{aut}_{\mathbb C_\ell^\flat}(\mathrm{act}_T(g))$.

<!-- lean: Formalism.BasicNotions.LocAinf.εroot -->
**Definition 93 (Iterated $\ell$-power roots of $\varepsilon$).** For $s \in \mathbb N$, define $\varepsilon^{1/\ell^s} \in \mathcal O_{\mathbb C_\ell}^\flat$ to be the $s$-th iterate of the inverse Frobenius automorphism $\operatorname{Frob}^{-1}$ on $\mathcal O_{\mathbb C_\ell}^\flat$ applied to $\varepsilon$.

<!-- lean: Formalism.BasicNotions.LocAinf.μ -->
**Definition 94 (Fontaine's element $\mu$).** Define $\mu = [\varepsilon] - 1 \in \mathbf A_{\inf,\ell}$.

<!-- lean: Formalism.BasicNotions.LocAinf.ε1 -->
**Definition 95 (The element $\varepsilon_1$).** Define $\varepsilon_1 = \operatorname{Frob}^{-1}(\varepsilon) \in \mathcal O_{\mathbb C_\ell}^\flat$, the unique element with $\varepsilon_1^\ell = \varepsilon$.

<!-- lean: Formalism.BasicNotions.LocAinf.π₁ -->
**Definition 96 (The element $\pi_1$).** Define $\pi_1 = [\varepsilon_1] - 1 \in \mathbf A_{\inf,\ell}$.

<!-- lean: Formalism.BasicNotions.LocAinf.ξ -->
**Definition 97 (Fontaine's generator $\xi$).** Define $\xi = \sum_{i=0}^{\ell-1} [\varepsilon_1]^i \in \mathbf A_{\inf,\ell}$.

<!-- lean: Formalism.BasicNotions.LocAinf.μ_eq -->
**Lemma 98 (Factorization of $\mu$).** In $\mathbf A_{\inf,\ell}$, we have $\mu = \pi_1 \xi$.

*Proof.* Since the Teichmüller lift is multiplicative and $\varepsilon_1^\ell = \varepsilon$, we have $[\varepsilon_1]^\ell = [\varepsilon_1^\ell] = [\varepsilon]$. By the geometric sum identity in the commutative ring $\mathbf A_{\inf,\ell}$,
\[\pi_1 \xi = ([\varepsilon_1] - 1) \sum_{i=0}^{\ell-1} [\varepsilon_1]^i = [\varepsilon_1]^\ell - 1 = [\varepsilon] - 1 = \mu. \quad \square\]

<!-- lean: Formalism.BasicNotions.Loc.zlW -->
**Definition 99 (Canonical map $\mathbb Z_\ell \to W_\ell(R)$).** For any commutative ring $R$ of characteristic $\ell$, define the ring homomorphism $\mathrm{zl}_W(R) : \mathbb Z_\ell \to W_\ell(R)$ as the composite
\[\mathbb Z_\ell \xrightarrow{\sim} W_\ell(\mathbb Z/\ell\mathbb Z) \xrightarrow{W_\ell(\mathrm{cast}_R)} W_\ell(R),\]
where the first map is the inverse of `WittVector.equiv` and $\mathrm{cast}_R : \mathbb Z/\ell\mathbb Z \to R$ is the unique ring homomorphism.

<!-- lean: Formalism.BasicNotions.Loc.algZlWCb -->
**Definition 100 ($\mathbb Z_\ell$-algebra structure on $W_\ell(\mathbb C_\ell^\flat)$).** Equip $W_\ell(\mathbb C_\ell^\flat)$ with the $\mathbb Z_\ell$-algebra structure induced by $\mathrm{zl}_W(\mathbb C_\ell^\flat)$.

<!-- lean: Formalism.BasicNotions.Loc.algZlAinf -->
**Definition 101 ($\mathbb Z_\ell$-algebra structure on $\mathbf A_{\inf,\ell}$).** Equip $\mathbf A_{\inf,\ell}$ with the $\mathbb Z_\ell$-algebra structure induced by $\mathrm{zl}_W(\mathcal O_{\mathbb C_\ell}^\flat)$.

<!-- lean: Formalism.BasicNotions.Loc.map_zlW -->
**Lemma 102 (Naturality of $\mathrm{zl}_W$).** Let $R, S$ be commutative rings of characteristic $\ell$, $f : R \to S$ a ring homomorphism, and $x \in \mathbb Z_\ell$. Then
\[W_\ell(f)\big(\mathrm{zl}_W(R)(x)\big) = \mathrm{zl}_W(S)(x).\]

*Proof.* Let $w \in W_\ell(\mathbb Z/\ell\mathbb Z)$ be the image of $x$ under `WittVector.equiv`$^{-1}$. Because $\mathbb Z/\ell\mathbb Z$ is generated as a ring by $1$, there is a unique ring homomorphism $\mathbb Z/\ell\mathbb Z \to S$; hence $f \circ \mathrm{cast}_R = \mathrm{cast}_S$. In each Witt coordinate $k \in \mathbb N$, `WittVector.map_coeff` yields
\[\big(W_\ell(f)(\mathrm{zl}_W(R)(x))\big)_k = f\big(\mathrm{cast}_R(w_k)\big) = \mathrm{cast}_S(w_k) = \big(\mathrm{zl}_W(S)(x)\big)_k.\]
Since two Witt vectors with identical coordinates are equal, the claim follows. $\square$

<!-- lean: Formalism.BasicNotions.Loc.inclWA -->
**Definition 103 ($\mathbb Z_\ell$-algebra inclusion $\mathbf A_{\inf,\ell} \to W_\ell(\mathbb C_\ell^\flat)$).** Upgrade $\mathrm{incl}_W$ (Definition 88) to a $\mathbb Z_\ell$-algebra homomorphism $\mathrm{incl}_{W,\mathrm{alg}} : \mathbf A_{\inf,\ell} \to W_\ell(\mathbb C_\ell^\flat)$; it preserves $\mathbb Z_\ell$ by Lemma 102 applied to $\mathcal O_{\mathbb C_\ell}^\flat \hookrightarrow \mathbb C_\ell^\flat$.

<!-- lean: Formalism.BasicNotions.Loc.AinfSub -->
**Definition 104 (Image subalgebra of $\mathbf A_{\inf,\ell}$ in $W_\ell(\mathbb C_\ell^\flat)$).** Define $\mathbf A_{\inf,\ell}^{\mathrm{sub}} \subseteq W_\ell(\mathbb C_\ell^\flat)$ to be the range of $\mathrm{incl}_{W,\mathrm{alg}}$ as a $\mathbb Z_\ell$-subalgebra.

<!-- lean: Formalism.BasicNotions.Loc.mapEquivW -->
**Definition 105 (Functorial ring isomorphism on Witt vectors).** For any commutative rings $R, S$ and any ring isomorphism $e : R \xrightarrow{\sim} S$, define the ring isomorphism $W_\ell(e) : W_\ell(R) \xrightarrow{\sim} W_\ell(S)$ with forward map `WittVector.map e` and inverse `WittVector.map e⁻¹`. The two composites are identities because in every Witt coordinate $k$, $e^{-1}(e(x_k)) = x_k$ and $e(e^{-1}(y_k)) = y_k$.

<!-- lean: Formalism.BasicNotions.Loc.mapAlgEquivW -->
**Definition 106 (Functorial $\mathbb Z_\ell$-algebra isomorphism on Witt vectors).** For commutative rings $R, S$ of characteristic $\ell$ (equipped with the $\mathbb Z_\ell$-algebra structures induced by $\mathrm{zl}_W$) and a ring isomorphism $e : R \xrightarrow{\sim} S$, upgrade $W_\ell(e)$ to a $\mathbb Z_\ell$-algebra isomorphism using Lemma 102 to verify $\mathbb Z_\ell$-linearity.

<!-- lean: Formalism.BasicNotions.Loc.autCb_alg -->
**Lemma 107 (Compatibility of $\mathrm{aut}_{\mathbb C_\ell^\flat}$ with localization).** For every ring automorphism $g : \mathcal O_{\mathbb C_\ell}^\flat \xrightarrow{\sim} \mathcal O_{\mathbb C_\ell}^\flat$ and every $x \in \mathcal O_{\mathbb C_\ell}^\flat$,
\[\mathrm{aut}_{\mathbb C_\ell^\flat}(g)\big(\iota_{\mathrm{frac}}(x)\big) = \iota_{\mathrm{frac}}\big(g(x)\big),\]
where $\iota_{\mathrm{frac}} : \mathcal O_{\mathbb C_\ell}^\flat \hookrightarrow \mathbb C_\ell^\flat$ is the fraction-field embedding.

*Proof.* This is the defining extension property of `IsLocalization.ringEquivOfRingEquiv` applied to $g$. $\square$

<!-- lean: Formalism.BasicNotions.Loc.autCb_one -->
**Lemma 108 (Identity preservation for $\mathrm{aut}_{\mathbb C_\ell^\flat}$).** We have $\mathrm{aut}_{\mathbb C_\ell^\flat}(\mathrm{id}) = \mathrm{id}$.

*Proof.* By the universal property of localization, two ring homomorphisms out of $\mathbb C_\ell^\flat = \operatorname{Frac}(\mathcal O_{\mathbb C_\ell}^\flat)$ coincide if they agree after precomposition with $\iota_{\mathrm{frac}} : \mathcal O_{\mathbb C_\ell}^\flat \hookrightarrow \mathbb C_\ell^\flat$. For every $x \in \mathcal O_{\mathbb C_\ell}^\flat$, Lemma 107 gives $\mathrm{aut}_{\mathbb C_\ell^\flat}(\mathrm{id})(\iota_{\mathrm{frac}}(x)) = \iota_{\mathrm{frac}}(\mathrm{id}(x)) = \iota_{\mathrm{frac}}(x)$. $\square$

<!-- lean: Formalism.BasicNotions.Loc.autCb_mul -->
**Lemma 109 (Multiplicativity of $\mathrm{aut}_{\mathbb C_\ell^\flat}$).** For all ring automorphisms $g, h : \mathcal O_{\mathbb C_\ell}^\flat \xrightarrow{\sim} \mathcal O_{\mathbb C_\ell}^\flat$,
\[\mathrm{aut}_{\mathbb C_\ell^\flat}(g \circ h) = \mathrm{aut}_{\mathbb C_\ell^\flat}(g) \circ \mathrm{aut}_{\mathbb C_\ell^\flat}(h).\]

*Proof.* Again, by the universal property of localization it suffices to check equality on $\iota_{\mathrm{frac}}(x)$ for $x \in \mathcal O_{\mathbb C_\ell}^\flat$. Three applications of Lemma 107 give
\[\mathrm{aut}_{\mathbb C_\ell^\flat}(g \circ h)(\iota_{\mathrm{frac}}(x)) = \iota_{\mathrm{frac}}(g(h(x))) = \mathrm{aut}_{\mathbb C_\ell^\flat}(g)(\iota_{\mathrm{frac}}(h(x))) = \mathrm{aut}_{\mathbb C_\ell^\flat}(g)\big(\mathrm{aut}_{\mathbb C_\ell^\flat}(h)(\iota_{\mathrm{frac}}(x))\big). \quad \square\]

<!-- lean: Formalism.BasicNotions.LocAinf.actWHom -->
**Definition 110 (Galois action homomorphism on $\mathbf A_{\inf,\ell}$).** Define the group homomorphism $G_{\mathbb Q_\ell} \to \operatorname{Aut}_{\mathbb Z_\ell\text{-alg}}(\mathbf A_{\inf,\ell})$ sending $g$ to the algebra automorphism induced by $\mathrm{act}_T(g)$ via Definition 106. Preservation of the identity and multiplication is checked coordinatewise on Witt vectors using `WittVector.map_coeff` and the homomorphism property of $\mathrm{act}_T$.

<!-- lean: Formalism.BasicNotions.LocAinf.actWCbHom -->
**Definition 111 (Galois action homomorphism on $W_\ell(\mathbb C_\ell^\flat)$).** Define the group homomorphism $\mathrm{act}^{\mathrm{alg}}_{W,\mathbb C_\ell^\flat} : G_{\mathbb Q_\ell} \to \operatorname{Aut}_{\mathbb Z_\ell\text{-alg}}(W_\ell(\mathbb C_\ell^\flat))$ sending $g$ to the algebra automorphism induced by $\mathrm{aut}_{\mathbb C_\ell^\flat}(\mathrm{act}_T(g))$ via Definition 106 (whose underlying ring endomorphism agrees with $\mathrm{act}_{W,\mathbb C_\ell^\flat}(g)$ from Definition 92). Preservation of the identity and multiplication is checked coordinatewise using `WittVector.map_coeff` together with Lemmas 108 and 109.

<!-- lean: Formalism.BasicNotions.LocAinf.ζ2_prim -->
**Lemma 112 (Primitivity of $\zeta_2$).** The element $\zeta_2 \in \mathcal O_{\mathbb C_\ell}$ is a primitive $\ell^2$-th root of unity.

*Proof.* Using the axioms of $\mathfrak A$, we have $\zeta_2^\ell = \zeta_1 \neq 1$, and
\[\zeta_2^{\ell^2} = (\zeta_2^\ell)^\ell = \zeta_1^\ell = \zeta_0 = 1.\]
Since $\ell$ is prime, the multiplicative order of $\zeta_2$ must equal $\ell^2$ (it divides $\ell^2$ and does not divide $\ell$). Hence $\zeta_2$ is a primitive $\ell^2$-th root of unity. $\square$

<!-- lean: Formalism.BasicNotions.LocAinf.ε_ne_one -->
**Lemma 113 (Non-triviality of $\varepsilon$).** In $\mathcal O_{\mathbb C_\ell}^\flat$, we have $\varepsilon \neq 1$.

*Proof.* Suppose for contradiction that $\varepsilon = 1$. Comparing the $2$-nd coefficient map gives
\[\zeta_2 \bmod \ell = \operatorname{proj}_2(\varepsilon) = \operatorname{proj}_2(1) = 1 \bmod \ell \quad \text{in } \mathcal O_{\mathbb C_\ell}/(\ell),\]
so there exists $b \in \mathcal O_{\mathbb C_\ell}$ with $\zeta_2 - 1 = b \ell$, i.e., $1 - \zeta_2 = (-b)\ell$.

By Lemma 112, $\zeta_2$ is a primitive $\ell^2$-th root of unity. Let $S \subseteq \mathcal O_{\mathbb C_\ell}$ be the finite set of all primitive $\ell^2$-th roots of unity in $\mathcal O_{\mathbb C_\ell}$. Over the integral domain $\mathcal O_{\mathbb C_\ell}$, the $\ell^2$-th cyclotomic polynomial factors as $\Phi_{\ell^2}(X) = \prod_{\nu \in S} (X - \nu)$. Evaluating at $X = 1$ (and using $\Phi_{\ell^2}(1) = \ell$) yields
\[\ell = \prod_{\nu \in S} (1 - \nu).\]
For every $\nu \in S$, since $\nu^{\ell^2} = 1$ and $\zeta_2$ is a primitive $\ell^2$-th root of unity, there exists $i \in \mathbb N$ with $\nu = \zeta_2^i$. Hence
\[1 - \nu = 1 - \zeta_2^i = (1 - \zeta_2) \sum_{j=0}^{i-1} \zeta_2^j.\]
Choosing such a cofactor $c_\nu = \sum_{j=0}^{i-1} \zeta_2^j \in \mathcal O_{\mathbb C_\ell}$ for each $\nu \in S$, we obtain
\[\ell = \prod_{\nu \in S} \big((1 - \zeta_2)\, c_\nu\big) = (1 - \zeta_2)^{|S|} \prod_{\nu \in S} c_\nu = (-b)^{|S|} \ell^{|S|} \prod_{\nu \in S} c_\nu.\]
The cardinality of $S$ is the Euler totient $\varphi_{\mathrm{Euler}}(\ell^2) = \ell(\ell - 1)$. Since $\ell$ is prime, $\ell \ge 2$, so $\ell - 1 \ge 1$ and $|S| = \ell(\ell - 1) \ge 2$. Writing $|S| = (|S| - 2) + 2$, the equation becomes
\[\ell = \ell \cdot \Big((-b)^{|S|}\,\ell^{|S|-2} \prod_{\nu \in S} c_\nu\Big) \cdot \ell.\]
Now $\ell \neq 0$ in $\mathcal O_{\mathbb C_\ell}$ (its image in $\mathbb C_\ell$ is nonzero because $\ell$ is prime). Since $\mathcal O_{\mathbb C_\ell}$ is a domain (subring of $\mathbb C_\ell$), cancelling one factor of $\ell$ gives
\[\ell \cdot \Big((-b)^{|S|}\,\ell^{|S|-2} \prod_{\nu \in S} c_\nu\Big) = 1.\]
Thus $\ell$ is a unit in $\mathcal O_{\mathbb C_\ell}$, contradicting Lemma 79. $\square$

<!-- lean: Formalism.BasicNotions.LocAinf.isUnit_inclW_ξ -->
**Lemma 114 (Invertibility of $\xi$ in $W_\ell(\mathbb C_\ell^\flat)$).** The image $\mathrm{incl}_W(\xi)$ is a unit in $W_\ell(\mathbb C_\ell^\flat)$.

*Proof.* Since $\mathbb C_\ell^\flat$ is a field, a Witt vector in $W_\ell(\mathbb C_\ell^\flat)$ is a unit whenever its $0$-th Witt coordinate is nonzero (`WittVector.isUnit_of_coeff_zero_ne_zero`). Because the $0$-th coordinate map is a ring homomorphism sending each Teichmüller lift $[\varepsilon_1]$ to $\varepsilon_1$, we have
\[\xi_0 = \sum_{i=0}^{\ell-1} \varepsilon_1^i \in \mathcal O_{\mathbb C_\ell}^\flat,\]
and the $0$-th coordinate of $\mathrm{incl}_W(\xi)$ is the image of $\xi_0$ under the injective embedding $\mathcal O_{\mathbb C_\ell}^\flat \hookrightarrow \mathbb C_\ell^\flat$. Suppose for contradiction that this image is $0$. By injectivity, $\sum_{i=0}^{\ell-1} \varepsilon_1^i = 0$ in $\mathcal O_{\mathbb C_\ell}^\flat$. Multiplying by $\varepsilon_1 - 1$ gives
\[\varepsilon - 1 = \varepsilon_1^\ell - 1 = (\varepsilon_1 - 1) \sum_{i=0}^{\ell-1} \varepsilon_1^i = 0,\]
so $\varepsilon = 1$, contradicting Lemma 113. Therefore the $0$-th coordinate of $\mathrm{incl}_W(\xi)$ is nonzero, and $\mathrm{incl}_W(\xi)$ is a unit in $W_\ell(\mathbb C_\ell^\flat)$. $\square$

## Section 5. Étale and Comparison Ties, Situations, and Global Families

We return briefly to the generic setting of Sections 1–2 (group $G$ equipped with a topology, fields $Q_p \to K_0 \to K$, period datum $\mathcal P$ on $(B, B_{\mathrm{dR}})$, coefficient field $F$ with topology, ring $O$ with $O \to F$, valuation $v$, and $n \in \mathbb N$).

<!-- lean: Formalism.BasicNotions.LocLat.actT -->
**Definition 115 (Restricted $G$-action on the lattice submodule).** For a local lattice representation $\mathcal T$ over $(G, Q_p, F, O)$ and $g \in G$, define the $O$-linear endomorphism $\mathrm{act}_{\mathcal T}(g) : M_{\mathcal T} \to M_{\mathcal T}$ by restricting $\rho_{\mathcal T}(g)$ (viewed as an $O$-linear map) to the $G$-stable $O$-submodule $M_{\mathcal T}$.

<!-- lean: Formalism.BasicNotions.TW -->
**Definition 116 (Base-changed lattice module).** For a commutative $O$-algebra $R$ and a local lattice representation $\mathcal T$, define
\[\mathrm{TW}(R, \mathcal T) = R \otimes_O M_{\mathcal T}.\]

<!-- lean: Formalism.BasicNotions.TWmap -->
**Definition 117 (Scalar-endomorphism action on $\mathrm{TW}(R, \mathcal T)$).** Given an $O$-algebra endomorphism $f : R \to R$ and a local lattice representation $\mathcal T$, define the $O$-linear map $\mathrm{TWmap}(f, \mathcal T) = f \otimes \mathrm{id}_{M_{\mathcal T}} : \mathrm{TW}(R, \mathcal T) \to \mathrm{TW}(R, \mathcal T)$.

<!-- lean: Formalism.BasicNotions.TWact -->
**Definition 118 (Diagonal group action on $\mathrm{TW}(R, \mathcal T)$).** Given an $O$-algebra endomorphism $f : R \to R$, a local lattice representation $\mathcal T$, and $g \in G$, define the $O$-linear map $\mathrm{TWact}(f, \mathcal T, g) = f \otimes \mathrm{act}_{\mathcal T}(g) : \mathrm{TW}(R, \mathcal T) \to \mathrm{TW}(R, \mathcal T)$.

<!-- lean: Formalism.BasicNotions.EtTie -->
**Definition 119 (Generic étale comparison tie).** Let $\mathcal W$ be a local Wach module package over $(\mathcal P, F, O, v, n)$. Let $R_A, R_W$ be commutative $O$-algebras equipped with an $O$-algebra homomorphism $\mathrm{incl}_R : R_A \to R_W$, an $O$-algebra endomorphism $\varphi_R : R_W \to R_W$, a family $g_R : G \to \operatorname{End}_{O\text{-alg}}(R_W)$, and a distinguished element $\pi_A \in R_A$. An *étale tie* $\mathcal E_{\text{ét}}$ consists of the following data and axioms (all assumed as structure fields, not proved here):
- $O$-algebra homomorphisms $\mathrm{io} : \mathcal A_n(O) \to R_A$ with $\mathrm{io}(\varpi_n) = \pi_A$, and $\mathrm{io}_{\mathcal E} : \mathcal E_{\mathcal W} \to R_W$ extending $\mathrm{incl}_R \circ \mathrm{io}$ along $\mathcal A_n(O) \to \mathcal E_{\mathcal W}$;
- for every local lattice representation $\mathcal T$, an injective $O$-linear map $j_D(\mathcal T) : D_{\mathcal W}(\mathcal T) \hookrightarrow \mathrm{TW}(R_W, \mathcal T)$ such that:
  - $j_D(\mathcal T)(e \cdot x) = \mathrm{io}_{\mathcal E}(e) \cdot j_D(\mathcal T)(x)$ for all $e \in \mathcal E_{\mathcal W}$ and $x \in D_{\mathcal W}(\mathcal T)$;
  - $j_D(\mathcal T)(\varphi_D(\mathcal T)(x)) = \mathrm{TWmap}(\varphi_R, \mathcal T)(j_D(\mathcal T)(x))$ for all $x \in D_{\mathcal W}(\mathcal T)$;
  - $j_D(\mathcal T)(\gamma_D(\mathcal T)(\mathrm{res}_\Gamma(g))(x)) = \mathrm{TWact}(g_R(g), \mathcal T, g)(j_D(\mathcal T)(x))$ for all $g \in G$ and $x \in D_{\mathcal W}(\mathcal T)$;
  - $\operatorname{span}_{R_W}(\operatorname{im} j_D(\mathcal T)) = \mathrm{TW}(R_W, \mathcal T)$;
  - *functoriality:* for every lattice homomorphism $f : \Lambda_{\mathcal T} \to \Lambda_{\mathcal T'}$ and $x \in D_{\mathcal W}(\mathcal T)$, $j_D(\mathcal T')(\mathrm{map}_{\mathcal W}(f)(x)) = (\mathrm{id}_{R_W} \otimes f|_{M_{\mathcal T}})(j_D(\mathcal T)(x))$;
- *compatibility of $\mathrm{cl}_{K,\mathcal W}$ and $\mathrm{cl}_{\mathcal W}$:* if $\gamma_{K,\mathcal W} = \gamma_{\mathcal W}$, then for every $\mathcal T$ and every pair of cocycles $\mathrm{pr} \in Z^{1,\Delta}_{\mathrm{Wach}}(\mathcal W, \mathcal T)$ and $\mathrm{pr}' \in Z^1_{\mathrm{div}}(\mathcal W, \mathcal T)$ with the same underlying pair in $D_{\mathcal W}(\mathcal T) \times D_{\mathcal W}(\mathcal T)$,
  \[\operatorname{res}^{H^1}_{G_{K_s,\mathcal W}}\big(\mathrm{cl}_{K,\mathcal W}(\mathcal T)(\mathrm{pr})\big) = \mathrm{cl}_{\mathcal W}(\mathcal T)(\mathrm{pr}');\]
- *unit lattice basis:* there exist $e \in D_{\mathcal W}(\mathbf 1_{\mathcal W})$ and $e_0 \in M_{\mathbf 1_{\mathcal W}}$ such that $O e_0 = M_{\mathbf 1_{\mathcal W}}$, $j_D(\mathbf 1_{\mathcal W})(e) = 1 \otimes e_0$, and $N_{\mathcal W}(\mathbf 1_{\mathcal W}) = \mathcal A_n(O) e$;
- *explicit description of $\mathrm{cl}_{\mathcal W}$:* for every $\mathcal T$, $\mathrm{pr} = (y, z) \in Z^1_{\mathrm{div}}(\mathcal W, \mathcal T)$, and $b \in \mathrm{TW}(R_W, \mathcal T)$ satisfying $\mathrm{TWmap}(\varphi_R, \mathcal T)(b) - b = j_D(\mathcal T)(y)$, there exists a lattice cocycle $c \in Z^1(\operatorname{res}_{G_{K_s,\mathcal W}}(\Lambda_{\mathcal T}))$ representing $\mathrm{cl}_{\mathcal W}(\mathcal T)(\mathrm{pr})$ such that for every $g \in G_{K_s,\mathcal W}$ and $t \in M_{\mathcal T}$ with $t = c(g)$:
  - if $\mathrm{res}_\Gamma(g) = 1$, then $1 \otimes t = -\big(\mathrm{TWact}(g_R(g), \mathcal T, g)(b) - b\big)$;
  - if $\mathrm{res}_\Gamma(g) = \gamma_{\mathcal W}$, then $1 \otimes t = j_D(\mathcal T)(z) - \big(\mathrm{TWact}(g_R(g), \mathcal T, g)(b) - b\big)$;
- *explicit description of $\mathrm{cl}_{K,\mathcal W}$:* assuming ($\mathcal P.p = 2 \implies \Delta_{\mathcal W} = \{1\}$), for every $\mathcal T$, $\mathrm{pr} = (y, z) \in Z^{1,\Delta}_{\mathrm{Wach}}(\mathcal W, \mathcal T)$, and $b \in \mathrm{TW}(R_W, \mathcal T)$ satisfying $\mathrm{TWmap}(\varphi_R, \mathcal T)(b) - b = j_D(\mathcal T)(y)$, there exists a lattice cocycle $c \in Z^1(\Lambda_{\mathcal T})$ representing $\mathrm{cl}_{K,\mathcal W}(\mathcal T)(\mathrm{pr})$ such that for every $g \in G$ and $t \in M_{\mathcal T}$ with $t = c(g)$:
  - if $\mathrm{res}_\Gamma(g) \in \Delta_{\mathcal W}$, then $1 \otimes t = -\big(\mathrm{TWact}(g_R(g), \mathcal T, g)(b) - b\big)$;
  - if $\mathrm{res}_\Gamma(g) = \gamma_{K,\mathcal W}$, then $1 \otimes t = j_D(\mathcal T)(z) - \big(\mathrm{TWact}(g_R(g), \mathcal T, g)(b) - b\big)$.

We now specialize to a fixed prime $\ell$ and $L \in \operatorname{FinExt}(\ell)$.

<!-- lean: Formalism.BasicNotions.Loc.RW -->
**Definition 120 (Coefficient-extended Witt ring of $\mathbb C_\ell^\flat$).** Define $R_W(L) = \mathcal O_L \otimes_{\mathbb Z_\ell} W_\ell(\mathbb C_\ell^\flat)$.

<!-- lean: Formalism.BasicNotions.Loc.RA -->
**Definition 121 (Coefficient-extended $\mathbf A_{\inf,\ell}$).** Define $R_A(L) = \mathcal O_L \otimes_{\mathbb Z_\ell} \mathbf A_{\inf,\ell}$.

<!-- lean: Formalism.BasicNotions.Loc.inclR -->
**Definition 122 (Coefficient-extended inclusion).** Define the $\mathcal O_L$-algebra homomorphism $\mathrm{incl}_R(L) = \mathrm{id}_{\mathcal O_L} \otimes \mathrm{incl}_{W,\mathrm{alg}} : R_A(L) \to R_W(L)$.

<!-- lean: Formalism.BasicNotions.Loc.frobW -->
**Definition 123 (Frobenius on $W_\ell(\mathbb C_\ell^\flat)$).** Define the $\mathbb Z_\ell$-algebra endomorphism $\mathrm{frob}_W : W_\ell(\mathbb C_\ell^\flat) \to W_\ell(\mathbb C_\ell^\flat)$ to be the ring endomorphism induced functorially on Witt vectors by the $\ell$-power Frobenius endomorphism $x \mapsto x^\ell$ on $\mathbb C_\ell^\flat$. It is $\mathbb Z_\ell$-linear by Lemma 102.

<!-- lean: Formalism.BasicNotions.Loc.φRW -->
**Definition 124 (Frobenius on $R_W(L)$).** Define the $\mathcal O_L$-algebra endomorphism $\varphi_{R_W}(L) = \mathrm{id}_{\mathcal O_L} \otimes \mathrm{frob}_W : R_W(L) \to R_W(L)$.

<!-- lean: Formalism.BasicNotions.Loc.IsTiltOf -->
**Definition 125 (Tilt compatibility predicate).** For $x \in \Omega_\ell$, $m \in \mathbb N$, and $x^\flat \in \mathcal O_{\mathbb C_\ell}^\flat$, define the proposition $\mathrm{IsTiltOf}(x, m, x^\flat)$ to assert that for every $k \in \mathbb N$, there exists $y \in \mathcal O_{\mathbb C_\ell}$ such that
\[y^{\ell^k} = x \text{ in } \mathbb C_\ell, \qquad y^m = 1, \qquad \text{and} \qquad \operatorname{proj}_k(x^\flat) = y \bmod \ell.\]
(Predicate definition.)

<!-- lean: Formalism.BasicNotions.LocAinf.gRW -->
**Definition 126 (Galois action on $R_W(L)$).** Given a local $\mathbf A_{\inf}$ datum $\mathfrak A$ over $\mathfrak P_\ell$, $L \in \operatorname{FinExt}(\ell)$, and $g \in G_{\mathbb Q_\ell}$, define the $\mathcal O_L$-algebra endomorphism $g_{R_W}(L, g) = \mathrm{id}_{\mathcal O_L} \otimes \mathrm{act}^{\mathrm{alg}}_{W,\mathbb C_\ell^\flat}(g) : R_W(L) \to R_W(L)$, where $\mathrm{act}^{\mathrm{alg}}_{W,\mathbb C_\ell^\flat}(g)$ comes from Definition 111 (its underlying ring endomorphism agrees with $\mathrm{act}_{W,\mathbb C_\ell^\flat}(g)$ from Definition 92).

<!-- lean: Formalism.BasicNotions.EtSit -->
**Definition 127 (Local étale situation).** Let $\mathfrak P_\ell$ be a local prime package, $\mathfrak A$ a local $\mathbf A_{\inf}$ datum over $\mathfrak P_\ell$, $K, L \in \operatorname{FinExt}(\ell)$, $s \in \mathbb N$ with $\mathrm{Good}(K, s, L)$, and $\mathcal W$ a local Wach module package over $(\mathcal P_K, L, \mathcal O_L, v_L, [K_0 : \mathbb Q_\ell])$. An *étale situation* $\mathcal S_{\text{ét}}$ consists of:
- an étale tie $\mathcal E_{\text{ét}}$ (Definition 119) for $\mathcal W$ with $R_A = R_A(L)$, $R_W = R_W(L)$, $\mathrm{incl}_R = \mathrm{incl}_R(L)$, $\varphi_R = \varphi_{R_W}(L)$, $g_R(g) = g_{R_W}(L, g)$, and $\pi_A = 1 \otimes ([\varepsilon^{1/\ell^s}] - 1)$;
- *compatibility on prime-to-$\ell$ roots of unity:* for every $c \in K_0$, every integer $m > 0$ with $\ell \nmid m$ and $c^m = 1$ in $\Omega_\ell$, every $x^\flat \in \mathcal O_{\mathbb C_\ell}^\flat$ satisfying $\mathrm{IsTiltOf}(c, m, x^\flat)$, and every tuple $o : \mathbb Z/[K_0 : \mathbb Q_\ell]\mathbb Z \to \mathcal O_L$ such that $o(i) = \mathrm{emb}(i)(c)$ in $L$ for all $i$,
  \[\mathcal E_{\text{ét}}.\mathrm{io}\big(i \mapsto C(o(i))\big) = 1 \otimes [x^\flat] \quad \text{in } R_A(L).\]
(All conditions are structure fields assumed as part of the datum.)

We now return to the generic setting of Definition 119 to state the comparison tie.

<!-- lean: Formalism.BasicNotions.mulVR -->
**Definition 128 (Right multiplication on $V_{\mathcal T} \otimes_{Q_p} B_{\mathrm{dR}}$).** For a local lattice representation $\mathcal T$ and $b \in B_{\mathrm{dR}}$, define the $F$-linear endomorphism $\mathrm{mul}_{V, B_{\mathrm{dR}}}(b) = \mathrm{id}_{V_{\mathcal T}} \otimes (y \mapsto b y)$ on $V_{\mathcal T} \otimes_{Q_p} B_{\mathrm{dR}}$.

<!-- lean: Formalism.BasicNotions.compKer -->
**Definition 129 (Embedding comparison kernel).** For a local lattice representation $\mathcal T$ and a $Q_p$-algebra homomorphism $\iota : F \to B_{\mathrm{dR}}$, define the $F$-subspace
\[\mathrm{compKer}(\mathcal T, \iota) = \operatorname{span}_F\big\{c \cdot y - \mathrm{mul}_{V, B_{\mathrm{dR}}}(\iota(c))(y) : c \in F,\ y \in V_{\mathcal T} \otimes_{Q_p} B_{\mathrm{dR}}\big\} \subseteq V_{\mathcal T} \otimes_{Q_p} B_{\mathrm{dR}}.\]

<!-- lean: Formalism.BasicNotions.TWincl -->
**Definition 130 (Base-change map on $\mathrm{TW}$).** Given an $O$-algebra homomorphism $f : R \to R'$ between commutative $O$-algebras and a local lattice representation $\mathcal T$, define the $O$-linear map $\mathrm{TW}_{\mathrm{incl}}(f, \mathcal T) = f \otimes \mathrm{id}_{M_{\mathcal T}} : \mathrm{TW}(R, \mathcal T) \to \mathrm{TW}(R', \mathcal T)$.

<!-- lean: Formalism.BasicNotions.CmpTie -->
**Definition 131 (Generic crystalline/de Rham comparison tie).** Keep the setup of Definition 119, and assume $R_A = O \otimes_{Z_\ell} A_{\inf}^{\mathrm{abs}}$ for commutative rings $Z_\ell, A_{\inf}^{\mathrm{abs}}$ with $Z_\ell$-algebra structures on $O$ and $A_{\inf}^{\mathrm{abs}}$. Given an étale tie $\mathcal E_{\text{ét}}$, a ring homomorphism $\iota_{\mathrm{dR}} : A_{\inf}^{\mathrm{abs}} \to B_{\mathrm{dR}}$, an element $p_1 \in A_{\inf}^{\mathrm{abs}}$, and elements $t_S, z_S \in B_{\mathrm{dR}}$, a *comparison tie* $\mathcal E_{\mathrm{cmp}}$ consists of the following data and axioms (all assumed as structure fields, not proved here):
1. *Crystalline level maps $\mathrm{lev}_B$:* for every $\mathcal T$, $i \in \mathbb Z/n\mathbb Z$, and $\zeta \in F$, an additive group homomorphism $\mathrm{lev}_B(\mathcal T, i, \zeta) : N_{\mathcal W}(\mathcal T) \to (\mathbb Z \to V_{\mathcal T} \otimes_{Q_p} B)$ such that:
   - $\mathrm{lev}_B(\mathcal T, i, \zeta)(x)(k) \in D_{\mathrm{cris},\mathrm{emb}(i)}(\mathcal P, \rho_{\mathcal T})$ for all $x \in N_{\mathcal W}(\mathcal T)$ and $k \in \mathbb Z$;
   - for each $x \in N_{\mathcal W}(\mathcal T)$, there exists $m \in \mathbb Z$ with $\mathrm{lev}_B(\mathcal T, i, \zeta)(x)(k) = 0$ for all $k < m$;
   - $\mathrm{lev}_N(\mathcal T, i, \zeta)(x)(k) = \iota_V\big(\mathrm{lev}_B(\mathcal T, i, \zeta)(x)(k)\big)$ for all $x \in N_{\mathcal W}(\mathcal T)$ and $k \in \mathbb Z$;
   - if $\rho_{\mathcal T}$ is crystalline, then $\mathrm{cmp}(\mathcal T)(\mathbf e_i \cdot x) = \mathrm{lev}_B(\mathcal T, i, 1)(x)(0)$ for all $x \in N_{\mathcal W}(\mathcal T)$.
2. *Frobenius compatibility for $\mathrm{lev}_B$:* if $\rho_{\mathcal T}$ is crystalline and $\zeta \in F$ is a primitive $p^j$-th root of unity for some $j \in \mathbb N$, then for all $i \in \mathbb Z/n\mathbb Z$, $x \in N_{\mathcal W}(\mathcal T)$, $m \in \mathbb N$ such that $Q_{\mathcal W}^m \cdot \varphi_D(\mathcal T)(x) \in N_{\mathcal W}(\mathcal T)$, and $k \in \mathbb Z$,
   \[\mathrm{lev}_B(\mathcal T, i, \zeta)\big(Q_{\mathcal W}^m \cdot \varphi_D(\mathcal T)(x)\big)(k) = \sum'_{j' \in \mathbb N} \operatorname{coeff}_{j'}\!\big(\mathrm{lev}(i, \zeta)(Q_{\mathcal W}^m)\big) \cdot \Big(p^{k - j'} \cdot \varphi_{V,B}\big(\mathrm{lev}_B(\mathcal T, i - 1, \zeta^p)(x)(k - j')\big)\Big).\]
3. *$\Gamma_{\mathcal W}$-compatibility for $\mathrm{lev}_B$:* if $\rho_{\mathcal T}$ is crystalline, $g \in \Gamma_{\mathcal W}$, $i \in \mathbb Z/n\mathbb Z$, $\zeta, \zeta' \in F$, $j, a \in \mathbb N$ with $\zeta$ a primitive $p^j$-th root of unity, $j \le v(\chi_\Gamma(g) - a)$ (viewing $\chi_\Gamma(g)$ and $a$ in $F$), and $\zeta' = \zeta^a$, then for all $x \in N_{\mathcal W}(\mathcal T)$ (with $\gamma_D(\mathcal T)(g)(x) \in N_{\mathcal W}(\mathcal T)$) and $k \in \mathbb Z$,
   \[\mathrm{lev}_B(\mathcal T, i, \zeta)\big(\gamma_D(\mathcal T)(g)(x)\big)(k) = \chi_\Gamma(g)^k \cdot \mathrm{lev}_B(\mathcal T, i, \zeta')(x)(k).\]
4. *$\Gamma_{\mathcal W}$- and $\varphi_{\mathcal A}$-compatibility for $\mathrm{lev}$:*
   - under the same hypotheses on $g, i, \zeta, \zeta', j, a$, for all $f \in \mathcal A_n(O)$,
     \[\mathrm{lev}(i, \zeta)\big(\gamma_{\mathcal A}(g)(f)\big) = \operatorname{rescale}(\chi_\Gamma(g))\big(\mathrm{lev}(i, \zeta')(f)\big),\]
     viewing $\chi_\Gamma(g)$ in $F$;
   - if $\zeta \in F$ is a primitive $p^j$-th root of unity for some $j \in \mathbb N$, then for all $i \in \mathbb Z/n\mathbb Z$ and $f \in \mathcal A_n(O)$,
     \[\mathrm{lev}(i, \zeta)\big(\varphi_{\mathcal A}(f)\big) = \operatorname{rescale}(p)\big(\mathrm{lev}(i - 1, \zeta^p)(f)\big),\]
     viewing $p$ in $F$.
5. *de Rham realization map $\beta_{\mathrm{dR}}$:* for every $\mathcal T$, an additive group homomorphism $\beta_{\mathrm{dR}}(\mathcal T) : \mathrm{TW}(O \otimes_{Z_\ell} A_{\inf}^{\mathrm{abs}}, \mathcal T) \to V_{\mathcal T} \otimes_{Q_p} B_{\mathrm{dR}}$ satisfying
   \[\beta_{\mathrm{dR}}(\mathcal T)\big((a \otimes w) \otimes t\big) = (a \cdot t) \otimes \iota_{\mathrm{dR}}(w)\]
   for all $a \in O$, $w \in A_{\inf}^{\mathrm{abs}}$, and $t \in M_{\mathcal T}$.
6. *de Rham expansion identity (`levN_dR`):* if $\rho_{\mathcal T}$ is crystalline, $i \in \mathbb Z/n\mathbb Z$, $\zeta \in F$, $\iota : F \to B_{\mathrm{dR}}$ is a $Q_p$-algebra homomorphism satisfying $\iota(\mathrm{emb}(i)(c)) = c$ (in $B_{\mathrm{dR}}$) for all $c \in K_0$ and $\iota(\zeta) = z_S$, $x \in N_{\mathcal W}(\mathcal T)$, $k \in \mathbb N$, $y \in \mathrm{TW}(O \otimes_{Z_\ell} A_{\inf}^{\mathrm{abs}}, \mathcal T)$ satisfies
   \[\mathrm{TW}_{\mathrm{incl}}(\mathrm{incl}_R, \mathcal T)(y) = \mathrm{incl}_R(1 \otimes p_1)^k \cdot \mathcal E_{\text{ét}}.j_D(\mathcal T)(x),\]
   and $a \in \mathbb N$ satisfies $\mathrm{lev}_N(\mathcal T, i, \zeta)(x)(r) = 0$ for all $r \in \mathbb Z$ with $r < -a$, then there exists $c \in \mathbb Z$ such that for every $M \in \mathbb N$,
   \[\mathrm{mul}_{V, B_{\mathrm{dR}}}(t_S^a)\big(\beta_{\mathrm{dR}}(\mathcal T)(y)\big) - \mathrm{mul}_{V, B_{\mathrm{dR}}}\big(\iota_{\mathrm{dR}}(p_1)^k\big)\!\left(\sum_{r=0}^{M-1} \mathrm{mul}_{V, B_{\mathrm{dR}}}(t_S^r)\big(\mathrm{lev}_N(\mathcal T, i, \zeta)(x)(r - a)\big)\right)\]
   belongs to $\mathrm{compKer}(\mathcal T, \iota) + \mathrm{Fil}^{M - c}(V_{\mathcal T} \otimes_{Q_p} B_{\mathrm{dR}})$.

Returning to a fixed prime $\ell$:

<!-- lean: Formalism.BasicNotions.CmpSit -->
**Definition 132 (Local comparison situation).** Given a local prime package $\mathfrak P_\ell$, a local $\mathbf A_{\inf}$ datum $\mathfrak A$, extensions $K, L \in \operatorname{FinExt}(\ell)$, $s \in \mathbb N$ with $\mathrm{Good}(K, s, L)$, a local Wach module package $\mathcal W$, and an étale situation $\mathcal S_{\text{ét}}$, a *comparison situation* $\mathcal S_{\mathrm{cmp}}$ consists of:
- a comparison tie $\mathcal E_{\mathrm{cmp}}$ (Definition 131) for $\mathcal S_{\text{ét}}.\mathcal E_{\text{ét}}$ with $Z_\ell = \mathbb Z_\ell$, $A_{\inf}^{\mathrm{abs}} = \mathbf A_{\inf,\ell}$, $\iota_{\mathrm{dR}} = \mathfrak P_\ell.\iota_B \circ \mathfrak A.\iota_{\mathbf A}$, $p_1 = \mathfrak A.\pi_1$, $t_S = \ell^{-s} \cdot \mathfrak P_\ell.\iota_B(\mathfrak P_\ell.t_B)$ (with $\ell^{-s} \in \mathbb Q_\ell$ acting via $\mathbb Q_\ell \to B_{\mathrm{dR}}$), and $z_S = \mathfrak P_\ell.\zeta_{\mathbb Q_\ell, s}$ (viewed in $B_{\mathrm{dR}}$);
- $\mathfrak P_\ell.\iota_B(\mathfrak A.\iota_{\mathbf A}(\mathfrak A.\mu)) - \mathfrak P_\ell.\iota_B(\mathfrak P_\ell.t_B) \in \mathcal P_K.\mathrm{Fil}^2$;
- there exists $w_0 \in \mathcal P_K.\mathrm{Fil}^0$ such that $\mathfrak P_\ell.\iota_B(\mathfrak A.\iota_{\mathbf A}(\mathfrak A.\pi_1)) \cdot w_0 = 1$.

<!-- lean: Formalism.BasicNotions.LocHW -->
**Definition 133 (Local Wach module family at a prime $\ell$).** Given a local prime package $\mathfrak P_\ell$, a *local Wach family* $\mathcal H$ consists of:
- for every $K, L \in \operatorname{FinExt}(\ell)$ and $s \in \mathbb N$ with $h : \mathrm{Good}(K, s, L)$, a local Wach module package $\mathcal W(K, s, L, h)$ over $(\mathcal P_K, L, \mathcal O_L, v_L, [K_0 : \mathbb Q_\ell])$ with level parameter $\mathcal W(K, s, L, h).s = s$;
- *projectivity over $\mathbb Z_\ell[\![u]\!]$:* for every such $(K, s, L, h)$ and every local lattice representation $\mathcal T$ over $(G_K, \mathbb Q_\ell, L, \mathcal O_L)$, the module $N_{\mathcal W(K, s, L, h)}(\mathcal T)$ is projective as a $\mathbb Z_\ell[\![u]\!]$-module under the scalar action restricted along $\mathrm{zl}_{\mathcal A}(L, [K_0 : \mathbb Q_\ell]) : \mathbb Z_\ell[\![u]\!] \to \mathcal A_{[K_0:\mathbb Q_\ell]}(\mathcal O_L)$ (Definition 60).

<!-- lean: Formalism.BasicNotions.LocFon -->
**Definition 134 (Local Fontaine/étale family at a prime $\ell$).** Given $\mathfrak P_\ell$, $\mathfrak A$, and a local Wach family $\mathcal H$, a *local Fontaine family* $\mathcal F$ assigns to every $K, L \in \operatorname{FinExt}(\ell)$ and $s \in \mathbb N$ with $h : \mathrm{Good}(K, s, L)$ an étale situation $\mathcal S_{\text{ét}}(K, s, L, h)$ for $\mathcal H.\mathcal W(K, s, L, h)$.

<!-- lean: Formalism.BasicNotions.LocCmpT -->
**Definition 135 (Local comparison family at a prime $\ell$).** Given $\mathfrak P_\ell$, $\mathfrak A$, $\mathcal H$, and $\mathcal F$, a *local comparison family* $\mathcal C$ assigns to every $K, L \in \operatorname{FinExt}(\ell)$ and $s \in \mathbb N$ with $h : \mathrm{Good}(K, s, L)$ a comparison situation $\mathcal S_{\mathrm{cmp}}(K, s, L, h)$ for $\mathcal F.\mathcal S_{\text{ét}}(K, s, L, h)$.

<!-- lean: Formalism.BasicNotions.HWOf -->
**Definition 136 (Global Wach family).** Given a global local theory $\mathfrak L$, define `HWOf` $\mathfrak L$ to be the type of dependent functions assigning to every prime $\ell$ a local Wach family $\mathcal H_\ell$ for $\mathfrak L(\ell)$.

<!-- lean: Formalism.BasicNotions.FonOf -->
**Definition 137 (Global Fontaine family).** Given $\mathfrak L$, a family $\mathfrak A_{\mathrm{fam}}$ assigning to every prime $\ell$ a local $\mathbf A_{\inf}$ datum over $\mathfrak L(\ell)$, and $\mathfrak H \in \mathrm{HWOf}(\mathfrak L)$, define `FonOf` $\mathfrak L\ \mathfrak A_{\mathrm{fam}}\ \mathfrak H$ to be the type of dependent functions assigning to every prime $\ell$ a local Fontaine family $\mathcal F_\ell$ for $(\mathfrak L(\ell), \mathfrak A_{\mathrm{fam}}(\ell), \mathfrak H(\ell))$.

<!-- lean: Formalism.BasicNotions.CmpOf -->
**Definition 138 (Global comparison family).** Given $\mathfrak L$, $\mathfrak A_{\mathrm{fam}}$, $\mathfrak H$, and $\mathfrak F \in \mathrm{FonOf}(\mathfrak L, \mathfrak A_{\mathrm{fam}}, \mathfrak H)$, define `CmpOf` $\mathfrak L\ \mathfrak A_{\mathrm{fam}}\ \mathfrak H\ \mathfrak F$ to be the type of dependent functions assigning to every prime $\ell$ a local comparison family $\mathcal C_\ell$ for $(\mathfrak L(\ell), \mathfrak A_{\mathrm{fam}}(\ell), \mathfrak H(\ell), \mathfrak F(\ell))$.

<!-- lean: Formalism.BasicNotions.LocHW.IsPt -->
**Definition 139 (Point-embedding compatibility predicate).** Given a local Wach family $\mathcal H$ over $\mathfrak P_\ell$, extensions $K, L \in \operatorname{FinExt}(\ell)$, $s \in \mathbb N$ with $h : \mathrm{Good}(K, s, L)$, a letter index $i \in \mathbb Z/[K_0 : \mathbb Q_\ell]\mathbb Z$, an element $\zeta \in L$, and a $\mathbb Q_\ell$-algebra embedding $\tau : K_s \to L$, define the proposition $\mathrm{IsPt}(\mathcal H, h, i, \zeta, \tau)$ to assert:
1. for all $x \in K_0$ and $y \in K_s$ with $y = x$ in $\Omega_\ell$, $\tau(y) = \mathcal H.\mathcal W(K, s, L, h).\mathrm{emb}(i)(x)$;
2. for all $y \in K_s$ with $y = \mathfrak P_\ell.\zeta_{\mathbb Q_\ell, s}$ in $\Omega_\ell$, $\tau(y) = \zeta$.

(Predicate definition.)
