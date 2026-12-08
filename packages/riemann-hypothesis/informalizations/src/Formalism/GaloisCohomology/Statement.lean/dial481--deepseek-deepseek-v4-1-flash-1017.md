---
module: "src/Formalism/GaloisCohomology/Statement.lean"
declarations: ["Formalism.GaloisCohomology.scalRep", "Formalism.GaloisCohomology.scalRep_apply", "Formalism.GaloisCohomology.InfUnram"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a7214135816ec587dd039eee358248181ce469b114030fc2fe5a0f36da4ff63b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 39, "undecided": 34, "verified": 3, "wrong": 2}
---

# Setting

This is a noncomputable module in the namespace `Formalism.GaloisCohomology`. It opens `NumberField`, `IsDedekindDomain`, `Representation`, `ReciprocityTheory.Gal`, and `Formalism.ConjugateSelfDual`. Throughout, $\mathbb Z_l$ denotes the $l$-adic integers, $\mathbb Q_l$ the $l$-adic rationals, $\mathcal O_F$ the ring of integers of $F$, and $\operatorname{HeightOneSpectrum}(\mathcal O_F)$ the height-one prime spectrum. The names `G`, `GS`, `toGS`, `Dec`, `Ine`, `H0`, `H1`, `H2`, `Sha1`, `Sha2`, `resH1`, `resH2`, `locFam`, `continuous_locFam`, `ContAction`, and `H1ur` refer to the corresponding declarations in the reference material.

The module has a coefficient section with an explicit natural number $l$ and an implicit assumption that $l$ is prime. In that section, $QZ_l$ is the quotient $\mathbb Q_l/\mathbb Z_l$, equipped with additive commutative group, $\mathbb Z_l$-module, topological space, discrete topology, and topological additive group structures.

There is a “Field” section with ambient variables $F$ and $\Omega$, both types in `Type` (universe $0$), assumptions that $F$ is a field and a number field, that $\Omega$ is a field and an $F$-algebra, that $\Omega$ is an algebraic closure relative to $F$, and an explicit natural $l$ with an implicit prime assumption. Individual declarations in this section use only the assumptions needed by their types; in particular, the number-field and algebraic-closure assumptions are not used by several early definitions.

There is a “Sel” section with ambient variables $F,\Omega,R,M$, all in `Type` (universe $0$), assumptions that $F$ is a field and a number field, $\Omega$ is a field and an $F$-algebra, $R$ is a commutative ring, $M$ is an additive commutative group and an $R$-module with a topology making it a topological additive group and with continuous constant scalar multiplication. The number-field assumption is used in some, but not all, definitions in this section.

The closed propositions below quantify explicitly over all relevant types and assumptions. All lengths are taken in $\mathbb N_\infty$, the extended natural numbers.

---

## D1. `Formalism.GaloisCohomology.ZlSub`

For an explicit natural number $l$ with the implicit assumption that $l$ is prime, `ZlSub l` is the $\mathbb Z_l$-submodule of $\mathbb Q_l$ equal to the range of the canonical linear map $\mathbb Z_l \to \mathbb Q_l$. This is an abbreviation.

## D2. `Formalism.GaloisCohomology.QZ`

For an explicit natural number $l$ with the implicit assumption that $l$ is prime, `QZ l` is the quotient type $\mathbb Q_l / \text{ZlSub}(l)$. This is a definition.

## D3. `Formalism.GaloisCohomology.instAddCommGroupQZ`

For each $l$ with the prime assumption, this instance gives `QZ l` the structure of an additive commutative group. The proof transports the additive commutative group structure from the quotient $\mathbb Q_l / \text{ZlSub}(l)$, using that `QZ l` is definitionally that quotient.

## D4. `Formalism.GaloisCohomology.instModulePadicIntQZ`

For each $l$ with the prime assumption, this instance gives `QZ l` the structure of a module over $\mathbb Z_l$. The proof again transports the quotient module structure from $\mathbb Q_l / \text{ZlSub}(l)$.

## D5. `Formalism.GaloisCohomology.instTopologicalSpaceQZ`

For each $l$ with the prime assumption, this instance puts the bottom topology on `QZ l`.

## D6. `Formalism.GaloisCohomology.instDiscreteTopologyQZ`

For each $l$ with the prime assumption, this instance states that the topology from D5 is the discrete topology. The proof is by reflexivity, since the topology was defined to be the bottom topology.

## D7. `Formalism.GaloisCohomology.instIsTopologicalAddGroupQZ`

For each $l$ with the prime assumption, this instance makes `QZ l` a topological additive group. Continuity of addition and of negation both follow from the discrete topology.

## D8. `Formalism.GaloisCohomology.QZ.mk`

For an explicit $l$ with the prime assumption and an explicit element $x:\mathbb Q_l$, `QZ.mk l x` is the class of $x$ in the quotient $QZ_l=\mathbb Q_l/\text{ZlSub}(l)$. It is the quotient projection.

## D9. `Formalism.GaloisCohomology.scalRep`

The parameters are an implicit universe-polymorphic commutative ring $R$, an implicit universe-polymorphic group $\Gamma$, an explicit universe-polymorphic type $M$ with an additive commutative group structure and an $R$-module structure, and an explicit multiplicative homomorphism $\psi:\Gamma\to R^\times$. The result is a representation of $\Gamma$ on $M$ over $R$. The action of $g:\Gamma$ on $m:M$ is scalar multiplication of $m$ by the underlying element of $\psi(g)$ in $R$. The proof that the identity acts as the identity is by extensionality and simplification; multiplicativity is proved by extensionality, unfolding the action, and using multiplication in $R^\times$, `mul_smul`, and commutativity of scalar multiplication.

## D10. `Formalism.GaloisCohomology.scalRep_apply`

With the same parameters as D9, plus explicit $g:\Gamma$ and $m:M$, the theorem states that the action of `scalRep M ψ` at $g$ on $m$ is exactly scalar multiplication of $m$ by the underlying element of $\psi(g)$ in $R$. The proof is by reflexivity.

## D11. `Formalism.GaloisCohomology.Above`

For an explicit type $F$ with an implicit assumption that $F$ is a field, and an explicit natural number $l$, `Above F l` is the set of height-one primes $v$ of $\mathcal O_F$ such that the image of the natural number $l$ in $\mathcal O_F$ belongs to the ideal $v.\mathrm{asIdeal}$. The ambient number-field assumption from the Field section is not used by this definition.

## D12. `Formalism.GaloisCohomology.LData`

The parameters are explicit types $F$ and $\Omega$, implicit assumptions that $F$ is a field, $\Omega$ is a field and an $F$-algebra, an explicit natural number $l$, and an implicit assumption that $l$ is prime. The ambient number-field and algebraic-closure assumptions are in scope but are not used by the fields of this structure.

The structure has the following fields, in order:

1. `S`: a finite set of height-one primes of $\mathcal O_F$, i.e. an element of $\operatorname{Finset}(\operatorname{HeightOneSpectrum}(\mathcal O_F))$.
2. `hS`: an equality of sets saying that the underlying set of `S` is exactly `Above F l`.
3. `A`: a function from the finite set `S` to valuation subrings of $\Omega$.
4. `hA`: for every $v\in S$, the valuation subring `A v` lies over the height-one prime corresponding to $v$, i.e. `IsPlaceOver (A v) v`.
5. `chi`: a multiplicative homomorphism from the quotient group $GS_\Omega(S)$ to the units of $\mathbb Z_l$.
6. `hchi`: the composition of `chi` with the quotient map `toGS` equals the cyclotomic character `cycZ F Ω l`.

## D13. `Formalism.GaloisCohomology.qzTw`

The parameters are implicit $F,\Omega,l$ with the field and algebra assumptions and the prime assumption on $l$, an explicit datum $D:\mathrm{LData}(F,\Omega,l)$, and an explicit integer $e$. The result is a representation of $GS_\Omega(D.S)$ on $QZ_l$ over $\mathbb Z_l$, obtained by applying `scalRep` to the character $D.\mathrm{chi}^{-e}$, i.e. the integer power of the character by $-e$.

## D14. `Formalism.GaloisCohomology.zlTw`

The parameters are the same as D13, with an explicit integer $n$. The result is a representation of $GS_\Omega(D.S)$ on $\mathbb Z_l$ over $\mathbb Z_l$, obtained by applying `scalRep` to the character $D.\mathrm{chi}^n$.

## D15. `Formalism.GaloisCohomology.Sha`

With the same parameters as D13, plus explicit $D$ and $e$, `Sha D e` is the $\mathbb Z_l$-submodule of $H^1(\mathrm{qzTw}(D,e))$ defined as `Sha1` for the representation `qzTw D e`, the local family `locFam D.S D.A`, and the continuity proof `continuous_locFam D.S D.A`. Equivalently, it is the intersection over $v\in D.S$ of the kernels of the local restriction maps determined by `locFam`.

## D16. `Formalism.GaloisCohomology.shaLen`

With the same parameters as D13 and explicit $D,e$, `shaLen D e` is the $\mathbb Z_l$-module length of `Sha D e`, valued in $\mathbb N_\infty$.

## D17. `Formalism.GaloisCohomology.VLen`

With the same parameters as D13 and explicit $D,e$, `VLen D e` is the $\mathbb Z_l$-module length of $H^2(\mathrm{zlTw}(D,e+1))$, valued in $\mathbb N_\infty$.

## D18. `Formalism.GaloisCohomology.Sha2Zl`

With the same parameters as D13 and explicit $D,e$, `Sha2Zl D e` is the $\mathbb Z_l$-submodule of $H^2(\mathrm{zlTw}(D,e+1))$ defined as `Sha2` for the representation `zlTw D (e+1)`, the local family `locFam D.S D.A`, and the continuity proof `continuous_locFam D.S D.A`.

## D19. `Formalism.GaloisCohomology.localH2`

With the same parameters as D13 and explicit $D,e$, `localH2 D e` is a $\mathbb Z_l$-linear map from $H^2(\mathrm{zlTw}(D,e+1))$ to the product over $v:D.S$ of $H^2((\mathrm{zlTw}(D,e+1))$ restricted along `locFam D.S D.A v`). Componentwise, it is `resH2` for `zlTw D (e+1)` along the local map `locFam D.S D.A v`, with continuity `continuous_locFam D.S D.A v`.

## D20. `Formalism.GaloisCohomology.sumLocalH0TwistLength`

With the same parameters as D13 and explicit $D,e$, this is the finite sum over $v:D.S$ of the $\mathbb Z_l$-module length of $H^0((\mathrm{qzTw}(D,e))$ restricted along `locFam D.S D.A v`), valued in $\mathbb N_\infty$.

## D21. `Formalism.GaloisCohomology.PTCase`

The parameters are an explicit type $F$, implicit assumptions that $F$ is a field and a number field, and an explicit natural number $l$. There is no prime assumption on $l$. The proposition `PTCase F l` is $l\neq 2$ or the number of real infinite places of $F$ is zero.

## D22. `Formalism.GaloisCohomology.PTCokerAt`

The parameters are implicit $F,\Omega,l$, assumptions that $F$ is a field and a number field, $\Omega$ is a field and an $F$-algebra, an implicit prime assumption on $l$, and explicit $D:\mathrm{LData}(F,\Omega,l)$ and $e:\mathbb Z$. The proposition `PTCokerAt D e` says: assuming `PTCase F l`, the $\mathbb Z_l$-module length of the quotient of the product module $\prod_{v:D.S} H^2((\mathrm{zlTw}(D,e+1))$ restricted along `locFam D.S D.A v`) by the range of `localH2 D e` is equal to the $\mathbb Z_l$-module length of $H^0(\mathrm{qzTw}(D,e))$.

## D23. `Formalism.GaloisCohomology.PTShaAt`

With the same parameters and assumptions as D22, `PTShaAt D e` says: assuming `PTCase F l`, the $\mathbb Z_l$-module length of `Sha2Zl D e` is equal to `shaLen D e`.

## D24. `Formalism.GaloisCohomology.TateLocalDualityH2AtPlaces`

The parameters are implicit $F,\Omega,l$ with field and algebra assumptions and the prime assumption on $l$, and explicit $D,e$. The proposition `TateLocalDualityH2AtPlaces D e` says: for every $v:D.S$, the $\mathbb Z_l$-module length of $H^2((\mathrm{zlTw}(D,e+1))$ restricted along `locFam D.S D.A v`) is equal to the $\mathbb Z_l$-module length of $H^0((\mathrm{qzTw}(D,e))$ restricted along `locFam D.S D.A v`).

## D25. `Formalism.GaloisCohomology.PTCoker`

This is the closed proposition: for all types $F,\Omega$, with assumptions that $F$ is a field and a number field, $\Omega$ is a field and an $F$-algebra, and $\Omega$ is an algebraic closure relative to $F$, for all natural $l$ with $l$ prime, for all $D:\mathrm{LData}(F,\Omega,l)$ and $e:\mathbb Z$, the proposition `PTCokerAt D e` holds.

## D26. `Formalism.GaloisCohomology.PTSha`

This is the closed proposition: for all $F,\Omega$ with the same assumptions as D25, all prime $l$, all $D:\mathrm{LData}(F,\Omega,l)$ and $e:\mathbb Z$, the proposition `PTShaAt D e` holds.

## D27. `Formalism.GaloisCohomology.TateLocalDualityH2Hypothesis`

This is the closed proposition: for all $F,\Omega$ with the same assumptions as D25, all prime $l$, all $D:\mathrm{LData}(F,\Omega,l)$ and $e:\mathbb Z$, the proposition `TateLocalDualityH2AtPlaces D e` holds.

## D28. `Formalism.GaloisCohomology.LDataExists`

This is the closed proposition: for all types $F,\Omega$, with assumptions that $F$ is a field and a number field, $\Omega$ is a field and an $F$-algebra, and $\Omega$ is an algebraic closure relative to $F$, and for all natural $l$ with $l$ prime, the type $\mathrm{LData}(F,\Omega,l)$ is nonempty.

## D29. `Formalism.GaloisCohomology.Indep`

This is the closed proposition: for all $F,\Omega$ with the same assumptions as D25, all prime $l$, all $D,D':\mathrm{LData}(F,\Omega,l)$, and all $e:\mathbb Z$, the following conjunction holds:

$$
\mathrm{shaLen}(D,e)=\mathrm{shaLen}(D',e),
$$

$$
\mathrm{VLen}(D,e)=\mathrm{VLen}(D',e),
$$

and

$$
\mathrm{sumLocalH0TwistLength}(D,e)=\mathrm{sumLocalH0TwistLength}(D',e).
$$

## D30. `Formalism.GaloisCohomology.ContTw`

This is the closed proposition: for all $F,\Omega$ with the same assumptions as D25, all prime $l$, all $D:\mathrm{LData}(F,\Omega,l)$, and all $e:\mathbb Z$, both `ContAction (qzTw D e)` and `ContAction (zlTw D e)` hold. Here `ContAction` means that the action map of the representation is continuous.

## D31. `Formalism.GaloisCohomology.GlobalH0TwistFiniteLength`

This is the closed proposition: for all $F,\Omega$ with the same assumptions as D25, all prime $l$, all $D:\mathrm{LData}(F,\Omega,l)$, and all $e:\mathbb Z$, if $e\neq 0$, then the $\mathbb Z_l$-module length of $H^0(\mathrm{qzTw}(D,e))$ is strictly less than $\top$ in $\mathbb N_\infty$, i.e. is finite.

## D32. `Formalism.GaloisCohomology.LocalH0TwistFiniteLength`

This is the closed proposition: for all $F,\Omega$ with the same assumptions as D25, all prime $l$, all $D:\mathrm{LData}(F,\Omega,l)$, and all $e:\mathbb Z$, if $e\neq 0$, then for every $v:D.S$, the $\mathbb Z_l$-module length of $H^0((\mathrm{qzTw}(D,e))$ restricted along `locFam D.S D.A v`) is strictly less than $\top$ in $\mathbb N_\infty$.

## D33. `Formalism.GaloisCohomology.VFormula`

This is the closed proposition: for all $F,\Omega$ with the same assumptions as D25, all prime $l$, all $D:\mathrm{LData}(F,\Omega,l)$, and all $e:\mathbb Z$, if `PTCase F l`, `PTCokerAt D e`, `PTShaAt D e`, and `TateLocalDualityH2AtPlaces D e` all hold, then in $\mathbb N_\infty$,

$$
\mathrm{VLen}(D,e)+\ell\bigl(H^0(\mathrm{qzTw}(D,e))\bigr)
=
\mathrm{shaLen}(D,e)+\mathrm{sumLocalH0TwistLength}(D,e),
$$

where $\ell$ denotes $\mathbb Z_l$-module length.

## D34. `Formalism.GaloisCohomology.Places`

For explicit types $F,\Omega$, with implicit assumptions that $F$ is a field, $\Omega$ is a field and an $F$-algebra, `Places F Ω` is the subtype of functions

$$
A:\operatorname{HeightOneSpectrum}(\mathcal O_F)\to \operatorname{ValuationSubring}(\Omega)
$$

such that for every height-one prime $v$, the valuation subring $A(v)$ lies over $v$, i.e. `IsPlaceOver (A v) v`. In the Sel section $F$ is also assumed to be a number field, but this definition itself uses only the field and algebra assumptions.

## D35. `Formalism.GaloisCohomology.unrAt`

The parameters are implicit $F,\Omega,R,M$ with assumptions that $F$ is a field and a number field, $\Omega$ is a field and an $F$-algebra, $R$ is a commutative ring, $M$ is an additive commutative group and an $R$-module with a topology making it a topological additive group and with continuous constant scalar multiplication. There are explicit $\rho:\operatorname{Representation}(R,G(F,\Omega),M)$ and $A:\operatorname{ValuationSubring}(\Omega)$. The result is an $R$-submodule of $H^1(\rho$ restricted to `Dec A`). It is defined as `H1ur` for the restricted representation $\rho\circ \mathrm{Dec}(A)$ and the subgroup $(\mathrm{Ine}(A)).\mathrm{subgroupOf}(\mathrm{Dec}(A))$. The number-field assumption is used because `Ine A` requires it.

## D36. `Formalism.GaloisCohomology.SelAll`

The parameters are implicit $F,\Omega,R,M$ with assumptions that $F$ is a field, $\Omega$ is a field and an $F$-algebra, $R$ is a commutative ring, $M$ is an additive commutative group and an $R$-module with a topology making it a topological additive group and with continuous constant scalar multiplication. There are explicit $\rho:\operatorname{Representation}(R,G(F,\Omega),M)$, $A:\mathrm{Places}(F,\Omega)$, and a family $L$ assigning to each height-one prime $v$ an $R$-submodule of $H^1(\rho$ restricted to `Dec (A v)`). The result is the $R$-submodule of $H^1(\rho)$ defined by `Sel` with the family of maps $v\mapsto$ the inclusion of `Dec (A v)` into $G(F,\Omega)$, using that subtype inclusion is continuous. The number-field assumption is not used by this definition.

## D37. `Formalism.GaloisCohomology.bkCond`

The parameters are implicit $F,\Omega,R,M$ with assumptions that $F$ is a field and a number field, $\Omega$ is a field and an $F$-algebra, $R$ is a commutative ring, $M$ is an additive commutative group and an $R$-module with a topology making it a topological additive group and with continuous constant scalar multiplication. There are explicit $\rho$, $A:\mathrm{Places}(F,\Omega)$, $l:\mathbb N$, $\mathrm{Sig}:\operatorname{Set}(\operatorname{HeightOneSpectrum}(\mathcal O_F))$, and a family $Ll$ assigning to each height-one prime $v$ an $R$-submodule of $H^1(\rho$ restricted to `Dec (A v)`). The result is a function assigning to each height-one prime $v$ an $R$-submodule of $H^1(\rho$ restricted to `Dec (A v)`). For each $v$, it is defined by cases: if the image of $l$ in $\mathcal O_F$ belongs to $v.\mathrm{asIdeal}$, use $Ll(v)$; otherwise, if $v\in\mathrm{Sig}$, use the top submodule; otherwise, use `unrAt rho (A v)`. The definition uses classical logic for the conditionals.

## D38. `Formalism.GaloisCohomology.selLen`

With the same parameters as D37, `selLen rho A l Sig Ll` is the $R$-module length of `SelAll rho A (bkCond rho A l Sig Ll)`, valued in $\mathbb N_\infty$.

## D39. `Formalism.GaloisCohomology.InfUnram`

This is the closed proposition: for all types $F,\Omega$, with assumptions that $F$ is a field and a number field, and $\Omega$ is a field and an $F$-algebra, for every set $S$ of height-one primes of $\mathcal O_F$, for every type $R$ with a commutative ring structure, for every type $M$ with an additive commutative group structure, an $R$-module structure, a topology making it a topological additive group, continuous constant scalar multiplication, and the Hausdorff $T_2$ property, and for every representation $\rho_S:\operatorname{Representation}(R,GS_\Omega(S),M)$, if `ContAction rhoS` holds, then both of the following hold:

1. The restriction map

$$
\mathrm{resH1}\bigl(\rho_S,\mathrm{toGS}_\Omega(S),\mathrm{continuous\_toGS}_\Omega(S)\bigr)
$$

from $H^1(\rho_S)$ to $H^1(\rho_S\circ \mathrm{toGS}_\Omega(S))$ is injective.

2. For every $x\in H^1(\rho_S\circ \mathrm{toGS}_\Omega(S))$, $x$ lies in the range of that restriction map if and only if, for every height-one prime $v\notin S$, for every valuation subring $A$ of $\Omega$ lying over $v$, the restriction of $x$ along the inclusion of the inertia subgroup `Ine A` into $G(F,\Omega)$ is zero:

$$
\mathrm{resH1}\bigl(\rho_S\circ \mathrm{toGS}_\Omega(S),\, (\mathrm{Ine}\,A).\mathrm{subtype},\,\mathrm{continuous\_subtype\_val}\bigr)(x)=0.
$$
