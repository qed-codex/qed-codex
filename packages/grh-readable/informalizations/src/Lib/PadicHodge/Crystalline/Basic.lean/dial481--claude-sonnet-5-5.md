---
module: "src/Lib/PadicHodge/Crystalline/Basic.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d43affd6a7031189c501a52118cbd61cef90ab5c37af9c689a8149f5779674ef", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 62, "undecided": 14, "verified": 3, "wrong": 45}
---

# Setting

- The module is one noncomputable section. It begins in the namespace `New.Period`, passes to `New.Lift` for one short part, and returns to `New.Period`.
- $p$ is a natural number carrying a `New.ThePrime p` instance, so $p$ is prime. Only the classes `OverGp` and `GroupOverGp` are stated for a bare primality fact.
- Notation: $\mathbb Z_p,\mathbb Q_p,\mathbb C_p$ are the $p$-adic integers, the $p$-adic numbers and the completed algebraic closure. All tensor products $\otimes$ are over $\mathbb Z_p$ unless said otherwise.
- $G_p$ is `Gp p`, the absolute Galois group of $\mathbb Q_p$. It acts on `PadicAlgCl p` and on $\mathbb C_p$ by the completion action.
- $B_{\max}$ is `Bmax`. It is a domain and an algebra over every ring that is an algebra over $B^+$. The monoid $\mathbb N\times G_p$ (`FrobGal`) acts on it by ring maps, and $G_p$ acts through the right factor. The Frobenius is `frobEnd`.
- The first section (definitions) has these ambient variables.
  - `Γ, R, T` are types in arbitrary universes.
  - $\Gamma$ is a group.
  - $R$ is a commutative ring and a $\mathbb Z_p$-algebra.
  - $T$ is an abelian group, a module over both $R$ and $\mathbb Z_p$, and these structures are compatible.
  - `𝒥 : OverGp Γ p` is an instance.
  - $\rho$ is an $R$-linear representation of $\Gamma$ on $T$.
  - $B$ is a commutative $\mathbb Z_p$-algebra and $u\in\mathbb Z$.
  - The Frobenius section also has $\gamma:R\to\mathbb C_p$, a $\mathbb Z_p$-algebra homomorphism.
- In `New.Lift`, the types $T,T',T'',A,A'$ lie in `Type` (universe $0$). $T,T',T''$ are $\mathbb Z_p$-modules, $A,A'$ are commutative $\mathbb Z_p$-algebras, and $b:T\to T'\to T''$ is $\mathbb Z_p$-bilinear.
- The Admissible section has these ambient variables.
  - Groups $\Gamma,\Gamma'$.
  - Coefficient rings $R,R'$ with modules $T,T'$, all compatible with $\mathbb Z_p$.
  - Representations $\rho,\sigma$ of $\Gamma$ on $T$ over $R$, and $\rho'$ of $\Gamma$ on $T'$ over $R'$.
  - Filters $F,F'$ on $\Gamma$.
  - Commutative $\mathbb Z_p$-algebras $B,B'$ with a monoid $M$ acting by ring maps and commuting with $\mathbb Z_p$.
  - A $\mathbb Z_p$-algebra map $B\to B'$ forming a scalar tower and compatible with $M$.
  - A $\mathbb Z_p$-linear $f:T\to T'$ and a homomorphism $\varphi:\Gamma'\to\Gamma$.
  - Elements $m,n\in M$ and $g,k\in\mathrm{End}_R T$.
- In the last section, $\iota$ is a finite type with decidable equality. $B$ is a $\mathbb Z_p$-algebra with a $G_p$-action commuting with $\mathbb Z_p$. $e$ is a $\mathbb Z_p$-basis of $T$ indexed by $\iota$.

Shorthand used below: $\mathrm{act}_B(m,f)$ denotes `tensorAction B m f`.

## D1. `New.Period.OverGp` (class)

Parameters: a group $\Gamma$ (any universe, explicit) and $p\in\mathbb N$ (an out-parameter, explicit), with primality of $p$ as an instance argument.

Fields, in order:
1. `toGp`, a group homomorphism $\Gamma\to G_p$.
2. `isOpen_range`, a fact that the range of `toGp` is open in $G_p$.

The second field is registered as an instance, and `toGp` is exported.

## D2. `New.Period.GroupOverGp` (class)

Parameter: $p$ (an out-parameter), with primality of $p$ as an instance.

Fields:
1. `G`, a type in `Type` (universe $0$).
2. `group`, a group structure on `G`.
3. `overGp`, an `OverGp` structure on `G` over $p$.

The last two fields are registered as instances.

## D3. `New.Period.instCoeSortGroupOverGpType` (instance)

A coercion to sort, from `GroupOverGp p` to `Type`, sending a bundled object to its underlying type `G`.

## D4. `New.Period.tensorAction` (def)

Explicit arguments: the ring $B$, then $m\in M$, then $f\in\mathrm{End}_R T$. The monoid $M$ is implicit, acts on $B$ by ring maps, and commutes with $\mathbb Z_p$.

The value is the $\mathbb Z_p$-linear endomorphism of $B\otimes T$ that is the tensor product of two maps. The first is $b\mapsto m\cdot b$ on $B$. The second is $f$, viewed as $\mathbb Z_p$-linear. On pure tensors, $b\otimes t\mapsto (m b)\otimes f(t)$.

## D5. `New.Period.fixedPeriods` (def)

Arguments: $\rho$, $B$ (with a $G_p$-action commuting with $\mathbb Z_p$) and a filter $F$ on $\Gamma$.

It is the set of $x\in B\otimes T$ such that, $F$-eventually in $g\in\Gamma$, $\mathrm{act}_B(\mathrm{toGp}(g),\rho(g))(x)=x$.

## D6. `New.Period.IsAdmissible` (def)

Arguments: $\rho$ and a filter $F$ on $\Gamma$. The proposition is that the $B_{\max}$-span of the fixed periods for $B=B_{\max}$ and $F$ is all of $B_{\max}\otimes T$.

## D7. `New.Period.IsCrystalline` (abbrev)

Argument: $\rho$. It means admissibility of $\rho$ for the top filter on $\Gamma$.

## D8. `New.Period.crysCocycles` (def)

An $R$-submodule of the module of functions $\Gamma\to T$. The carrier is the set of $c$ for which some $y\in B_{\max}\otimes T$ satisfies, for all $g$,
$$1\otimes c(g)=\mathrm{act}_{B_{\max}}(\mathrm{toGp}(g),\rho(g))(y)-y.$$

Closure properties:
- Addition: witnesses add, so $y+z$ works for $c+d$.
- Zero: $0$ is a witness.
- Scalars: for $a\in R$, let $A$ be the $\mathbb Z_p$-endomorphism $\mathrm{id}_{B_{\max}}\otimes(a\cdot)$. It commutes with the action, and $A(1\otimes c(g))=1\otimes a c(g)$. So $A(y)$ witnesses $ac$.

## D9. `New.Period.IsWeilPair` (def)

Arguments: $s\in G_p$ and $m\in\mathbb N$. The proposition is that $s^{-1}$ satisfies `IsFrob` for the valuation ring of $\overline{\mathbb Q}_p$ with $q=p^m$. That is, $s^{-1}$ stabilises that valuation ring and acts as $x\mapsto x^{p^m}$ modulo the maximal ideal on integral elements.

## D10. `New.Period.isWeilPair_zero_iff` (theorem)

Statement: for $s\in G_p$, `IsWeilPair s 0` holds iff $s$ lies in the inertia group of the valuation ring of $\overline{\mathbb Q}_p$ in $G_p$.

Proof: unfold the definition and use $p^0=1$. Then membership of $s^{-1}$ in the subgroup is equivalent to membership of $s$ (`inv_mem_iff`). The inertia group is defined as the set of elements satisfying `IsFrob` with $q=1$.

## D11. `New.Period.χ` (abbrev)

The character $\Gamma\to\mathbb Z_p^\times$ obtained by composing `toGp` with the $p$-adic cyclotomic character of $G_p$.

## D12. `New.Period.nearOne` (def)

Argument: $\Gamma$, explicit. It is the filter on $\Gamma$ given by the preimage (comap) along `toGp` of the neighbourhood filter of $1\in G_p$.

## D13. `New.Period.eventually_nearOne_apply_eq` (theorem)

Statement: for $c\in$ `PadicAlgCl p`, $\mathrm{toGp}(g)(c)=c$ holds eventually in $g$ along `nearOne Γ`.

Proof: the stabiliser of $c$ in $G_p$ is a neighbourhood of $1$, because $\sigma\mapsto\sigma c$ is locally constant (`isLocallyConstant_smul`) and $1\cdot c=c$. Its preimage under `toGp` belongs to the comap filter. The claim follows by `filter_upwards`.

## D14. `New.Period.Dpcris` (abbrev)

Argument: $\rho$. It is the set of fixed periods for $B_{\max}$ and the filter `nearOne Γ`, a subset of $B_{\max}\otimes T$.

## D15. `New.Period.IsPotentiallyCrystalline` (abbrev)

Argument: $\rho$. It is admissibility of $\rho$ for the filter `nearOne Γ`.

## D16. `New.HasHodgeTateWeight` (def)

This is in the root namespace `New`. Arguments: $\rho$, $u\in\mathbb Z$ and $y\in\mathbb C_p\otimes T$. The proposition is that for all $g\in\Gamma$,
$$\mathrm{act}_{\mathbb C_p}(\mathrm{toGp}(g),\rho(g))(y)=\big(\chi_{\mathrm{cyc}}(\mathrm{toGp}\,g)^{-u}\big)\cdot y.$$
Here $\chi_{\mathrm{cyc}}$ is the cyclotomic character of $G_p$, and the unit of $\mathbb Z_p$ acts by scalars after coercion to $\mathbb Z_p$.

## D17. `New.Period.matrixRep` (abbrev)

Arguments: a finite type $n$ with decidable equality (implicit) and a homomorphism $r:\Gamma\to GL_n(R)$. It is the $R$-linear representation of $\Gamma$ on $R^n$ in which $g$ acts by multiplication by the matrix $r(g)$.

## D18. `New.Period.hodgeTateMaps` (def)

Arguments: $\rho,\gamma,u$. It is a submodule over `PadicAlgCl p` of the space of maps $T\to\mathbb C_p$ that are semilinear along the ring map underlying $\gamma$.

The carrier consists of those $f$ such that, for each $x\in T$, the following holds eventually in $g$ along `nearOne Γ`:
$$f(\rho(g)x)=\chi(g)^{-u}\cdot\big(\mathrm{toGp}(g)\cdot f(x)\big).$$
Here $\mathrm{toGp}(g)$ acts on $\mathbb C_p$ and the unit acts as a $\mathbb Z_p$-scalar.

Closure properties:
- Addition and zero: use `filter_upwards` on the two eventual statements.
- Scalars $c\in$ `PadicAlgCl p`: use D13, so that $g$ eventually fixes $c$. The action on $\mathbb C_p$ agrees with that on `PadicAlgCl p` after coercion (`smul_coe_Cp`).

## D19. `New.Period.jump` (def)

Arguments: $\rho,\gamma,u$. It is the dimension of `hodgeTateMaps ρ γ u` over `PadicAlgCl p`, as a natural number (`finrank`).

## D20. `New.Period.HasJumps` (def)

Arguments: $\rho,\gamma$ and a multiset $J$ of integers. The proposition is that for every $u\in\mathbb Z$, `jump ρ γ u` equals the multiplicity of $u$ in $J$.

## D21. `New.Period.linearFrob` (def)

Arguments: $\rho$, $s\in\Gamma$ and $m\in\mathbb N$. The value is a $B_{\max}$-linear endomorphism of $B_{\max}\otimes T$. It is chosen by Hilbert's epsilon operator for the following predicate on $\beta$: for all $d\in$ `Dpcris ρ`,
$$\beta(d)=\mathrm{act}_{B_{\max}}\big((m,\mathrm{toGp}\,s),\rho(s)\big)(d),$$
where the pair $(m,\mathrm{toGp}\,s)$ is an element of `FrobGal`. So it is a witness when one exists, and arbitrary otherwise.

## D22. `New.Period.linearFrob_eq_tensorAction_of_exists` (theorem)

Hypotheses: $\rho,s,m$, and that some $B_{\max}$-linear endomorphism $\beta$ satisfies the predicate of D21. Conclusion: for all $d\in$ `Dpcris ρ`, `linearFrob ρ s m` applied to $d$ equals the right side of that predicate.

Proof: this is `Classical.epsilon_spec` applied to the existence hypothesis.

## D23. `New.Period.IsPotentiallyCrystalline.linearFrob_eq` (theorem)

Hypotheses: $\rho$ implicit and potentially crystalline; $s,m$ and a $B_{\max}$-linear endomorphism $\beta$ implicit; and the statement that $\beta$ satisfies the predicate of D21. Conclusion: `linearFrob ρ s m` $=\beta$.

Proof: two $B_{\max}$-linear maps agreeing on a spanning set are equal (`LinearMap.ext_on`). The set `Dpcris ρ` spans by potential crystallinity. On $d\in$ `Dpcris ρ`, apply D22 with witness $\beta$, then the hypothesis on $\beta$.

## D24. `New.Period.coeffEnd` (def)

Explicit arguments: $R$ and $T$. It is a ring homomorphism $R\to\mathrm{End}_{B_{\max}}(B_{\max}\otimes T)$. It is the underlying ring map of the algebra map obtained by composing the scalar-multiplication map $R\to\mathrm{End}_{\mathbb Z_p}(T)$ (`Algebra.lsmul`) with the base-change homomorphism of endomorphisms (`End.baseChangeHom`). So $r\mapsto\mathrm{id}\otimes(r\cdot)$.

## D25. `New.Period.IsKilledBy` (def)

Arguments: $\rho$, $s\in\Gamma$, $m\in\mathbb N$ and $P\in R[X]$. The proposition is the conjunction of two statements. One is that $\rho$ is potentially crystalline. The other is that the polynomial $P$, evaluated through `coeffEnd` at the endomorphism `linearFrob ρ s m` (`eval₂`), is $0$.

## D26. `New.Period.isKilledBy_iff` (theorem)

Statement: `IsKilledBy ρ s m P` iff the two conjuncts of D25 hold. The proof is `Iff.rfl`.

## D27. `New.Period.IsKilledBy.isPotentiallyCrystalline` (theorem)

From `IsKilledBy ρ s m P` it concludes that $\rho$ is potentially crystalline. The proof takes the left component via D26.

## D28. `New.Period.IsKilledBy.eval₂_eq_zero` (theorem)

From `IsKilledBy ρ s m P` it concludes that the evaluation of $P$ at `linearFrob ρ s m` through `coeffEnd` is $0$. The proof takes the right component via D26.

## D29. `New.Period.flat_padicInt_of_algebra_padic` (instance)

For a commutative ring $B$ (any universe) that is a $\mathbb Z_p$-algebra and a $\mathbb Q_p$-algebra with a scalar tower $\mathbb Z_p,\mathbb Q_p,B$, the module $B$ is flat over $\mathbb Z_p$. The proof is transitivity of flatness through $\mathbb Q_p$ (`Module.Flat.trans`).

## D30. `New.Period.nearOne_eq_nhds_one` (theorem)

Hypotheses: $\Gamma$ is a topological space and `toGp` is an open embedding. Conclusion: `nearOne Γ` equals the neighbourhood filter of $1$ in $\Gamma$.

Proof: unfold `nearOne` and use that for an open embedding the neighbourhood filter is the comap of the neighbourhood filter at the image (`IsOpenEmbedding.nhds_eq_comap`). The image of $1$ is $1$.

## D31. `New.Period.localFieldOf` (abbrev, noncomputable)

Argument: $\Gamma$. It is the intermediate field of `PadicAlgCl p` over $\mathbb Q_p$ that is the fixed field of the subgroup `range toGp` of $G_p$ (`fixedFieldOf`).

## D32. `New.Period.mem_localFieldOf` (theorem)

Statement: $x\in$ `PadicAlgCl p` lies in `localFieldOf Γ` iff $\mathrm{toGp}(g)(x)=x$ for all $g\in\Gamma$. The proof is `simp`.

## D33. `New.Period.exists_gp_eq_algHom` (theorem)

Statement: for every $\mathbb Z_p$-algebra homomorphism $\gamma:$ `PadicAlgCl p` $\to\mathbb C_p$ there is $s\in G_p$ with $\gamma(x)=s(x)$ for all $x$. The right side is coerced into $\mathbb C_p$.

Proof: extend $\gamma$ to a $\mathbb Q_p$-algebra map $\gamma'$, using that $\mathbb Q_p$ is the localisation of $\mathbb Z_p$ at its nonzero elements. Take $s$ to be $\gamma'$ with codomain restricted to `PadicAlgCl p` (`restrictNormal'`). The value is checked with `AlgHom.restrictNormal_commutes` and the identification of coercions.

## D34. `New.Period.nhds_one_le_map_nearOne` (theorem)

Statement, with $\Gamma$ explicit: the neighbourhood filter of $1\in G_p$ is $\le$ the image under `toGp` of `nearOne Γ`.

Proof: the range of `toGp` is open and contains $1$, so it is in the neighbourhood filter. For a map $\pi$ and filter $\ell$ with $\mathrm{range}\,\pi\in\ell$, $\pi_*\pi^*\ell=\ell$ (`map_comap_of_mem`). The inequality is the `.ge` direction.

## D35. `New.Lift.instLinearOrderIdealOFlat` (instance)

A noncomputable instance of a linear order on the ideals of `OFlat`, with classical decidability in scope. It is found by plain instance inference, with no construction in this module.

## D36. `New.Lift.baseChangePairing` (def)

Explicit argument: $b$. The ring $A$ is implicit. The value is an $A$-bilinear map $(A\otimes T)\times(A\otimes T')\to A\otimes T''$. It is obtained from `liftBaseChange A` of the composite of $b$ with the base-change homomorphism $\mathrm{Hom}(T',T'')\to\mathrm{Hom}(A\otimes T',A\otimes T'')$. On pure tensors, $(a\otimes t,a'\otimes t')\mapsto aa'\otimes b(t,t')$.

## D37. `New.Lift.baseChangePairing_map_of_map_mul` (theorem)

Hypotheses:
- A $\mathbb Z_p$-linear $\psi:A\to A'$.
- $\mathbb Z_p$-linear endomorphisms $f,f',f''$ of $T,T',T''$.
- `h_equiv`: $b(ft,f't')=f''(b(t,t'))$ for all $t,t'$.
- `hψ_mul`: $\psi(aa')=\psi(a)\psi(a')$ for all $a,a'$.
- $x\in A\otimes T$ and $y\in A\otimes T'$.

Conclusion: the pairing of $(\psi\otimes f)(x)$ and $(\psi\otimes f')(y)$ equals $(\psi\otimes f'')$ applied to the pairing of $x$ and $y$.

Proof: induction on $x$. The sum case follows by additivity. For a pure tensor $a\otimes t$, induct on $y$ in the same way. In the pure-pure case, unfold the pairing and simplify using `smul_tmul'`, `h_equiv` and `hψ_mul`.

## D38. `New.Lift.baseChangePairing_map` (theorem)

The same statement as D37. The only difference is that the multiplicativity hypothesis comes last and has a default proof by `simp`. The proof is an application of D37.

## D39. `New.Period.overZp` (abbrev, noncomputable)

Argument: $\rho$. It is the $\mathbb Z_p$-linear representation of $\Gamma$ on $T$ in which $g$ acts as $\rho(g)$ regarded as $\mathbb Z_p$-linear (`actionRep`).

## D40. `New.Period.instIsTorsionFreeBmaxTensorProductPadicInt` (instance)

For a $\mathbb Z_p$-module $T$, the $B_{\max}$-module $B_{\max}\otimes T$ is torsion-free.

Proof: `cancelBaseChange` gives a $B_{\max}$-linear identification of $B_{\max}\otimes_{\mathbb Q_p}(\mathbb Q_p\otimes T)$ with $B_{\max}\otimes T$. The former is free over $B_{\max}$, since $\mathbb Q_p\otimes T$ is a $\mathbb Q_p$-vector space. So $B_{\max}\otimes T$ is free, hence torsion-free over the domain $B_{\max}$.

## D41. `New.Period.periodTensorMap` (def, noncomputable)

Explicit arguments: $B$, $B'$ and $f:T\to T'$. It is the $B$-linear map $B\otimes T\to B'\otimes T'$ given by `AlgebraTensorModule.map` of the algebra map $B\to B'$ (as a linear map) and $f$. On pure tensors, $b\otimes t\mapsto\bar b\otimes f(t)$.

## D42. `New.Period.baseChange_eq_periodTensorMap` (theorem)

Statement: the base change of $f$ to $B$ equals `periodTensorMap B B f`. The proof is `rfl`.

## D43. `New.Period.tensorAction_smul` (theorem)

Statement: for $b\in B$ and $x\in B\otimes T$,
$$\mathrm{act}_B(m,g)(b x)=(m b)\cdot\mathrm{act}_B(m,g)(x).$$

Proof: induction on $x$. The sum case is additivity. For pure tensors, unfold the definition and use `smul_tmul'`.

## D44. `New.Period.tensorAction_periodTensorMap` (theorem)

Hypotheses: $g\in\mathrm{End}_R T$, $g'\in\mathrm{End}_{R'}T'$, `hf`: $f(gx)=g'(fx)$ for all $x\in T$, $m\in M$ and $x\in B\otimes T$.

Conclusion: applying $\mathrm{act}_{B'}(m,g')$ after `periodTensorMap B B' f` gives the same result as applying `periodTensorMap B B' f` after $\mathrm{act}_B(m,g)$.

Proof: induction on $x$. For pure tensors, unfold and use `hf`. The compatibility of $M$ with the algebra map comes from the distributivity assumption on $B\to B'$.

## D45. `New.Period.tensorAction_tensorAction` (theorem)

Statement: $\mathrm{act}_B(m,g)\circ\mathrm{act}_B(n,k)=\mathrm{act}_B(mn,gk)$ on $B\otimes T$.

Proof: induction on the element. For pure tensors, use `mul_smul`.

## D46. `New.Period.mem_fixedPeriods_iff` (theorem)

Setting: $B$ has a $G_p$-action commuting with $\mathbb Z_p$. Statement: $x$ lies in the fixed periods for $\rho,B,F$ iff the defining eventual condition of D5 holds for $x$. The proof is `Iff.rfl`.

## D47. `New.Period.isAdmissible_of_one_tmul_mem_span` (theorem)

Hypothesis: for every $x\in T$, $1\otimes x$ lies in the $B_{\max}$-span of the fixed periods for $B_{\max}$ and $F$. Conclusion: $\rho$ is admissible for $F$.

Proof: it suffices to show the span contains everything. Write the top module as the base change of the top submodule of $T$ (`baseChange_top`). Its span is generated by the elements $1\otimes x$ (`baseChange_eq_span`). By `span_le`, it suffices that each generator lies in the span, which is the hypothesis.

## D48. `New.Period.fixedPeriods.periodTensorMap_mem` (theorem)

Setting: $B$ has a $G_p$-action commuting with $\mathbb Z_p$. There is an algebra structure $B\to B_{\max}$ with a scalar tower over $\mathbb Z_p$ and compatibility with $G_p$ (`SMulDistribClass`).

Hypotheses: `hf`, that $F$-eventually in $g$, $f(\rho(g)x)=\rho'(g)(f x)$ for all $x\in T$; and $x$ is a fixed period for $\rho,B,F$.

Conclusion: `periodTensorMap B Bmax f x` is a fixed period for $\rho',B_{\max},F$.

Proof: apply `filter_upwards` to the fixedness of $x$ and `hf`. Rewrite using D44 with $M=G_p$, then use the fixedness of $x$.

## D49. `New.Period.Bmax.pUnit` (def, noncomputable)

A unit of $B_{\max}$: the unit associated to the image of $p$ under $B^+\to B_{\max}$. Here $p$ is a unit in $B^+$ (`BPlus.isUnit_p`).

## D50. `New.Period.Bmax.coe_pUnit` (theorem)

Statement: the underlying element of `Bmax.pUnit` is $p$. The proof is `simp` after unfolding.

## D51. `New.Period.exists_tate_twist_unit` (theorem)

Hypotheses: $c\in\mathbb Z$, and `hσ`: $\sigma(g)x=\chi(g)^c\cdot\rho(g)x$ for all $g\in\Gamma$, $x\in T$.

Conclusion: there is a unit $t\in B_{\max}^\times$ such that for all $n\in\mathbb N$, $g\in\Gamma$ and $y\in B_{\max}\otimes T$,
$$\mathrm{act}_{B_{\max}}\big((n,\mathrm{toGp}\,g),\sigma(g)\big)(t y)=\big(t\cdot \mathrm{pUnit}^{-nc}\big)\cdot\mathrm{act}_{B_{\max}}\big((n,\mathrm{toGp}\,g),\rho(g)\big)(y).$$
The exponent $-nc$ is the integer $n\cdot(-c)$.

Proof:
1. By `exists_tPeriod`, take $\tau\in A_{\max}$ associated to $\mu p$ with $\varphi\tau=p\tau$ and $g\tau=\chi_{\mathrm{cyc}}(g)\tau$ for $g\in G_p$.
2. The image of $\mu$ in $B_{\max}$ is a unit, by `isUnit_smul_of_dvd_mu` applied to the identity element of `FrobGal`. With D50, the image of $\tau$ is a unit $u$ of $B_{\max}$.
3. Take $t=u^{-c}$.
4. Show $(n,\mathrm{toGp}\,g)\cdot\tau=p^n\cdot(\mathrm{toGp}\,g\cdot\tau)$. This is done by iterating $\varphi$, using `FrobGal.smul_def` and `smul_frobEnd`.
5. Deduce, by commutativity, the unit identity $u\,\mathrm{pUnit}^n\,\chi(g)=(n,\mathrm{toGp}\,g)\cdot u$.
6. Raise this to the power $-c$ using `zpow_mul` and `mul_zpow`.
7. Conclude by induction on $y$ (sum case, then pure tensors), using `hσ`.

## D52. `New.Period.IsAdmissible.tate_twist` (theorem)

Hypotheses: $\rho$ admissible for $F$, $c\in\mathbb Z$, and `hσ` as in D51. Conclusion: $\sigma$ is admissible for $F$.

Proof:
1. Take $t$ from D51.
2. At $n=0$, the action with the pair $(1,g)$ is the action of $g$ (definitionally). So the $\sigma$-action of $g$ on $ty$ equals $t$ times the $\rho$-action of $g$ on $y$.
3. Hence $y$ a $\rho$-fixed period implies $ty$ a $\sigma$-fixed period.
4. Since $t$ is a unit, membership of $ty$ in a span is equivalent to membership of $y$ (`smul_mem_iff_of_isUnit`). So the $\rho$-span is contained in the $\sigma$-span.
5. Conclude with `eq_top_mono` and admissibility of $\rho$.

## D53. `New.Period.IsAdmissible.mono` (theorem)

Hypotheses: $\rho$ admissible for $F$, and $F'\le F$. Conclusion: $\rho$ admissible for $F'$.

Proof: an eventual statement along $F$ is eventual along $F'$ (`Filter.Eventually.filter_mono`). So the $F$-fixed periods are $F'$-fixed periods. Apply `span_mono` and `eq_top_mono`.

## D54. `New.Period.IsAdmissible.periodTensorMap_mem_span_fixedPeriods` (theorem)

Hypotheses: $\rho$ admissible for $F$; a $\mathbb Z_p$-linear $f:T\to T'$; `hf`, that $F$-eventually $f(\rho(g)x)=\rho'(g)(f x)$ for all $x$; and $x\in B_{\max}\otimes T$.

Conclusion: `periodTensorMap Bmax Bmax f x` lies in the $B_{\max}$-span of the fixed periods for $\rho',B_{\max},F$.

Proof: by admissibility, $x$ lies in the span of the $\rho$-fixed periods. The linear map sends that span into the span of the $\rho'$-fixed periods (`mapsTo_span`), because D48 sends each fixed period to a fixed period.

## D55. `New.Period.IsCrystalline.isPotentiallyCrystalline` (theorem)

Crystalline implies potentially crystalline. The proof is `mono` (D53), since `nearOne Γ` lies below the top filter (`le_top`).

## D56. `New.Period.isAdmissible_of_cyclotomicGp_zpow` (theorem)

Hypotheses: $c\in\mathbb Z$ and `h_act`: $\rho(g)x=\chi(g)^c\cdot x$ for all $g,x$. Conclusion: $\rho$ is admissible for every filter $F$.

Proof:
1. The trivial representation is admissible for $F$. By D47, it suffices that each $1\otimes x$ lies in the span. Each such element is itself a fixed period, by `simp` after unfolding. It is therefore in the span by `subset_span`.
2. Apply D52 to the trivial representation, with $c$ and the twisting hypothesis obtained from `h_act`.

## D57. `New.Period.isAdmissible_comp_iff` (theorem)

Hypotheses: $\varphi:\Gamma'\to\Gamma$; `h_open`, that the range of `toGp` composed with $\varphi$ is open in $G_p$; and a filter $F$ on $\Gamma'$. Here $\Gamma'$ carries the `OverGp` structure with map `toGp ∘ φ` and openness proof `h_open`.

Conclusion: $\rho\circ\varphi$ is admissible for $F$ iff $\rho$ is admissible for the image filter $\varphi_*F$. The proof is `Iff.rfl`.

## D58. `New.Period.map_nearOne` (theorem)

Hypotheses: `toGp` is injective; $\varphi$ and `h_open` as in D57. Conclusion: the image under $\varphi$ of `nearOne Γ'` (for the induced `OverGp` structure) equals `nearOne Γ`.

Proof:
1. The image under `toGp` of that image filter is the neighbourhood filter of $1$. This holds by `map_comap_of_mem`, since the range of `toGp ∘ φ` is open and contains $1$.
2. Unfold `nearOne Γ` as the comap of the neighbourhood filter, and substitute step 1.
3. Cancel using `comap_map` and injectivity.

## D59. `New.Period.IsPotentiallyCrystalline.comp` (theorem)

Hypotheses: `h_open` as in D57, implicit, and $\rho$ potentially crystalline. Conclusion: $\rho\circ\varphi$ is potentially crystalline for the induced `OverGp` structure on $\Gamma'$.

Proof:
1. The image under $\varphi$ of `nearOne Γ'` is $\le$ `nearOne Γ`. This uses `tendsto_comap_iff` and `map_comap_le`.
2. By D53, $\rho$ is admissible for that smaller filter.
3. D57 gives admissibility of $\rho\circ\varphi$ for `nearOne Γ'`.

## D60. `New.Period.repMatrix` (def, noncomputable)

Arguments: $\rho$ and a basis $e$ of $T$ over $\mathbb Z_p$ indexed by $\iota$. It is the homomorphism $\Gamma\to\mathrm{Mat}_{\iota}(\mathbb Z_p)$ obtained by composing `overZp ρ` with the equivalence `toMatrixAlgEquiv e`. So $g\mapsto$ the matrix of $\rho(g)$ in the basis $e$.

## D61. `New.Period.coordAction` (def, noncomputable)

Arguments: $\rho$ and $e$. It is a $\mathbb Z_p$-linear representation of $\Gamma$ on $\iota\to B$. For $g\in\Gamma$, the operator is the composite of two maps.
- First, apply $\mathrm{toGp}(g)$ coordinatewise, via the $G_p$-action on $B$ (`actionRep`).
- Second, multiply the column vector by the matrix $\mathrm{repMatrix}\ \rho\ e\ g$, with entries mapped into $B$ by the algebra map.

The identity law is checked by `aesop`. Multiplicativity is checked by `simp`, using `mul_smul`, `mulVec_eq_sum` and `Finset.smul_sum`.

## D62. `New.Period.equivFun_tensorAction` (theorem)

Hypotheses: $g\in\Gamma$ and $y\in B\otimes T$. Let $\mathrm{co}$ be the coordinate isomorphism $B\otimes T\to(\iota\to B)$ attached to the base-changed basis `e.baseChange B`.

Conclusion:
$$\mathrm{co}\Big(\mathrm{act}_B(\mathrm{toGp}\,g,\rho(g))(y)\Big)=\mathrm{coordAction}(g)\big(\mathrm{co}(y)\big).$$

Proof: extensionality in the coordinate $i$. Expand $y$ as the sum of coordinates times basis vectors (`sum_repr`) and push the maps through the sum. Pull out scalars using D43, so that the $G_p$-action appears on the coordinates. Finally unfold the definitions of `tensorAction`, `coordAction`, `repMatrix` and `toMatrixAlgEquiv_apply`, and use `mulVec_eq_sum`.
