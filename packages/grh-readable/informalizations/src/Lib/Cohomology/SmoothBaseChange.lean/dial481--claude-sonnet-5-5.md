---
module: "src/Lib/Cohomology/SmoothBaseChange.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4d50af12b615c26cfe412cf7745699868a4b30fddbbd83128318a0ded1ec023d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 2, "verified": 1, "wrong": 1}
---

# Setting

All four declarations lie in the namespace `New.Variety`. The namespaces `CategoryTheory`, `AlgebraicGeometry`, `ObjectProperty`, `Function`, `Ideal`, `nonZeroDivisors`, `Algebra`, `PrimeSpectrum`, `CommRingCat`, `Set`, `Localization`, `TensorProduct`, `IsSmoothAt` and `Comparison` are open. The option `backward.isDefEq.respectTransparency` is turned off for the whole file.

**Section "BaseChange".** The variables are:
- `R`, a commutative ring object (`CommRingCat`), implicit;
- `A`, a commutative ring with an `R`-algebra structure, explicit. It lives in `Type`, not in an arbitrary universe;
- `Y`, an object of `Over (Spec R)`, explicit.

**After the section.** The variables are:
- A category `C`. It is written with a universe placeholder, but it is forced to be a category in `Type 1` with morphisms in `Type 0`, because the structure `ComparedTheory` demands this.
- `ℓ : ℕ`, implicit.
- `R : CommRingCat`, implicit.
- `A : Type`, implicit, a commutative ring with an `R`-algebra structure and an instance `InvertsPrime A ℓ`.
- `g`, a functor from `C` to `TestOver A`, implicit.
- `D`, a `ComparedTheory g`, explicit.

Each statement only takes the variables it uses. Only `algToBaseChange` is marked noncomputable.

## D1. `New.Variety.algToBaseChange`

**Parameters.** `R` is implicit. `A : Type` (with its commutative-ring and `R`-algebra structures) and `Y : Over (Spec R)` are explicit.

**What is defined.** A natural transformation between two functors `CommAlg A ⥤ Type 1`.
- The source is `algPointsOf A R Y`. It sends an $A$-algebra $c$ to the set of $\operatorname{Spec} R$-morphisms $\operatorname{Spec} c\to Y$. The structure morphism of $\operatorname{Spec}c$ is the one coming from $R\to A\to c$.
- The target is the composite of the forgetful functor `CommAlg A ⥤ CommRingCat` with `geomPoints R A Y`. It sends $c$ to the set of points, with values in the ring underlying $c$, of the base change $Y\times_R A$. Such a point is a pair (a morphism $\operatorname{Spec} c\to Y_{\mathrm{left}}$, a ring map $A\to c$) subject to a compatibility condition over $R$.

**Component at $c$.** A point $y$ goes to the pair whose first entry is the underlying scheme morphism of $y$ and whose second entry is the structure map $A\to c$. The compatibility condition holds because $y$ lies over $\operatorname{Spec}R$. It is read off from `y`'s commutation property, transported through the bijection `Spec.homEquiv` between morphisms of spectra and ring maps.

**Naturality.** Given $f:c\to c'$, both composites are points of the base change. They are equal by the extensionality lemma `baseChangeOf.ext`. The point components agree trivially. The ring-map components agree because $f$ is an $A$-algebra map and so commutes with the structure maps.

## D2. `New.Variety.isBijective_algToBaseChange`

**Statement.** Let $A$, $Y$ be as in the section and let $F$ be a functor from `TestRing` to abelian groups. Let $\iota$ be the inclusion `TestOver A ⥤ CommAlg A`.
- Let $u$ be the whiskering of `algToBaseChange A Y` by $\iota$. This is a map from the restriction of `algPointsOf A R Y` to tests over $A$ to the composite of `TestOver.toTest A` with the functor on test rings $\mathrm{testIncl}⋙(\texttt{geomPoints}\,R\,A)(Y)$.
- Let $\alpha=\mathbb Z[u]$ be the induced map of free abelian group functors.

The conclusion is that $\alpha$ is bijective for the comparison `Comparison.restrict (TestOver.toTest A) F`. Unfolded, for every $n$ the map
$$H^n\big(\mathbb Z[\mathrm{testIncl}⋙(\texttt{geomPoints}\,R\,A)Y],\,F\big)\to H^n\big(\mathbb Z[\iota⋙\texttt{algPointsOf}\,A\,R\,Y],\,\texttt{toTest}_A⋙F\big)$$
is bijective. It is obtained by restricting along `toTest A` (with identity coefficient map) and pulling back along $\alpha$.

**Proof.** Apply `Comparison.HasUniversalPoints.isBijective`. It suffices to produce, for every test ring $c$ and every point $y$ of $(\texttt{geomPoints}\,R\,A)Y$ at $c$, a universal point. Here $y$ is a pair (a point of $Y$ with values in $c$, a ring map $A\to c$).
- Equip $c$ with the $A$-algebra structure given by the second component. Call the resulting test over $A$ by the name $B$. It is a test since $c$ is.
- Let $x$ be the point of `algPointsOf A R Y` at $B$ given by the first component of $y$. It is a morphism over $\operatorname{Spec} R$ by the compatibility condition in $y$, transported through `Spec.homEquiv`.
- Take $s=\mathrm{id}_c$.

The three clauses of `IsUnivPoint` are verified as follows.
1. $x$ is sent to $y$ along $s$. This is closed by `aesop`.
2. Universality. Let $d$ be a test over $A$ with a point $z$ and a ring map $f:c\to d$ lying over $y$. The second component of the hypothesis shows that $f$ commutes with the structure maps from $A$. So $f$ is an $A$-algebra map $g:B\to d$, built by `CommAlg.homOfRingHom`. It carries $x$ to $z$ because the first components agree (`Over.OverMorphism.ext`). It satisfies $s≫g=f$ by definition. Uniqueness is closed by `bound`.
3. Coefficient bijectivity. The coefficient map is $F$ applied to $\mathrm{id}_c$. This is the identity by functoriality, hence bijective.

## D3. `New.Variety.ComparedTheory.mem_of_isClosedClass_of_isCharting`

**Statement.** The ambient data are `ℓ`, `A : Type` with `InvertsPrime A ℓ`, the functor `g`, and `D : ComparedTheory g`. The further hypotheses, in order, are:
1. an instance that `A` is a `PreValuationRing`;
2. `P`, a predicate on functors `TestOver A ⥤ Ab`;
3. `hP`, saying `P` is a closed class (`IsClosedClass`);
4. `h_iff`: for every implicit functor $X:\mathrm{TestOver}\,A\to\mathrm{Type}\,1$, $P(\mathbb Z[X])$ holds iff `D.IsFiniteLerayHirsch` holds for $\mathrm{relFreeAb}(\mathrm{offClosedFibre}\,X)$;
5. `k : Type` implicit, a commutative ring with an `A`-structure over `k` (that is, an instance `Algebra k A`);
6. `X : CommAlg k ⥤ Type 1`, implicit;
7. `hV`: there exists a subfunctor $V\subseteq X$ satisfying `IsCharting` (over `k`);
8. `h_pt`: $P$ holds for $\mathbb Z[h_{\mathrm{ofSelf}(A)}]$, where $h_{\mathrm{ofSelf}(A)}$ is the functor represented by `A` regarded as a test over itself.

**Conclusion.** $P$ holds for $\mathbb Z[(\iota⋙\texttt{restrictAlg}\,k\,A)⋙X]$, the restriction of $X$ to tests over $A$, obtained by regarding $A$-algebras as $k$-algebras.

**Proof.**

*Step 1: a covering principle.* Claim: if $Y:\mathrm{TestOver}\,A\to\mathrm{Type}\,1$, $U\subseteq Y$ is a subfunctor that is Zariski locally everything for the rings of tests, and $P(\mathbb Z[U])$ holds, then $P(\mathbb Z[Y])$ holds.
- The subfunctor $\mathrm{range}(U.\iota)\sqcup\mathrm{offClosedFibre}\,Y$ is Zariski locally everything. Given a point $y$ and a maximal ideal $\mathfrak m$, take the element $a\notin\mathfrak m$ furnished by $U$. Any map making $a$ a unit sends $y$ into $U$, hence into the range.
- The subfunctor `sameClassLocus U.ι (offClosedFibre Y)` is Zariski locally everything, by `isZariskiLocallyTop_sameClassLocus_of_injective`. Its injectivity hypothesis holds because the inclusion of a subfunctor is injective.
- Now apply `h_iff` forward to $U$. Then apply `isFiniteLerayHirsch_iff_of_locally_bijective` for the inclusion of $U$ with the two facts above. Then apply `h_iff` backward.

*Step 2: reduction to charts.* Split `hV` into $V$, its Zariski-local part, and its closed-class part. Apply Step 1 to the whiskering of $V$ along $\iota⋙\texttt{restrictAlg}\,k\,A$.
- Local-everythingness comes from `IsZariskiLocallyTop.whisker`.
- Membership in $P$ comes from the closed-class part of `IsCharting`, applied to the predicate $N\mapsto P(N\circ\text{restriction})$. This predicate is closed by `IsClosedClass.comap`. Hence it remains to show, for every étale chart of $X$ of any dimension, that $P$ holds on $\mathbb Z$ of the functor represented by its coordinate ring, pulled back to tests over $A$. The assumption that the coordinates are units is not used.

*Step 3: base change of the chart.* Let $B=A\otimes_k(\text{coordinate ring})$, an $A$-algebra. It suffices to prove $P(\mathbb Z[\texttt{testSpec}\,A\,B])$. The reason is that `pointMap_algBaseChange_unit_bijective` shows that the unit of the base-change adjunction induces pointwise bijections between $\texttt{restrictAlg}\,k\,A⋙h_{\text{coordRing}}$ and the functor represented by $B$. Then `IsClosedClass.freeAb_of_bijective` (applied to the closed class obtained from `hP.comap` along $\iota$) transfers $P$.

*Step 4: a finite standard étale cover.*
- For every prime $x$ of $B$, `exists_isStandardEtale_mvPolynomial` yields an element $a_x\notin x$, a dimension $d_x$ and algebra structures with $B_{a_x}$ standard étale over $A[X_1,\dots,X_{d_x}]$.
- Since $\operatorname{Spec}B$ is compact, finitely many basic opens $D(a_x)$ with $x\in s$ cover it.

*Step 5: the local pieces.* For every prime $x$ and every $f\in B$, $P(\mathbb Z[\texttt{testUnitLocus}(a_xf)])$ holds.
- The further localization of $B_{a_x}$ at the image of $f$ is again standard étale. Hence it comes from a standard étale pair $E$.
- From `h_pt`, `pointMap_ofSelf_bijective` and `freeAb_of_bijective`, $P$ holds on $\mathbb Z$ of the one-point-type functor. Via `h_iff` this gives the finite Leray–Hirsch property for the locus where the maximal ideal of $A$ is the unit ideal.
- Apply `isFiniteLerayHirsch_standard_etale` with the equivalence `MvPolynomial.finSuccEquiv`. Convert back by `h_iff`. This gives $P$ on $\mathbb Z[\texttt{testUnitLocus}(\text{class of }E.g\text{ in }A[X]/(E.f))]$.
- Compare this functor with $\texttt{testUnitLocus}(a_xf)$ by an isomorphism of functors. It is the composite of three maps: the inverse of the isomorphism with the representable of a localization (`testUnitLocus.nonempty_iso_away`); the map between representables induced by the $A$-algebra isomorphism built from `E.equivRing` and `E.equivAwayAdjoinRoot`; and `nonempty_iso_away` again. Closed classes are invariant under isomorphism (`IsClosedClass.iff_of_isIso`).

*Step 6: gluing.* Apply Step 1 to the union over $x\in s$ of the subfunctors $\texttt{testUnitLocus}(a_x)$ of $\texttt{testSpec}\,A\,B$.
- It is locally everything. Take a test $t$, a point $\varphi$ and a maximal ideal $\mathfrak m$. Pull $\mathfrak m$ back to $B$ and choose $x\in s$ whose $a_x$ lies outside the pulled-back prime. Then $\varphi(a_x)\notin\mathfrak m$. A map making it a unit sends $\varphi$ into $\texttt{testUnitLocus}(a_x)$.
- For $P$ on the union, apply `IsClosedClass.freeAb_iSup` to the family of all subfunctors $\texttt{testUnitLocus}(a_yf)$ with $y$ prime and $f\in B$. Every member is in $P$ by Step 5. The family is closed under binary meets, because
$$\texttt{testUnitLocus}(a_x\,f\,a_y\,f')=\texttt{testUnitLocus}(a_xf)\sqcap\texttt{testUnitLocus}(a_yf').$$
The piece for $x$ is the member with $f=1$.

## D4. `New.Variety.isTestCohomEquiv_baseChangeTransition`

**Statement.** Let `ℓ : ℕ` and `R : CommRingCat` be implicit. The hypotheses, in order, are:
- an instance `ThePrime ℓ`;
- `A : ClosurePlace`, implicit. It is a valuation subring of $\Omega=\overline{\mathbb Q}$, regarded as a ring;
- `p : ℕ`, implicit, with an instance that $p$ is prime;
- `hp`: the valuation of $p$ with respect to $A$ is $<1$;
- `hℓ`: $\ell$ is a unit in $A$;
- an instance making $A$ an $R$-algebra;
- `Y : Over (Spec R)`, explicit;
- an instance `IsCharted Y R`, saying $Y$ is charted over the $R$-algebra $R$.

**Conclusion.** The transition map of base changes
$$Y_\Omega \to Y_A$$
is a cohomological equivalence for $\mathbb Z/\ell$ coefficients on tests. Here $a:R\to A$ is the structure map and $\Omega$ is the target of the inclusion $A\hookrightarrow\Omega$, so the composite $R\to\Omega$ is $a$ followed by the inclusion. The transition map is `baseChangeTransition` for the pair (`pointsToBase Y.hom`, the inclusion of $A$), with compatibility proved by definition. The target functor of points is `geomPoints R A Y`. The assertion is `IsTestCohomEquiv` with coefficients $\mathbb Z/\ell$. That is, for every $i$ the induced map $H^i(Y_A,\mathbb Z/\ell)\to H^i(Y_\Omega,\mathbb Z/\ell)$ is bijective. The cohomology is computed on test rings with locally constant coefficients $\mathrm{Spec}(-)\to\mathbb Z/\ell$.

**Private lemmas used.**
- *Radical lemma.* For $A$ a closure place with $v_A(p)<1$ and any nonzerodivisor $a$ of $A$, the maximal ideal of $A$ lies in the radical of $(a)$.
  - Proof: by `exists_comap_intQpBar_eq`, write $A$ as the preimage of the valuation ring of $\overline{\mathbb Q}_p$ under an embedding $j:\Omega\to\overline{\mathbb Q}_p$.
  - Then use that this preimage is the integer ring of the pulled-back valuation, and that powers of an element of valuation $<1$ become arbitrarily small. So divisibility by $a$ eventually holds for powers of any element of the maximal ideal.
- *Criterion lemma.* Let $A$ be as above, with $\mathrm{InvertsPrime}\,A\,\ell$, and let $X:\mathrm{TestOver}\,A\to\mathrm{Type}\,1$. Put $\kappa=$ the restriction comparison along `TestOver.restrictScalars A Ω` with coefficients `locConstAlong` of the identity functor. Then $\kappa$ is bijective for the identity map on $\mathbb Z[\mathrm{restrictScalars}⋙X]$ iff $H^n(\mathrm{relFreeAb}(\mathrm{offClosedFibre}\,X),\texttt{locConstAlong}\,\mathrm{id})$ is a subsingleton for every $n$.
  - Proof: first define a map from the restricted functor into the off-closed-fibre subfunctor of $X$. It is well defined because $p\neq0$ in $\Omega$, hence a unit in any test $\Omega$-algebra, and $p$ lies in the maximal ideal of $A$ after extension.
  - This map has universal points. For a test $c$ and a point $y$, every element of $A^0$ is a unit in $c$, by the radical lemma. So the structure map $A\to c$ factors through the localization. Now apply `hasUniversalPoints_structurePt` and use the uniqueness it gives to build the universal property.
  - Then apply `trans_iff` and `relFreeAb.isCohomEquiv_iff_subsingleton_rel`.

**Proof of D4.**
1. From `hℓ` obtain the instance `InvertsPrime A ℓ`.
2. Make $\Omega$ an algebra over $\mathbb C_\ell$ by composing a chosen (nonconstructively) embedding of $\Omega$ into $\overline{\mathbb Q}_\ell$ with the canonical map to $\mathbb C_\ell$. Establish `FaithfulSMul A ℂ_ℓ` for the valuation ring $A$. Then `hasLineFormula_locallyConstant` shows that `Theory.locallyConstant` has the projective line formula.
3. Build a compared theory $D$ along the identity functor of `TestOver A`. Its underlying theory is `Theory.locallyConstant`, its index type is empty, its family of comparison classes is the empty family, and both line-formula fields are the fact of step 2.
4. For every functor $N$ on tests over $A$, the groups $H^n(N,\texttt{locConstAlong}\,\mathrm{id})$ are all subsingletons iff `D.IsFiniteLerayHirsch N`.
   - Forward: with an empty family, the Leray–Hirsch map is a map from a trivial group. It is bijective because the total Ext group is a subsingleton. That group is also finite.
   - Backward: bijectivity forces the total Ext group to be a subsingleton, and each $H^n$ injects into it via `DirectSum.of_injective`.
5. By the criterion lemma and step 4, for every $X$: $\kappa$ is bijective on $\mathbb Z[X]$ iff `D.IsFiniteLerayHirsch` holds for $\mathrm{relFreeAb}(\mathrm{offClosedFibre}\,X)$.
6. $\kappa$ is bijective on $\mathbb Z[h_{\mathrm{ofSelf}(A)}]$. This follows from `isBijective_of_repr` with the point given by the structure map. Its inputs are `pointMap_ofSelf_bijective` and, for the coefficient map, `bijective_const_of_isDomain`. It is applied to the domains $A$ and $\Omega$ and composed to show that constant locally constant functions identify with the coefficients.
7. The predicate "$\kappa$ is bijective for the identity map on $\kappa.\mathrm{functor}⋙N$" is a closed class in $N$. This follows from the dévissage property of $\kappa$ (`Comparison.devissage`), through its closed-class component.
8. Apply D3 with this predicate as $P$, with `h_iff` from step 5, with $k:=R$, $X:=\texttt{algPointsOf}\,R\,R\,Y$, the chartedness of $Y$ (`IsCharted.exists_isCharting`), and `h_pt` from step 6 (after unfolding `freeAbMap` and using functoriality of the identity). This shows that $\kappa$ is bijective on $\mathbb Z[(\iota⋙\texttt{restrictAlg}\,R\,A)⋙\texttt{algPointsOf}\,R\,R\,Y]$.
9. Apply D2 twice with the coefficient functor `locConstCoeff` for $\mathbb Z/\ell$. First take the $A$-algebra $A$, which gives the bijectivity of the comparison along `toTest A`. Then take the $A$-algebra $\Omega$, whose $R$-algebra structure is the composite $R\to A\to\Omega$ via `Algebra.compHom`.
10. Compose: the bijectivity of the second comparison composed with step 8 gives bijectivity of the composite comparison. Using the transitivity criterion `trans_iff` for the $\Omega$ comparison, this turns into bijectivity of the identity comparison for the transition map. The required equality of maps of free functors is checked on generators with `freeAb.hom_ext`. Finally `IsBijective.eqv` converts this into `IsCohomEquiv`, which is the stated `IsTestCohomEquiv`.
