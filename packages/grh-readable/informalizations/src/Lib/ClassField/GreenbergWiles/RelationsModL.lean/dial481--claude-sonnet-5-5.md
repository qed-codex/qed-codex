---
module: "src/Lib/ClassField/GreenbergWiles/RelationsModL.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e0059f615640221664bac96fdadb2cc31dd7e126ba6c57c7c5d2f2adc82eb7fe", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 20, "undecided": 5, "verified": 1, "wrong": 14}
---

# Setting

- The module sits in the namespace `New`, inside a noncomputable section. The namespaces `NumberField`, `Function`, `Finset`, `DiscreteModule`, `Fintype`, `Subgroup` and `IsLargeLevel` are open.
- Every type variable (`Y`, `B`, `K`, `R`, `ι`, and the groups) lies in `Type`, not in a general universe.
- Notation:
  - $\Omega$ is the fixed algebraic closure `New.Ω` of $\mathbb Q$.
  - $G_K=\mathrm{Gal}(\Omega/K)$ is the Galois group with its Krull topology.
  - $\mathbb Q/\mathbb Z$ is `New.QZ`.
  - $\widehat M$ is `CharacterModule M`, i.e. the additive homomorphisms $M\to\mathbb Q/\mathbb Z$.
  - For an abelian group $A$, $A[\ell]$ is the kernel of multiplication by $\ell$ on $A$ (`Submodule.torsionBy ℕ A ℓ`).
  - $N/\ell N$ is `QuotSMulTop (ℓ:R) N`.
  - For a finite place $v$ of $K$, "$\ell\in v$" means that the image of $\ell$ in $\mathcal O_K$ lies in the prime ideal of $v$.
- Ambient variables for the relation-setting results:
  - $K,R:\mathrm{Type}$, with $K$ a field carrying `EmbeddedNumberField K` and $R$ a commutative ring.
  - $M$ is a discrete $G_K$-module over $R$ (implicit) and $m\in\mathbb N$ is implicit with `NeZero m`.
  - $D$ is an explicit `RelationSetting M m`.
- From D8 on, a further implicit $\ell\in\mathbb N$ with `Fact ℓ.Prime` is in force.
  - D15 explicitly omits that assumption.
  - D14 does not use it either.
  - D8 and D9 take $\ell$ explicitly.
- In the section "Procyclic", $\kappa:G_K\to\mathbb Z_\ell^\times$ is an implicit group homomorphism.
- For D6 and D7 the variables are:
  - $K,\iota:\mathrm{Type}$, with `EmbeddedNumberField K`.
  - $\ell,m,N\in\mathbb N$ with `NeZero m`.
  - $U,O$ open normal subgroups of $G_K$, and $I\subseteq G_K$.

---

## D1. `New.card_torsionBy_le_of_surjective`

**Statement.** Let $Y,B$ be additive commutative groups in `Type` with $Y$ finite. Let $\ell\in\mathbb N$ be explicit. Let $p:Y\to B$ be an additive homomorphism (implicit) that is surjective. Then $|B[\ell]|\le|Y[\ell]|$.

**Proof.**
1. $B$ is finite, as the image of $Y$.
2. Let $\mu_Y,\mu_B$ be multiplication by $\ell$ on $Y,B$. Then $p(\mathrm{range}\,\mu_Y)=\mathrm{range}\,\mu_B$.
3. For finite groups, $|\ker\mu_B|=[B:\mathrm{range}\,\mu_B]$.
4. The index of the image of a subgroup under a surjection divides the index of the subgroup. So $[B:\mathrm{range}\,\mu_B]$ divides $[Y:\mathrm{range}\,\mu_Y]$, hence is at most it, since the latter is positive.
5. $[Y:\mathrm{range}\,\mu_Y]=|\ker\mu_Y|$.

---

## D2. `New.RelationSetting.reductions`

**Definition.** The explicit arguments are $D$, $\ell\in\mathbb N$ and a finite set $T$ of finite places of $K$. The value is an $R$-submodule of the functions $G_K\to\widehat M/\ell\widehat M$. It is the image of the module of relations `D.relations T` under pointwise application of the quotient map $\widehat M\to\widehat M/\ell\widehat M$.

---

## D3. `New.RelationSetting.finite_reductions` (instance)

**Statement.** If $M$ is finite, then for all $\ell$ and $T$ the module $D.\mathrm{reductions}\ \ell\ T$ is finite.

**Proof.** It is the image of the set `D.relations T` under a map, and that set is finite by `finite_relations`.

---

## D4. `New.RelationSetting.apply_eq_of_mkQ_eq`

**Statement.** Let $\ell\in\mathbb N$ and $\chi,\chi'\in\widehat M$ be implicit. Assume the classes of $\chi,\chi'$ in $\widehat M/\ell\widehat M$ coincide. Let $a\in M$ with $\ell a=0$. Then $\chi(a)=\chi'(a)$.

**Proof.**
1. Equality of classes means $\chi-\chi'\in\ell\widehat M$. So $\chi-\chi'=\ell\eta$ for some $\eta\in\widehat M$.
2. Evaluating at $a$ gives $\eta(\ell a)=\chi(a)-\chi'(a)$.
3. The left side is $\eta(0)=0$.

---

## D5. `New.RelationSetting.pow_le_card_reductions_mul`

**Statement.** Assume $M$ is finite. Let $\ell\in\mathbb N$ be explicit, let $\iota:\mathrm{Type}$ be a finite type, and let $\varphi,\gamma:\iota\to G_K$. Let $P$ be a finite set of places and $T$ a finite set of places. Assume the hypothesis (`h_forms`):

> For every family $\nu:\iota\to\widehat M$ such that $\sum_i\nu_i(z(\gamma_i))=0$ for all $z\in D.\mathrm{cocycles}\ P$, there is a relation $y\in D.\mathrm{relations}\ T$ with $y(\varphi_i)=\nu_i$ for all $i$.

Then
$$|\{a\in M:\ell a=0\}|^{|\iota|}\ \le\ |D.\mathrm{reductions}\ \ell\ T|\cdot|(D.\mathrm{cocycles}\ P)[\ell]|.$$

**Proof.**
1. $D.\mathrm{cocycles}\ P$ is finite. It is contained in the finite set of cocycles unramified outside $\mathrm{localPrimes}\cup P$, by `selmerZ1.finite_unramified_cocycles`.
2. Let $\mathrm{val}:D.\mathrm{cocycles}\ P\to(\iota\to M)$ be $z\mapsto(z(\gamma_i))_i$.
3. Let $X=(\iota\to M)[\ell]$. Let $f:X\to(\iota\to M)/\mathrm{range}(\mathrm{val})$ be the restriction of the quotient map.
4. For each additive character $\chi:X/\ker f\to\mathbb Q/\mathbb Z$, use `QZ.exists_extend` (divisibility of $\mathbb Q/\mathbb Z$) to extend it to a character $\eta$ of $(\iota\to M)/\mathrm{range}(\mathrm{val})$.
5. Put $\nu_i=\eta\circ(\text{class of the $i$-th coordinate inclusion})$.
   - Then $\sum_i\nu_i(x_i)=\eta(x)$.
   - So $\nu$ kills the values of every cocycle in $D.\mathrm{cocycles}\ P$.
   - By the hypothesis there is a relation $y_\chi$ with $y_\chi(\varphi_i)=\nu_i$.
   - For $x\in X$, this gives $\sum_i y_\chi(\varphi_i)(x_i)=\chi(x)$.
6. Show $\chi\mapsto[y_\chi]$ into the reductions is injective.
   - If the reductions of $y_\chi,y_{\chi'}$ agree, then for each $g$ the classes of $y_\chi(g)$ and $y_{\chi'}(g)$ in $\widehat M/\ell\widehat M$ agree.
   - By D4 the characters agree on $\ell$-torsion elements.
   - The coordinates of $x\in X$ are $\ell$-torsion, so the two sums agree and $\chi(x)=\chi'(x)$.
   - Hence $|\mathrm{Hom}(X/\ker f,\mathbb Q/\mathbb Z)|\le|D.\mathrm{reductions}\ \ell\ T|$.
7. $\ker f$ injects into $(\mathrm{range}\ \mathrm{val})[\ell]$. Its elements are $\ell$-torsion and lie in the range of $\mathrm{val}$. By D1, applied to the surjection of $D.\mathrm{cocycles}\ P$ onto the range of $\mathrm{val}$, this torsion group has order at most $|(D.\mathrm{cocycles}\ P)[\ell]|$.
8. $X$ is a product of $|\iota|$ copies of $M[\ell]$, so $|X|=|M[\ell]|^{|\iota|}$.
9. By `card_hom_QZ` and the quotient–subgroup counting formula, $|X|=|\mathrm{Hom}(X/\ker f,\mathbb Q/\mathbb Z)|\cdot|\ker f|$.
10. Combine steps 6–9.

---

## D6. `New.IsLargeLevel.SplitPlaces.exists_add_two_primes`

**Statement.** Assume `NeZero ℓ`, `NeZero N` and that $\iota$ is finite. Let $s$ be split places for $(m,N,I,U,\iota)$. Assume:
- $\ell\mid m$;
- $U\le O$ as subgroups;
- $\mathrm{cyclotomicCharMod}\ \Omega\ \ell$ is trivial on $O$;
- $x:\mathrm{Bool}\to O$ is given.

Then there are a set $I'\subseteq G_K$ and split places $s'$ for $(\ell,N,I',O,\iota\oplus\mathrm{Bool})$ such that:
1. $s'.v(\mathrm{inl}\ i)=s.v(i)$;
2. $s'.\varphi(\mathrm{inl}\ i)=s.\varphi(i)$;
3. $(x\ j)\cdot s'.\varphi(\mathrm{inr}\ j)\in U$ for both $j\in\mathrm{Bool}$.

**Proof.**
1. *Chebotarev step.* For $g\in O$ and a place $w$, apply `chebotarev` to the open set $\{h:gh\in U\}$.
   - The set is nonempty, since it contains $g^{-1}$.
   - The finite set of excluded places is $\{w\}$, together with the places whose prime contains $N$ and the places in the range of $s.v$.
   - This gives a place $v\ne w$ with $N\notin v$, outside the range of $s.v$.
   - It also gives a place $B$ over $v$ and a Frobenius element $\varphi$ at $B$ for the residue size of $v$, with $g\varphi\in U$.
2. Apply step 1 to $x(\mathrm{true})$ (with arbitrary $w$), giving $(v_1,B_1,\varphi_1)$. Then apply it to $x(\mathrm{false})$ with $w=v_1$, giving $(v_0,B_0,\varphi_0)$. So the two new places are distinct.
3. Define $s'$ by extending the data of $s$ over $\iota\oplus\mathrm{Bool}$ with the new data. Its set $I'$ is the one forced by the defining condition, i.e. the union of inertia groups above primes not dividing $N$ and not among the chosen ones. Axiom by axiom:
   - The cyclotomic condition is the hypothesis on $O$.
   - $\ell\mid m\mid N$.
   - Injectivity of the chosen primes uses that of $s.v$, the distinctness of the two new primes, and the fact that the new ones avoid the old ones.
   - $N$ divides no chosen prime, by construction.
   - Frobenius membership:
     - The old Frobenii lie in $U\le O$.
     - A new $\varphi_j$ lies in $O$, since $x_j\in O$ and $x_j\varphi_j\in U\le O$.
   - The inertia containment is the old one composed with $U\le O$.
   - The principal-ideles condition is inherited, because a number field inside the fixed field of $O$ lies in the fixed field of $U$.
4. The three listed properties hold by construction.

---

## D7. `New.IsLargeLevel.SplitPlaces.le_stabilizer`

**Statement.** Let $s$ be split places for $(m,N,I,U,\iota)$. Assume:
- `FrobeniiDetectRoots` holds for $s$;
- $\ell\mid m$;
- $U\le O$;
- $y\in\Omega^\times$ (written additively, implicit) satisfies $\ell y\in\mathrm{fixedSUnits}\ N\ O$;
- every $s.\varphi(i)$ fixes $y$.

Then $U$ is contained in the stabiliser of $y$ in $G_K$.

**Proof.**
1. Write $m=\ell m'$.
2. $\ell y\in\mathrm{fixedSUnits}\ N\ U$: it is an $N$-unit, and being fixed by $O\supseteq U$ gives being fixed by $U$.
3. Hence $my=m'(\ell y)\in\mathrm{fixedSUnits}\ N\ U$, since this is a submodule.
4. Apply `FrobeniiDetectRoots` to $y$.

---

## D8. `New.DiscreteModule.torsion` (abbrev)

**Definition.** Let $R,G$ be in `Type`, with $R$ a commutative ring and $G$ a topological group. Let $M$ be a discrete $G$-module over $R$ and $\ell\in\mathbb N$ (both explicit). Then $M.\mathrm{torsion}\ \ell$ is the discrete $G$-module on the submodule $M[\ell]$ with the restricted action. This submodule is $G$-stable: if $\ell a=0$ then $\ell\,\rho(g)a=\rho(g)(\ell a)=0$.

---

## D9. `New.RelationSetting.torsionAction`

**Definition.** Here $M$ and $\ell$ are explicit, with $\ell$ prime. It is the group homomorphism
$$G_K\to\mathrm{Multiplicative}(\mathrm{AddAut}(M.\mathrm{torsion}\ \ell))\times(\mathbb Z/\ell)^\times,$$
the product of two homomorphisms:
- $g\mapsto$ the additive automorphism of $M[\ell]$ induced by $\rho(g)$;
- the cyclotomic character mod $\ell$, `cyclotomicCharMod Ω ℓ`.

---

## D10. `New.RelationSetting.cyclotomicCharMod_eq_one_of_mem_ker_torsionAction`

**Statement.** If $g\in\ker(\mathrm{torsionAction}\ M\ \ell)$, then $\mathrm{cyclotomicCharMod}\ \Omega\ \ell\ g=1$.

**Proof.** Take the second component of the equation $\mathrm{torsionAction}(g)=1$.

---

## D11. `New.RelationSetting.trivialOn_ker_torsionAction`

**Statement.** The kernel of `torsionAction M ℓ` acts trivially on $M.\mathrm{torsion}\ \ell$.

**Proof.** The first component of $\mathrm{torsionAction}(g)=1$ says that the induced automorphism is the identity.

---

## D12. `New.RelationSetting.le_ker_torsionAction`

**Statement.** If $\ell\mid m$, then $D.\mathrm{subgroup}\le\ker(\mathrm{torsionAction}\ M\ \ell)$.

**Proof.** Let $g\in D.\mathrm{subgroup}$.
- Its first component is trivial because $g$ fixes $M$ (`D.apply_eq_of_mem`).
- Its second component is trivial. We have $\mathrm{cyclotomicCharMod}\ \Omega\ m\ g=1$ by `D.cyclotomicCharMod_eq_one`. Then `cyclotomicCharMod_eq_one_of_dvd` with $\ell\mid m$ gives the claim.

---

## D13. `New.RelationSetting.coprime_index_ker_torsionAction`

**Statement.** Assume $M$ is finite and $|M.\mathrm{torsion}\ \ell|=\ell$. Then $\ell$ is coprime to the index of $\ker(\mathrm{torsionAction}\ M\ \ell)$.

**Proof.**
1. $M[\ell]$ has prime order $\ell$, so it is cyclic. Its additive automorphism group has order $\varphi(\ell)=\ell-1$.
2. The index of the kernel is the order of the range, a subgroup of the product. The product has order $(\ell-1)(\ell-1)$, using $|(\mathbb Z/\ell)^\times|=\ell-1$. So the index divides $(\ell-1)^2$.
3. $\ell$ is coprime to $\ell-1$, hence to $(\ell-1)^2$, hence to every divisor of it.

---

## D14. `New.RelationSetting.allowedTorsion`

**Definition.** The arguments are $D$, an explicit $\ell\in\mathbb N$, and a finite place $v$. Write $G_v$ for the decomposition group of `D.place v`. The value is an $R$-submodule of the functions $G_v\to M[\ell]$. It consists of those functions whose composite with the inclusion $M[\ell]\hookrightarrow M$ lies in `D.allowed v`. That is, it is the preimage of `D.allowed v` under composition with the inclusion. No primality of $\ell$ is needed.

---

## D15. `New.RelationSetting.card_torsionBy_cocycles_le`

**Statement.** Assume $M$ is finite, $P\subseteq P'$, and $P'$ is finite. Then
$$|(D.\mathrm{cocycles}\ P)[\ell]|\ \le\ |\mathrm{selmerZ1}(M[\ell],\ \mathrm{localPrimes},\ \mathrm{place},\ \mathrm{allowedTorsion}\ \ell,\ P')|.$$
Primality of $\ell$ is not assumed.

**Proof.**
1. The right side is finite, by `selmerZ1.finite_unramified_cocycles` for the finite set $\mathrm{localPrimes}\cup P'$.
2. An $\ell$-torsion cocycle $z\in D.\mathrm{cocycles}\ P$ takes values in $M[\ell]$. Regard it as a function into $M[\ell]$.
3. This function lies in the target Selmer group. By `cocycles_mono`, $z\in D.\mathrm{cocycles}\ P'$. This yields:
   - continuity and the cocycle identity;
   - vanishing on inertia above places outside $\mathrm{localPrimes}\cup P'$;
   - the local conditions, which hold because `allowedTorsion` is defined as a preimage;
   - vanishing at complex conjugations.
4. The map is injective, which gives the inequality.

---

## D16. `New.RelationSetting.exists_generator_mod_ker`

**Statement.** Let $\kappa:G_K\to\mathbb Z_\ell^\times$ be continuous, with $4\mid\kappa(g)-1$ in $\mathbb Z_\ell$ for all $g$. Let $H\le G_K$ be a closed subgroup. Then there is $\gamma\in H$ such that every open subgroup $F$ of $H$ with $F\supseteq\ker(\kappa|_H)$ and $\gamma\in F$ equals $H$ (every $g\in H$ lies in $F$).

**Proof.** Apply `Selmer.exists_procyclic_generator` to the restriction $\kappa|_H$. The restriction is continuous. $H$ is compact, as a closed subgroup of the compact group $G_K$. The congruence mod 4 is inherited.

---

## D17. `New.RelationSetting.card_allowedTorsion_le`

**Statement.** Let $\kappa$ be continuous with $4\mid\kappa(g)-1$ for all $g$, and assume $M$ is finite. Assume also that for every finite place $v$, `D.allowed v` is the submodule of functions on the decomposition group $G_v$ of `D.place v` that vanish at every $g$ satisfying "$\ell\in v\Rightarrow\kappa(g)=1$". Then for every $v$,
$$\bigl|\mathrm{allowedTorsion}\ \ell\ v\ \cap\ Z^1(M[\ell]|_{G_v})\bigr|\ \le\ \begin{cases}1&\ell\notin v,\\ |M[\ell]|&\ell\in v.\end{cases}$$
The intersection is of $R$-submodules of functions on $G_v$. Here $Z^1$ is the continuous 1-cocycles for $M[\ell]$ restricted to $G_v$.

**Proof.**
1. A function in `allowedTorsion` vanishes wherever "$\ell\in v\Rightarrow\kappa(g)=1$" holds. This follows from the assumed form of `D.allowed v`.
2. If $\ell\notin v$, the condition holds for every $g$, so every such function is $0$. The group has one element.
3. If $\ell\in v$, take $\delta$ from D16 for the closed subgroup $G_v$. Evaluation at $\delta$ maps the group into $M[\ell]$, and we show it is injective.
   - Suppose $z$ is in the group and $z(\delta)=0$.
   - The set $\{g:z(g)=0\}$ is a subgroup, by the cocycle-kernel construction.
   - It contains $\ker\kappa\cap G_v$, because $z$ vanishes there.
   - It is open, since $z$ is continuous into a discrete group.
   - It contains $\delta$.
   - By the choice of $\delta$ it is all of $G_v$, so $z=0$.
4. Hence the group has order at most $|M[\ell]|$.

---

## D18. `New.RelationSetting.exists_hasFewCocycles_torsion`

**Statement.** Let $\kappa$ be continuous with $4\mid\kappa(g)-1$ for all $g$. Assume $M$ is finite and $\ell\mid m$. Let $c\in G_K$ be implicit. Assume:
- (`hU`) for every $g$ with $\kappa(g)=1$, either $g\in D.\mathrm{subgroup}$ or $gc\in D.\mathrm{subgroup}$;
- $|M[\ell]|=\ell$;
- $q\in\mathbb N$ with `NeZero q`, $\iota:\mathrm{Type}$ finite, $I\subseteq G_K$;
- $s$ is split places for $(m,q,I,D.\mathrm{subgroup},\iota)$;
- `FrobeniiDetectRoots` holds for $s$.

Then there exist an open normal subgroup $O$ of $G_K$, a set $I'$, and split places $s'$ for $(\ell,q,I',O,\iota\oplus\mathrm{Bool})$ such that:
- $\mathrm{range}\ s.v\subseteq\mathrm{range}\ s'.v$;
- $M[\ell]$ has few cocycles, i.e. `HasFewCocycles`, relative to `PlaceAboveLevel q`, $I'$ and exponent $|\iota|+3$. This means the number of trivialised cocycles is positive and at most $|M[\ell]|^{|\iota|+3}$.

**Proof.**
1. Let $O=\ker(\mathrm{torsionAction}\ M\ \ell)$. It is normal as a kernel. It is open because it contains the open subgroup $D.\mathrm{subgroup}$ (D12).
2. Take $\gamma\in O$ from D16 for the closed subgroup $O$. Set $x(\mathrm{true})=\gamma$. Set $x(\mathrm{false})=c$ if $c\in O$, and $x(\mathrm{false})=1$ otherwise.
3. Apply D6 with D12 for $U\le O$ and D10 for the cyclotomic condition. This yields $I',s'$ with the following properties:
   - $s'.v(\mathrm{inl}\ i)=s.v(i)$, giving the range inclusion;
   - $s'.\varphi(\mathrm{inl}\ i)=s.\varphi(i)$;
   - $x_j\,s'.\varphi(\mathrm{inr}\ j)\in D.\mathrm{subgroup}$.
4. **Claim.** If $\ell y\in\mathrm{fixedSUnits}\ q\ O$ and every $s'.\varphi(i)$ fixes $y$, then every element of $O$ fixes $y$. Let $F$ be the stabiliser of $y$.
   - By D7, $D.\mathrm{subgroup}\le F$. Here we use $s'.\varphi(\mathrm{inl}\ i)=s.\varphi(i)$.
   - Each $x_j\in F$, because $x_j\varphi_j\in D.\mathrm{subgroup}\le F$ and $\varphi_j\in F$.
   - $\ker(\kappa|_O)\le F\cap O$. Take $g$ with $\kappa(g)=1$. Either $g\in D.\mathrm{subgroup}\le F$, or $gc\in D.\mathrm{subgroup}$. In the second case $c\in O$, so $c=x(\mathrm{false})\in F$ and hence $g\in F$.
   - $F\cap O$ is open in $O$, because $F\supseteq D.\mathrm{subgroup}$ is open. It contains $\gamma=x(\mathrm{true})$ and contains $\ker(\kappa|_O)$. By the property of $\gamma$ it is all of $O$.
5. $M[\ell]$ satisfies `FiniteKilledFixedInj` with data $(\ell,O,z=1,n=0)$:
   - it is finite;
   - it is killed by $\ell$;
   - $O$ acts trivially (D11);
   - $\rho(1)-0$ is the identity, hence injective.
6. By `FiniteKilledFixedInj.isHigmanProjective_of_coprime` together with D13, $M[\ell]$ is Higman projective relative to $O$.
7. Apply `SplitPlaces.card_trivialised_of_isHigmanProjective` (its first conclusion) to $s'$, with $z=1$ and $n=0$.
   - The required fixed-unit hypothesis follows from the claim, since $\rho(1)y-0\cdot y=0$.
   - The result is `HasFewCocycles` with exponent $|\iota\oplus\mathrm{Bool}|+1=|\iota|+3$.

---

## D19. `New.RelationSetting.card_torsionBy_cocycles_mul_pow_le`

**Statement.** Let $\kappa$ be continuous with $4\mid\kappa(g)-1$ for all $g$. Assume $M$ is finite, $\ell\mid m$, and $4\le|\mathrm{InfinitePlace}\ K|$. Assume `hU`, $|M[\ell]|=\ell$, and the description of `D.allowed v` as in D17. Let $q\ne0$ with $q\in v$ for every $v\in\mathrm{localPrimes}$. Let $\iota$ be finite, $I\subseteq G_K$, $s$ split places for $(m,q,I,D.\mathrm{subgroup},\iota)$, and `FrobeniiDetectRoots` hold for $s$. Then
$$|(D.\mathrm{cocycles}(\mathrm{range}\ s.v))[\ell]|\cdot\ell^{\,\#\{v\in\mathrm{localPrimes}:\ \ell\notin v\}+1}\ \le\ \ell^{|\iota|}.$$

**Proof.**
1. D18 gives $O,I',s'$ with $\mathrm{range}\ s.v\subseteq\mathrm{range}\ s'.v$ and few cocycles for $M[\ell]$ with exponent $|\iota|+3$.
2. Apply `selmerZ1.card_mul_pow_le` to $M[\ell]$, with local conditions `allowedTorsion ℓ`, split places $s'$, exponent $|\iota|+3$, and $|M[\ell]|=\ell$. Its hypotheses are met:
   - unramifiedness is inherited from $M$;
   - the places `D.place v` lie over $v$;
   - local coboundaries are allowed, which follows from `D.coboundary_le`;
   - complex conjugations act trivially, which follows from `D.ρ_eq_one_of_isComplexConj`;
   - $q\in v$ for $v\in\mathrm{localPrimes}$.

   Write $\mathrm{sel}$ for the order of the Selmer group of $M[\ell]$ for $\mathrm{range}\ s'.v$. Write $\mathrm{loc}(v)$ for the order of the intersection in D17. Then
   $$\mathrm{sel}\cdot\ell^{\#\mathrm{localPrimes}+|\mathrm{InfinitePlace}\,K|}\le\ell^{|\iota|+3}\prod_{v\in\mathrm{localPrimes}}\mathrm{loc}(v).$$
3. Let $t$ be the first factor of the claimed inequality. Let $k=\#\{v\in\mathrm{localPrimes}:\ell\notin v\}$ and $k'=\#\{v\in\mathrm{localPrimes}:\ell\in v\}$. Then $k+k'=\#\mathrm{localPrimes}$.
4. By D17 and $|M[\ell]|=\ell$, $\mathrm{loc}(v)\le1$ if $\ell\notin v$, and $\mathrm{loc}(v)\le\ell$ if $\ell\in v$. So $\prod\mathrm{loc}(v)\le\ell^{k'}$.
5. Cancel the positive factor $\ell^{k'+3}$. It suffices to prove $t\,\ell^{k+1}\ell^{k'+3}\le\ell^{|\iota|}\ell^{k'+3}$, via the chain:
   - $t\,\ell^{k+1}\ell^{k'+3}=t\,\ell^{k+k'+4}$;
   - this is at most $\mathrm{sel}\cdot\ell^{\#\mathrm{localPrimes}+|\mathrm{InfinitePlace}\,K|}$, using D15 for $P=\mathrm{range}\ s.v\subseteq P'=\mathrm{range}\ s'.v$ ($P'$ finite) and $|\mathrm{InfinitePlace}\,K|\ge4$;
   - this is at most $\ell^{|\iota|+3}\ell^{k'}$, by steps 2 and 4;
   - this equals $\ell^{|\iota|}\ell^{k'+3}$.

---

## D20. `New.RelationSetting.exists_pow_le_card_reductions`

**Statement.** Assume $M$ is finite, $\ell\mid m$, $4\le|\mathrm{InfinitePlace}\ K|$, and $\kappa$ is continuous with $4\mid\kappa(g)-1$ for all $g$. Assume `hU` for some $c$, $|\{a\in M:\ell a=0\}|=\ell$, and the description of `D.allowed v` from D17. Then there is a finite set $T$ of finite places with $\mathrm{localPrimes}\subseteq T$ and
$$\ell^{\,\#\{v\in\mathrm{localPrimes}:\ \ell\notin v\}+1}\ \le\ |D.\mathrm{reductions}\ \ell\ T|.$$

**Proof.**
1. Apply `exists_splitPlaces_forall_exists_mem_relations` with $p=1$, using `avoids_one`. This gives:
   - $q\ne0$ lying in every local prime;
   - a finite index type $\iota$, a set $I$, split places $s$, and tame generators $\gamma$;
   - a set $T\supseteq\mathrm{localPrimes}$;
   - `FrobeniiDetectRoots` for $s$;
   - the property that every family $\nu$ killing the cocycle values is realised by a relation $y\in D.\mathrm{relations}\ T$ with $y(s.\varphi_i)=\nu_i$.
2. Let $t=|(D.\mathrm{cocycles}(\mathrm{range}\ s.v))[\ell]|$ and $k=\#\{v\in\mathrm{localPrimes}:\ell\notin v\}$. D19 gives $t\,\ell^{k+1}\le\ell^{|\iota|}$.
3. D5, with $P=\mathrm{range}\ s.v$ (finite), $\varphi=s.\varphi$, the relation property from step 1, and $|\{a\in M:\ell a=0\}|=\ell$, gives $\ell^{|\iota|}\le|D.\mathrm{reductions}\ \ell\ T|\cdot t$.
4. Hence $t>0$, since $\ell^{|\iota|}>0$.
5. Combining, $t\,\ell^{k+1}\le|D.\mathrm{reductions}\ \ell\ T|\cdot t$. Cancel $t$.
