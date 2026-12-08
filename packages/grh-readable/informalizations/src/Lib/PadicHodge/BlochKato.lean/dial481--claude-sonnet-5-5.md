---
module: "src/Lib/PadicHodge/BlochKato.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0e7d9dc09ee89863b20d8113c0c866d191ec57a0cbb3e744893ed3d54b360343", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 31, "undecided": 11, "verified": 1, "wrong": 19}
---

# Account of the module: cocycles that become coboundaries over $B_{\max}$

## Setting

Everything lies in a `noncomputable section`. The module has four blocks. Throughout, $\mathbb Z_p$ and $\mathbb Q_p$ denote the $p$-adic integers and numbers, $\mathrm{Bmax}=B_{\max}$ is the period ring, and all tensor products are over $\mathbb Z_p$.

**Block 1 (D1–D4)** lives in the namespace `New.Period.crysCocycles`, with `Module` and `TensorProduct` open. The ambient variables are:
- a natural number $p$ carrying the instance `ThePrime p`;
- types $\Gamma,R,R',T,T'$, each in an arbitrary universe;
- an implicit function $c:\Gamma\to T$;
- $\Gamma$ is a group; $R,R'$ are commutative rings with $\mathbb Z_p$-algebra structures;
- $T,T'$ are abelian groups. $T$ is an $R$-module and a $\mathbb Z_p$-module with $\mathbb Z_p\to R\to\mathrm{End}(T)$ a scalar tower; likewise $T'$ over $R'$;
- an instance `OverGp Γ p`, which supplies a homomorphism $j=\mathtt{toGp}:\Gamma\to G_p$;
- implicit representations $\rho:\Gamma\to\mathrm{End}_R(T)$ and $\sigma:\Gamma\to \mathrm{End}_{R'}(T')$.

**Block 2 (D5–D9)** is in `New.Period`, section "CocycleContinuity".
- $\Gamma,R,T,C$ lie in `Type`.
- $R$ is a commutative $\mathbb Z_p$-algebra; $T$ and $C$ are abelian groups that are $R$- and $\mathbb Z_p$-modules with scalar towers; `OverGp Γ p` holds; $\rho$ is implicit.
- After D5, two further section variables are present: an $R$-linear map $a:C\to\mathrm{crysCocycles}(\rho)$ (explicit) and the hypothesis that $T$ is free over $\mathbb Z_p$.

**Block 3 (D10–D19)** is the section "CocycleReduction".
- $\Gamma,R,T,\mu,S$ lie in `Type`.
- $\mu$ is an abelian group.
- `𝒥 : OverGp Γ p` is named.
- $T$ is free and finitely generated over $\mathbb Z_p$.
- $\Gamma$ is a topological group.
- $hj$ says that $\mathtt{toGp}$ is an open embedding.
- $h$ says that $\rho$ is potentially crystalline.
- $S$ is a commutative ring, $V$ is a discrete $\Gamma$-module over $S$, $q:T\to V$ is an additive homomorphism into its underlying group, and $m\in\mathbb N$.

**Block 4 (D20–D31)** is the section "BlochKato".
- $\Gamma,R,T,T'$ lie in `Type`; $T'$ is merely an abelian group.
- $T$ is free and finitely generated over $\mathbb Z_p$.

A declaration carries a section hypothesis only if it uses it, except for the hypotheses made explicit in the individual items below.

**Notation.**
- $\mathrm{crysCocycles}(\rho)$ is the $R$-submodule of $\Gamma\to T$ consisting of those $c$ for which some $y\in B_{\max}\otimes T$ satisfies $1\otimes c(g)=\mathcal T_g y-y$ for all $g$. Here $\mathcal T_g=\mathtt{tensorAction}\ B_{\max}\ (j g)\ (\rho g)$ is the operator $b\otimes t\mapsto (jg\cdot b)\otimes\rho(g)t$.
- $\mathtt{overZp}\ \rho$ is $\rho$ regarded as a $\mathbb Z_p$-representation.
- $\chi=\mathtt{cyclotomicGp}\circ j:\Gamma\to\mathbb Z_p^\times$.
- $\mathtt{nearOne}\ \Gamma$ is the pull-back along $j$ of the neighbourhood filter of $1$ in $G_p$.

---

## D1. `New.Period.crysCocycles.comp_mem`

**Statement.** Suppose $c\in\mathrm{crysCocycles}(\rho)$. Let $f:T\to T'$ be $\mathbb Z_p$-linear with $f(\rho(g)x)=\sigma(g)f(x)$ for all $g,x$. Then $f\circ c\in\mathrm{crysCocycles}(\sigma)$.

**Proof.**
1. Take a witness $y$ for $c$.
2. As witness for $f\circ c$ take $(\mathrm{id}\otimes f)(y)$, that is `periodTensorMap Bmax Bmax f y`.
3. Use `tensorAction_periodTensorMap` to commute $f$ past the operators $\mathcal T_g$, then additivity of the map, then the defining identity of $y$.
4. Unfolding `periodTensorMap` shows $(\mathrm{id}\otimes f)(1\otimes c(g))=1\otimes f(c(g))$.

## D2. `New.Period.crysCocycles.coboundary_mem`

**Statement.** For $x\in T$, the function $g\mapsto\rho(g)x-x$ lies in $\mathrm{crysCocycles}(\rho)$.

**Proof.** The witness is $1\otimes x$; a direct computation using the definition of the operator and bilinearity of $\otimes$ finishes.

## D3. `New.Period.crysCocycles.apply_mul`

**Statement.** Assume $T$ is free over $\mathbb Z_p$ and $c\in\mathrm{crysCocycles}(\rho)$. Then $c(gh)=c(g)+\rho(g)c(h)$ for all $g,h\in\Gamma$.

**Proof.**
1. Take a witness $y$.
2. The map $t\mapsto 1\otimes t$, $T\to B_{\max}\otimes T$, is injective because $T$ is flat over $\mathbb Z_p$ (`Flat.tensorProduct_mk_injective`). So it suffices to prove the identity after applying it.
3. The chain of equalities is:
   - $1\otimes c(gh)=\mathcal T_{gh}y-y$;
   - $=(\mathcal T_gy-y)+\mathcal T_g(\mathcal T_hy-y)$, using `tensorAction_tensorAction`, multiplicativity of $j$ and $\rho$, and rearrangement in an abelian group;
   - $=1\otimes c(g)+\mathcal T_g(1\otimes c(h))$, by the witness identity at $g$ and $h$;
   - $=1\otimes(c(g)+\rho(g)c(h))$.

## D4. `New.Period.crysCocycles.mem_of_smul_mem`

**Statement.** Let $a\in\mathbb Z_p$ with $a\ne0$. If the pointwise multiple $a\cdot c$ lies in $\mathrm{crysCocycles}(\rho)$, then $c$ does too.

**Proof.**
1. Take a witness $y$ for $a c$.
2. The witness for $c$ is $a^{-1}y$, with $a^{-1}\in\mathbb Q_p$ acting through $\mathbb Q_p\to B_{\max}$.
3. Compute $1\otimes c(g)=a^{-1}\cdot(1\otimes (ac)(g))=a^{-1}(\mathcal T_gy-y)=\mathcal T_g(a^{-1}y)-a^{-1}y$. This uses that $\mathcal T_g$ is semilinear over $B_{\max}$ (`tensorAction_smul`) and that elements of $\mathbb Q_p$ are fixed by $G_p$ (`smul_algebraMap`).

---

## D5. `New.Period.IsPotentiallyCrystalline.exists_hodge_basis`

**Statement.** Let $\iota$ be a finite type with decidable equality. Assume $\rho$ is potentially crystalline and $e$ is a $\mathbb Z_p$-basis of $T$ indexed by $\iota$. Then there exist $k:\iota\to\mathbb Z$ and a $\mathbb Z_p$-linear automorphism $N$ of $B_{dR}^{\iota}$ with the following four properties.

1. The multiset $\{k(i)\}_{i\in\iota}$ is a list of Hodge–Tate jumps of $\mathtt{overZp}\ \rho$ at the structure map $\mathbb Z_p\to\mathbb C_p$ (`HasJumps`).
2. For all $g\in\Gamma$ and $y\in B_{dR}^\iota$, $N(\mathtt{coordAction}\ \rho\ e\ g\ y)=j(g)\cdot N(y)$, with $G_p$ acting coordinatewise.
3. For $b\in B_{dR}^\iota$: $b$ lies in $N\big(B_{dR}^{+\,\iota}\big)$ if and only if $b_i\in\mathrm{hodgeFil}(-k_i)$ for every $i$.
4. There is an invertible matrix $W$ over $B_{dR}^+$ such that for every $g$, the matrix $\mathtt{repMatrix}\ \rho\ e\ g$ (viewed over $B_{dR}$) times $j(g)\cdot\mathtt{hodgeMatrix}(W,k)$ equals $\mathtt{hodgeMatrix}(W,k)$.

**Proof.**
1. *Descent.* A vector $v\in B_{dR}^\iota$ fixed by $\mathtt{coordAction}\ g$ for all $g$ in a set of the filter `nearOne` lies in the $B_{dR}$-span of the vectors fixed by all $g$.
   - Pick a set $t$ in the filter and, by non-archimedean-ness of $G_p$, an open subgroup $V$ inside the preimage condition.
   - The action is semilinear over $\overline{\mathbb Q}_p$ along $j$.
   - Apply `mem_span_fixed`. Its hypothesis on fixing subgroups comes from `InfiniteGalois.fixingSubgroup_fixedField`. Then pass from $\overline{\mathbb Q}_p$-span to $B_{dR}$-span.
2. *Spanning.* By `IsPotentiallyCrystalline.top_le_span_fixed` for `overZp ρ` and step 1, the globally fixed vectors span $B_{dR}^\iota$.
3. *Fixed frame.*
   - By `exists_GL_col_mem_of_span`, choose $U\in GL_\iota(B_{dR})$ all of whose columns are globally fixed.
   - Apply `exists_isHodgeFrame` with the top filter to get $Y,W,k$.
   - From the frame: $W$ is a unit; item 4 holds for every $g$; and $\mathtt{hodgeMatrix}(W,k)$ is a unit with inverse $Y'U^{-1}$-type factorisation $U\cdot Y=\mathtt{hodgeMatrix}(W,k)$.
4. Let $L$ be left multiplication by $\mathtt{hodgeMatrix}(W,k)$, a $\mathbb Z_p$-linear automorphism, and put $N=L^{-1}$.
5. *Jumps.* Apply `hasJumps_of_rows` with $Q$ the inverse of the image of $W$ under $\theta$ (`thetaBdR`). The row condition follows from `inv_mul_apply_of_isHodgeTateFrame` and `isHodgeTateFrame_of_hodgeMatrix`.
6. *Equivariance.* From item 4, $\mathtt{coordAction}\ g\,(Lb)=L(j(g)b)$. Surjectivity of $L$ gives item 2.
7. *Filtration.* Item 3 uses bijectivity of multiplication by $W$ on $B_{dR}^{+\,\iota}$, `mem_hodgeFil`, and invertibility of $t$.

---

## D6. `New.Period.extensionRep`

**Definition** (carries the local `simp` attribute). Section hypotheses include that $T$ is free over $\mathbb Z_p$. The explicit argument is an $R$-linear map $a:C\to\mathrm{crysCocycles}(\rho)$. It defines a representation of $\Gamma$ over $R$ on $T\times C$ by
$$g\cdot(t,x)=\big(\rho(g)t+(a x)(g),\,x\big).$$
In operator form, $g\mapsto\big((\rho g)\ \text{coprod}\ (\mathrm{ev}_g\circ\iota\circ a)\big)\times \mathrm{snd}$, with $\iota$ the inclusion of the cocycle module.

- *Identity.* For every $x$, $(ax)(1)=0$, from D3 at $(1,1)$.
- *Multiplicativity.* By D3 applied to $ax$ and commutativity of addition.

## D7. `New.Period.isAdmissible_extensionRep`

**Statement.** Here $C$ also carries its $\mathbb Z_p$-structure and scalar tower. Let $F$ be a filter on $\Gamma$ (implicit) and assume $\rho$ is admissible for $F$. Then `extensionRep a` is admissible for $F$.

**Proof.**
1. By `isAdmissible_of_one_tmul_mem_span`, it suffices to show that for each $(l,x)\in T\times C$, $1\otimes(l,x)$ lies in the $B_{\max}$-span of the $F$-fixed periods of `extensionRep a`.
2. Let $y$ witness $ax\in\mathrm{crysCocycles}(\rho)$.
3. The inclusion $\mathrm{inl}:T\to T\times C$ is equivariant. Let $i=\mathrm{id}\otimes\mathrm{inl}$. By `IsAdmissible.periodTensorMap_mem_span_fixedPeriods`, $i(1\otimes l+y)$ lies in the span.
4. The element $1\otimes(l,x)-i(1\otimes l+y)$ is fixed for all $g$, hence $F$-almost all $g$. This follows from `tensorAction_periodTensorMap`, the witness identity, and a computation with sub and tensor.
5. Hence $1\otimes(l,x)$ lies in the span.

## D8. `New.Period.jump_extensionRep_le`

**Statement.** The $\mathbb Z_p$-structure on $C$ is not assumed. Assume $T$ is finite over $R$, $\gamma:R\to\mathbb C_p$ is a $\mathbb Z_p$-algebra map, $u\in\mathbb Z$, $u\neq0$. Then
$$\mathrm{jump}(\mathtt{extensionRep}\ a,\gamma,u)\le\mathrm{jump}(\rho,\gamma,u).$$

**Proof.**
1. Let `res` be `hodgeTateMaps.pull` along $\mathrm{inl}$. It is a $\overline{\mathbb Q}_p$-linear map from the Hodge–Tate maps space of `extensionRep a` to that of $\rho$. It suffices to show it is injective, since the target is finite-dimensional.
2. Suppose $f\mapsto0$. Then $f$ vanishes on $\mathrm{inl}(T)$.
3. For all $y,g$, $g\cdot y-y$ lies in $\mathrm{inl}(T)$, since the $C$-coordinate is unchanged. Hence $f(gy)=f(y)$.
4. The Hodge–Tate condition says that for $g$ eventually near $1$, $f(gy)=\chi(g)^{-u}\cdot j(g)\cdot f(y)$. Hence $\chi(g)^{-u}j(g)f(y)=f(y)$ eventually near $1$.
5. Transfer to the neighbourhood filter of $1$ in $G_p$ via `nhds_one_le_map_nearOne`.
6. By `tate_eq_zero_of_cyclotomicGp_twist` (with $-u\ne0$), $f(y)=0$.

## D9. `New.Period.crysCocycles.eventually_eq_pow_smul`

**Statement.** Assume $T$ is finite over $\mathbb Z_p$ (and free, as in the section), $\rho$ potentially crystalline, $c\in\mathrm{crysCocycles}(\rho)$, and $m\in\mathbb N$. Then for $g$ eventually in `nearOne Γ`, there exists $y\in T$ with $c(g)=p^m y$.

**Proof.**
1. Fix a basis $e$ of $T$ ($\mathrm{finBasis}$). The cyclotomic character is continuous. $\mathbb C_p$ has the norm-compatible scalar action of $\mathbb Z_p$.
2. Take $R=C=\mathbb Z_p$, the representation $\mathtt{overZp}\ \rho$, and $a(r)=r\cdot c$. By D7, $\mathtt{extensionRep}\ a$ is potentially crystalline.
3. Apply `IsPotentiallyCrystalline.exists_isHodgeTateFrame` with the basis of $T\times\mathbb Z_p$ obtained by adjoining a single vector, and $\gamma$ the structure map. This gives a matrix $P$ and weights $k$ with a Hodge–Tate frame eventually near $1$.
4. For $g\in G_p$ define
$$\mathrm{entry}_i(g)=\sum_l P_{(\mathrm{inl}\,i),l}\cdot\chi(g)^{-k_l}\cdot g\cdot (P^{-1})_{l,\mathrm{inr}}.$$
   - $\mathrm{entry}_i(1)=0$, since $PP^{-1}=1$.
   - It is continuous, so its norm is at most $p^{-m}$ for $g$ near $1$.
   - Pull back along $j$ and intersect over the finitely many $i$.
5. At such $g$, `inv_mul_apply_of_isHodgeTateFrame` identifies $\mathrm{entry}_i(j g)$ with the image in $\mathbb C_p$ of the $i$-th coordinate of $c(g)$ with respect to $e$.
6. A norm bound $\le p^{-m}$ means $p^m$ divides that coordinate in $\mathbb Z_p$. Choose $y$ coordinatewise.

---

## D10. `New.Period.pPowMultiples`

**Definition** (abbrev). With $T$ explicit and $m\in\mathbb N$, $\mathrm{pPowMultiples}(T,m)\subseteq T$ is the additive subgroup that is the range of multiplication by $p^m$ on $T$, i.e. $p^mT$. (In this block $T$ is free and finite over $\mathbb Z_p$.)

## D11. `New.Period.index_pPowMultiples`

**Statement** (a `simp` lemma). $[T:p^mT]=(p^m)^{\mathrm{rank}_{\mathbb Z_p}T}$.

**Proof.**
1. $|\mathbb Z_p/(p^m)|=p^m$, from the kernel of `toZModPow m` and the isomorphism $\mathbb Z_p/\ker\cong\mathbb Z/p^m$ (surjectivity).
2. Write the index as the cardinality of $T/p^mT$.
3. Identify $T/p^mT\cong(\mathbb Z_p/(p^m))\otimes T$ (`QuotSMulTop.equivQuotTensor`).
4. Use the base-changed finite basis to identify this with a finite product of copies of $\mathbb Z_p/(p^m)$, and count by `card_pi`.

## D12. `New.Period.zmodPowToUnits`

**Definition.** For $m\in\mathbb N$, an additive homomorphism from $\mathbb Z_p/(p^m)$ to the additively written unit group of $\overline{\mathbb Q}_p$. It is the composite of:
- the map $\mathbb Z_p/(p^m)\to\mathbb Z/p^m$ induced by `toZModPow m` (well defined because its kernel is $(p^m)$);
- the injective additive map `rootPowHom` from $\mathbb Z/p^m$ to those units, sending $a$ to $\zeta^a$ for a chosen primitive $p^m$-th root of unity $\zeta$.

## D13. `New.Period.map_cyclotomicGp_smul`

**Statement.** Let $\mu$ be an abelian group that is a $\mathbb Z_p$-module, let $f:\mu\to\overline{\mathbb Q}_p^{\times}$ (written additively) be additive, and let $n\in\mathbb N$ with $p^nf(x)=0$ for all $x$. Then for $x\in\mu$, $g\in G_p$:
$$f(\chi_{G_p}(g)\cdot x)=g\cdot f(x),$$
where $g$ acts via `unitsRep`.

**Proof.**
1. By `map_cyclotomicChar_smul`, the left side is $(\text{cyclotomic character mod }p^n\text{ at }g)_{\text{val}}\cdot f(x)$.
2. By `cyclotomicCharMod_eq_iff_unitsRep` applied to `zmod_eq_natCast_val` and the hypothesis $p^nf(x)=0$, this equals $g\cdot f(x)$.

## D14. `New.Period.nsmul_zmodPowToUnits`

**Statement.** For $x\in\mathbb Z_p/(p^m)$, $p^m\cdot\mathrm{zmodPowToUnits}(m)(x)=0$.

**Proof.** Move the multiple inside the additive map; by `Selmer.nsmul_quot_eq_zero` (using divisibility $p^m\mid p^m$), $p^mx=0$; apply the map to $0$.

## D15. `New.Period.crysCocycles.continuous_comp`

**Statement.** Under $hj$ and $h$, let $\mu$ be a topological abelian group, $q:T\to\mu$ additive with $p^mq(y)=0$ for all $y$, and $x\in\mathrm{crysCocycles}(\rho)$. Then $q\circ x:\Gamma\to\mu$ is continuous.

**Proof.**
1. It suffices to show $q\circ x$ is locally constant, via `isLocallyConstant_of_eventually_mul`. That needs: for $u$ near $1$ and all $g$, $q(x(gu))=q(x(g))$.
2. Replace the neighbourhood filter of $1$ by `nearOne Γ`, via `nearOne_eq_nhds_one hj`.
3. By D9, eventually $x(u)=p^my$ for some $y$.
4. By D3, $x(gu)=x(g)+\rho(g)(p^my)$. Applying $q$ and using $p^m$-torsion gives the claim.

## D16. `New.Period.IsPotentiallyCrystalline.comp_mem_Z1`

**Statement.** Hypotheses in order: $hj$, $h$, $e$ (equivariance $q(\rho(g)x)=V.\rho(g)(q x)$), and $k$ (the kernel of $q$ equals $p^mT$). If $c\in\mathrm{crysCocycles}(\rho)$, then $q\circ c\in Z^1(V.\rho)$, the continuous $1$-cocycles of $V$.

**Proof.**
1. From $k$, $p^mq(y)=0$ for all $y$.
2. Continuity: D15 (with $V$ discrete).
3. The cocycle identity $q(c(gg'))=q(c(g))+V.\rho(g)\,q(c(g'))$ follows from D3 and $e$.

## D17. `New.Period.IsPotentiallyCrystalline.reducedCocycle`

**Definition** (abbrev). With hypotheses $hj,h,e,k$ as in D16, an additive map $\mathrm{crysCocycles}(\rho)\to Z^1(V.\rho)$ sending $c$ to $q\circ c$. It is post-composition with $q$, restricted to the submodule and corestricted to $Z^1$ using D16.

## D18. `New.Period.IsPotentiallyCrystalline.ker_reducedCocycle`

**Statement.** The kernel of the reduced-cocycle map is $\mathrm{pPowMultiples}(\mathrm{crysCocycles}(\rho),m)$, i.e. $p^m\cdot\mathrm{crysCocycles}(\rho)$.

**Proof.**
1. Take an element $c$ of the cocycle module. Using $k$ and Skolemisation, the claim reduces to: ($\exists b:\Gamma\to T$ with $p^mb(g)=c(g)$ for all $g$) iff ($\exists b\in\mathrm{crysCocycles}(\rho)$ with the same property).
2. For the forward direction, $p^mb=c$ lies in the cocycles. Since $p^m\neq0$, D4 gives $b\in\mathrm{crysCocycles}(\rho)$.
3. The reverse direction is immediate.

## D19. `New.Period.IsPotentiallyCrystalline.holdsCorestrictions`

**Statement.** Assume:
- $q$ is equivariant ($q(\rho(g)x)=V.\rho(g)q(x)$) with $\ker q=p^mT$;
- $\Gamma$ is compact;
- $q$ is surjective;
- $U$ is an open subgroup of $\Gamma$ such that $j|_U$ is an open embedding.

Equip $U$ with the `OverGp` structure given by $j|_U$ (openness from the embedding hypothesis); $\rho|_U$ is potentially crystalline by `IsPotentiallyCrystalline.comp`. Then `V.HoldsCorestrictions U Y' Y` holds, where:
- $Y'$ is the range of the reduced-cocycle map for $(U,\rho|_U,q)$;
- $Y$ is the range of the reduced-cocycle map for $(\Gamma,\rho,q)$.

The predicate has two fields: every coboundary of $V$ lies in $Y$; and each $y\in Y'$ is the Shapiro image of some $F\in Z^1(V.\mathrm{funModule}\,U)$ with $(V.\mathrm{sum}\,U)_*F\in Y$.

**Proof.**
1. Take a coset section $s:\Gamma/U\to\Gamma$ from `exists_coset_section U`: it is $1$ on $U$, and $s(x)^{-1}g\,s(g^{-1}x)\in U$.
2. *Coboundaries.* For $x\in T$, $V.\mathrm{coboundary}(q x)$ is the reduction of the cocycle $g\mapsto\rho(g)x-x$ (in the module by D2). Surjectivity of $q$ covers every coboundary.
3. *Corestrictions.* Let $y=q\circ z$ with $z\in\mathrm{crysCocycles}(\rho|_U)$ with witness $Y_0\in B_{\max}\otimes T$. Put $u(x,g)=s(x)^{-1}g\,s(g^{-1}x)\in U$.
4. Define $F(g)(x)=V.\rho(s(x))\,y(u(x,g))$.
   - $F$ is continuous.
   - It is a cocycle, by the cocycle property of $y$ and $u(x,gg')=u(x,g)\,u(g^{-1}x,g')$.
   - Its Shapiro image (restrict to $U$, evaluate at the trivial coset) is $y$, since $s=1$ on $U$.
5. The sum $\sum_xV.\rho(s(x))y(u(x,g))$ is the reduction of the cocycle $g\mapsto\sum_x\rho(s(x))z(u(x,g))$.
   - Its witness is $\sum_x\mathcal T_{s(x)}Y_0$.
   - The witness identity follows by summing the identity for $u(x,g)$, using `tensorAction_tensorAction` and reindexing along the bijection $x\mapsto g^{-1}x$.
   - Equality of this sum with $(V.\mathrm{sum}\,U)_*F$ follows from equivariance of $q$.

---

## D20. `New.Period.rank_comap_eq_add`

**Statement.** Let $R$ be a domain, $T'$ an $R$-module, $e:T\to T'$ $R$-linear, and $N\le T'$ a submodule. Then
$$\mathrm{rk}_R(e^{-1}N)=\mathrm{rk}_R(N\cap \mathrm{im}\,e)+\mathrm{rk}_R(\ker e).$$

**Proof.** Apply rank–nullity to $e$ restricted to $e^{-1}N$. Its image is $N\cap\mathrm{im}\,e$ (`map_comap_eq`), and its kernel is identified with $\ker e$ via `comapSubtypeEquivOfLe`, which preserves rank.

## D21. `New.Period.rank_eq_of_le_of_torsion`

**Statement.** Let $R$ be a domain and $A\le B$ submodules of $T'$ such that every $y\in B$ has some nonzero $t\in R$ with $ty\in A$. Then $\mathrm{rk}_RA=\mathrm{rk}_RB$.

**Proof.** The quotient $B/A$ has rank $0$ (`rank_eq_zero_iff`: every class is killed by a nonzero scalar). Ranks add over $A\subseteq B$, and $A$ is identified with $A$ as a submodule of $B$.

## D22. `New.Period.exists_pow_mul_coboundary_integral`

**Statement.** (Freeness and finiteness of $T$ not needed.) Let $\iota$ be a finite type with decidable equality, $\varepsilon$ a $\mathbb Z_p$-basis of $T$ indexed by $\iota$, $x:\iota\to B_{dR}^+$, and $c:\Gamma\to\iota\to\mathbb Q_p$. Suppose for all $g,i$ that the image of $c(g)_i$ in $B_{dR}^+$ equals the $(g,i)$ entry of the coboundary of $x$ for the coordinate action. Then there exists $s\in\mathbb N$ with $\|p^sc(g)_i\|\le1$ for all $g,i$.

**Proof.**
1. Let $M=\sum_i\|\theta(x_i)\|+\|\theta\circ x\|$, with $\theta$ the map $B_{dR}^+\to\mathbb C_p$.
2. Applying $\theta$ gives $c(g)_i=\sum_j\overline{r_{ij}(g)}\;j(g)\theta(x_j)-\theta(x_i)$, where $r(g)$ is the matrix with $\mathbb Z_p$-entries.
3. Entries have norm $\le1$ and $G_p$ acts isometrically, so $\|c(g)_i\|\le M$.
4. Choose $s$ with $M<p^s$ (`pow_unbounded_of_one_lt`). Then $\|p^sc(g)_i\|\le1$.

## D23. `New.Period.crysCocycles.finite_and_finrank_eq_of_rank_eq`

**Statement.** If $\mathrm{rk}_{\mathbb Z_p}\mathrm{crysCocycles}(\rho)=n$ for a natural number $n$, then $\mathrm{crysCocycles}(\rho)$ is finite over $\mathbb Z_p$ and has finrank $n$.

**Proof.**
1. $\mathrm{crysCocycles}(\mathtt{overZp}\ \rho)$ is Hausdorff for the maximal-ideal-adic topology, by `isHausdorff_of_injective_pi` applied to its injective inclusion into $\Gamma\to T$ ($T$ being free).
2. Apply `free_finite_of_rank_le`, writing the maximal ideal as $(p,0)$. Its side conditions are trivial or follow from torsion-freeness. Finiteness follows.
3. `finrank_eq_of_rank_eq` gives the second statement.

## D24. `New.Period.frobEnd_algebraMap_padicInt`

**Statement.** The Frobenius endomorphism of $B_{\max}$ fixes the image of every $a\in\mathbb Z_p$.

**Proof.** Unfolding `frobEnd` and simplifying.

## D25. `New.Period.exists_padicInt_eq_pow_smul_of_frobEnd_eq`

**Statement.** (Freeness and finiteness of $T$ not needed.) Let $\iota,\varepsilon,x$ be as in D22 and let $Dy:\Gamma\to\iota\to B_{\max}$. Assume:
- every $Dy(g)_i$ is fixed by Frobenius;
- its image in $B_{dR}$ equals the $(g,i)$ entry of the coboundary of $x$.

Then there exists $s\in\mathbb N$ such that for all $g,i$ there is $t\in\mathbb Z_p$ whose image in $B_{\max}$ equals $p^s\cdot Dy(g)_i$.

**Proof.**
1. By `Bmax.exists_padic_eq_of_frobEnd_fixed`, each $Dy(g)_i$ is the image of some $c(g)_i\in\mathbb Q_p$.
2. Injectivity of $B_{dR}^+\to B_{dR}$ (injectivity of the coercion) shows that the image of $c(g)_i$ in $B_{dR}^+$ equals the coboundary entry.
3. D22 gives $s$ with $\|p^sc(g)_i\|\le1$. Take $t=p^sc(g)_i\in\mathbb Z_p$.
4. The relation $t\mapsto p^sDy(g)_i$ follows from compatibility of the algebra maps.

## D26. `New.Period.rank_comap_coboundary_eq`

**Statement.** (Freeness and finiteness of $T$ not needed.) Let $\iota$ be finite and $\varepsilon$ a $\mathbb Z_p$-basis of $T$. Let
- $D$ be the coboundary map of the coordinate action with $B=B_{\max}$, a $\mathbb Z_p$-linear map from $B_{\max}^\iota$ to functions $\Gamma\to B_{\max}^\iota$;
- $\mathrm{incl}$ be the $\mathbb Z_p$-linear map from $\Gamma\to T$ to $\Gamma\to B_{\max}^\iota$ given by taking $\varepsilon$-coordinates and applying $\mathbb Z_p\to B_{\max}$.

Then
$$\mathrm{rk}_{\mathbb Z_p}\big(D^{-1}(\mathrm{im}\,\mathrm{incl})\big)=\mathrm{rk}_{\mathbb Z_p}\mathrm{crysCocycles}(\rho)+\mathrm{rk}_{\mathbb Z_p}\ker D.$$

**Proof.**
1. Show $\mathrm{crysCocycles}(\rho)$, viewed as a $\mathbb Z_p$-module, equals $\mathrm{incl}^{-1}(\mathrm{im}\,D)$. This unfolds the definitions using the base-changed basis, `equivFun_tensorAction` and reindexing along the coordinate equivalence.
2. Apply D20 with $R=\mathbb Z_p$, $N=\mathrm{im}\,\mathrm{incl}$, $e=D$. Rewrite $\mathrm{im}\,\mathrm{incl}\cap\mathrm{im}\,D$ as the image under $\mathrm{incl}$ of $\mathrm{incl}^{-1}(\mathrm{im}\,D)$ (`map_comap_eq`).
3. $\mathrm{incl}$ is injective, so `rank_map_eq` applies; substitute step 1.

## D27. `New.Period.rank_comap_frob_sub_prod_eq`

**Statement.** Let $\iota$ be finite, $k:\iota\to\mathbb Z$, and $N$ a $\mathbb Z_p$-linear automorphism of $B_{dR}^\iota$. Assume the hypothesis $(\ast)$: $b\in B_{dR}^\iota$ lies in $N(B_{dR}^{+\,\iota})$ iff $b_i\in\mathrm{hodgeFil}(-k_i)$ for all $i$. Let $Z\le B_{\max}^\iota$ be a $\mathbb Z_p$-submodule. Define:
- $P=N(B_{dR}^{+\,\iota})\le B_{dR}^\iota$;
- $u:B_{\max}^\iota\to B_{dR}^\iota$, coordinatewise $B_{\max}\to B_{dR}$ followed by $N$;
- $w:L^\iota\to B_{dR}^\iota$ with $L=\mathtt{localFieldOf}\ \Gamma\subseteq\overline{\mathbb Q}_p$, coordinatewise inclusion into $B_{dR}$;
- $\Phi:B_{\max}^\iota\to B_{\max}^\iota\times(B_{dR}^\iota/P)$, $\Phi=(\varphi-1,\ \text{class of }u)$, with $\varphi$ the coordinatewise Frobenius.

Then
$$\mathrm{rk}\,\Phi^{-1}\big(Z\times\mathrm{im}(\bar w)\big)=\mathrm{rk}\,Z+\mathrm{rk}_{\mathbb Z_p}\big(L^{\{i:k_i<0\}}\big)+\mathrm{rk}_{\mathbb Z_p}\big(\mathbb Q_p^\iota\big),$$
where $\bar w$ is $w$ followed by the projection to $B_{dR}^\iota/P$.

**Proof.**
1. *Surjectivity.* $\Phi$ is onto, by `fundamental_sequence_surjective` applied coordinatewise to the pair $(c_i,(N^{-1}b)_i)$.
2. *Kernel.* $\ker\Phi$ is the image of $\mathbb Q_p^\iota$ in $B_{\max}^\iota$. One inclusion is `exists_padic_eq_of_frobEnd_fixed`; the other is a direct check.
3. *Hodge condition.* The kernel of the map $(Z\hookrightarrow,\bar w)$ equals the kernel of $\mathrm{id}\times(\text{restriction to }\{k_i<0\})$. This uses $(\ast)$ and `coe_mem_hodgeFil_iff`: an element of $\overline{\mathbb Q}_p$ lies in $\mathrm{hodgeFil}(-k_i)$ iff it is $0$ whenever $k_i<0$.
4. *Rank of the product.* The restriction map is surjective, so by quotienting its domain by its kernel (and `range_prodMap`),
$$\mathrm{rk}\big(Z\times\mathrm{im}\,\bar w\big)=\mathrm{rk}\big(Z\times L^{\{k<0\}}\big).$$
5. *Assembly.* Apply D20 to $\Phi$. The range is everything, the kernel is the injective image of $\mathbb Q_p^\iota$, and `rank_prod` splits the product.

## D28. `New.Period.crysCocycles.finrank_eq`

**Statement.** Assume $\rho$ potentially crystalline, and let $J$ be a multiset of integers listing the jumps of $\mathtt{overZp}\ \rho$ at the structure map to $\mathbb C_p$. Then $\mathrm{crysCocycles}(\rho)$ is finite over $\mathbb Z_p$ and
$$\mathrm{finrank}_{\mathbb Z_p}\mathrm{crysCocycles}(\rho)=\mathrm{finrank}_{\mathbb Z_p}T+[G_p:j(\Gamma)]\cdot\#\{x\in J:x<0\}.$$

**Proof.**
1. By D23 it suffices to compute the rank.
2. Take $\iota=\{1,\dots,\mathrm{finrank}\,T\}$ with $\varepsilon$ a basis. From D5 obtain $k,N$ with its properties. Define $P,D,u,w,\mathrm{incl},\Phi$ as in D26 and D27.
3. Put $A=D^{-1}(\mathrm{im}\,\mathrm{incl})$ and $B=\Phi^{-1}(\ker D\times\mathrm{im}\,\bar w)$. Facts used:
   - $u(Dy(g))=g\cdot u(y)-u(y)$.
   - (`h_fil`) If all coordinates $u(Dy(g))_i$ lie in $B_{dR}^+$-submodules $S_i$, then by `BdR.exists_sub_mem_of_smul_sub_mem` there is $a\in L^\iota$ with $(u(y)-w(a))_i\in S_i$.
   - $\varphi(y)-y\in\ker D$ iff every $Dy(g)$ is Frobenius-fixed.
4. *$A\le B$.* For $y=\mathrm{incl}(c)$, $Dy$ is Frobenius-fixed. Use the filtration step with $(\ast)$ from D5 item 3 to find $a$.
5. *Torsion.* For $y\in B$, the entries of $Dy$ are Frobenius-fixed and coboundaries. By D25 there is $s$ with $p^sy\in A$.
6. *Ranks.*
   - D26: $\mathrm{rk}A=\mathrm{rk}\,\mathrm{crysCocycles}+\mathrm{rk}\ker D$.
   - D27 with $Z=\ker D$: $\mathrm{rk}B=\mathrm{rk}\ker D+\mathrm{rk}L^{\{k<0\}}+\mathrm{rk}\,\mathbb Q_p^\iota$.
   - D21: $\mathrm{rk}A=\mathrm{rk}B$.
7. *Finiteness of $\ker D$.* $u$ maps $\ker D$ into $\mathrm{im}\,w$ (filtration step with $S=0$). So $\mathrm{rk}\ker D$ is finite and cancels.
8. *Counting.* From $J$ being the multiset of $k_i$, $\#\{x\in J:x<0\}=\#\{i:k_i<0\}$. Also $\mathrm{rk}\,\mathbb Q_p^\iota=\mathrm{finrank}\,T$, and the rank of $L$ over $\mathbb Z_p$ equals $\dim_{\mathbb Q_p}L=[G_p:j(\Gamma)]$ (`finrank_fixedFieldOf`). Arithmetic finishes.

## D29. `New.Period.crysCocycles.fg`

**Statement.** If $\rho$ is potentially crystalline, then $\mathrm{crysCocycles}(\rho)$ is a finitely generated $R$-module.

**Proof.**
1. From `IsPotentiallyCrystalline.exists_hasJumps` for $\mathtt{overZp}\ \rho$, get a multiset $J$ with the jump property.
2. D28 shows finiteness over $\mathbb Z_p$.
3. Conclude by `Module.Finite.of_restrictScalars_finite`.

## D30. `New.Period.IsPotentiallyCrystalline.exists_coboundary_eq_smul`

**Statement.** Assume $\rho$ potentially crystalline and that every integer $u$ with nonzero jump of $\mathtt{overZp}\ \rho$ (at the structure map) is positive. For every $c\in\mathrm{crysCocycles}(\rho)$ there exist $t\in\mathbb Z_p$, $t\ne0$, and $x\in T$ with $g\mapsto\rho(g)x-x$ equal to $t\cdot c$.

**Proof.**
1. Take $J$ with the jump property and apply D28. By hypothesis, $J$ has no negative member, so $\mathrm{finrank}\,\mathrm{crysCocycles}=\mathrm{finrank}\,T$.
2. Let $d:T\to\mathrm{crysCocycles}(\mathtt{overZp}\ \rho)$ be $x\mapsto(g\mapsto\rho(g)x-x)$, well defined by D2.
3. *$d$ is injective.* If $dx=0$ with $x\ne0$, then $x$ is $\Gamma$-fixed, so $r\mapsto rx$ is an equivariant injective map from the trivial representation on $\mathbb Z_p$. By `exists_jump_of_jointly_injective` with $u=0$, the jump of $\mathtt{overZp}\ \rho$ at $0$ is nonzero. The hypothesis forces $0<0$, a contradiction. (The trivial representation has jumps only at $0$, by `hasJumps_of_cyclotomicGp_zpow` with exponent $0$.)
4. Hence $\mathrm{finrank}(\mathrm{crysCocycles}/\mathrm{im}\,d)=0$, by `finrank_quotient`, `finrank_range_of_inj` and step 1.
5. So the class of $c$ in the quotient is torsion: $t[c]=0$ for some $t\neq0$, i.e. $tc\in\mathrm{im}\,d$. That is the claim.

## D31. `New.Period.crysCocycles.apply_eq_zero_of_cyclotomicGp`

**Statement.** Let $a\in\mathbb N$ and assume $\rho(g)x=\chi(g)^{-a}x$ for all $g,x$ (with $\chi^{-a}$ read in $\mathbb Z_p$). Let $c\in\mathrm{crysCocycles}(\rho)$, let $s\in\Gamma$ with $\rho(s)=1$, and assume that $a=0$ implies $(j(s),0)$ is a Weil pair. Then $c(s)=0$.

**Proof.** Split on $a$.

**Case $a=0$.** Here $\rho$ is trivial.
1. Since $T$ is free, it suffices to show $l(c(s))=0$ for every $\mathbb Z_p$-linear $l:T\to\mathbb Z_p$ (`forall_dual_apply_eq_zero_iff`).
2. $l$ is equivariant to the trivial representation. By D1 with $\sigma$ trivial, there is $y\in B_{\max}$ with $l(c(g))+y=j(g)\cdot y$ for all $g$.
3. Then $\varphi(y)-y$ is $G_p$-invariant (Frobenius fixes $\mathbb Z_p$, D24). `exists_witt_ratio` with $b=1$ gives $n$ and $w\in A_{\inf}$ with $p^n(\varphi(y)-y)=w$.
4. `Ainf.exists_frobEnd_sub_xi_pow_mul_eq` with exponent $0$ gives $x\in A_{\inf}$ with $\varphi(x)-x=w$.
5. By `BdR.exists_sub_mem_of_smul_sub_mem` with the submodule $B_{dR}^+$ spanned by $1$, write $y=z+b$ in $B_{dR}$ with $b\in\overline{\mathbb Q}_p$ and $z\in B_{dR}^+$.
6. Then $p^ny-x$ is Frobenius-fixed, and in $B_{dR}$ equals $p^n(z+b)-x$. By `Bmax.exists_padic_eq_of_frobEnd_fixed` it is the image of some $r\in\mathbb Q_p$.
7. Apply $j(s)$ to the relation of step 2 and use that $r$ is fixed. This gives $p^n\,l(c(s))+x=j(s)\cdot x$ (using injectivity of $B^+\to B_{\max}$ as needed).
8. Apply `toWittResidue`. By `toWittResidue_smul_of_isFrob` (using the Weil-pair hypothesis, which for $m=0$ means $j(s)$ lies in the inertia group), the residue of the right side equals that of $x$. So the residue of $p^nl(c(s))$ is $0$.
9. That residue map is injective on the image of $\mathbb Z_p$, so $p^nl(c(s))=0$, hence $l(c(s))=0$.

**Case $a=a'+1$.**
1. By `hasJumps_of_cyclotomicGp_zpow` for $\mathtt{overZp}\ \rho$ with exponent $-a$, the jumps are $a$ repeated $\mathrm{finrank}\,T$ times. So every integer with nonzero jump is positive.
2. $\rho$ is potentially crystalline by `isAdmissible_of_cyclotomicGp_zpow`.
3. D30 gives $t\neq0$ and $x\in T$ with $g\mapsto\rho(g)x-x$ equal to $t\cdot c$.
4. Evaluating at $s$ with $\rho(s)=1$ gives $t\cdot c(s)=0$. Since $T$ is free over $\mathbb Z_p$ it is torsion-free, so $c(s)=0$.
