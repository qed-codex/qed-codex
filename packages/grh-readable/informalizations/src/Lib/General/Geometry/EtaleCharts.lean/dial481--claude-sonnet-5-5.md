---
module: "src/Lib/General/Geometry/EtaleCharts.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e28e2c2578dc50da34bb276958866012bd017d8df1846c15043a2210c245f7c2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 73, "undecided": 20, "verified": 2, "wrong": 51}
---

# Account of the module: open subfunctors, étale charts, and charted schemes

## Setting

**Global conventions.**
- The whole module is a `noncomputable section`, inside the namespace `New.Variety`.
- Several namespaces are opened, including `CategoryTheory`, `Function`, `Set`, `MonoidalCategory`, `CommAlgCat`, `RingHom`, `Ideal`, `Quotient`. Later `CartesianMonoidalCategory`, `Algebra`, `TensorProduct`, `EtaleChart`, `MvPolynomial`, `IsLocalization.Away`, `KaehlerDifferential`, `Fin`, `AlgHom`, `FormallyUnramified` are opened as well. Finally `AlgebraicGeometry` is opened for the last section.
- The scoped coercions of `New.Variety` are in force: a functor is applied to an object as a function, a natural transformation is applied to an object, and a subfunctor is applied to an object to give a set.
  - So $X\,A$ means $X.\mathrm{obj}\,A$.
  - $V\,A$ is the set of points of the subfunctor $V$ at $A$.
  - $\tau\,A$ is the component of $\tau$ at $A$.

**Universe conventions.**
- $k$ is a commutative ring in `Type` (universe $0$), never in an arbitrary universe.
- `CommAlg k` is the category of commutative $k$-algebras in `Type`. It is an object of `Type 1`, with morphisms in `Type`. The notation $\mathrm{of}\,k\,A$ is the object built from a $k$-algebra $A$.
- Functors $X : \mathrm{CommAlg}\,k \to \mathrm{Type}\,1$ are the "functors of points".
- In the first block of the module, $C : \mathrm{Type}\,1$ carries a category structure with morphisms in `Type`.
- The following are in `Type` as well:
  - the index types `Index` in `HodgeTest`;
  - the index type `ι` in D69;
  - the ring $E$ in D27.
- Tensor products $X\otimes Y$ of functors $\mathrm{CommAlg}\,k\to\mathrm{Type}\,1$ are pointwise Cartesian products: $(X\otimes Y)(A)=X(A)\times Y(A)$. In the last block, $C,C'$ are in `Type 1` with morphisms in `Type`, and $D$ is a category in arbitrary universes.

**Section variables, first block.**
- $k$ is an explicit commutative ring in `Type`.
- $d$ is an explicit natural number, marked as an out-parameter.
- Later, $k$ is made implicit, and $X,Y:\mathrm{CommAlg}\,k\to\mathrm{Type}\,1$, a subfunctor $V$ of $X$, objects $A,B$, and a predicate $P$ on points of $X$ become section variables.
- $X$ and an embedding $\iota : C\to\mathrm{CommAlg}\,k$ become explicit variables where indicated.

**Section variables, second block** (from D35 on).
- $k : \mathrm{Type}$ with `CommRing k` is implicit.
- $X,Y$ are functors $\mathrm{CommAlg}\,k\to\mathrm{Type}\,1$, and $A,B,R$ are objects of $\mathrm{CommAlg}\,k$.
- $d,n$ are natural numbers.
- $x:\mathrm{Fin}\,d\to R$ is an explicit variable up to D44 and becomes implicit afterwards.
- $a:\mathrm{EtaleChart}\,d\,X$ and $b:\mathrm{EtaleChart}\,n\,Y$ are charts.
- $u:Y\to X$ is a natural transformation with `Mono u`.
- Just before D45, `IsNoetherianRing k` is added as a variable. It is explicitly omitted for D45, D55, D56, and for the stretch D62–D64. It is not needed in the final block.

**Last block.**
- $C,C'$ are in `Type 1` with morphisms in `Type`.
- $D$ is a category in arbitrary universes.
- $F:\mathrm{AbFunctor}\,C$, $F':\mathrm{AbFunctor}\,C'$.
- $c:\mathrm{Comparison}\,F\,F'$ is explicit.
- $\psi:C\to D$ and $\psi':C'\to D$ are implicit functors.
- $\eta:\psi'\Rightarrow c.\mathrm{functor}\ggg\psi$ is explicit.

**Convention on "field".** A $k$-algebra $K$ is called a field-valued test object when $\mathrm{IsField}\ K.\mathrm{carrier}$ holds. All statements below about "field points" use this.

---

## D1. `New.Variety.HodgeTest` (structure)

Parameters: $k:\mathrm{Type}$ (explicit) with `CommRing k`. The structure lives in `Type 1`. Fields, in order:
1. `baseAlg` $:\mathrm{CommAlg}\,k$;
2. `Index` $:\mathrm{Type}$;
3. `fintypeIndex`: a `Fintype Index` instance;
4. `linearOrderIndex`: a `LinearOrder Index` instance.

Both instance fields are declared as global instances.

## D2. `New.Variety.affineSpace` (def)

Explicit parameters: $k$ (with `CommRing k`) and $d\in\mathbb N$. It defines a functor $\mathrm{CommAlg}\,k\to\mathrm{Type}\,1$.
- On objects, $A\mapsto \mathrm{ULift}(\mathrm{Fin}\,d\to A)$.
- On a morphism $f$, a tuple $v$ goes to the tuple $f\circ v$.

## D3. `New.Variety.unimodular` (def)

Implicit parameters: $k$ and $d:\mathbb N$. It defines a subfunctor of `affineSpace k d`.
- At $A$ it consists of the tuples $v$ whose entries span the unit ideal: $\mathrm{span}(\mathrm{range}\ v)=\top$.
- Stability under morphisms is proved by rewriting the range of $f\circ v$ as the image of the range, using $\mathrm{map}(\mathrm{span}\,S)=\mathrm{span}(f''S)$ and $\mathrm{map}\,f\,\top=\top$.

## D4. `New.Variety.structureMap` (abbrev, simp)

For implicit $k$ and $A:\mathrm{CommAlg}\,k$, this is the morphism $\mathrm{of}\,k\,k\to A$ given by the structure homomorphism $k\to A$ (`Algebra.ofId`).

## D5. `New.Variety.fieldLocus` (def)

Implicit $k$, $X$; explicit predicate $P:(K:\mathrm{CommAlg}\,k)\to X\,K\to\mathrm{Prop}$. It defines a subfunctor of $X$.
- At $A$ it is the set of $x\in X(A)$ such that for every $K$ with $K$ a field and every $\varphi:A\to K$, the property $P\,K\,(X.\mathrm{map}\,\varphi\,x)$ holds.
- Stability under maps follows from functoriality of $X$.

## D6. `New.Variety.ComesFromPoints` (def)

Parameters: implicit $k$, $X$; explicit $s:\mathrm{Set}(X(\mathrm{of}\,k\,k))$, an object $K$, and $x\in X(K)$. It is the proposition $\exists z\in s,\ x=X.\mathrm{map}(\mathrm{structureMap})\,z$.

## D7. `New.Variety.offPoints` (def)

Explicit parameter: a set $s$ of $k$-points of $X$. It is the subfunctor $\mathrm{fieldLocus}$ for the predicate $\neg\,\mathrm{ComesFromPoints}\ s\ K\ x$.

## D8. `New.Variety.IsOpenSubfunctor` (def)

Implicit $k$, $X$; explicit subfunctor $V$ of $X$. It is the proposition: for every $A$ and every $x\in X(A)$ there is an ideal $I\subseteq A$ such that, for all $B$ and all $\varphi:A\to B$,
$$X.\mathrm{map}\,\varphi\,x\in V(B)\iff \mathrm{map}\,\varphi\,I=\top .$$

## D9. `New.Variety.IsSeparatedFunctor` (class)

Implicit $k$; explicit $X$. This is a `Prop`-valued class with one field, `exists_ideal`: for every $A$ and all $x,y\in X(A)$ there is an ideal $J\subseteq A$ such that for all $B$ and $\varphi:A\to B$,
$$X.\mathrm{map}\,\varphi\,x=X.\mathrm{map}\,\varphi\,y\iff J\le\ker\varphi.$$

## D10. `New.Variety.IsAffinelyCovered` (def)

Parameters: $C$, $k$ implicit; $\iota:C\to\mathrm{CommAlg}\,k$ explicit; $X:\mathrm{CommAlg}\,k\to\mathrm{Type}\,1$ explicit. It is the proposition that
- `IsSeparatedFunctor X` holds, and
- there exist an object $B$ and a point $y\in X(B)$ such that the whiskering along $\iota$ of the Yoneda map $\mathrm{pointMap}\,y:\mathrm{reprBy}\,B\to X$ is pointwise surjective.

The second clause says: for every $c\in C$, the map $\mathrm{Hom}(B,\iota c)\to X(\iota c)$, $f\mapsto X.\mathrm{map}\,f\,y$, is surjective.

## D11. `New.Variety.HasCoveringPoints` (class)

Parameters: implicit $C$, $k$; explicit $\iota:C\to\mathrm{CommAlg}\,k$. `Prop`-valued class with one field, `exists_surjective_point`: for every $B:\mathrm{CommAlg}\,k$, every $c\in C$ and every $z\in(\iota\ggg\mathrm{reprBy}\,B)(c)$ (that is, a morphism $B\to\iota c$), there exist $c'\in C$ and $y\in(\iota\ggg\mathrm{reprBy}\,B)(c')$ such that $\mathrm{pointMap}\,y$ is pointwise surjective. Here $\mathrm{pointMap}\,y:\mathrm{reprBy}(\iota c')\to\mathrm{reprBy}\,B$ is the map induced by $y:B\to\iota c'$, and pointwise surjectivity means precomposition with $y$ is surjective at every object.

## D12. `New.Variety.offDiagonal` (def)

Explicit $X$. It is the subfunctor of $X\otimes X$ equal to $\mathrm{fieldLocus}$ for the predicate "$x.1\ne x.2$": at $A$, the pairs $(x,y)$ whose images under every map to a field coincide nowhere, i.e. every pushforward to a field point has distinct coordinates.

## D13. `New.Variety.EtaleChart` (structure)

Parameters: implicit $k$; explicit $d:\mathbb N$ (an out-parameter in the source); explicit $X:\mathrm{CommAlg}\,k\to\mathrm{Type}\,1$. It lives in `Type 1`. Fields, in order:
1. `coordRing` $:\mathrm{CommAlg}\,k$.
2. `point` $\in X(\mathrm{coordRing})$.
3. `coordinate` $:\mathrm{Fin}\,d\to\mathrm{coordRing}$.
4. `etale`: the ring map $k[T_1,\dots,T_d]\to\mathrm{coordRing}$ sending $T_i$ to `coordinate i` (the underlying ring hom of $\mathrm{aeval}$) is étale.
5. `injective`: for every $A$, the map $\mathrm{Hom}(\mathrm{coordRing},A)\to X(A)$, $\varphi\mapsto X.\mathrm{map}\,\varphi\,\mathrm{point}$, is injective.
6. `isOpenSubfunctor`: the range of $\mathrm{pointMap}\,\mathrm{point}:\mathrm{reprBy}(\mathrm{coordRing})\to X$ is an open subfunctor.

## D14. `New.Variety.IsSquareZero` (def)

For $\varphi:A\to B$ in $\mathrm{CommAlg}\,k$: $\varphi$ is surjective and $(\ker\varphi)^2=\bot$.

## D15. `New.Variety.EtaleChart.locus` (abbrev)

For a chart $a:\mathrm{EtaleChart}\,d\,X$ it is the subfunctor $\mathrm{range}(\mathrm{pointMap}\ a.\mathrm{point})$ of $X$.

## D16. `New.Variety.EtaleChart.mono_pointMap` (instance)

For a chart $a$, the map $\mathrm{pointMap}\ a.\mathrm{point}$ is a monomorphism.

Proof: apply `mono_of_app_injective`. At each $A$ the component is the composite of `ULift.down` (injective) with the injective map of `a.injective A`.

## D17. `New.Variety.EtaleChart.mem_locus_iff` (theorem)

For a chart $a$ and $x\in X(B)$:
$$x\in a.\mathrm{locus}(B)\iff\exists\varphi:a.\mathrm{coordRing}\to B,\ X.\mathrm{map}\,\varphi\,a.\mathrm{point}=x.$$
Proof: unfold membership in the range and use `ULift.exists`.

## D18. `New.Variety.EtaleChart.eq_comp_of_map_point_eq` (theorem)

Hypotheses: $a$ a chart; $\varphi:A\to B$; $\psi:a.\mathrm{coordRing}\to A$; $\chi:a.\mathrm{coordRing}\to B$; and $h$: $X.\mathrm{map}\,\chi\,a.\mathrm{point}=X.\mathrm{map}\,\varphi\,(X.\mathrm{map}\,\psi\,a.\mathrm{point})$. Conclusion: $\chi=\psi\gg\varphi$.

Proof: use injectivity (`a.injective B`) after rewriting by functoriality and $h$.

## D19. `New.Variety.projSpace.span_eq_top_of_isUnit` (theorem)

For $v:\mathrm{Fin}\,d\to A$ and $i$ with $v_i$ a unit, $\mathrm{span}(\mathrm{range}\,v)=\top$.

Proof: `eq_top_of_isUnit_mem`, the element $v_i$ lying in the span.

## D20. `New.Variety.map_eq_top_iff_forall_isField` (theorem)

Explicit: an ideal $I$ of $A$ and $\varphi:A\to B$. Conclusion:
$$\mathrm{map}\,\varphi\,I=\top\iff\forall K,\ \forall\psi:B\to K,\ K\text{ a field}\Rightarrow\neg\,(I\le\ker(\varphi\gg\psi)).$$

Proof.
- ($\Rightarrow$) If $I\le\ker(\varphi\gg\psi)$ with $K$ nontrivial, then the image of $\mathrm{map}\,\varphi\,I$ in $K$ is $0$. But the image of $\top$ is $\top\ne\bot$, a contradiction.
- ($\Leftarrow$) Suppose $\mathrm{map}\,\varphi\,I\ne\top$. It lies in a maximal ideal $m$ of $B$. Take $K=B/m$, a field, with the quotient map. Then $I\le\ker(\varphi\gg\text{quotient})$, contradicting the hypothesis.

## D21. `New.Variety.IsOpenSubfunctor.fieldLocus_le` (theorem)

For $V$ open, $\mathrm{fieldLocus}(x\mapsto x\in V)\le V$.

Proof.
- Take $x$ in the field locus and obtain the ideal $I$ from openness.
- Show $\mathrm{map}\,\mathrm{id}\,I=\top$ using D20: for each field point $\psi$, if $I\le\ker\psi$ then $\mathrm{map}\,\psi\,I=\bot$, but the hypothesis $x\mapsto V(K)$ gives $\mathrm{map}\,\psi\,I=\top$, a contradiction.
- Then the characterisation of $V$ at the identity gives $x\in V(A)$.

## D22. `New.Variety.IsOpenSubfunctor.exists_basicOpen` (theorem)

Hypotheses: $\varphi:A\to B$; $V$ open; $x\in X(A)$; $B$ a field; $X.\mathrm{map}\,\varphi\,x\in V(B)$. Conclusion: there is $f\in A$ with $\varphi f\ne0$ such that for all $B'$ and $\psi:A\to B'$ with $\psi f$ a unit, $X.\mathrm{map}\,\psi\,x\in V(B')$.

Proof.
- Take $I$ from openness. Then $\mathrm{map}\,\varphi\,I=\top$.
- By D20 with $\psi=\mathrm{id}_B$, $I\not\le\ker\varphi$.
- Pick $f\in I$ with $\varphi f\ne0$.
- If $\psi f$ is a unit then $\mathrm{map}\,\psi\,I$ contains a unit, hence is $\top$.

## D23. `New.Variety.isOpenSubfunctor_fieldLocus` (theorem)

Hypothesis `h_ideal`: for every $A$ and $x\in X(A)$ there is an ideal $J$ such that for every field-valued $K$ and $\varphi:A\to K$, $P\,K\,(X.\mathrm{map}\,\varphi\,x)\iff\neg\,J\le\ker\varphi$. Conclusion: `IsOpenSubfunctor (fieldLocus P)`.

Proof: use the same $J$. By D20 the condition $\mathrm{map}\,\varphi\,J=\top$ is equivalent to a statement over all fields $K$ and $\psi:B\to K$. Compatibility of $X.\mathrm{map}$ with composition and the hypothesis match the two sides.

## D24. `New.Variety.IsOpenSubfunctor.mem_of_isSquareZero` (theorem)

Hypotheses: $\varphi:A\to B$; $V$ open; `IsSquareZero φ`; $x\in X(A)$; $X.\mathrm{map}\,\varphi\,x\in V(B)$. Conclusion: $x\in V(A)$.

Proof.
- Take $I$ from openness, so $\mathrm{map}\,\varphi\,I=\top$.
- Since $\varphi$ is surjective, $I\sqcup\ker\varphi=\top$ (via `comap_map_of_surjective'`).
- Raising to the square, $I\sqcup(\ker\varphi)^2=\top$. Since $(\ker\varphi)^2=\bot$, $I=\top$.
- Then openness at the identity gives $x\in V(A)$.

## D25. `New.Variety.IsOpenSubfunctor.inf` (theorem)

If $V$ and $W$ are open then $V\sqcap W$ is open.

Proof: with ideals $I$, $J$ for $V$, $W$, use $I\cdot J$. Since $\mathrm{map}(IJ)=\mathrm{map}\,I\cdot\mathrm{map}\,J$, which equals $\top$ iff both are $\top$, we get the claim.

## D26. `New.Variety.IsOpenSubfunctor.preimage` (theorem)

If $V\subseteq X$ is open and $u:Y\to X$ is a natural transformation, then $V.\mathrm{preimage}\,u$ is open.

Proof: for $y\in Y(A)$ use the ideal for $u_A(y)$, with naturality of $u$.

## D27. `New.Variety.IsOpenSubfunctor.whisker_restrictAlg` (theorem)

Setting: $E:\mathrm{Type}$ a commutative ring with an algebra structure over $k$. If $V\subseteq X$ is open, then the subfunctor $V.\mathrm{whisker}(\mathrm{restrictAlg}\,k\,E)$ of $\mathrm{restrictAlg}\,k\,E\ggg X$ is open as a subfunctor over $\mathrm{CommAlg}\,E$.

Proof: for $x$ at $A$, use the ideal that openness of $V$ gives at $(\mathrm{restrictAlg}\,k\,E).\mathrm{obj}\,A$; the maps of $E$-algebras are carried to $k$-algebra maps by the functor.

## D28. `New.Variety.map_map_structureMap` (theorem, simp)

For $\varphi:A\to B$ and $z\in X(\mathrm{of}\,k\,k)$,
$$X.\mathrm{map}\,\varphi\,(X.\mathrm{map}\,\mathrm{structureMap}\,z)=X.\mathrm{map}\,\mathrm{structureMap}\,z.$$
Proof: rewrite using functoriality; $\mathrm{structureMap}\gg\varphi=\mathrm{structureMap}$ since $k$-algebra maps out of $k$ are unique.

## D29. `New.Variety.isOpenSubfunctor_offPoints` (theorem)

Hypotheses: `IsSeparatedFunctor X`; $s$ a finite set of $k$-points. Conclusion: `offPoints s` is open.

Proof.
- Apply D23.
- For each $z$, choose $J_z$ by separatedness for the pair $(x,\,X.\mathrm{map}\,\mathrm{structureMap}\,z)$.
- Take $J=\inf_{z\in s}J_z$ over the finite set.
- For a field $K$, the kernel of $\varphi$ is prime, hence $J\le\ker\varphi\iff\exists z\in s,\ J_z\le\ker\varphi$.
- The latter is equivalent to $\mathrm{ComesFromPoints}\ s\ K\ (X.\mathrm{map}\,\varphi\,x)$.

## D30. `New.Variety.isOpenSubfunctor_offDiagonal` (theorem)

If $X$ is separated, `offDiagonal X` is open. Proof: D23 using, for $(x,y)$, the ideal supplied by separatedness; the negated equivalences match.

## D31. `New.Variety.mem_offDiagonal_of_ne` (theorem)

Hypotheses: `IsSeparatedFunctor X`; $A$ a field; $x\ne y$ in $X(A)$. Conclusion: $(x,y)\in\mathrm{offDiagonal}\,X\,A$.

Proof.
- Take $J$ from separatedness. Since $A$ is a field, $J=\bot$ or $\top$.
- $J=\bot$ would give $x=y$ at the identity, so $J=\top$.
- For a field point $K$ and $\varphi$, if the images of $x,y$ were equal then $\top\le\ker\varphi$. But $\ker\varphi\ne\top$ because $K$ is nontrivial.

## D32. `New.Variety.isZariskiLocallyTop_of_open_cover` (theorem)

Setting: $C$ in `Type 1` with morphisms in `Type`; $\Theta:C\to\mathrm{CommAlg}\,k$; $T$ a subfunctor of $\Theta\ggg X$. Hypothesis `h_cover`: for every field $K$ and every $x\in X(K)$ there is an open subfunctor $O\subseteq X$ with $x\in O(K)$ and $O.\mathrm{whisker}\,\Theta\le T$. Conclusion: `IsZariskiLocallyTop` for $\Theta\ggg\mathrm{forget}_2:C\to\mathrm{CommRingCat}$ and $T$.

Proof.
- Given $c\in C$, a point $y$ and a maximal ideal $m$ of $\Theta c$, let $\mathrm{res}:\Theta c\to\Theta c/m$ be the quotient, a field.
- Apply `h_cover` to $X.\mathrm{map}\,\mathrm{res}\,y$ to get $O$.
- D22 gives $f$ with $\mathrm{res}\,f\ne0$, so $f\notin m$.
- For any $c\to c'$ making $f$ invertible, the image of $y$ lies in $O$, hence in $T$ by $O.\mathrm{whisker}\,\Theta\le T$.

## D33. `New.Variety.IsChartCovered` (class)

Parameters: implicit $k$; explicit $d$ (out-parameter) and $X$. `Prop`-valued class with one field, `exists_chart`: for every field $K$ and every $x\in X(K)$ there is a chart $a:\mathrm{EtaleChart}\,d\,X$ with $x\in a.\mathrm{locus}(K)$.

## D34. `New.Variety.HasAtlas` (class)

Parameters: as in D33. It extends `IsSeparatedFunctor X`. Additional field `exists_finite_charts`: there exist $n\in\mathbb N$ and charts $a:\mathrm{Fin}\,n\to\mathrm{EtaleChart}\,d\,X$ such that for every field $K$ and every $x\in X(K)$ there is $i$ with $x\in(a_i).\mathrm{locus}(K)$.

---

## D35. `New.Variety.instIsSeparatedFunctorTensorObjFunctorCommAlgType` (instance)

If $X$ and $Y$ are separated functors then so is $X\otimes Y$.

Proof: for $x,y\in(X\otimes Y)(A)$ take $I$ separating $x.1,y.1$ and $J$ separating $x.2,y.2$. Use $I\sqcup J$. Since $I\sqcup J\le\ker\varphi$ iff both hold, and equality of pairs is equality of both components, the condition follows.

## D36. `New.Variety.CommAlg.toAway` (abbrev)

For $g\in A$ ($A$ the section-variable object, $g$ explicit): the morphism $\mathrm{of}\,k\,A\to\mathrm{of}\,k\,(A_g)$ given by the canonical $k$-algebra map $A\to\mathrm{Localization.Away}\,g$.

## D37. `New.Variety.CommAlg.exists_toAway_comp_iff` (theorem)

For $g\in A$ and $\varphi:A\to B$: there exists $\chi:\mathrm{of}\,k\,(A_g)\to B$ with $\mathrm{toAway}\,g\gg\chi=\varphi$ iff $\varphi\,g$ is a unit.

Proof.
- ($\Rightarrow$) The image of the unit $g/1$ in $A_g$ under $\chi$ is a unit.
- ($\Leftarrow$) Use the universal property of localization (`liftAlgHom`) to build $\chi$.

## D38. `New.Variety.EtaleChart.point_mem_locus` (theorem)

$a.\mathrm{point}\in a.\mathrm{locus}(a.\mathrm{coordRing})$. Proof: D17 with $\varphi=\mathrm{id}$.

## D39. `New.Variety.EtaleChart.fieldLocus_eq_of_le_locus` (theorem)

Hypotheses: a chart $a$; a subfunctor $V\le a.\mathrm{locus}$; and $V.\mathrm{preimage}(a.\mathrm{locus}.\iota)$ open as a subfunctor of $a.\mathrm{locus}$ viewed as a functor. Conclusion: $\mathrm{fieldLocus}(x\mapsto x\in V)=V$.

Proof.
- The inclusion $\ge$ holds since $V$ is a subfunctor.
- For $\le$: take $x$ in the field locus. All its field-valued pushforwards lie in $V\le a.\mathrm{locus}$, so by D21 for the open subfunctor $a.\mathrm{locus}$ (`a.isOpenSubfunctor`) we get $x\in a.\mathrm{locus}(A)$.
- Regard $x$ as a point of $a.\mathrm{locus}$ and apply D21 to the open subfunctor $V.\mathrm{preimage}(\iota)$.

## D40. `New.Variety.EtaleChart.isOpenSubfunctor_of_le_locus` (theorem)

Same hypotheses as D39. Conclusion: $V$ is open.

Proof.
- Rewrite $V$ as $\mathrm{fieldLocus}\,V$ by D39 and apply D23.
- For $x\in X(A)$, take $J=\mathrm{span}\{f\in A\mid\forall B,\psi,\ \psi f\text{ unit}\Rightarrow X.\mathrm{map}\,\psi\,x\in V(B)\}$.
- Let $\varphi:A\to K$ with $K$ a field. If $J\not\le\ker\varphi$, some such $f$ has $\varphi f\ne0$, hence a unit, so the image of $x$ lies in $V(K)$.
- Conversely, suppose $X.\mathrm{map}\,\varphi\,x\in V(K)$. It lies in $a.\mathrm{locus}(K)$, so D22 for $a$ gives $f$ with $\varphi f\ne0$ such that $x$ maps into the locus along every map inverting $f$.
- Then the image $z$ of $x$ in $A_f$ is a point of the locus, and $\varphi$ factors through $\chi:A_f\to K$ (D37).
- Applying D22 to $V.\mathrm{preimage}$ and $z$ gives $g\in A_f$ with $\chi g\ne0$ and $g$-invertibility forcing membership in $V$.
- Write $g\cdot f^m=r/1$ for some $r\in A$. Then $f r$ lies in the span set and $\varphi(fr)\ne0$. The verification: a map $\psi$ inverting $fr$ inverts $f$ and $r$, factors through $A_f$ as $\omega$, and $\omega g$ is a unit, so the image is in $V$.

## D41. `New.Variety.polyEval` (abbrev)

With $x:\mathrm{Fin}\,d\to R$ explicit, $\mathrm{polyEval}\,x:k[T_1,\dots,T_d]\to R$ is the ring homomorphism underlying the $k$-algebra homomorphism $\mathrm{aeval}\,x$ (substituting $x_i$ for $T_i$).

## D42. `New.Variety.EtaleChart.polyAlgebra` (abbrev)

For a chart $a$: the algebra structure of $a.\mathrm{coordRing}$ over $k[T_1,\dots,T_d]$ given by $\mathrm{polyEval}\ a.\mathrm{coordinate}$. It is then used as a local instance.

## D43. `New.Variety.instSmoothCarrierCoordRing` (instance)

For a chart $a$, $a.\mathrm{coordRing}$ is a smooth $k$-algebra.

Proof: $k[T_1,\dots,T_d]$ is smooth over $k$. The étale map `a.etale` gives that $a.\mathrm{coordRing}$ is smooth over $k[T_1,\dots,T_d]$. Compose the two.

## D44. `New.Variety.map_aeval_of_forall_eq` (theorem)

Implicit $x:\mathrm{Fin}\,d\to R$ and $b:\mathrm{Fin}\,d\to A$; $\varphi:R\to A$ with $\varphi(x_i)=b_i$ for all $i$; $p\in k[T_1,\dots,T_d]$. Conclusion: $\varphi(\mathrm{aeval}\,x\,p)=\mathrm{aeval}\,b\,p$.

Proof: replace $b$ by $\varphi\circ x$ and apply `comp_aeval_apply`.

## D45. `New.Variety.existsUnique_lift_of_etale_polyEval` (theorem)

No Noetherian hypothesis. Hypotheses: $x:\mathrm{Fin}\,d\to R$ implicit; $h:\mathrm{polyEval}\,x$ étale; $\pi:B\to A$ with `IsSquareZero π`; $\zeta:R\to A$; $b:\mathrm{Fin}\,d\to B$ with $\pi(b_i)=\zeta(x_i)$ for all $i$. Conclusion: there is a unique $s:R\to B$ with $s\gg\pi=\zeta$ and $s(x_i)=b_i$ for all $i$.

Proof.
- Give $R$, $A$, $B$ the algebra structures over the polynomial ring via $x$, $\zeta\circ x$, $b$.
- $\zeta$ and $\pi$ become algebra homomorphisms (D44).
- Since $R$ is formally smooth over the polynomial ring (étale implies smooth), `FormallySmooth.liftOfSurjective` gives a lift $s$ of $\zeta$ along the surjection $\pi$ with square-zero kernel. Compatibility with the $T_i$ gives $s(x_i)=b_i$.
- Uniqueness: a second lift is a polynomial-algebra homomorphism, and formal unramifiedness of $R$ over the polynomial ring (`ext'`) shows it equals $s$.

## D46. `New.Variety.etale_polyEval_of_existsUnique_lift` (theorem)

Hypotheses: `[IsNoetherianRing k]` in force; $R$ of finite type over $k$; and `h_lift`: for all $A$, $B$, $\pi:B\to A$ square-zero, $\zeta:R\to A$, $b:\mathrm{Fin}\,d\to B$ with $\pi(b_i)=\zeta(x_i)$, there is a unique $s:R\to B$ with $s\gg\pi=\zeta$ and $s(x_i)=b_i$. Conclusion: $\mathrm{polyEval}\,x$ is étale.

Proof.
- It suffices to prove formal étaleness over the polynomial ring, since a finite-type algebra over a Noetherian ring is finitely presented.
- Use the criterion `FormallyEtale.iff_comp_bijective`. Given a polynomial-algebra $B$ with square-zero ideal $I$ and a map $\zeta:R\to B/I$, apply `h_lift` to the quotient $B\to B/I$ with $b_i$ the images of the variables.
- The unique lift $s$ gives existence of a polynomial-algebra lift.
- Any other algebra lift $t$ gives a candidate satisfying the same conditions, so $t=s$.

## D47. `New.Variety.etale_polyEval_iff` (theorem)

With `[IsNoetherianRing k]` and $R$ of finite type: $\mathrm{polyEval}\,x$ is étale iff the lifting property of D46 holds (for all square-zero $\pi:B\to A$, $\zeta$, $b$ compatible, there is a unique compatible lift $s$).

Proof: forward direction is D45; backward is D46.

## D48. `New.Variety.EtaleChart.lift_unique` (theorem)

Hypotheses: a chart $a$; $\pi:B\to A$ square-zero; $s,t:a.\mathrm{coordRing}\to B$ with $s\gg\pi=t\gg\pi$ and $s(a.\mathrm{coordinate}_i)=t(a.\mathrm{coordinate}_i)$ for all $i$. Conclusion: $s=t$.

Proof: apply D47 (forward) to `a.etale` with $\zeta=t\gg\pi$ and $b_i=t(\mathrm{coordinate}_i)$. The unique solution is then both $s$ and $t$.

## D49. `New.Variety.EtaleChart.restrict` (def)

Setting: `[IsNoetherianRing k]` carried (used through D47). Parameters: a chart $a$; $R$ with $R$ of finite type over $k$; $\varphi:a.\mathrm{coordRing}\to R$; $y\in X(R)$; $e:X.\mathrm{map}\,\varphi\,a.\mathrm{point}=y$; $i$: for every $A$, $\psi\mapsto X.\mathrm{map}\,\psi\,y$ is injective on $\mathrm{Hom}(R,A)$; $h$: the range of $\mathrm{pointMap}\,y$ is open. Result: a chart $\mathrm{EtaleChart}\,d\,X$ with
- `coordRing` $=R$,
- `point` $=y$,
- `coordinate` $=\varphi\circ a.\mathrm{coordinate}$,
- `injective` $=i$,
- `isOpenSubfunctor` $=h$.

For `etale`, use D47 for $a$ and prove the lifting property for $R$.
- Given $\pi:B\to A$ square-zero, $\zeta:R\to A$, $v$ compatible with $\varphi\circ\mathrm{coord}$, get the unique $s:a.\mathrm{coordRing}\to B$ lifting $\varphi\gg\zeta$.
- The point $X.\mathrm{map}\,s\,a.\mathrm{point}$ maps under $\pi$ to a point in the range of $\mathrm{pointMap}\,y$ at $A$ (through $\zeta$).
- By D24 and openness $h$, it already lies in the range at $B$: it equals $X.\mathrm{map}\,t\,y$ for some $t:R\to B$.
- By D18, $s=\varphi\gg t$. This $t$ is the required lift.
- Uniqueness: a second lift $t'$ gives $\varphi\gg t'$ satisfying the conditions for $s$, so $\varphi\gg t'=\varphi\gg t$. Then $t'=t$ by $i$ together with injectivity for $a$.

## D50. `New.Variety.EtaleChart.away` (def)

For a chart $a$ and $g\in a.\mathrm{coordRing}$, define $a.\mathrm{away}\,g=a.\mathrm{restrict}$ with $\varphi=\mathrm{toAway}\,g$ and $e=\mathrm{rfl}$. So the coordinate ring is $a.\mathrm{coordRing}_g$, the point is $X.\mathrm{map}(\mathrm{toAway}\,g)\,a.\mathrm{point}$, and the coordinates are $\mathrm{toAway}\,g\circ a.\mathrm{coordinate}$. The side conditions are proved as follows.
- Injectivity: if two maps $\varphi,\psi$ out of $A_g$ agree on the point, then $\mathrm{toAway}\,g\gg\varphi=\mathrm{toAway}\,g\gg\psi$ (D18), so $\varphi=\psi$ by the universal property of the localization.
- Openness: apply D40 to $V=\mathrm{range}(\mathrm{pointMap}\ y)$.
  - $V\le a.\mathrm{locus}$ is immediate.
  - For openness of the preimage, take a point of $a.\mathrm{locus}$ given by $\psi$ and use the ideal $\mathrm{span}\{\psi g\}$.
  - Membership of the point in $V(B)$ for $\varphi:A\to B$ is equivalent to $\exists\chi,\ \mathrm{toAway}\gg\chi=\psi\gg\varphi$, i.e. to $\psi g$ becoming a unit (D37). This is equivalent to the span of $\psi g$ generating $\top$.

## D51. `New.Variety.EtaleChart.mem_locus_away` (theorem)

For a chart $a$, $g$, and $\varphi:a.\mathrm{coordRing}\to B$:
$$X.\mathrm{map}\,\varphi\,a.\mathrm{point}\in(a.\mathrm{away}\,g).\mathrm{locus}(B)\iff\mathrm{IsUnit}(\varphi g).$$

Proof (a chain of equivalences).
- D17 gives $\exists\chi:A_g\to B$ with $X.\mathrm{map}\,\chi\,(X.\mathrm{map}\,\mathrm{toAway}\,a.\mathrm{point})=X.\mathrm{map}\,\varphi\,a.\mathrm{point}$.
- Functoriality plus `a.injective B` turns this into $\mathrm{toAway}\gg\chi=\varphi$.
- D37 turns that into $\mathrm{IsUnit}(\varphi g)$.

## D52. `New.Variety.IsOpenSubfunctor.exists_mem_locus_and_point_mem` (theorem)

Hypotheses: `IsChartCovered d X`; $U$ open; $x\in X(A)$ with $A$ a field and $x\in U(A)$. Conclusion: there is a chart $a$ with $x\in a.\mathrm{locus}(A)$ and $a.\mathrm{point}\in U(a.\mathrm{coordRing})$.

Proof.
- Choose a chart $a$ covering $x$; by D17, $x=X.\mathrm{map}\,\varphi\,a.\mathrm{point}$.
- D22 for $U$ gives $f$ with $\varphi f\ne0$, a unit since $A$ is a field, such that maps inverting $f$ send the point into $U$.
- Take the chart $a.\mathrm{away}\,f$. By D51, $x$ lies in its locus. Its point is the image of $a.\mathrm{point}$ in $A_f$, where $f$ is inverted, hence lies in $U$.

## D53. `New.Variety.tensorInl` (abbrev)

The morphism $A\to\mathrm{of}\,k\,(A\otimes_k B)$ given by `includeLeft`.

## D54. `New.Variety.tensorInr` (abbrev)

The morphism $B\to\mathrm{of}\,k\,(A\otimes_k B)$ given by `includeRight`.

## D55. `New.Variety.existsUnique_tensor_desc` (theorem)

No Noetherian hypothesis. For $\varphi:A\to R$ and $\psi:B\to R$: there is a unique $\chi:\mathrm{of}\,k\,(A\otimes_kB)\to R$ with $\mathrm{tensorInl}\gg\chi=\varphi$ and $\mathrm{tensorInr}\gg\chi=\psi$.

Proof: existence by $\mathrm{productMap}$ of the two algebra homomorphisms; uniqueness by generators of the tensor product (`aesop`).

## D56. `New.Variety.range_pointMap_prod` (theorem)

No Noetherian hypothesis. For charts $a:\mathrm{EtaleChart}\,d\,X$ and $b:\mathrm{EtaleChart}\,n\,Y$, let $p=(X.\mathrm{map}\,\mathrm{tensorInl}\,a.\mathrm{point},\ Y.\mathrm{map}\,\mathrm{tensorInr}\,b.\mathrm{point})$. Then
$$\mathrm{range}(\mathrm{pointMap}\,p)=a.\mathrm{locus}.\mathrm{preimage}(\mathrm{fst})\ \sqcap\ b.\mathrm{locus}.\mathrm{preimage}(\mathrm{snd}).$$

Proof.
- ($\le$) A point $X.\mathrm{map}\,\chi$ applied to $p$ has first component in the locus of $a$, since $a.\mathrm{point}$ maps to it through $\mathrm{tensorInl}\gg\chi$, and similarly for $b$.
- ($\ge$) Given $(x,y)$ with $x=X.\mathrm{map}\,\varphi\,a.\mathrm{point}$ and $y=Y.\mathrm{map}\,\psi\,b.\mathrm{point}$, D55 yields $\chi$ with the two compositions $\varphi,\psi$. Then $(x,y)=(X\otimes Y).\mathrm{map}\,\chi\,p$.

## D57. `New.Variety.EtaleChart.prod` (def)

Setting: `[IsNoetherianRing k]` carried (it is used through D47). For charts $a,b$, it is a chart $\mathrm{EtaleChart}\,(d+n)\,(X\otimes Y)$ with
- `coordRing` $=\mathrm{of}\,k\,(a.\mathrm{coordRing}\otimes_kb.\mathrm{coordRing})$;
- `point` $=(X.\mathrm{map}\,\mathrm{tensorInl}\,a.\mathrm{point},\ Y.\mathrm{map}\,\mathrm{tensorInr}\,b.\mathrm{point})$;
- `coordinate` the concatenation of $(a.\mathrm{coordinate}_i\otimes1)_i$ and $(1\otimes b.\mathrm{coordinate}_j)_j$.

Proofs of the properties.
- `etale`: the tensor product is smooth over $k$. By D47, check lifting for $\pi:B\to A$, $\zeta$, $v$ split into left and right halves.
  - Lift the left half using $a$ to get $s$, and the right half using $b$ to get $t$.
  - Glue via D55 to get $\chi$ from $s,t$, and check its properties.
  - Uniqueness comes from the uniqueness of $s,t$ and of the gluing.
- `injective`: if $\varphi,\psi$ agree on the point, the two components agree, so $\mathrm{tensorInl}\gg\varphi=\mathrm{tensorInl}\gg\psi$ and likewise for $\mathrm{tensorInr}$. Uniqueness in D55 gives $\varphi=\psi$.
- `isOpenSubfunctor`: by D56 the locus is an intersection of preimages of the open loci. Apply D26 and D25.

## D58. `New.Variety.EtaleChart.mem_locus_prod_iff` (theorem)

For charts $a,b$ and $x\in X(A)$, $y\in Y(A)$:
$$(x,y)\in(a.\mathrm{prod}\,b).\mathrm{locus}(A)\iff x\in a.\mathrm{locus}(A)\wedge y\in b.\mathrm{locus}(A).$$
Proof: rewrite the locus of the product chart by D56, after which the equivalence is definitional.

## D59. `New.Variety.HasAtlas.isChartCovered` (instance)

`HasAtlas d X` implies `IsChartCovered d X`.

Proof: take the finite atlas; for a field point, the index $i$ covering it gives the chart.

## D60. `New.Variety.IsChartCovered.prod` (instance)

If $X$ is chart-covered with parameter $d$ and $Y$ with parameter $n$, then $X\otimes Y$ is chart-covered with parameter $d+n$.

Proof: given a field point $(x_1,x_2)$ pick charts $a,b$ covering $x_1,x_2$. By D58 the chart $a.\mathrm{prod}\,b$ covers the pair.

## D61. `New.Variety.EtaleChart.exists_locus_eq_inf` (theorem)

Hypotheses: a chart $a:\mathrm{EtaleChart}\,d\,X$; `IsSeparatedFunctor X`; a chart $b:\mathrm{EtaleChart}\,n\,X$. Conclusion: there is a chart $c:\mathrm{EtaleChart}\,n\,X$ with $c.\mathrm{locus}=a.\mathrm{locus}\sqcap b.\mathrm{locus}$.

Proof.
- Let $p=(a.\mathrm{prod}\,b).\mathrm{point}\in(X\otimes X)(\text{coordRing})$. Separatedness gives an ideal $J$ of the coordinate ring $T$ such that $X.\mathrm{map}\,\varphi\,p_1=X.\mathrm{map}\,\varphi\,p_2\iff J\le\ker\varphi$.
- Let $\pi:T\to T/J$ and $y=X.\mathrm{map}\,\pi\,p_2$. Then $X.\mathrm{map}\,\pi\,p_1=y$ as well.
- The point $y$ has the injectivity property: two maps out of $T/J$ equal on $y$ give equal composites with $\pi$ on $p$ (both components agree), hence are equal by injectivity of the product chart.
- $\mathrm{range}(\mathrm{pointMap}\,y)=a.\mathrm{locus}\sqcap b.\mathrm{locus}$.
  - "$\subseteq$": via $\pi\gg\chi$ and D58.
  - "$\supseteq$": a point in both loci is $(x,x)=(X\otimes X).\mathrm{map}\,\psi\,p$. Then $J\le\ker\psi$, so $\psi$ factors through $T/J$.
- This range is open by D25 applied to the two loci.
- Take $c=b.\mathrm{restrict}$ with $\varphi=\mathrm{tensorInr}\gg\pi$. Note $X.\mathrm{map}(\mathrm{tensorInr}\gg\pi)\,b.\mathrm{point}=y$.

## D62. `New.Variety.EtaleChart.nonempty_basis_kaehler` (theorem)

No Noetherian hypothesis. For a chart $a$, there exists a basis, indexed by $\mathrm{Fin}\,d$, of the $a.\mathrm{coordRing}$-module of Kähler differentials $\Omega[a.\mathrm{coordRing}/k]$.

Proof: `a.etale` gives formal étaleness over $k[T_1,\dots,T_d]$, so base change of Kähler differentials is an isomorphism (`isBaseChange_of_formallyEtale`). Transport the standard basis `mvPolynomialBasis`.

## D63. `New.Variety.EtaleChart.exists_eq_iff_coordinate_eq` (theorem)

No Noetherian hypothesis. For a chart $a$, with $T=a.\mathrm{coordRing}$, there is an element $e$ of the tensor-product algebra $T\otimes T$ such that for all $C$ and all $\chi:T\otimes T\to C$,
$$X.\mathrm{map}\,\chi\,(X.\mathrm{map}\,\mathrm{tensorInl}\,a.\mathrm{point})=X.\mathrm{map}\,\chi\,(X.\mathrm{map}\,\mathrm{tensorInr}\,a.\mathrm{point})\iff \mathrm{IsUnit}(\chi\,e)\wedge\forall i,\ \chi(\mathrm{coord}_i\otimes1-1\otimes\mathrm{coord}_i)=0.$$

Proof.
- Since $T$ is étale over the polynomial ring, the diagonal element is $\mathrm{elem}=\sum_{j\in\text{finite set}}j_1\otimes j_2$ (over the polynomial ring), with $\mathrm{lmul}'$ of it equal to $1$. Take $e=\sum_{j\in T}j_1\otimes_kj_2$.
- With $p=\mathrm{tensorInl}\gg\chi$ and $q=\mathrm{tensorInr}\gg\chi$, the point equality reduces to $p=q$ by functoriality and injectivity; moreover $\chi(r\otimes s)=p(r)q(s)$.
- The goal becomes $p=q\iff\mathrm{IsUnit}(\sum p(j_1)q(j_2))\wedge\forall i,\ p(\mathrm{coord}_i)=q(\mathrm{coord}_i)$.
- ($\Rightarrow$) If $p=q$, the sum is the image of $\mathrm{lmul}'(\mathrm{elem})=1$, hence a unit.
- ($\Leftarrow$) Make $C$ an algebra over the polynomial ring via $p$ and use $p,q$ as algebra maps; they agree on coordinates. Then $p(s)\cdot\Sigma=q(s)\cdot\Sigma$, using $(1\otimes s)\cdot\mathrm{elem}=(s\otimes1)\cdot\mathrm{elem}$. Cancel the unit $\Sigma=\sum p(j_1)q(j_2)$.

## D64. `New.Variety.EtaleChart.range_pointMap_eq_preimage_locus` (theorem)

No Noetherian hypothesis. Hypotheses: chart $a:\mathrm{EtaleChart}\,d\,X$; $u:Y\to X$ a monomorphism (explicit); $y\in Y(a.\mathrm{coordRing})$ with $u_{a.\mathrm{coordRing}}(y)=a.\mathrm{point}$. Conclusion: $\mathrm{range}(\mathrm{pointMap}\,y)=a.\mathrm{locus}.\mathrm{preimage}\,u$.

Proof: extensionality; unfold, use $h$, injectivity of the components of the mono $u$ (`injective_of_mono`) and `pointMap_comp`.

## D65. `New.Variety.EtaleChart.comap` (def)

Parameters: chart $a:\mathrm{EtaleChart}\,d\,X$; $u:Y\to X$ mono (explicit); $y\in Y(a.\mathrm{coordRing})$; $h:u_{a.\mathrm{coordRing}}(y)=a.\mathrm{point}$. It defines a chart $\mathrm{EtaleChart}\,d\,Y$ with
- same `coordRing`, `coordinate`, and `etale` as $a$;
- `point` $=y$;
- `injective`: if $Y.\mathrm{map}\,\varphi\,y=Y.\mathrm{map}\,\psi\,y$, apply $u_A$ and use `a.injective`;
- `isOpenSubfunctor`: by D64 the range of $\mathrm{pointMap}\,y$ is $a.\mathrm{locus}.\mathrm{preimage}\,u$, which is open by D26.

## D66. `New.Variety.IsChartCovered.comap` (theorem)

Hypotheses: `[IsNoetherianRing k]`; a mono $u:Y\to X$ (explicit); `IsChartCovered d X`; and the range of $u$ is an open subfunctor of $X$. Conclusion: `IsChartCovered d Y`.

Proof: for a field point $x\in Y(K)$, D52 applied to the open subfunctor $\mathrm{range}\,u$ and the point $u_K(x)$ yields a chart $a$ of $X$ with $u_K(x)\in a.\mathrm{locus}$ and $a.\mathrm{point}\in\mathrm{range}\,u$. Write $a.\mathrm{point}=u(y)$. The chart $a.\mathrm{comap}\,u\,y$ covers $x$, by D64.

## D67. `New.Variety.IsCharting` (def)

For $V\subseteq X$ (explicit subfunctor), the proposition that both hold.
1. `IsZariskiLocallyTop` for $\mathrm{forget}_2:\mathrm{CommAlg}\,k\to\mathrm{CommRingCat}$ and $V$.
2. For every predicate $P$ on functors $\mathrm{CommAlg}\,k\to\mathrm{Ab}$ with `IsClosedClass P`: if for every $d$ and every chart $b:\mathrm{EtaleChart}\,d\,X$ all of whose coordinates are units, $P(\mathrm{freeAb}(\mathrm{reprBy}\ b.\mathrm{coordRing}))$ holds, then $P(\mathrm{freeAb}\ V)$ holds.

Here $\mathrm{freeAb}\,V$ is applied to the functor underlying $V$.

## D68. `New.Variety.EtaleChart.etale_polyEval_coordinate_add_ite` (theorem)

For a chart $a$ and $S\subseteq\mathrm{Fin}\,d$ (decidability taken classically), the evaluation $\mathrm{polyEval}$ at the tuple $j\mapsto a.\mathrm{coordinate}_j+[j\in S]$ is étale.

Proof: use D47. Given $\pi,\zeta,v$ for the shifted tuple, set $v'_j=v_j-[j\in S]$. Then $\pi(v'_j)=\zeta(\mathrm{coord}_j)$. Apply D47 for $a$ to $v'$, and shift the resulting lift back: its values on the shifted generators are $v_j$. Uniqueness is likewise transferred.

## D69. `New.Variety.IsClosedClass.freeAb_iSup_locus` (theorem)

Hypotheses: `IsSeparatedFunctor X`; a predicate $P$ with `IsClosedClass P`; `h_unit`: for every chart $b$ with all coordinates units, $P(\mathrm{freeAb}(\mathrm{reprBy}\,b.\mathrm{coordRing}))$; a finite index type $\iota:\mathrm{Type}$ with charts $u:\iota\to\mathrm{EtaleChart}\,d\,X$ whose coordinates are all units. Conclusion: $P(\mathrm{freeAb}(\bigsqcup_p(u_p).\mathrm{locus}))$.

Proof.
- Let $S$ be the set of subfunctors that are the locus of a chart contained in some $(u_p).\mathrm{locus}$.
- Each $(u_p).\mathrm{locus}\in S$.
- Every $V\in S$ satisfies $P(\mathrm{freeAb}\,V)$. Write $V=b.\mathrm{locus}\le(u_p).\mathrm{locus}$. By D17 write $b.\mathrm{point}=X.\mathrm{map}\,\varphi\,(u_p).\mathrm{point}$.
  - The chart $b'=(u_p).\mathrm{restrict}$ along $\varphi$ (with injectivity and openness inherited from $b$) has coordinates $\varphi(\mathrm{coord})$, which are units.
  - So $P(\mathrm{freeAb}(\mathrm{reprBy}\,b.\mathrm{coordRing}))$ holds by `h_unit`.
  - The map $\mathrm{freeAb}$ of $\mathrm{toRange}(\mathrm{pointMap}\,b.\mathrm{point})$ is an isomorphism, and `IsClosedClass.iff_of_isIso` transfers $P$.
- $S$ is closed under $\sqcap$: for $V=b.\mathrm{locus}$ and $W=c.\mathrm{locus}$, D61 gives a chart with locus $V\sqcap W$, still inside $(u_p).\mathrm{locus}$.
- Conclude with `IsClosedClass.freeAb_iSup`.

## D70. `New.Variety.HasAtlas.exists_isCharting` (theorem)

Hypothesis: `HasAtlas d X`. Conclusion: there is a subfunctor $V\subseteq X$ with `IsCharting V`.

Proof.
- Take the finite atlas $a:\mathrm{Fin}\,n\to\mathrm{EtaleChart}\,d\,X$.
- For $i$ and $S\subseteq\mathrm{Fin}\,d$, set $x_{i,S}(j)=(a_i).\mathrm{coordinate}_j+[j\in S]$. By D68 the map $\mathrm{polyEval}\,x_{i,S}$ is étale.
- Let $u(i,S)$ be the chart obtained from $a_i$ by replacing the coordinates by $x_{i,S}$ (same ring, point, injectivity, openness; étale by D68), followed by $\mathrm{away}$ at $g=\prod_jx_{i,S}(j)$.
- The coordinates of $u(i,S)$ are units, because each $x_{i,S}(j)$ divides the inverted element $g$.
- Covering: given a field point $y=X.\mathrm{map}\,\varphi\,a_i.\mathrm{point}$, take $S=\{j\mid\varphi(\mathrm{coord}_j)=0\}$. Then every $\varphi(x_{i,S}(j))\ne0$, so $\varphi(g)$ is a unit and $y\in(u(i,S)).\mathrm{locus}$ by D51.
- Take $V=\bigsqcup_p(u_p).\mathrm{locus}$.
  - `IsZariskiLocallyTop` follows from D32 with $\Theta=$ identity and the open loci (open by `isOpenSubfunctor` of the charts).
  - The closure clause follows from D69 (finitely many indices, using $\mathrm{HasAtlas}$'s separatedness).

---

## D71. `New.Variety.Comparison.isClosedClass` (theorem)

Setting: $c:\mathrm{Comparison}\,F\,F'$; $\psi:C\to D$; $\psi':C'\to D$; $\eta:\psi'\Rightarrow c.\mathrm{functor}\ggg\psi$. Conclusion: the class of functors $N:D\to\mathrm{Ab}$ for which $c.\mathrm{IsBijective}$ holds with $N_C=\psi\ggg N$, $N'=\psi'\ggg N$ and $\alpha=\mathrm{whiskerRight}\,\eta\,N$ is a closed class (`IsClosedClass`).

Proof: apply `Comparison.devissage` with $\Phi=$ precomposition by $\psi$, $\Phi'=$ precomposition by $\psi'$ (target functor category being $C\to\mathrm{AddCommGrpCat}$ resp. $C'\to\mathrm{AddCommGrpCat}$), and the natural transformation induced by $\eta$. Its `isClosedClass` field is, by unfolding, the stated class.

## D72. `New.Variety.Comparison.IsBijectiveOn` (abbrev)

Parameters: $c$, $\eta$ as above, and $P:D\to\mathrm{Type}\,1$. It is the proposition $c.\mathrm{IsBijective}$ applied to the map $\mathrm{freeAbMap}(\mathrm{whiskerRight}\,\eta\,P):\mathrm{freeAb}(\psi'\ggg P)\to c.\mathrm{functor}\ggg\mathrm{freeAb}(\psi\ggg P)$. That is, for every $n$, the induced map $H^n(\mathrm{freeAb}(\psi\ggg P);F)\to H^n(\mathrm{freeAb}(\psi'\ggg P);F')$ of $c.\mathrm{pull}$ is bijective.

## D73. `New.Variety.IsCharted` (class)

Parameters: implicit $R:\mathrm{CommRingCat}$; explicit $Y:\mathrm{Over}(\mathrm{Spec}\,R)$; explicit $k:\mathrm{Type}$ with `CommRing k` and `Algebra R k`. `Prop`-valued class with one field, `exists_isCharting`: there is a subfunctor $V$ of the functor of points $\mathrm{algPointsOf}\,k\,R\,Y:\mathrm{CommAlg}\,k\to\mathrm{Type}\,1$ with `IsCharting V`.

No Noetherian assumption on $k$ is placed on this class.
