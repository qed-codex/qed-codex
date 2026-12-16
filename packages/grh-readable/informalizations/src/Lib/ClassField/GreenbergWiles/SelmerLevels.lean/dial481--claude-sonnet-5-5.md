---
module: "src/Lib/ClassField/GreenbergWiles/SelmerLevels.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c90bb21c371ee4c4f2e01f8a8d16d4f047d24f3e49ebd1acf5c205310fd8db81", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 10, "verified": 3, "wrong": 13}
---

# Setting

All declarations lie in the namespace `New`. Those from D10 to D20 lie in `New.IsLargeLevel`. The module is a `noncomputable section`.

**Conventions.**
- $\Omega$ denotes the fixed algebraic closure of $\mathbb Q$, written `New.Ω`.
- A "place" of $\Omega$ is a valuation subring $B$ of $\Omega$ (`ClosurePlace`). For $a\in\Omega$, $B(a)$ is the value of $a$ under the valuation attached to $B$. In particular $B(N)$ is the value of the natural number $N$.
- `DiscreteUnits Ω` is $\Omega^\times$ written additively. `unitsRep` is the $\mathbb Z$-linear representation of a group acting on $\Omega$ on this module.

**Ambient variables of the first part** (D1 to D20). All types are in `Type`, not an arbitrary universe.
- Types: $G, K, R, X$.
- $G$ is a topological group, $K$ is a field with an `EmbeddedNumberField` structure (a number field with an embedding into $\Omega$, i.e. `[Algebra K Ω]`), and $R$ is a commutative ring.
- $G$ acts on $\Omega$ by ring automorphisms, and `IsProGalois G K Ω` holds.
- $m,N\in\mathbb N$ are explicit, with $m\neq0$ assumed.
- $G$ acts on $X$.
- $I\subseteq G$ is a set (explicit).
- $M$ is a discrete $R$-module over $G$.
- $x$ is a continuous 1-cocycle of $M$.
- $V$ is a discrete $R$-module over $\mathrm{Gal}(\Omega/K)$.
- $v$ is a finite place of $K$ and $B$ is a place of $\Omega$ (both implicit).
- $U$ is an open normal subgroup of $G$ (explicit).
- The namespaces `NeZero`, `NumberField`, `Pointwise`, `MulSemiringAction`, `Set` and `QuotientGroup` are open.

A declaration uses only the variables it mentions.

**Ambient variables of the second part** (D21 to D26, in a section "EquivariantUnits" inside `New`).
- $G$ is an explicit type, and $K$ is a type (implicit).
- $G$ is a topological group, $K$ is a number field, and $N\neq0$ is a natural number (explicit).
- From D23 on, in addition, $\Omega$ is a $K$-algebra (`[Algebra K Ω]`), $G$ acts on $\Omega$, and `IsProGalois G K Ω` holds.
- The lemma D23 restates its own variables explicitly.
- D24 drops the assumption $N\ne0$.

---

## D1. `New.IsTameGeneratorFor`

A predicate (`Prop`) with parameters $m$ (explicit, $m\ne 0$), $A$ (a place of $\Omega$) and $\gamma\in G$, all explicit.

$\gamma$ is a tame generator for $m$ at $A$ when two conditions hold.
1. $\gamma$ lies in the inertia group of $A$.
2. There are a unit $\pi\in K^\times$ and an element $y\in\Omega^\times$ (additively) such that:
   - $\pi$ is a uniformiser for $A$ (`IsUniformiser`);
   - $m\cdot y$ equals the image of $\pi$ under `DiscreteUnits.ofBase`, i.e. $y$ is an $m$-th root of $\pi$;
   - $\gamma\cdot y - y$ equals the chosen primitive $m$-th root of unity `(rootPowHom Ω m).1 1`, in additive notation.

## D2. `New.exists_isTameGeneratorFor`

Explicit arguments: $G$, $m$, and a hypothesis $h$ that $B$ lies over $v$. The conclusion is that some $\gamma\in G$ is a tame generator for $m$ at $B$.

Proof.
1. `IsPlaceOver.exists_uniformiser` gives $\pi\in K^\times$. Its $v$-valuation is $\exp(-1)$, and its image in the fixed field of the decomposition group is a uniformiser.
2. `DiscreteUnits.exists_nsmul` ($\Omega$ is algebraically closed) gives $y$ with $m\cdot y=\pi$, so $y^m=\pi$ in $\Omega$.
3. Let $\zeta$ be the primitive $m$-th root of unity `(rootPowHom Ω m).1 1` (`isPrimitiveRoot_rootPowHom_one`). Then $(\zeta y)^m=y^m$.
4. `IsPlaceOver.isLocalGalois_and_residueCard_eq_and_isUniformiser` makes the decomposition group a local Galois group.
5. `IsLocalGalois.exists_inertia_smul_eq_of_pow_eq` (with $0<m$) gives an inertia element $\gamma$ with $\gamma y=\zeta y$. Additively, $\gamma\cdot y-y=\zeta$.
6. `IsPlaceOver.isUniformiser_iff` turns the uniformiser statement over the fixed field into the one required.

## D3. `New.PlaceAboveLevel`

A definition: for $N\in\mathbb N$, a type in `Type`. It is the disjoint union (sum type) of two sets.
- The set of valuation subrings $B$ of $\Omega$ with $B(N)<1$.
- The set of infinite places of $\Omega$.

It is declared (derived) `Nonempty`.

## D4. `New.instMulActionPlaceAboveLevel`

An instance giving a $G$-action on `PlaceAboveLevel N`. It is the sum of two actions.
- On $\{B: B(N)<1\}$ the action is the translation $g\cdot B$ of valuation subrings. This set is stable, by `smul_apply_smul_lt_one_iff`.
- On infinite places of $\Omega$ the action goes through the homomorphism $G\to\mathrm{Aut}_{\mathbb Q}(\Omega)$ (`toAlgAut G ℚ Ω`) and the natural action of automorphisms.

## D5. `New.instMulActionQuotientSubgroupQuotientSubtypeMem_lib`

For a group $G$ acting on a type $X$ and a normal subgroup $Q$, an action of $G/Q$ on the set of $Q$-orbits in $X$.
- The action is $\bar a\cdot[x]=[a x]$.
- Well-definedness: if $a\equiv b$ mod $Q$ and $x=qy$ with $q\in Q$ (the relation `orbitRel Q X x y`), then $aqb^{-1}\in Q$ (by normality of $Q$ and $ab^{-1}\in Q$) and $(aqb^{-1})\cdot(by)=a(qy)=ax$, so $[ax]=[by]$.
- The unit and multiplication axioms are inherited from the $G$-action on $X$.

## D6. `New.DiscreteModule.Z1.eq_zero_on_decompGroup`

Hypotheses, in order:
- $M$ a discrete $R$-module over $G$.
- $x$ a continuous 1-cocycle of $M$.
- $v$ a finite place of $K$, $B$ a place of $\Omega$, $\varphi\in G$.
- $h$: $B$ lies over $v$.
- $h\varphi$: $\varphi$ is a Frobenius for $B$ with $q=v.q$ (`IsFrob B v.q φ`).
- $x$ vanishes on the inertia group of $B$.
- $x(\varphi)=0$.

Conclusion: $x$ vanishes on the whole decomposition group of $B$.

Proof. The zero set $\{g: x(g)=0\}$ of a cocycle is a subgroup (`cocycleKer`). It is open, because $x$ is continuous into a discrete space. It contains the inertia group and $\varphi$. Apply `IsPlaceOver.decompGroup_le` to this open subgroup.

## D7. `New.selmerZ1`

A definition of a submodule of $\mathrm{Gal}(\Omega/K)\to V$. Explicit parameters, in order:
- $V$ (a discrete module over $\mathrm{Gal}(\Omega/K)$);
- $S$, a set of finite places;
- $A$, a choice of a place of $\Omega$ for each finite place $v$ of $K$;
- $L$, a family of submodules $L_v$ of the functions from the decomposition group of $A_v$ to $V$;
- $P$, a set of finite places.

It is the intersection of four submodules of functions $z$.
1. The continuous 1-cocycles `Z1 V.ρ`.
2. Those $z$ that are zero on the set `inertiaAbove (S ∪ P)ᶜ`, the union of inertia groups of places above places outside $S\cup P$.
3. Those $z$ such that, for every $v\in S$, the restriction of $z$ to the decomposition group of $A_v$ lies in $L_v$.
4. Those $z$ that vanish at every complex conjugation $c$ (every $c$ with `IsComplexConj c`).

## D8. `New.finite_cocycles_unramified_outside`

Hypotheses: $V$ a discrete $R$-module over $G$ whose underlying set is finite, and $S$ a finite set of finite places of $K$.

Conclusion: the set of continuous 1-cocycles $z$ of $V$ such that $z(g)=0$ for all $v\notin S$, all places $A$ over $v$, and all $g$ in the inertia group of $A$, is finite.

Proof.
1. `exists_openNormalSubgroup_apply_eq` (applied to continuity of the action) gives an open normal subgroup $N_0$ acting trivially on $V$. Let $U=N_0\cap\ker(\text{cyclotomic character mod }3)$. This is open by `isOpen_ker_cyclotomicCharMod`. $U$ acts trivially on $V$, and the mod-3 character is trivial on $U$.
2. The set of places of the fixed field of $U$ lying over $S$ is finite, by `tendsto_place_comap_cofinite`.
3. `exists_superset_sup_idelesUnitOff_eq_top` gives a finite set $T$ of places of that fixed field containing it, with principal ideles together with the ideles that are units off $T$ generating everything.
4. Define an additive map `res` on all functions $G\to V$ by sending $z$ to the pair consisting of the function $q\mapsto z(\bar q^{-1})$, where $\bar q$ is the chosen representative of a coset $q\in G/U$, together with the restrictions of $z$ to the decomposition groups in $U$ of `placeOver w`, for $w\in T$.
5. The target is finite. $G/U$ is finite. For each $w\in T$ the local group of 1-cocycles is finite by `IsLocalGalois.finite_Z1`, with the local Galois property coming from `isLocalGalois_and_residueCard_eq_and_isUniformiser`. So it suffices to show that `res` is injective on the set, and then apply `Set.Finite.of_injOn`.
6. Injectivity.
   - Let $z_1,z_2$ be in the set with $\mathrm{res}\,z_1=\mathrm{res}\,z_2$, and put $z=z_1-z_2$. It is a cocycle with $\mathrm{res}\,z=0$.
   - Restricted to $U$, $z$ is a cocycle for the trivial action on $V$.
   - Apply `QZChar.eq_zero_of_unramified_off` with $T$. Its hypotheses are checked as follows.
     - A complex conjugation $c\in U$ would give $1=-1$ in $(\mathbb Z/3)^\times$, by `IsComplexConj.cyclotomicCharMod_eq_neg_one`. This is absurd.
     - Vanishing on decomposition groups at $w\in T$ comes from $\mathrm{res}\,z=0$.
     - Vanishing on inertia at $w\notin T$: $w$ lies over a place $w\!\downarrow K\notin S$, and `placeOver w` lies over it (`isPlaceOver_below`). So both $z_1$ and $z_2$ vanish there.
   - Hence $z$ vanishes on $U$.
   - For arbitrary $g$, both $z(\bar g^{-1})$ and $z(\bar g^{-1}g)$ vanish, the latter because $\bar g^{-1}g\in U$. The zero set is a subgroup, so $z(g)=0$. Thus $z_1=z_2$.

## D9. `New.selmerZ1.finite_unramified_cocycles`

Hypotheses: $V$ a finite discrete module over $\mathrm{Gal}(\Omega/K)$, and $S$ a finite set of places.

Conclusion: the underlying set of the intersection of the 1-cocycles with the functions vanishing on `inertiaAbove Sᶜ` is finite.

Proof. Apply D8 with $G=\mathrm{Gal}(\Omega/K)$. Our set is a subset of the set in D8. If $v\notin S$, $A$ lies over $v$, and $g$ is in the inertia group of $A$, then $g\in$ `inertiaAbove Sᶜ`, so $z(g)=0$.

## D10. `New.IsLargeLevel.sUnits`

A definition with explicit $N\in\mathbb N$, a $\mathbb Z$-submodule of $\Omega^\times$ (additively). It consists of the $x$ such that, for every place $B$ with $B(N)=1$, $x$ lies in the unit group of $B$. That is, it is the preimage of the product submodule $\prod_{B:\,B(N)=1}\mathcal O_B^\times$ under the diagonal map $x\mapsto(x)_B$.

## D11. `New.IsLargeLevel.mem_sUnits_iff`

For $x\in\Omega^\times$ (additively), $x\in$ `sUnits N` iff $B(x)=1$ for every place $B$ with $B(N)=1$. $N$ is implicit. The proof is by unfolding the definition.

## D12. `New.IsLargeLevel.fixedSUnits`

An abbreviation, with explicit $N$ and $U$ (an open normal subgroup of $G$). It is the $\mathbb Z$-submodule of $\Omega^\times$ given by the intersection of `sUnits N` with the invariants (`H0`) of $\Omega^\times$ under the underlying subgroup of $U$.

## D13. `New.IsLargeLevel.fixedSUnitsRep`

An abbreviation, with explicit $N$ and $U$. It is a $\mathbb Z$-linear representation of $G/U$ on the module `fixedSUnits N U`. It is obtained by restricting `unitsRep` to this submodule and descending to the quotient `G ⧸ U` via `lift`. Two things must be checked.
- The submodule is $G$-stable.
  - If $B(N)=1$, the translate of $B$ by $g$ also has this property.
  - `isEquiv_comap` transfers the condition "$B(x)=1$" between $B$ and its pullback under $g$.
  - Invariance under $U$ is preserved by $g$ (`unitsRep.le_comap_invariants`, $U$ being normal).
- $U$ acts trivially on the submodule, since its elements are $U$-fixed. This is why the action factors through $G/U$.

## D14. `New.IsLargeLevel.SplitPlaces`

A structure in `Type`, with explicit parameters $m,N,I,U$ and an index type $\iota$ (in `Type`). Fields, in order:
1. `cyclotomicCharMod_eq_one`: every $g\in U$ has trivial cyclotomic character mod $m$.
2. `dvd_level`: $m\mid N$.
3. `v`: a map $\iota\to$ finite places of $K$.
4. `v_injective`: $v$ is injective.
5. `level_notMem`: for each $i$, $N$ (as an element of $\mathcal O_K$) is not in the prime $v_i$.
6. `valuationSubring`: a map $\iota\to$ places of $\Omega$.
7. `isPlaceOver`: for each $i$, the $i$-th valuation subring lies over $v_i$.
8. `φ`: a map $\iota\to G$.
9. `isFrob`: for each $i$, $\varphi_i$ is a Frobenius for the $i$-th subring with $q=(v_i).q$, and $\varphi_i\in U$.
10. `mem_inertia_iff`: for $g\in G$, $g\in I$ iff there are a finite place $w$ of $K$ with $N\notin w$ and $w\notin\operatorname{range}(v)$, and a place $B$ over $w$ such that $g$ lies in the inertia group of $B$.
11. `inertiaGroup_le`: for any finite place $v$ of $K$ with $N\notin v$ and any $B$ over $v$, the inertia group of $B$ is contained in $U$.
12. `principal_sup_idelesUnitOff`: for every intermediate field $F$ of $\Omega/K$ that is a number field and satisfies $F\le$ (the fixed field of $U$), the principal ideles of $F$ together with the finite ideles of $F$ that are units outside $\{w: N\in w\}$ generate all finite ideles of $F$.

After the structure, $m,N,I,U,\iota$ become implicit, and $s$ (a `SplitPlaces`) is an explicit variable.

## D15. `New.IsLargeLevel.ofBase_mem_sUnits`

With $N$ implicit and $x\in K^\times$ ($G$ implicit): the image of $x$ in $\Omega^\times$ via `DiscreteUnits.ofBase` lies in `sUnits N` iff $x$ is an $S$-unit of $K$, with $S=\{w : N\in w\}$.

Proof.
1. For $B$ over $w$: ($B(N)=1\Rightarrow B(x)=1$) iff ($N\notin w\Rightarrow v_w(x)=1$). This follows from `valuation_natCast_eq_one_iff` and `valuationVia_eq_one_iff`.
2. Forward: use $B=$ `placeOver w`.
3. Backward: by contradiction. If $B(x)\ne1$, `exists_isPlaceOver_of_val_ne_one` produces a place $w$ below $B$, and the equivalence of step 1 gives a contradiction.

## D16. `New.IsLargeLevel.SplitPlaces.FrobeniiDetectRoots`

A proposition depending on $s$. For every $y\in\Omega^\times$ (additively): if $m\cdot y\in$ `fixedSUnits N U` and every $\varphi_i$ fixes $y$, then every $g\in U$ fixes $y$.

## D17. `New.IsLargeLevel.mem_sUnits_of_nsmul_mem`

With $m,N,U$ implicit: if $r\in\Omega^\times$, $y\in$ `fixedSUnits N U` and $m\cdot r=y$, then $r\in$ `sUnits N`.

Proof. For $B$ with $B(N)=1$, $B(y)=1$ since $y$ is an $S$-unit. As $y=r^m$, $B(r)^m=1$. Since $m\ne0$, $B(r)=1$.

## D18. `New.IsLargeLevel.SplitPlaces.decompGroup_le`

For $s$ and $i\in\iota$, if $B$ lies over $v_i$, then the decomposition group of $B$ is contained in $U$.

Proof.
1. `IsPlaceOver.exists_smul` gives $g$ with $g\cdot$(the $i$-th subring)$=B$.
2. `IsFrob.conj` shows $g\varphi_ig^{-1}$ is a Frobenius for $B$, again with $q=(v_i).q$.
3. $g\varphi_ig^{-1}\in U$ by normality of $U$ (as $\varphi_i\in U$).
4. The inertia group of $B$ is in $U$ by `inertiaGroup_le` and `level_notMem`.
5. Apply `IsPlaceOver.decompGroup_le` with the open subgroup $U$.

## D19. `New.IsLargeLevel.SplitPlaces.liftToSubgroup`

A definition. Parameters: $s$, then explicit:
- $B$, an open subgroup of $G$;
- $Q$, an open normal subgroup of $B$ (as a group);
- $hUB$: $U\le B$;
- $hUQ$: $U\cap B\le Q$ inside $B$;
- $h_{fix}$: the mod-$m$ cyclotomic character is trivial on $Q$;
- $\sigma$: a map $G/B\to G$;
- $h\sigma$: $\sigma$ is a section, i.e. $\sigma(x)$ lies in the coset $x$.

The result is a `SplitPlaces` structure with data $m$, $N$, the preimage of $I$ in $B$, the group $Q$, and the index type $\iota\times G/B$. The ambient field is the fixed field of $B$, and $B$ acts on $\Omega$ through its action as a subgroup of $G$.

Construction. For $\theta=(i,x)$:
- The subring $\sigma(x)^{-1}\cdot(\text{$i$-th subring of }s)$ lies over $v_i$ (`IsPlaceOver.smul`).
- By `IsPlaceOver.exists_above`, choose a place $w_\theta$ of the fixed field of $B$ lying below this subring and above $v_i$.

Fields:
- $m$-cyclotomic triviality is $h_{fix}$. `dvd_level` is inherited from $s$.
- The place map is $\theta\mapsto w_\theta$.
- The valuation subring is $\sigma(x)^{-1}\cdot$(the $i$-th subring).
- $\varphi_\theta=\sigma(x)^{-1}\varphi_i\,\sigma(x)$. It lies in $U\subseteq B$ by normality, and in $Q$ by $hUQ$.
- `level_notMem` comes from that of $s$, since $w_\theta$ lies over $v_i$.
- `isFrob`: the Frobenius property is the conjugate of that of $s$. The residue sizes agree because $w_\theta$ and $v_i$ have equal $q$, by `ramification_in_tower` and `SplitPlaces.decompGroup_le`.
- `inertiaGroup_le` comes from $hUQ$, `s.inertiaGroup_le` and `isPlaceOver_below`.
- `principal_sup_idelesUnitOff` comes from the corresponding field of $s$, applied to $F$ regarded as a subfield over $K$.
- Injectivity of $\theta\mapsto w_\theta$.
  - If $w_{(i,x)}=w_{(j,y)}$, then taking `below K` gives $i=j$ (by injectivity of $v$).
  - The two subrings lie over the same place, so some $t\in B$ carries one to the other (`exists_smul`).
  - Then $t\cdot(\sigma(x)^{-1}\sigma(y))$ lies in the decomposition group of a place over $v_i$, which is inside $U\le B$ (D18, `hUB`). Hence $x=y$ in $G/B$.
- `mem_inertia_iff`: both directions are proved with `exists_above`, `isPlaceOver_below` and `exists_smul`. `IsPlaceOver.unique` is used to see that a place off the range of $v$ yields one off the range of $w$ and conversely.

## D20. `New.IsLargeLevel.SplitPlaces.mem_and_conj_mem`

For $s$ and $g\in I$: $g\in U$, and $t^{-1}gt\in I$ for every $t\in G$.

Proof. By `mem_inertia_iff` there are $w$ and $B$ with $N\notin w$, $w\notin\operatorname{range}(v)$, $B$ over $w$, and $g$ in the inertia of $B$.
- `inertiaGroup_le` gives $g\in U$.
- By `IsFrob.conj` (applied to $g\in I(B)$, which is definitionally `IsFrob B 1 g`), $t^{-1}gt$ lies in the inertia group of $t^{-1}\cdot B$, which lies over $w$ (`IsPlaceOver.smul`). So $t^{-1}gt\in I$ by `mem_inertia_iff`.

## D21. `New.finrank_prod_int_le_of_surjective`

Let $A,B$ be abelian groups with $A$ a finitely generated $\mathbb Z$-module, and $f:A\to B$ a surjective $\mathbb Z$-linear map. Then $\operatorname{rank}_{\mathbb Z}(B\times\mathbb Z)\le\operatorname{rank}_{\mathbb Z}A+1$.

Proof. Compare ranks (as cardinals) and use that $\operatorname{rank}A+\operatorname{rank}\mathbb Z=\operatorname{rank}A+1$.
- The rank of $B\times\mathbb Z$ splits via the surjection $\mathrm{fst}$ (`rank_eq_of_surjective`) as $\operatorname{rank}B+\operatorname{rank}(\ker\mathrm{fst})$.
- $\ker\mathrm{fst}$ is at most the rank of $\mathbb Z$ (`rank_range_le`).
- $\operatorname{rank}B\le\operatorname{rank}A$ because $f$ is surjective (`rank_le_of_surjective`).

## D22. `New.linearIndependent_sUnit_log`

Setting: $K$ a number field, $S$ a finite set of finite places, $S.\mathrm{unit}$ the group of $S$-units of $K$.

Hypotheses: a family $M$ indexed by $S\sqcup\{\text{infinite places of }K\}$, whose members are functions $S\text{-units}\times\mathbb Z\to\mathbb R$, such that:
- (finite) for $v\in S$ and a pair $u=(\eta,n)$: $M_v(u)=0$ iff $v(\eta)=1$ (the valuation of the underlying element);
- (infinite) for an infinite place $w$: $M_w(\eta,n)=\log w(\eta)+n$.

Conclusion: $M$ is linearly independent over $\mathbb R$.

Proof (a determinant argument).
1. `exists_valuation_eq_exp_mul` gives $h\ne0$ and, for each $d:S\to\mathbb Z$, an $S$-unit with valuation $\exp(h\,d(v))$ at each $v\in S$. Choose such a unit $y(d)$.
2. Using a fundamental system of units (Dirichlet), define a map `pair` from the index set to $S\text{-units}\times\mathbb Z$.
   - At $v\in S$: $(y(\delta_v),0)$.
   - At the distinguished infinite place $w_0$: $(1,1)$.
   - At another infinite place: (the corresponding fundamental unit, $0$).
3. Let $A_{ij}=M_j(\mathrm{pair}(i))$. Since $\det A\ne0$ implies the columns are linearly independent, it suffices to show $\det A\neq0$. Linear independence of $M$ follows by composing with evaluation along `pair` (`linearIndependent_cols_of_det_ne_zero`).
4. The lower-left block ($i$ infinite, $j\in S$) is zero, because the chosen elements at infinite places have valuation 1 at all finite places.
5. The upper-left block ($S\times S$) has nonzero determinant.
   - Its off-diagonal entries vanish and its diagonal entries are nonzero.
   - The diagonal entries are nonzero because $v(y(\delta_v))=\exp(h)\ne1$, so `det_ne_zero_of_sum_col_lt_diag` applies.
6. The lower-right block, with rows weighted by place multiplicities, has $|\det|=[K:\mathbb Q]\cdot\mathrm{Reg}(K)$ (`finrank_mul_regulator_eq_det`). This is nonzero.
7. $\det A$ is the product of the two diagonal block determinants (`det_fromBlocks_zero₂₁`).

## D23. `New.PlaceAboveLevel.bijective_orbits`

Hypotheses: the ambient data of the second part, together with a choice of a place $A_v$ of $\Omega$ lying over $v$ for each finite place $v$ of $K$.

Two local maps are introduced.
- `liftFinite`: sends a finite place $v$ of $K$ with $N\in v$ to the subring $A_v$, which satisfies $A_v(N)<1$ by `valuation_natCast_lt_one_iff`.
- `liftInfinite`: a right inverse of the surjection $\mathrm{InfinitePlace}(\Omega)\to\mathrm{InfinitePlace}(K)$ of restriction.

Conclusion: the composite of $\mathrm{liftFinite}\sqcup\mathrm{liftInfinite}$ with the quotient map to the set of $G$-orbits of `PlaceAboveLevel N` is a bijection from $\{v: N\in v\}\sqcup\mathrm{InfinitePlace}(K)$ onto the set of orbits.

Proof.
- Injectivity, by cases on the summands.
  - Mixed cases are impossible, since the actions preserve each summand.
  - Finite–finite: if $g\cdot A_w=A_v$, then $A_v$ lies over $w$ (`IsPlaceOver.smul`) and over $v$. So $v=w$ by `IsPlaceOver.unique`.
  - Infinite–infinite: equal orbits give equal restrictions to $K$ (`InfinitePlace.mem_orbit_iff`), and `liftInfinite` is a section.
- Surjectivity.
  - A finite class $B$ with $B(N)<1$ lies over some $v$ (`exists_isPlaceOver_of_val_ne_one`). `exists_smul` gives $g$ with $gB=A_v$, and $N\in v$ by `valuation_natCast_lt_one_iff`.
  - An infinite class $u$ restricts to $w$ on $K$. By surjectivity of $G\to\mathrm{Aut}_K(\Omega)$ (`toAlgAut_surjective`) there is $g$ carrying $u$ to `liftInfinite w`, since both restrict to $w$.

## D24. `New.exists_surjective_sUnit_to_fixedSUnits`

Arguments: $G$, $N$ (no assumption $N\ne0$ here) and $Q$, an open normal subgroup of $G$. Let $F$ be the fixed field of $Q$ in $\Omega$ (an extension of $K$) and $S=\{v\text{ finite place of }F: N\in v\}$.

Conclusion: there is an additive map $\varepsilon$ from the additive group of $S$-units of $F$ to `fixedSUnits N Q` that is surjective and satisfies: for every $x$, the underlying element of $\varepsilon(x)$ is the image of $x$ under `DiscreteUnits.ofBase`.

Proof. Define $\varepsilon$ by sending an $S$-unit to its image under `ofBase`. This lies in `sUnits N` by `ofBase_mem_sUnits` and is $Q$-invariant by construction. For surjectivity, take $y$ in `fixedSUnits N Q`. By `DiscreteUnits.ofBase_bijective` (applied to $Q$ over $F$), $y$ is the image of some $x\in F^\times$. By `ofBase_mem_sUnits`, $x$ is an $S$-unit.

## D25. `New.ordRat_inv_smul`

Arguments: $G$ and $N$ explicit, with the ambient instances (including $N\ne0$ and the action of $G$ on $\Omega$), a valuation subring $B$ of $\Omega$ with $B(N)<1$, $g\in G$ and $y\in\Omega^\times$ (additively).

Conclusion: $\mathrm{ordRat}_K(B,\,g^{-1}\cdot y)=\mathrm{ordRat}_K(g\cdot B,\,y)$. Here $g^{-1}\cdot y$ is taken via `unitsRep`.

Proof. Since $B(N)\neq1$, `exists_isPlaceOver_of_val_ne_one` gives a finite place $v$ of $K$ under $B$. Then `IsPlaceOver.ordRat_smul` (for $g\cdot B$ and $g$ acting on $g^{-1}y$) gives the identity.

## D26. `New.IsLargeLevel.dirichlet_fixedSUnits`

Arguments: $G$, $N$ ($\ne0$), $Q$ an open normal subgroup of $G$. Let $X$ be the set of $Q$-orbits in `PlaceAboveLevel N`. By D5 it carries an action of $G/Q$.

Conclusion, a conjunction:
1. `fixedSUnits N Q` is a finitely generated $\mathbb Z$-module.
2. There is a family $\Lambda_z$ ($z\in X$) of $\mathbb Z$-linear maps $\text{fixedSUnits}\times\mathbb Z\to\mathbb R$ such that all of the following hold.
   - Equivariance: for $g\in G/Q$, $z\in X$ and $y$ in the product, $\Lambda_z(g^{-1}\cdot y)=\Lambda_{g\cdot z}(y)$. Here $g^{-1}\cdot y$ is the action of the product of `fixedSUnitsRep N Q` with the trivial representation on $\mathbb Z$.
   - The family $\Lambda$ is linearly independent over $\mathbb R$.
   - $\operatorname{rank}_{\mathbb Z}(\text{fixedSUnits}\times\mathbb Z)\le|X|$, with $|X|$ the cardinality of $X$.

Proof.
1. Let $F$ be the fixed field of $Q$ and $S=\{v\text{ finite place of }F: N\in v\}$. $S$ is finite by `finite_natCast_mem`.
2. Use D23 with `placeOver` and `isPlaceOver_placeOver` for the group $Q$ over $F$. It gives a bijection $e: S\sqcup\mathrm{InfinitePlace}(F)\to X$.
3. `SUnit.dirichlet_unit_theorem` shows the additive group of $S$-units is finitely generated and $\operatorname{rank}+1=|S|+\#\{\text{infinite places of }F\}$.
4. D24 gives a surjection $\varepsilon$. Set $\varepsilon'(u,n)=(\varepsilon(u),n)$.
5. Define $lg(y,n)$ on `PlaceAboveLevel N`.
   - On a finite place $B$ it equals $\mathrm{ordRat}_K(B,y)$, cast to $\mathbb R$.
   - On an infinite place $w$ it equals $\log w(y)+n$.
   - Then $lg(g^{-1}y,n)(z)=lg(y,n)(gz)$. On the finite part this is D25. On the infinite part it holds by definition of the action.
   - For $Q$-fixed $y$, $lg(y,n)$ is constant on $Q$-orbits.
6. Define $\Lambda_x(y,n)$ as the value of $lg(y,n)$ on any representative of the orbit $x$. It is additive, and equivariance is the first fact of step 5.
7. Compatibility with $e$ and $\varepsilon'$.
   - For $v\in S$: $\Lambda_{e(v)}(\varepsilon'(u))=0$ iff $v(u_1)=1$. This uses `ordRat_eq_zero_iff` for a place over $v$, `isPlaceOver_below` and `valuationVia_eq_one_iff`.
   - For infinite $w$: $\Lambda_{e(w)}(\varepsilon'(u))=\log w(u_1)+u_2$.
8. D22 shows the family $(z,u)\mapsto\Lambda_{e(z)}(\varepsilon'(u))$ is linearly independent. Since $\varepsilon'$ is surjective, independence of $\Lambda\circ e$ follows (`LinearIndependent.of_comp`), and then of $\Lambda$ by the bijection $e$.
9. Finite generation of `fixedSUnits` follows from the surjection $\varepsilon$ from a finitely generated module.
10. Rank bound: by D21 applied to $\varepsilon$, $\operatorname{rank}(\text{fixedSUnits}\times\mathbb Z)\le\operatorname{rank}(S\text{-units})+1=|S|+\#\mathrm{InfinitePlace}(F)=|S\sqcup\mathrm{InfinitePlace}(F)|=|X|$.
