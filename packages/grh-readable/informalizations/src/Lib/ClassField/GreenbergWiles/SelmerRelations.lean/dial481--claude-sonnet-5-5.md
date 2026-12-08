---
module: "src/Lib/ClassField/GreenbergWiles/SelmerRelations.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "507b2b52a83989d02d86b33e4855df9a7162696eb85cf5c3a86b32b1c0af84f3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 5, "verified": 1, "wrong": 3}
---

# Setting

All declarations are in the namespace `New.selmerZ1`, except D3, which is in the namespace `New`. Many names are opened, including those of the namespaces `NumberField`, `Finset`, `Set`, `Filter`, `DiscreteModule` and `IsLargeLevel`. Nothing is declared noncomputable, and no special notation is introduced beyond the reference material.

Ambient variables, valid for all declarations unless a declaration rebinds them:

- $K$ and $R$ are types in `Type` (not an arbitrary universe).
- $K$ is a field with an `EmbeddedNumberField` structure, so $K$ is a number field with a fixed embedding into the algebraic closure $\Omega$ of $\mathbb Q$.
- $R$ is a commutative ring.
- $M$ is a discrete module over $R$ for the group $G=\mathrm{Gal}(\Omega/K)$ (an `R`-module with discrete topology and continuous linear $G$-action). It is implicit and is read as its underlying type, written $M$ below.
- $S$ is a finite set of finite places of $K$ (a `Finset (FinPlace K)`). It is implicit and is coerced to a `Set` where needed.
- $A$ is a function assigning to each finite place $v$ of $K$ a place $A(v)$ of $\Omega$ (a valuation subring, `ClosurePlace`). It is implicit.

Further conventions in the statements:

- $\mathrm{Nat.card}$ means cardinality of the underlying type.
- $\#S$ is the cardinality of the Finset $S$.
- $\mathrm{card}$ applied to `InfinitePlace K` or to a `Fintype` $\iota$ means `Fintype.card`.
- Types $\iota$, $J$ indexing split places lie in `Type`.

The key object is `New.selmerZ1 M S A L P`. It is the submodule of $G\to M$ consisting of continuous 1‑cocycles $x$ with three properties:

- $x$ vanishes on inertia above places outside $S\cup P$.
- For $v\in S$, the restriction of $x$ to the decomposition group of $A(v)$ lies in $L(v)$.
- $x(c)=0$ for every complex conjugation $c$.

---

## D1. `New.selmerZ1.exists_trivialisation_of_mem`

**Statement.** The hypotheses, in order, are the following.

- (hA) For every finite place $v$ of $K$, $A(v)$ lies over $v$.
- An implicit family $L(v)$ of $R$-submodules of $\bigl(\mathrm{Decomp}(A(v))\to M\bigr)$, where $\mathrm{Decomp}$ is the decomposition group in $G$.
- (hcM) For every complex conjugation $c\in G$, $M.\rho(c)=1$.
- Implicit naturals $m,N$ with $m\neq0$ and $N\ne0$.
- An implicit open normal subgroup $U$ of $G$, a set $I\subseteq G$, and a type $\iota$.
- Explicit split places $s:\mathrm{SplitPlaces}(m,N,I,U,\iota)$.
- (hT) For every $v\in S$, $N\in v$ (as an element of $\mathcal O_K$).
- An implicit function $y:G\to M$ with (hy) $y\in\mathrm{selmerZ1}(M,S,A,L,\mathrm{range}\,s.v)$.
- A function $a:\{v: N\in v\}\oplus \mathrm{InfinitePlace}(K)\to M$.
- (h_dec) For every $v$ with $N\in v$ and every $g\in\mathrm{Decomp}(A(v))$, $y(g)=\rho(g)\,a(\mathrm{inl}\,v)-a(\mathrm{inl}\,v)$.

Conclusion: there is $f:\mathrm{PlaceAboveLevel}(N)\to M$ such that:

- $(f,y)$ is a trivialised cocycle for $\mathrm{PlaceAboveLevel}(N)$ and the set $I$, in $M$.
- For every $i$ in $\{v:N\in v\}\oplus\mathrm{InfinitePlace}(K)$, $f$ takes the value $a(i)$ at the following point. For a finite $i=v$, the point is the place $A(v)$ of $\Omega$ (which has valuation of $N$ below 1 because $A(v)$ lies over $v$ and $N\in v$). For an infinite $i$, it is a chosen infinite place of $\Omega$ lying above $i$, taken via a right inverse of the surjective restriction map from infinite places of $\Omega$ to those of $K$.

**Proof.** Unpack `hy` into: $y$ is a cocycle, $y$ vanishes on inertia above places outside $S\cup\mathrm{range}\,s.v$, and $y$ vanishes at complex conjugations. Apply `trivialisedCocycles.exists_mem_of_orbit_reps`, using `PlaceAboveLevel.bijective_orbits` (these representatives are orbit representatives). Two hypotheses must be checked.

1. *$y$ vanishes on $I$.* Let $g\in I$. By `SplitPlaces.mem_inertia_iff`, $g$ lies in the inertia group of a place above some $w$ with $N\notin w$ and $w\notin\mathrm{range}\,s.v$. Since $N\in v$ for all $v\in S$, also $w\notin S$. The unramifiedness condition then gives $y(g)=0$.
2. *Stabiliser condition.* Suppose $g$ fixes a representative.
   - At a finite representative, $g\in\mathrm{Decomp}(A(v))$, and `h_dec` gives the required identity.
   - At an infinite representative, `eq_one_or_isComplexConj` gives $g=1$ or $g$ a complex conjugation. If $g=1$: $y(1)=0$ from the cocycle identity at $(1,1)$, and the right side is $0$. If $g$ is a complex conjugation: $y(g)=0$ by the real condition and $\rho(g)=1$ by (hcM), so both sides are $0$.

---

## D2. `New.selmerZ1.card_mul_pow_le`

**Statement.** The hypotheses, in order, are the following.

- (hu) For all $g$ in `inertiaAbove` of the complement of $S$, $M.\rho(g)=1$.
- (hA) Each $A(v)$ lies over $v$.
- An explicit family $L(v)\subseteq(\mathrm{Decomp}(A(v))\to M)$ of submodules.
- (hL) For all $v\in S$, the range of the coboundary map of $M$ restricted to $\mathrm{Decomp}(A(v))$ is contained in $L(v)$.
- (hcM) $M.\rho(c)=1$ for every complex conjugation $c$.
- Implicit $m\ne0$ and $M$ finite.
- Implicit naturals $k,N$, an open normal $U$, a set $I$, a type $\iota$, and $N\neq0$.
- Explicit $s:\mathrm{SplitPlaces}(m,N,I,U,\iota)$.
- (hk) `M.HasFewCocycles (PlaceAboveLevel N) I k`, that is, $0<\#\mathrm{trivialisedCocycles}\le|M|^k$.
- (hT) $N\in v$ for all $v\in S$.

Conclusion:
$$|\mathrm{selmerZ1}(M,S,A,L,\mathrm{range}\,s.v)|\cdot|M|^{\#S+|\mathrm{InfinitePlace}(K)|}\ \le\ |M|^k\prod_{v\in S}\bigl|L(v)\sqcap Z^1(M|_{\mathrm{Decomp}(A(v))})\bigr|.$$

**Proof.** Write $Y$ for the Selmer group, $J(v)=L(v)\sqcap Z^1(M|_{\mathrm{Decomp}(A(v))})$ and $T=\{v:N\in v\}$, which is finite (`finite_natCast_mem`). The trivialised cocycles are finite because their number is positive. For each $v$ choose a Frobenius element $\mathrm{frob}(v)$ for $A(v)$ at $v$ (`IsPlaceOver.exists_isFrob`).

Define an additive map $F: Y\times(T\oplus \mathrm{InfinitePlace}(K)\to M)\to\bigl(\prod_{v\in S}J(v)\bigr)\times(T\setminus S\to M)$.

- The $S$-component at $v$ is the restriction of $y$ to $\mathrm{Decomp}(A(v))$ minus the coboundary of $a(\mathrm{inl}\,v)$. This lies in $J(v)$ by (hL) and because $y$ is a cocycle satisfying the local condition.
- The $(T\setminus S)$-component at $v$ is $(y-\partial a(\mathrm{inl}\,v))(\mathrm{frob}(v))$.

*Claim: if $F(y,a)=0$, then for every $v\in T$ and $g\in\mathrm{Decomp}(A(v))$, $y(g)=\rho(g)a_v-a_v$.*

- For $v\in S$ this is the first component.
- For $v\notin S$, let $z=y-\partial a_v$. Then $z(\mathrm{frob}(v))=0$. Also $z$ vanishes on the inertia group of $A(v)$. Indeed $v\notin S\cup\mathrm{range}\,s.v$, since $N\in v$ but $N\notin s.v(i)$. So $y$ vanishes there, and $\rho=1$ there by (hu). Then `Z1.eq_zero_on_decompGroup` gives $z=0$ on the whole decomposition group.

By D1, each $(y,a)\in\ker F$ yields $f$ with $(f,y)$ a trivialised cocycle and $f$ taking the values $a$ at the representatives. The map $(y,a)\mapsto(f,y)$ is injective into the trivialised cocycles, since $f$ determines $a$ and $y$ is retained. Hence $|\ker F|\le|M|^k$.

The index of $\ker F$ is at most the size of the target. So
$$|Y|\cdot|M|^{|T|+|\mathrm{InfPl}(K)|}\le|M|^k\prod_{v\in S}|J(v)|\cdot|M|^{|T\setminus S|}.$$
Use $|T\setminus S|+\#S=|T|$ and cancel $|M|^{|T\setminus S|}$.

---

## D3. `New.natCast_notMem_of_coprime`

**Statement.** In the root namespace `New`. Let $F$ be a number field and $v$ a finite place of $F$ (a nonzero prime of $\mathcal O_F$). Let $p,q\in\mathbb N$ with $q$ coprime to $p$. If $q\in v$ (as an element of $\mathcal O_F$), then $p\notin v$.

**Proof.** Coprimality gives $c,d\in\mathcal O_F$ with $cq+dp=1$. If $p\in v$, then $cq+dp\in v$, so $1\in v$. This contradicts $v$ being a proper ideal.

---

## D4. `New.selmerZ1.exists_dvd_coprime_sup_idelesUnitOff_eq_top`

**Statement.** The parameters, in order, are:

- An explicit open normal subgroup $U$ of $G$.
- An explicit finite set $S$ of places of $K$ (this rebinds the ambient $S$).
- An explicit $m\in\mathbb N$ with $m\ne 0$.
- An implicit $p\ne0$.
- (hm) $m$ coprime to $p$.
- (hS) $p\notin v$ for all $v\in S$.
- (hU) For every $v$ with $p\in v$ and every place $B$ of $\Omega$ over $v$, $\mathrm{Inertia}(B)\le U$.

Conclusion: there is $q\in\mathbb N$ with all of the following.

- $q\neq0$, $m\mid q$, and $q$ is coprime to $p$.
- $q\in v$ for all $v\in S$.
- For every place $v$ with $q\notin v$ and every $B$ over $v$, $\mathrm{Inertia}(B)\le U$.
- For every number field $F$ that is an intermediate field of $\Omega/K$ with $F\le$ the fixed field of $U$, the principal ideles of $F$ together with the finite ideles of $F$ that are units outside $\{w: q\in w\}$ generate all finite ideles:
$$\mathrm{principalIdele}(F)\text{-range}\ \sqcup\ \mathrm{idelesUnitOff}\{w: q\in w\}=\top.$$

**Proof.**

1. Put $Q(k)=\prod_{n\le k,\ (n,p)=1}n$. Any nonzero $n$ coprime to $p$ divides $Q(k)$ for all large $k$.
2. For any number field $F$ and finite set $T$ of places of $F$ none containing $p$, eventually $Q(k)\in v$ for all $v\in T$. Indeed each $v$ contains a rational prime $r$ (from `exists_prime_and_absNorm_eq_pow`); $r$ is coprime to $p$, so eventually $r\mid Q(k)$.
3. The fixed field $E$ of $U$ is Galois, so it has finitely many intermediate fields, by the Galois correspondence with subgroups. For each such $F$, apply `exists_sup_idelesUnitOff_eq_top` (with $R=\emptyset$ and $R'=\{v: p\in v\}$) to get a finite $T$ with $\mathrm{principalIdele}\sqcup\mathrm{idelesUnitOff}(T)=\top$ and no place of $T$ containing $p$. Once $Q(k)\in v$ for all $v\in T$, monotonicity (`idelesUnitOff_mono`) gives the same for $\{w:Q(k)\in w\}$. So the idelic condition holds eventually for all these $F$ at once.
4. Let `bad` be the set of places $v$ having some $B$ over $v$ with inertia not in $U$. It is finite (`finite_ramified`), and by (hU) none of its places contains $p$.
5. Pick $k$ so large that simultaneously:
   - $Q(k)\in v$ for $v\in S$;
   - $m\mid Q(k)$;
   - $Q(k)\in v$ for $v\in\mathrm{bad}$;
   - the idelic condition of step 3 holds.

   Take $q=Q(k)$. It is nonzero and coprime to $p$. The inertia statement holds because a place not containing $q$ is not bad. The idelic statement holds for any $F\le E$, via its description as the image of an intermediate field of $E$.

---

## D5. `New.selmerZ1.exists_fix_roots_of_units`

**Statement.** Let $m\ne 0$ be an implicit natural. Let $U$ be an explicit open normal subgroup of $G$ and $q\ne0$ an explicit natural. Then there is an open normal subgroup $O$ of $G$ such that: for all $g,h\in G$ with the same image in $G/O$, and every $y\in\Omega^\times$ (written additively) with $m\cdot y\in\mathrm{fixedSUnits}(q,U)$, we have $h\cdot y=g\cdot y$ (the representation `unitsRep`).

**Proof.**

1. Let $\mathrm{mul}$ be multiplication by $m$ on $\Omega^\times$ and $\mathrm{roots}=\mathrm{mul}^{-1}(\mathrm{fixedSUnits}\,q\,U)$.
2. $\mathrm{roots}\cap\ker\mathrm{mul}$ is finitely generated, since it lies in the range of the additive map $\mathbb Z/m\to\Omega^\times$ (`rootPowHom`), whose image is exactly the $m$-torsion.
3. $\mathrm{fixedSUnits}$ is finitely generated by `dirichlet_fixedSUnits`. So $\mathrm{mul}(\mathrm{roots})\le\mathrm{fixedSUnits}$ is finitely generated.
4. By `fg_of_fg_map_of_fg_inf_ker`, $\mathrm{roots}$ is finitely generated; let $t$ be a finite generating set.
5. The action map $G\times t\to\Omega^\times$ is continuous for the discrete topology (continuity of `unitsModule`). So `exists_openNormalSubgroup_apply_eq` gives $O$ acting trivially on $t$.
6. If $g,h$ have the same coset, then $g^{-1}h\in O$ fixes every generator, hence fixes all of $\mathrm{roots}=\mathrm{span}\,t$. Therefore $h\cdot y=g\cdot(g^{-1}h\cdot y)=g\cdot y$.

---

## D6. `New.selmerZ1.exists_splitPlaces_frob_mem_coset`

**Statement.** The parameters, in order, are:

- An implicit $m\neq 0$ and an implicit open normal subgroup $U$.
- (hU) $\mathrm{cyclotomicCharMod}_\Omega^{m}(g)=1$ for all $g\in U$.
- An explicit finite set $S$ of places of $K$.
- An implicit $p\ne0$.
- (hmp) $m$ coprime to $p$.
- (hSp) $p\notin v$ for $v\in S$.
- (hUp) For every $v$ with $p\in v$ and every $B$ over $v$, $\mathrm{Inertia}(B)\le U$.

Conclusion: there exist $q\in\mathbb N$ and a proof that $q\ne0$ such that:

- $q$ is coprime to $p$.
- $q\in v$ for all $v\in S$.
- For every open normal subgroup $O$ of $G$ there are a set $I\subseteq G$ and split places $s:\mathrm{SplitPlaces}(m,q,I,U,G/O)$ (indexed by the finite quotient $G/O$) such that:
  - $p\notin s.v(i)$ for all $i\in G/O$;
  - for every $g\in U$, the class in $G/O$ of $s.\varphi(\bar g)$ equals $\bar g$.

**Proof.**

1. Get $q$, $m\mid q$, $q$ coprime to $p$, and the inertia and idelic properties from D4 applied to $U,S,m$.
2. Fix $O$ and put $\iota=G/O$. Choose $r:\iota\to U$ with $\overline{r(\bar g)}=\bar g$ for all $g\in U$ (an inverse of the coset map restricted to $U$).
3. For each $c\in\iota$ and finite set $T$ of places, apply `chebotarev` to the open set $U\cap\{g:\bar g=\overline{r(c)}\}$, which is nonempty because it contains $r(c)$. Avoid the finite set of places containing $q$ or $p$, together with $T$. This gives a place $v$ with $q,p\notin v$ and $v\notin T$, a place $B$ over $v$, and a Frobenius $\varphi\in U$ for $B$ at $v$ with $\bar\varphi=\overline{r(c)}$.
4. Enumerate $\iota$ injectively into $\mathbb N$ by $e$. Using `seq_of_forall_finite_exists`, choose places $u(n,c)$ for all $n$ and $c$, each avoiding all earlier chosen places, with the property of step 3. Set $v_c=u(e(c),c)$, with place $B_c$ and Frobenius $\varphi_c$. The map $c\mapsto v_c$ is injective.
5. Let $I$ be the set of $g$ lying in the inertia of some place over a prime $w$ not containing $q$ and not equal to any $v_c$.
6. Assemble $s$ with these fields:
   - cyclotomic condition: (hU);
   - divisibility: $m\mid q$;
   - $v_c$ as chosen, with injectivity;
   - $q\notin v_c$;
   - $B_c$ as the place, with `isPlaceOver`;
   - $\varphi_c$ as the Frobenius, with its membership in $U$;
   - the inertia-union description: trivially true by the definition of $I$;
   - inertia of places not containing $q$ lies in $U$: from D4;
   - the idelic condition: from D4.
7. Finally $p\notin v_c$. For $g\in U$, $\overline{\varphi_{\bar g}}=\overline{r(\bar g)}=\bar g$.

---

## D7. `New.selmerZ1.exists_three_values`

**Statement.** The parameters, in order, are:

- An implicit $m\ne0$. The type $M$ carries a `ZMod m`-module structure (instance). There are an implicit $q\neq0$, an open normal subgroup $U$, a set $I\subseteq G$, a finite type $J$ with decidable equality, and explicit $s:\mathrm{SplitPlaces}(m,q,I,U,J)$.
- Implicit $\gamma:J\to G$ with (hγ) $\gamma(i)$ a tame generator of order $m$ for the place $s.\mathrm{valuationSubring}(i)$, for every $i$.
- (hU) $U$ acts trivially on $M$.
- (hc) No complex conjugation lies in $U$.
- Implicit $i,j,k\in J$ and $g\in G$.
- (hφ) For every $y\in\Omega^\times$ with $m\cdot y\in\mathrm{fixedSUnits}(q,U)$, $\mathrm{unitsRep}(s.\varphi(j)\cdot g\,s.\varphi(k)g^{-1})\,y=\mathrm{unitsRep}(s.\varphi(i))\,y$.
- $a\in M$.

Conclusion: there is a trivialised cocycle $P$ for $\mathrm{PlaceAboveLevel}(q)$ and $I$ in $M$ such that, for all $n\in J$,
$$P.2(\gamma(n))=[n=i]\,a-[n=j]\,a-[n=k]\,\chi(g)\cdot\rho(g^{-1})a,$$
where $\chi(g)\in\mathbb Z/m$ is the cyclotomic character mod $m$ at $g$, acting by the $\mathbb Z/m$-module structure. Here $[\cdot]\,a$ means $a$ if the condition holds and $0$ otherwise.

**Proof.**

1. Take $b$ and the third clause of `power_residue_reciprocity` for $s,\gamma$ (using (hγ) and (hU)).
2. The fixed field of $U$ is totally complex. A real place would give, by `exists_isComplexConj`, a complex conjugation in $U$, contradicting (hc).
3. *Symbol identity.* For $y\in\mathrm{fixedSUnits}$,
$$b(y)_i=b(y)_j+\chi(g)\,b\bigl(g^{-1}y\bigr)_k.$$
   - Choose $x$ with $m\cdot x=y$ by divisibility.
   - Then $m\cdot g^{-1}x=g^{-1}y$.
   - Also $\chi(s.\varphi(j)g)=\chi(g)$, since $s.\varphi(j)\in U$ and the character is trivial on $U$.
   - Use injectivity of `rootPowHom`, its equivariance (`map_cyclotomicCharMod_mul`), the root-power clause of $b$ applied three times, and (hφ).
4. Let $f$ on $J\times G/U$ be $\delta_{(i,1)}-\delta_{(j,1)}-\chi(g)\,\delta_{(k,\overline{g}^{-1})}$. By the symbol identity it satisfies the relations $\sum_\theta b(\ldots)_\theta f(\theta)=0$.
5. The reciprocity clause gives $P$ with $P.2(\gamma(n))=\sum_\delta\rho(\delta.\mathrm{out})(f(n,\delta)\cdot a)$.
6. Because $U$ acts trivially on $M$, $\rho$ of a coset representative equals $\rho$ of any element of the coset. Simplifying the sum gives the stated formula.

---

## D8. `New.selmerZ1.trivialised_mem_selmer`

**Statement.** The hypotheses, in order, are:

- (hu) $\rho(g)=1$ for all $g\in\mathrm{inertiaAbove}(S^c)$.
- (hA) Each $A(v)$ lies over $v$.
- An explicit family $L(v)$ of submodules of $\mathrm{Decomp}(A(v))\to M$.
- (hL) For $v\in S$, the range of the coboundary map of $M$ restricted to $\mathrm{Decomp}(A(v))$ is $\le L(v)$.
- (hcM) $\rho(c)=1$ for complex conjugations $c$.
- Implicit $m\ne0$, $q$, $U$, $I$ and a type $J$.
- Explicit $s:\mathrm{SplitPlaces}(m,q,I,U,J)$.
- (hS) $q\in v$ for all $v\in S$.
- An implicit $P\in(\mathrm{PlaceAboveLevel}(q)\to M)\times(G\to M)$ with (hP) $P\in\mathrm{trivialisedCocycles}(\mathrm{PlaceAboveLevel}(q),I,M)$.

Conclusion: $P.2\in\mathrm{selmerZ1}(M,S,A,L,\mathrm{range}\,s.v)$.

**Proof.** Unpack (hP) into continuity of $P.2$, the identity $\rho(g)P.1(x)=P.1(gx)+P.2(g)$, and vanishing on $I$. Whenever $g\cdot x=x$, this gives $\rho(g)P.1(x)-P.1(x)=P.2(g)$.

- *Cocycle.* $P.2\in Z^1$ by `trivialisedCocycles.snd_mem_Z1`.
- *Inertia.* Let $g$ lie in the inertia of $B$ over $v\notin S\cup\mathrm{range}\,s.v$.
  - If $q\in v$: $g$ fixes the place $B$ (which is in $\mathrm{PlaceAboveLevel}(q)$, as $B(q)<1$). By (hu), $\rho(g)=1$, so $P.2(g)=0$.
  - If $q\notin v$: $v$ is unchosen and does not contain $q$, so $g\in I$ by `mem_inertia_iff`. Hence $P.2(g)=0$.
- *Local condition.* For $v\in S$, on $\mathrm{Decomp}(A(v))$, $P.2$ equals the coboundary of $P.1$ at the place $A(v)$ (which lies in $\mathrm{PlaceAboveLevel}(q)$ by (hS)). This coboundary lies in $L(v)$ by (hL).
- *Complex conjugations.* If $c$ is a complex conjugation with embedding $j$, then $c$ fixes the infinite place of $j$. So $P.2(c)=\rho(c)P.1(\cdot)-P.1(\cdot)=0$ because $\rho(c)=1$.

---

## D9. `New.selmerZ1.card_relations_ge`

**Statement.** The hypotheses, in order, are:

- (hu), (hA), a family $L$ (explicit), (hL) and (hcM), as in D8.
- Implicit $m\neq 0$ and $M$ finite.
- Implicit $q\ne0$, $U$, $I$, a finite type $\iota$, and explicit $s:\mathrm{SplitPlaces}(m,q,I,U,\iota)$.
- Explicit $\gamma:\iota\to G$.
- (hS) $q\in v$ for all $v\in S$.
- (h_few) $M$ has few cocycles for $\mathrm{PlaceAboveLevel}(q)$ and $I$ with exponent $|\iota|+1$.
- (h_le) $\mathrm{selmerZ1}(M,S,A,L,\emptyset)\le\mathrm{selmerZ1}(M,S,A,L,\mathrm{range}\,s.v)$.
- (h_zero) $x(\gamma(i))=0$ for all $x\in\mathrm{selmerZ1}(M,S,A,L,\emptyset)$ and all $i$.

Conclusion:
$$|\mathrm{selmerZ1}(\ldots,\emptyset)|\cdot|M|^{\#S+|\mathrm{InfPl}(K)|}\le\bigl|\{n:\iota\to(M\to_+\mathbb Q/\mathbb Z)\mid\forall x\in\mathrm{selmerZ1}(\ldots,\mathrm{range}\,s.v),\ \textstyle\sum_i n_i(x(\gamma(i)))=0\}\bigr|\cdot|M|\cdot\prod_{v\in S}\bigl|L(v)\sqcap Z^1(M|_{\mathrm{Decomp}(A(v))})\bigr|.$$

**Proof.**

1. Define the biadditive pairing $\mathrm{pair}:(G\to M)\to_+(\iota\to M\to_+\mathbb Q/\mathbb Z)\to_+\mathbb Q/\mathbb Z$ by $x\mapsto n\mapsto\sum_i n_i(x(\gamma(i)))$. Let $Z$ be $\mathrm{selmerZ1}(\ldots,\mathrm{range}\,s.v)$ as an additive subgroup. Let ann be the cardinality of the set in the statement, and loc the product on the right.
2. *First bound.* $|\mathrm{selmerZ1}(\emptyset)|\le|\ker(\mathrm{pair})\sqcap Z|$. The $\emptyset$-Selmer group lies in $Z$ by (h_le). It lies in $\ker(\mathrm{pair})$ by (h_zero). Finiteness of $\ker\sqcap Z$ comes from `finite_unramified_cocycles` for the finite set $S\cup\mathrm{range}\,s.v$.
3. *Annihilator count.* The set defining ann equals the annihilator `pairingAnnihilator pair Z`. By `card_pairingAnnihilator_mul_card`, with the identity $\mathbb Q/\mathbb Z\simeq\mathbb Q/\mathbb Z$, and $|\iota\to M\to_+\mathbb Q/\mathbb Z|=|M|^{|\iota|}$ (`card_hom_QZ`):
$$\mathrm{ann}\cdot|Z|=|M|^{|\iota|}\cdot|\ker\sqcap Z|.$$
4. *Second bound.* By D2 with $k=|\iota|+1$ and $N=q$:
$$|Z|\cdot|M|^{\#S+|\mathrm{InfPl}(K)|}\le|M|^{|\iota|+1}\cdot\mathrm{loc}.$$
5. *Combine.* Multiply the claimed inequality by $|M|^{|\iota|}$ (positive) and chain:
$$|M|^{|\iota|}\cdot\bigl(|\mathrm{Sel}_\emptyset|\cdot|M|^e\bigr)\le \mathrm{ann}\cdot\bigl(|Z|\cdot|M|^e\bigr)\le \mathrm{ann}\cdot|M|^{|\iota|+1}\cdot\mathrm{loc}=|M|^{|\iota|}\cdot(\mathrm{ann}\cdot|M|\cdot\mathrm{loc}).$$
   Here $e=\#S+|\mathrm{InfPl}(K)|$, the first step uses steps 2 and 3, and the second uses step 4. Cancel $|M|^{|\iota|}$.
