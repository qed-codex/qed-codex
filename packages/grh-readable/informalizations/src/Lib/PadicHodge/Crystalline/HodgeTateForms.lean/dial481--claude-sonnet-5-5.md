---
module: "src/Lib/PadicHodge/Crystalline/HodgeTateForms.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3c91d55264a925a5ddd6ec6377b95de649117dd91a41c007e98ef698072ca90b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 6, "verified": 2, "wrong": 0}
---

# Setting

All declarations lie in the namespace `New.Period`. The following are opened: `Filter`, `Module`, `Submodule`, `LinearMap`, `Fintype`, `Finset`, `Set`, `RingHomClass`, `FaithfulSMul`.

The ambient variables are the following.
- $p:\mathbb N$, with the class `ThePrime p` in force (so $p$ is prime).
- Types $\Gamma, R, T$, each in an arbitrary universe, together with a type $\iota$ in an arbitrary universe. None of them is required to lie in `Type`.
- $\Gamma$ is a group.
- $R$ is a commutative ring with an algebra structure over $\mathbb Z_p$.
- $T$ is an additive commutative group and an $R$-module.
- $\Gamma$ carries an `OverGp Γ p` structure, so there is a homomorphism `toGp` $:\Gamma\to G_p=\mathrm{Gal}(\overline{\mathbb Q}_p/\mathbb Q_p)$ with open image.
- Implicit variables: a representation $\rho$ of $\Gamma$ on $T$ over $R$ (`Representation R Γ T`), and a $\mathbb Z_p$-algebra homomorphism $\gamma:R\to\mathbb C_p$.

No `IsScalarTower` or `Module ℤ_[p] T` hypothesis is part of the ambient variables.

Notation: $\mathbb C_p$ is `ℂ_[p]`, and $\overline{\mathbb Q}_p$ is `PadicAlgCl p`. The type $T\to_{\gamma}\mathbb C_p$ denotes the $\gamma$-semilinear maps $f:T\to\mathbb C_p$. These satisfy $f(rx)=\gamma(r)f(x)$ and form a $\mathbb C_p$-vector space. The cyclotomic character of $\Gamma$ is $\chi$.

Partway through the module a further variable `[F : Module.Finite R T]` is introduced. It is in force for D5 through D8 (the third, fourth, sixth and eighth statements use it).

The single definition is noncomputable. Instances and lemmas are ordinary.

---

## D1. `New.Period.evalOnBasis`

Definition (noncomputable). Parameters: $\iota,R,T,\gamma$ and the ambient data are implicit, and a basis $b:\mathrm{Basis}\ \iota\ R\ T$ is explicit.

It is a $\mathbb C_p$-linear equivalence
$$(T\to_\gamma\mathbb C_p)\ \simeq_{\mathbb C_p}\ (\iota\to\mathbb C_p).$$
It is built from the linear map $f\mapsto (i\mapsto f(b_i))$, shown to be bijective.

- Injectivity: two semilinear maps that agree on the basis are equal, by `Basis.ext`.
- Surjectivity: given $c:\iota\to\mathbb C_p$, equip $\mathbb C_p$ with the $R$-algebra structure coming from $\gamma$. Let $b.\mathrm{constr}$ be the linear extension of $c$ along the basis. Its underlying additive map is $\gamma$-semilinear and takes the value $c_i$ at $b_i$.

---

## D2. `New.Period.instIsAlgebraicPadicIntPadicAlgCl_lib`

Instance: $\overline{\mathbb Q}_p$ is algebraic over $\mathbb Z_p$ (`Algebra.IsAlgebraic ℤ_[p] (PadicAlgCl p)`).

Proof: $\overline{\mathbb Q}_p$ is algebraic over $\mathbb Q_p$ (`PadicAlgCl.isAlgebraic`). Since $\mathbb Q_p$ is the fraction field of $\mathbb Z_p$, `IsFractionRing.comap_isAlgebraic_iff` transfers this to algebraicity over $\mathbb Z_p$.

---

## D3. `New.Period.exists_algHom_lift`

Statement. Here $\gamma$ is explicit (via `variable (γ) in`). Assume `Algebra.IsAlgebraic ℤ_[p] R`. Then there is a $\mathbb Z_p$-algebra homomorphism $\delta:R\to\overline{\mathbb Q}_p$ such that $\gamma(r)=\delta(r)$ for all $r\in R$, where $\delta(r)$ is viewed in $\mathbb C_p$ via the inclusion.

Proof.
1. Let $\mathrm{incl}:\overline{\mathbb Q}_p\to\mathbb C_p$ be the canonical $\mathbb Z_p$-algebra map.
2. For each $r$, $r$ is algebraic over $\mathbb Z_p$, so $\gamma(r)$ is algebraic over $\mathbb Z_p$. Extending scalars along the injective map $\mathbb Z_p\to\overline{\mathbb Q}_p$, $\gamma(r)$ is algebraic over $\overline{\mathbb Q}_p$, hence integral.
3. By `Variety.IsAbsIntegrallyClosed.mem_range_of_isIntegralElem`, $\gamma(r)$ lies in the range of $\mathrm{incl}$.
4. Since $\mathrm{incl}$ is an injective map of fields, it gives an algebra isomorphism $e:\overline{\mathbb Q}_p\simeq \mathrm{range}(\mathrm{incl})$.
5. Take $\delta=e^{-1}\circ(\gamma$ with codomain restricted to the range$)$. The identity $\gamma(r)=\delta(r)$ follows from $e(e^{-1}x)=x$.

---

## D4. `New.Period.mem_hodgeTateMaps_of_span`

Statement. Assume `Algebra.IsAlgebraic ℤ_[p] R`. Let $\iota$ be a type in any sort (this shadows the ambient $\iota$) and $s:\iota\to T$ a family with $\mathrm{span}_R(\mathrm{range}\, s)=\top$. Let $f:T\to_\gamma\mathbb C_p$ be semilinear and $u\in\mathbb Z$. Assume that for each $i$, eventually along `nearOne Γ` in $g\in\Gamma$,
$$f(\rho(g)s_i)=\chi(g)^{-u}\cdot \mathrm{toGp}(g)\cdot f(s_i),$$
where $\chi(g)^{-u}\in\mathbb Z_p^\times$ is taken as an element of $\mathbb Z_p$. Then $f\in\mathrm{hodgeTateMaps}(\rho,\gamma,u)$.

Proof. Unfold the membership condition: for every $x\in T$, the displayed identity holds eventually near one. Fix $x$ and take $\delta$ from D3. Since $x$ lies in the span of $\mathrm{range}\,s$, argue by span induction.
- Generators $s_i$: this is the hypothesis `h_gen`.
- Zero: the identity is trivial.
- Sums: intersect the two eventual statements (the filter is closed under finite intersection) and add.
- Scalar multiples $r\cdot y$: intersect the statement for $y$ with the statement that `toGp g` fixes $\delta(r)$ for $g$ near 1 (`eventually_nearOne_apply_eq`). Since $\gamma(r)=\delta(r)$ and `toGp g` acts on $\delta(r)$ compatibly with the completion (`smul_coe_Cp`), the identity for $ry$ follows from that for $y$.

---

## D5. `New.Period.instFinitePadicComplexLinearMapToRingHomAlgHomPadicInt_lib`

Instance (with `[Module.Finite R T]` in force): $T\to_\gamma\mathbb C_p$ is a finite $\mathbb C_p$-module.

Proof. Choose a finite generating family $x_1,\dots,x_n$ of $T$ over $R$. The evaluation map $f\mapsto (f(x_i))_i$ into $\mathbb C_p^n$ is linear. It is injective because two semilinear maps agreeing on a spanning family agree (`ext_on_range`). Conclude by `Module.Finite.of_injective`.

---

## D6. `New.Period.hodgeTateMaps.mem_span_same_weight`

Statement (with `[Module.Finite R T]` in force). Let $k:\iota\to\mathbb Z$ and $f:\iota\to(T\to_\gamma\mathbb C_p)$ with $f_i\in\mathrm{hodgeTateMaps}(\rho,\gamma,k_i)$ for every $i$. Let $u\in\mathbb Z$ and $\varphi\in\mathrm{hodgeTateMaps}(\rho,\gamma,u)$ with $\varphi\in\mathrm{span}_{\mathbb C_p}(\mathrm{range}\,f)$. Then
$$\varphi\in\mathrm{span}_{\overline{\mathbb Q}_p}\bigl(f''\{i: k_i=u\}\bigr).$$

Proof.
1. Choose a finite spanning family $x:\mathrm{Fin}\,n\to T$ of $T$ over $R$.
2. By `exists_linearIndependent'`, choose a $\mathbb C_p$-linearly independent subfamily $f\circ a$ (with $a:\kappa\to\iota$) spanning the same $\mathbb C_p$-span as $f$. Then $\kappa$ is finite.
3. Write $\varphi=\sum_{i\in\kappa}c_i\,f_{a(i)}$ with $c_i\in\mathbb C_p$.
4. Claim: for each $i$, eventually for $g\in G_p$ near 1,
$$\chi_{G_p}(g)^{-u+k(a_i)}\cdot g\cdot c_i=c_i,$$
with $\chi_{G_p}=$`cyclotomicGp`.
   - It suffices to prove this for all $i$ simultaneously, eventually along `nearOne Γ` for $g\in\Gamma$ with the character $\chi(g)$ and `toGp g`. The filter statement is then transferred to $\mathrm{nhds}\ 1$ in $G_p$ using `nhds_one_le_map_nearOne`, and `eventually_all` handles the finite conjunction.
   - For $g$ near one, intersect the finitely many hypotheses: $\varphi$ satisfies its weight-$u$ relation on each $x_l$, and each $f_{a(i)}$ satisfies its weight-$k_{a(i)}$ relation on each $x_l$.
   - Using these relations, one shows $\sum_i(\chi(g)^{-u+k(a_i)}\,\mathrm{toGp}(g)c_i)\,f_{a(i)}=\sum_ic_if_{a(i)}$. This is done by composing with the bijection $\rho(g)$ and checking on the spanning family $x$.
   - Linear independence (`Fintype.linearIndependent_iffₛ`) then gives equality of coefficients, which is the claim.
5. Show each term $c_if_{a(i)}$ lies in the target span, and conclude by closure under sums.
   - If $u=k(a_i)$: the claim says $c_i$ is fixed by $g$ near 1. By `exists_algebraic_of_fixed_near_one`, $c_i$ is the image of some $y\in\overline{\mathbb Q}_p$. So $c_if_{a(i)}=y\cdot f_{a(i)}$, which lies in the span because $f_{a(i)}$ is in the image of $\{k=u\}$.
   - If $u\neq k(a_i)$: the claim has the form $\chi^{u'}\cdot g\cdot c_i=\chi^{0}\cdot c_i$ with $u'=-u+k(a_i)\neq0$. By `tate_eq_zero_of_cyclotomicGp_twist`, $c_i=0$, so the term vanishes.

---

## D7. `New.Period.finite_hodgeTateMaps`

Instance (with `[Module.Finite R T]` in force). For each $u\in\mathbb Z$, the $\overline{\mathbb Q}_p$-vector space $\mathrm{hodgeTateMaps}(\rho,\gamma,u)$ is a finite module over $\overline{\mathbb Q}_p$.

Proof.
1. D5 makes the ambient space finite over $\mathbb C_p$. So by `exists_fun_fin_finrank_span_eq` there is a finite family $f:\mathrm{Fin}(\mathrm{finrank})\to\mathrm{hodgeTateMaps}(\rho,\gamma,u)$ whose $\mathbb C_p$-span equals the $\mathbb C_p$-span of the whole set.
2. Apply D6 with the constant weight function $k\equiv u$. Every $\varphi$ in $\mathrm{hodgeTateMaps}(\rho,\gamma,u)$ lies in the $\mathbb C_p$-span of $f$, hence in the $\overline{\mathbb Q}_p$-span of all of $f$.
3. So $\mathrm{hodgeTateMaps}(\rho,\gamma,u)$ is contained in the $\overline{\mathbb Q}_p$-span of a finite set. This span is finitely generated, hence so is the submodule (`Module.Finite.of_fg` with `of_le`).

---

## D8. `New.Period.hasJumps_of_basis`

Statement (with `[Module.Finite R T]` in force). Let $\iota$ be a finite type (`Fintype ι`), $u:\iota\to\mathbb Z$, and $b$ a $\mathbb C_p$-basis of $T\to_\gamma\mathbb C_p$ indexed by $\iota$. Assume $b_i\in\mathrm{hodgeTateMaps}(\rho,\gamma,u_i)$ for all $i$. Then `HasJumps ρ γ J` holds, where $J$ is the multiset $\{u_i:i\in\iota\}$ (the image of the underlying multiset of the full finset under $u$). That is, for each $v\in\mathbb Z$, $\mathrm{jump}(\rho,\gamma,v)$ equals the number of $i$ with $u_i=v$.

Proof. Fix $v$.
1. Show $\mathrm{hodgeTateMaps}(\rho,\gamma,v)=\mathrm{span}_{\overline{\mathbb Q}_p}\bigl(b''\{i:u_i=v\}\bigr)$.
   - For "$\le$": use D6 with $f=b$, $k=u$. Each $\varphi$ lies in the $\mathbb C_p$-span of the basis, since a basis spans.
   - For "$\ge$": each $b_i$ with $u_i=v$ lies in the submodule by hypothesis.
2. The family $i\mapsto b_i$ restricted to $\{i:u_i=v\}$ is linearly independent over $\overline{\mathbb Q}_p$. This follows from linear independence of $b$ over $\mathbb C_p$, by restricting scalars and composing with the injective subtype inclusion.
3. By definition, $\mathrm{jump}(\rho,\gamma,v)=\mathrm{finrank}_{\overline{\mathbb Q}_p}\mathrm{hodgeTateMaps}(\rho,\gamma,v)$. Rewrite with step 1 and use `finrank_span_eq_card` on the independent family. This gives the cardinality of the subtype $\{i:u_i=v\}$.
4. The multiset count of $v$ in the image of $u$ is $\#\{i:u_i=v\}$ (`Multiset.count_map`). A short simplification identifies the two cardinalities.
