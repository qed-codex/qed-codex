---
module: "src/Lib/ClassField/GreenbergWiles/Relations.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c8982377320ee7104081bbad2452c4f99911788d60654cebc8d343fe2a80013d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 22, "undecided": 7, "verified": 1, "wrong": 14}
---

# Setting

The module is a `noncomputable section` inside the namespace `New`. It opens the namespaces `NumberField`, `Function`, `Finset`, `DiscreteModule`, `Fintype` and `commutatorElement`. The last one provides the commutator notation $[\sigma,g]$.

Ambient variables, valid for every declaration:
- $K$ and $R$ are types in `Type` (not in an arbitrary universe).
- $K$ is a field with an `EmbeddedNumberField` structure: a number field with a fixed algebra structure over $\Omega$, the algebraic closure of $\mathbb Q$.
- $R$ is a commutative ring.

Notation and conventions:
- $G=\mathrm{Gal}(\Omega/K)$ denotes the profinite Galois group. It acts on $\Omega$.
- `FinPlace K` is the type of finite places of $K$, i.e. nonzero primes of the ring of integers. For such a prime $v$, $v.q$ is its absolute norm.
- `ClosurePlace` is the type of valuation subrings of $\Omega$.
- For a discrete $G$-module $M$ over $R$, writing $a:M$ means $a$ lies in the underlying type. $M.\rho$ is the representation.
- `CharacterModule M` is the character group $M\to\mathbb Q/\mathbb Z$ of additive homomorphisms. It is an $R$-module. It is finite when $M$ is finite.
- $\bar g$ denotes the class of $g\in G$ in a quotient $G/O$.

Inside `namespace RelationSetting` the following variables are fixed:
- $M$, a discrete $G$-module over $R$ (implicit);
- $m\in\mathbb N$ with $m\neq 0$ (implicit, with a `NeZero` instance);
- $D$, an element of `RelationSetting M m` (explicit).

The `Family` section opens `IsLargeLevel` and `Set`, and adds $q\in\mathbb N$ with `NeZero q`. For D11 only, this instance is omitted.

**Common hypothesis package (F).** Several lemmas share the following hypotheses, which I call (F). They are listed in the order in which they occur:
1. $hS$: for every $v$ in `D.localPrimes`, the natural number $q$ lies in the prime ideal of $v$.
2. $O$ is an open normal subgroup of $G$, and $G/O$ is a `Fintype`.
3. $I\subseteq G$, and $s$ is split places `SplitPlaces m q I D.subgroup (G/O)`, so the index type is $G/O$.
4. $\gamma:G/O\to G$, with $h\gamma$: for each $i$, $\gamma(i)$ is a tame generator of order $m$ for `s.valuationSubring i`.
5. $\nu:G/O\to$ `CharacterModule M`.
6. $h\nu$: for every $z\in D.\mathrm{cocycles}(\mathrm{range}\ s.v)$, $\sum_{i\in G/O}\nu_i(z(\gamma_i))=0$.

**Coset hypotheses (C).** D14–D18 add two further hypotheses:
- $hO$: if $\bar g=\bar h$ in $G/O$, then for every $y\in$ `DiscreteUnits Ω` with $m\cdot y\in$ `fixedSUnits q D.subgroup`, we have $h\cdot y=g\cdot y$ under `unitsRep`.
- $\varphi\_coset$: for every $g\in D.\mathrm{subgroup}$, the class of $s.\varphi(\bar g)$ in $G/O$ equals $\bar g$.

## D1. `New.SplitPrime`

A structure in `Type`. Parameters: $m:\mathbb N$ with `NeZero m` (explicit, then the instance), and $U$, an open normal subgroup of $G$ (explicit). Fields, in order:
- `prime`: a finite place of $K$.
- `place`: a valuation subring of $\Omega$.
- `isPlaceOver`: `place` lies over `prime`.
- `frob`: an element of $G$.
- `isFrob`: `frob` satisfies `IsFrob` at `place` for the norm $\mathrm{prime}.q$. That is, it is an arithmetic Frobenius there.
- `frob_mem`: `frob` $\in U$.
- `tameGenerator`: an element of $G$.
- `isTameGeneratorFor`: `tameGenerator` is a tame generator of order $m$ for `place`.

## D2. `New.RelationSetting`

A structure with parameters $M$, $m$ and `NeZero m`. Fields, in order:
- `nsmul_eq_zero`: $m\cdot a=0$ for all $a\in M$.
- `subgroup`: an open normal subgroup $U$ of $G$.
- `apply_eq_of_mem`: every $g\in U$ acts trivially on $M$.
- `cyclotomicCharMod_eq_one`: every $g\in U$ has cyclotomic character mod $m$ equal to $1$.
- `notMem_of_isComplexConj`: no complex conjugation lies in $U$.
- `ρ_eq_one_of_isComplexConj`: each complex conjugation $c$ acts trivially on $M$.
- `localPrimes`: a finite set of finite places of $K$.
- `unramified`: every $g$ in the union of the inertia groups above primes outside `localPrimes` acts trivially on $M$ (this uses `inertiaAbove` of the complement).
- `place`: a function assigning to each finite place $v$ a valuation subring of $\Omega$.
- `isPlaceOver`: `place v` lies over $v$, for each $v$.
- `allowed`: for each $v$, an $R$-submodule of the functions from the decomposition group of `place v` to $M$.
- `coboundary_le`: for each $v\in$ `localPrimes`, the range of the coboundary map of $M$ restricted to the decomposition group of `place v` is contained in `allowed v`. Concretely, this is the set of functions $g\mapsto gm-m$.

## D3. `New.RelationSetting.cocycles` (abbrev)

Arguments: $D$ and a set $P$ of finite places. It is the $R$-submodule of $G\to M$ given by the Selmer cocycles `selmerZ1` for $M$, with data (`localPrimes` as a set, `place`, `allowed`) and extra set $P$.

## D4. `New.RelationSetting.localCocycles` (abbrev)

Arguments: $D$ and a finite place $v$. It is the submodule of functions on the decomposition group of `place v` with values in $M$ given by the intersection of `allowed v` with the continuous 1-cocycles ($Z^1$) of $M$ restricted to that decomposition group.

## D5. `New.RelationSetting.IsRelation`

A structure in `Prop`. Arguments: $D$, a finite set $T$ of finite places, and $y:G\to$ `CharacterModule M`. Fields:
- `isLocallyConstant`: $y$ is locally constant.
- `eq_zero_of_notMem`: $y(g)=0$ for $g\notin U$, where $U=D.\mathrm{subgroup}$.
- `map_mul`: $y(ab)=y(a)+y(b)$ for $a,b\in U$.
- `map_conj`: for every $g\in G$, $u\in U$ and $a\in M$, $y(gug^{-1})(a)=\mathrm{val}(\chi_m(g))\cdot y(u)(g^{-1}a)$. Here $\chi_m(g)\in(\mathbb Z/m)^\times$ is the cyclotomic character mod $m$, viewed in $\mathbb Z/m$, and `val` is its representative in $\mathbb N$.
- `unramified`: $y(\tau)=0$ for every $\tau$ in the inertia groups above places outside $T$.
- `sum_eq_zero`: for every finite type $J$ in `Type` and every family $p:J\to$ `SplitPrime m U` such that $j\mapsto(p_j).\mathrm{prime}$ is injective and no $(p_j).\mathrm{prime}$ lies in $T$, the following holds. For every $z\in D.\mathrm{cocycles}(\{(p_j).\mathrm{prime}\})$, $\sum_{j}y((p_j).\mathrm{frob})\big(z((p_j).\mathrm{tameGenerator})\big)=0$.

## D6. `New.RelationSetting.relations`

Argument: $T$. This is the $R$-submodule of $G\to$ `CharacterModule M` whose carrier is $\{y: D.\text{IsRelation }T\ y\}$.

Proof that the carrier is a submodule:
- **Zero.** Every field holds trivially for $0$: it is constant, additive, and the conjugation identity reads $0=n\cdot 0$. All sums are empty or zero.
- **Addition.** Each field for $y+y'$ follows from the fields for $y$ and $y'$. Local constancy is stable under sums. For `map_conj`, add the two identities and distribute. For `sum_eq_zero`, split the sum over the two summands.
- **Scalars.** Local constancy composes with the scalar action. Every other field is preserved because scalars commute with all operations. For `sum_eq_zero` with $r\cdot y$, apply the hypothesis for $y$ to the cocycle $r\cdot z$, which still lies in `cocycles`.

## D7. `New.RelationSetting.mem_relations`

For $T$ and $y$: $y\in D.\mathrm{relations}(T)\iff D.\mathrm{IsRelation}\ T\ y$. This is true by definition.

## D8. `New.RelationSetting.finite_relations` (instance)

If $M$ is finite then, for every finite set $T$, the module $D.\mathrm{relations}(T)$ is finite.

Proof:
1. `CharacterModule M` $=\mathrm{Hom}(M,\mathbb Q/\mathbb Z)$ is finite. Give it the discrete topology.
2. Let $F$ be the fixed field of $U=D.\mathrm{subgroup}$. Let $V$ be `CharacterModule M` as a discrete $\mathbb Z$-module over $U$ with trivial action.
3. The set of finite places $w$ of $F$ lying over a place in $T$ is finite. This follows from `tendsto_place_comap_cofinite` for $K\to F$, applied to the cofinite set $T^c$.
4. Restriction to $U$ is injective on relations, since relations vanish off $U$.
5. The restriction of a relation is a continuous 1-cocycle of $U$ in $V$ (continuity from local constancy, cocycle identity from `map_mul`). It vanishes on inertia above every place $w\in F$ not over $T$. This uses `unramified`, and the fact that a place above $w$ is above $w$'s restriction to $K$ (`IsPlaceOver.isPlaceOver_below`).
6. By `finite_cocycles_unramified_outside` the set of such cocycles is finite. Finiteness of the relations follows from `Set.Finite.of_injOn`.

## D9. `New.RelationSetting.cocycles_mono`

The map $P\mapsto D.\mathrm{cocycles}(P)$ is monotone for inclusion.

Proof: unfolding the definition, the cocycle condition and the local condition do not depend on $P$. If $P\subseteq P'$, a place outside `localPrimes` $\cup P'$ is also outside `localPrimes` $\cup P$. So the vanishing on inertia above places outside the union with $P$ implies the vanishing for $P'$.

## D10. `New.RelationSetting.val_one_nsmul`

For $a\in M$: $\mathrm{val}(1_{\mathbb Z/m})\cdot a=a$. Here $D$ is used through `nsmul_eq_zero`.

Proof: `nsmul_eq_zero` makes $M$ a $\mathbb Z/m$-module, and `Nat.cast_smul_eq_nsmul` identifies the natural-number multiple with the scalar action. The cast of $\mathrm{val}\,1$ is $1$, so the scalar action is trivial.

## D11. `New.RelationSetting.apply_eq_zero_of_notMem`

(No $q\ne0$ assumption is made here.)

Hypotheses, in order:
- $hS$ as in (F).
- $I\subseteq G$, a type $J$ in `Type`, and $s:$ `SplitPlaces m q I D.subgroup J`.
- $i\in J$ and $\gamma\in G$, with $\gamma$ a tame generator of order $m$ for `s.valuationSubring i`.
- A set $P$ of finite places, a function $z:G\to M$, with $z\in D.\mathrm{cocycles}(P)$.
- $s.v(i)\notin P$.

Conclusion: $z(\gamma)=0$.

Proof:
- $\gamma$ lies in the inertia group of `s.valuationSubring i` (first component of the tame-generator hypothesis).
- $s.v(i)\notin D.\mathrm{localPrimes}$. Otherwise $hS$ would put $q$ in $s.v(i)$, contradicting `level_notMem`.
- So $s.v(i)\notin \mathrm{localPrimes}\cup P$. Then $\gamma$ is in the inertia above a place outside this union, and the unramified part of membership of $z$ in `cocycles` gives $z(\gamma)=0$.

## D12. `New.RelationSetting.exists_cocycle_three_values`

Here $q\neq0$. Hypotheses, in order:
- $hS$.
- $I$, a finite type $J$ with decidable equality, and $s:$ `SplitPlaces m q I D.subgroup J`.
- $\gamma:J\to G$ with each $\gamma(i)$ a tame generator of order $m$ for `s.valuationSubring i`.
- Indices $i,j,k\in J$ and $g\in G$.
- $h\varphi$: for every unit $y$ (in `DiscreteUnits Ω`) with $m\cdot y\in$ `fixedSUnits q D.subgroup`, the element $s.\varphi_j\,(g\,s.\varphi_k\,g^{-1})$ acts on $y$ as $s.\varphi_i$ does.
- $a\in M$.

Conclusion: there exists $z\in D.\mathrm{cocycles}(\mathrm{range}\ s.v)$ such that for every $n\in J$
$$z(\gamma_n)=\delta_{n,i}\,a-\delta_{n,j}\,a-\delta_{n,k}\,\mathrm{val}(\chi_m(g))\cdot g^{-1}a,$$
where $\delta_{n,i}a$ means $a$ if $n=i$ and $0$ otherwise.

Proof:
- Make $M$ a $\mathbb Z/m$-module.
- Apply `selmerZ1.exists_three_values`, with trivial action of $U$ from `apply_eq_of_mem` and no conjugations in $U$ from `notMem_of_isComplexConj`. This gives a trivialised cocycle $(P_0,z)$ with the stated values on the $\gamma_n$.
- Its second component lies in `selmerZ1` with extra set `range s.v`, by `selmerZ1.trivialised_mem_selmer`. The hypotheses supplied are the `RelationSetting` fields `unramified`, `isPlaceOver`, `allowed`, `coboundary_le`, `ρ_eq_one_of_isComplexConj`, together with $s$ and $hS$.
- Convert the $\mathbb Z/m$-scalar action to the natural-number action with `Nat.cast_smul_eq_nsmul`.

## D13. `New.RelationSetting.form_eq_add`

Hypotheses: (F), then $i,j,k\in G/O$, $g\in G$, the hypothesis $h\varphi$ of D12 (with $J=G/O$), and $a\in M$.

Conclusion: $\nu_i(a)=\nu_j(a)+\mathrm{val}(\chi_m(g))\cdot\nu_k(g^{-1}a)$.

Proof:
- Take $z$ from D12.
- Apply $h\nu$ to $z$. The sum $\sum_n\nu_n(z(\gamma_n))$ collapses, by the three-value formula, to $\nu_i(a)-\nu_j(a)-\mathrm{val}(\chi_m(g))\nu_k(g^{-1}a)$, and this equals $0$.
- Rearrange.

## D14. `New.RelationSetting.form_one_eq_zero`

Hypotheses: (F) together with (C), in the order $hS, O, hO, I, s, \varphi\_coset,\gamma, h\gamma,\nu,h\nu$, and then $a\in M$.

Conclusion: $\nu_1(a)=0$, where $1$ is the trivial class.

Proof:
1. From $\varphi\_coset$ at $g=1$, the classes of $s.\varphi_1$ and $s.\varphi_1\cdot(1\cdot s.\varphi_1\cdot1^{-1})$ coincide. By $hO$ the hypothesis $h\varphi$ of D12 holds for $i=j=k=1$, $g=1$.
2. D13 gives $\nu_1(a)=\nu_1(a)+\mathrm{val}(1)\cdot\nu_1(a)$. By `val_one_nsmul` and additivity of $\nu_1$, this reads $\nu_1(a)=\nu_1(a)+\nu_1(a)$.
3. Cancel to conclude.

## D15. `New.RelationSetting.form_eq_zero_of_mem_inertiaGroup`

Hypotheses: those of D14, then a finite place $v$ with $q\notin v$, a valuation subring $A$ over $v$, $\tau$ in the inertia group of $A$, and $a\in M$.

Conclusion: $\nu_{\bar\tau}(a)=0$.

Proof:
- $s.\varphi_1\in O$, by $\varphi\_coset$ at $1$.
- $\tau\in D.\mathrm{subgroup}$, by `s.inertiaGroup_le`.
- $m\notin v$, since $m\mid q$ (`dvd_level`).
- *Claim:* $\tau$ fixes every unit $y$ with $m\cdot y\in$ `fixedSUnits q D.subgroup`.
  - Such $m\cdot y$ is an $S$-unit, so a unit at $A$; the valuation of $q$ at $A$ is $1$.
  - It is fixed by $D.\mathrm{subgroup}\ni\tau$.
  - Apply `Cohomology.inertia_fixes_root_of_unit`, with `valuation_natCast_eq_one_iff` supplying the valuation hypotheses.
- Hence $h\varphi$ holds for $i=\bar\tau$, $j=k=1$, $g=1$. The argument rewrites with $hO$ for the classes of $s.\varphi_{\bar\tau}$ and of the product, and uses the Claim.
- D13 gives $\nu_{\bar\tau}(a)=\nu_1(a)+\mathrm{val}(1)\cdot\nu_1(\cdot)$. D14 makes both terms zero.

## D16. `New.RelationSetting.form_sum_eq_zero`

Hypotheses: those of D14 (that is, (F) and (C)), then:
- a finite type $J$ in `Type` and $p:J\to$ `SplitPrime m D.subgroup`;
- $p\_inj$: $j\mapsto(p_j).\mathrm{prime}$ is injective;
- $p\_notMem$: $q\notin(p_j).\mathrm{prime}$ for all $j$;
- $p\_ne$: $s.v(i)\neq(p_j).\mathrm{prime}$ for all $i\in G/O$ and $j\in J$;
- $x:G\to M$ with $x\in D.\mathrm{cocycles}(\{(p_j).\mathrm{prime}\})$.

Conclusion: $\sum_{j\in J}\nu_{\overline{(p_j).\mathrm{frob}}}\big(x((p_j).\mathrm{tameGenerator})\big)=0$.

Proof:
1. Extend $s$ to split places $s'$ indexed by the sum $(G/O)\sqcup J$. The data for the new indices is: prime $(p_j).\mathrm{prime}$, place $(p_j).\mathrm{place}$, Frobenius $(p_j).\mathrm{frob}$. Primes remain injective by $p\_inj$ and $p\_ne$. Level non-membership comes from $s$ and $p\_notMem$. The Frobenius conditions come from `isFrob` and `frob_mem`. The inertia set $I$ is kept, and the defining property of $I$ transfers formally. Tame generators extend likewise, using the `isTameGeneratorFor` field of each $p_j$.
2. For each $j$, apply D12 to $s'$, with $i=\mathrm{inr}\ j$, second index the class of $(p_j).\mathrm{frob}$, third index $1$, $g=1$, and $a=x((p_j).\mathrm{tameGenerator})$. The coset hypothesis comes from $\varphi\_coset$, `frob_mem` and $s.\varphi_1\in O$. This yields $z_j\in D.\mathrm{cocycles}(\mathrm{range}\ s'.v)$ with two properties:
   - $z_j((p_b).\mathrm{tameGenerator})$ equals $x((p_j).\mathrm{tameGenerator})$ if $b=j$ and $0$ otherwise;
   - $\sum_i\nu_i(z_j(\gamma_i))=-\nu_{\overline{(p_j).\mathrm{frob}}}(x((p_j).\mathrm{tameGenerator}))$, using D14.
3. *Claim:* $x-\sum_jz_j\in D.\mathrm{cocycles}(\mathrm{range}\ s.v)$.
   - It lies in $D.\mathrm{cocycles}(\mathrm{range}\ s'.v)$. Indeed $x$ lies there by D9, since $\mathrm{range}(p.\mathrm{prime})\subseteq\mathrm{range}\ s'.v$, and the $z_j$ lie there; a submodule is closed under sums and differences.
   - It remains to show vanishing on inertia above places outside $\mathrm{localPrimes}\cup\mathrm{range}\ s.v$. Let $\tau$ be inertia of a place $B$ over such a prime $w$.
     - If $w=(p_j).\mathrm{prime}$, apply `SplitPlaces.apply_inertia_eq_zero` for $s'$. This uses `apply_eq_of_mem` and the fact that $x-\sum z_b$ vanishes at $(p_j).\mathrm{tameGenerator}$, which follows from the value properties in step 2.
     - Otherwise $w\notin\mathrm{range}\ s'.v$, and the unramified part of membership for $s'$ applies.
4. $x(\gamma_i)=0$ for every $i$, by D11 for $s$, using $p\_ne$.
5. Calculation:
$$\sum_j\nu_{\mathrm{frob}_j}(x(t_j))=-\sum_j\sum_i\nu_i(z_j(\gamma_i))=\sum_i\nu_i\big((x-\textstyle\sum_jz_j)(\gamma_i)\big)=0.$$
The second equality swaps the sums and uses step 4. The last equality is $h\nu$ applied to the cocycle of step 3.

## D17. `New.RelationSetting.isRelation_ite_form`

Hypotheses: those of D14, a decidability instance for membership in $D.\mathrm{subgroup}$, a finite set $T$ of finite places, and:
- $hqT$: every $v$ containing $q$ lies in $T$;
- $hsT$: $s.v(i)\in T$ for every $i\in G/O$.

Conclusion: the function $g\mapsto\nu_{\bar g}$ if $g\in D.\mathrm{subgroup}$, and $0$ otherwise, satisfies `D.IsRelation T`.

Proof: first establish a conjugation formula $\nu_{\overline{a\,g\,b\,g^{-1}}}(x)=\nu_{\bar a}(x)+\mathrm{val}(\chi_m(g))\,\nu_{\bar b}(g^{-1}x)$ for $a,b\in D.\mathrm{subgroup}$. This is D13, with the coset hypothesis checked by $\varphi\_coset$, using that $D.\mathrm{subgroup}$ is normal. Then check the fields:
- **Local constancy.** The function factors through $(G/U)\times(G/O)$, taking $\nu$ of the second component if the first is trivial and $0$ otherwise. It is a function on a discrete space composed with the continuous quotient map.
- **Vanishing off the subgroup.** Immediate from the definition.
- **`map_mul`.** Use the conjugation formula with $g=1$ and `val_one_nsmul`.
- **`map_conj`.** Use the conjugation formula with $a=1$, D14, and the fact that conjugates of $u$ lie in the normal subgroup.
- **`unramified`.** For $\tau$ in inertia above $v\notin T$, $q\notin v$ by $hqT$. So $\nu_{\bar\tau}=0$ by D15.
- **`sum_eq_zero`.** Frobenii lie in the subgroup, so the conditional takes the first branch. Apply D16. Its hypothesis $p\_notMem$ comes from $hqT$, and $p\_ne$ from $hsT$.

## D18. `New.RelationSetting.form_frobenius_eq`

Hypotheses: those of D14, and $i\in G/O$.

Conclusion: $\nu_{\overline{s.\varphi_i}}=\nu_i$, as characters of $M$.

Proof:
- From `isFrob`, $s.\varphi_i\in D.\mathrm{subgroup}$.
- By $\varphi\_coset$ and $s.\varphi_1\in O$, the class of $s.\varphi_i$ equals the class of $s.\varphi_{\overline{s.\varphi_i}}\cdot(1\cdot s.\varphi_1\cdot 1^{-1})$.
- Apply D13 with $j=\overline{s.\varphi_i}$, $k=1$, $g=1$, with $h\varphi$ supplied by $hO$. By D14 the extra term vanishes.
- Extensionality in $a$ finishes.

## D19. `New.RelationSetting.Avoids`

A structure in `Prop`, with arguments $D$ and $p\in\mathbb N$. Fields:
- `coprime`: $m$ and $p$ are coprime.
- `notMem`: for every $v\in D.\mathrm{localPrimes}$, $p\notin v$.
- `inertiaGroup_le`: for every finite place $v$ with $p\in v$ and every valuation subring $B$ over $v$, the inertia group of $B$ is contained in $D.\mathrm{subgroup}$.

## D20. `New.RelationSetting.avoids_one`

$D.\mathrm{Avoids}\ 1$ holds.

Proof: $1$ lies in no prime ideal, as primes are proper (`Ideal.ne_top_iff_one`). So `notMem` holds. `coprime` is `Nat.coprime_one_right`. The inertia clause holds vacuously, since its hypothesis $1\in v$ is absurd.

## D21. `New.RelationSetting.exists_splitPlaces_forall_exists_mem_relations`

Hypotheses: $p\in\mathbb N$ with $p\ne0$, and $hp: D.\mathrm{Avoids}\ p$.

Conclusion: there exist
- $q\in\mathbb N$ with $q\ne0$,
- a finite type $\iota$ in `Type`,
- $I\subseteq G$,
- $s:$ `SplitPlaces m q I D.subgroup ι`,
- $\gamma:\iota\to G$,
- a finite set $T$ of finite places,

such that:
1. $q\in v$ for every $v\in D.\mathrm{localPrimes}$.
2. $D.\mathrm{localPrimes}\subseteq T$.
3. $p\notin v$ for every $v\in T$.
4. `s.FrobeniiDetectRoots`.
5. Each $\gamma_i$ is a tame generator of order $m$ for `s.valuationSubring i`.
6. For every $\nu:\iota\to$ `CharacterModule M` with $\sum_i\nu_i(z(\gamma_i))=0$ for all $z\in D.\mathrm{cocycles}(\mathrm{range}\ s.v)$, there exists $y\in D.\mathrm{relations}(T)$ with $y(s.\varphi_i)=\nu_i$ for all $i$.

Proof:
- Apply `selmerZ1.exists_splitPlaces_frob_mem_coset` to the data `cyclotomicCharMod_eq_one`, `localPrimes` and the three `Avoids` components. This gives $q\ne0$, coprime to $p$, with $q\in v$ for all $v\in\mathrm{localPrimes}$. It also gives, for every open normal $O'$, a set $I$ and split places $s$ indexed by $G/O'$ with $p\notin s.v(i)$ and the coset property for $\varphi$ on the subgroup.
- `selmerZ1.exists_fix_roots_of_units` gives $O$ with the property $hO$. Take $\iota=G/O$, which is finite, and the corresponding $I$ and $s$.
- Choose tame generators $\gamma_i$ by `exists_isTameGeneratorFor`.
- Let $T=\{v: q\in v\}\cup\mathrm{range}\ s.v$. It is finite by `finite_natCast_mem` and `Set.finite_range`.
- Property 3: a prime containing $q$ avoids $p$ by `natCast_notMem_of_coprime`. Also $p\notin s.v(i)$ by construction.
- Property 4: for $g\in D.\mathrm{subgroup}$, $hO$ and the coset property give that $g$ acts on $y$ as $s.\varphi_{\bar g}$ does. This equals $y$ by hypothesis.
- Property 6: given $\nu$, take $y(g)=\nu_{\bar g}$ for $g\in D.\mathrm{subgroup}$ and $0$ otherwise. It is a relation by D17. At $s.\varphi_i$, which lies in the subgroup, $y$ equals $\nu_{\overline{s.\varphi_i}}$, which equals $\nu_i$ by D18.

## D22. `New.RelationSetting.exists_card_cocycles_le`

Hypotheses, in order:
- $\ell,r\in\mathbb N$ with $\ell$ prime, $K$ totally complex, $M$ finite.
- $D:$ `RelationSetting M (ℓ^r)` (explicit, with $m=\ell^r$).
- $hr: r\ne0$.
- $\sigma\in G$ with $\chi_\ell(\sigma)=1$ (the $\ell$-adic cyclotomic character).
- $[\sigma,g]\in D.\mathrm{subgroup}$ for all $g\in G$.
- $\sigma a=a\Rightarrow a=0$ for $a\in M$.
- $p\in\mathbb N$ with $p\ne0$, and $hp: D.\mathrm{Avoids}\ p$.

Conclusion: there is a finite set $T$ of finite places such that:
- $D.\mathrm{localPrimes}\subseteq T$;
- $p\notin v$ for every $v\in T$;
- $|D.\mathrm{cocycles}(\emptyset)|\cdot|M|^{\,|D.\mathrm{localPrimes}|+|\text{infinite places of }K|}\le|D.\mathrm{relations}(T)|\cdot|M|\cdot\prod_{v\in D.\mathrm{localPrimes}}|D.\mathrm{localCocycles}(v)|$, with all cardinalities being `Nat.card`.

Proof:
1. Apply D21 to $hp$ and obtain $q,\iota,I,s,\gamma,T$ with properties $hS$, $D.\mathrm{localPrimes}\subseteq T$, avoidance of $p$, `FrobeniiDetectRoots`, tame generators, and the realisation property for relations. Use this $T$ for the first two conclusions.
2. $\rho(\sigma)-1$ is injective on $M$, since its kernel is trivial by the third hypothesis. So $M$ is finite, killed by $\ell^r$, trivially acted on by $D.\mathrm{subgroup}$, with $\rho(\sigma)-1$ injective. This is the structure `FiniteKilledFixedInj`.
3. `SplitPlaces.hasFewCocycles_of_central`, applied with $hr$, the cyclotomic condition, the commutator condition and `FrobeniiDetectRoots`, gives that the trivialised cocycles on `PlaceAboveLevel q` with respect to $I$ are few (at most $|M|^{|\iota|+1}$ and at least one).
4. Let $F$ be the set of $\nu:\iota\to\mathrm{Hom}(M,\mathbb Q/\mathbb Z)$ with $\sum_i\nu_i(z(\gamma_i))=0$ for all $z\in D.\mathrm{cocycles}(\mathrm{range}\ s.v)$. `selmerZ1.card_relations_ge` gives $|D.\mathrm{cocycles}(\emptyset)|\cdot|M|^{\cdots}\le|F|\cdot|M|\cdot\prod_v|D.\mathrm{localCocycles}(v)|$.
   - Its inputs are the `RelationSetting` fields (`unramified`, `isPlaceOver`, `allowed`, `coboundary_le`, `ρ_eq_one_of_isComplexConj`), together with $s$, $\gamma$, $hS$ and step 3.
   - The inclusion $\mathrm{cocycles}(\emptyset)\le\mathrm{cocycles}(\mathrm{range}\ s.v)$ is D9.
   - For $z\in\mathrm{cocycles}(\emptyset)$, $z(\gamma_i)=0$ is D11 with $P=\emptyset$.
5. $|F|\le|D.\mathrm{relations}(T)|$. For each $\nu\in F$ choose a relation $y_\nu\in D.\mathrm{relations}(T)$ with $y_\nu(s.\varphi_i)=\nu_i$. The map $\nu\mapsto y_\nu$ is injective, because $\nu$ is recovered from the values $y_\nu(s.\varphi_i)$. Use `Nat.card_le_card_of_injective`, with finiteness of $D.\mathrm{relations}(T)$ from D8.
6. Combine step 4 and step 5 by monotonicity of multiplication.
