---
module: "src/Lib/Shimura/Uniformisation/HolomorphicFamilies.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ea8617732cb6da707a035b358b9d4c3078e6ad9f0323899f300ea506fa744310", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 51, "undecided": 13, "verified": 2, "wrong": 36}
---

# Account of the module (namespace `New`)

## Setting

- The whole file sits inside a noncomputable section, and every declaration lives in the namespace `New`.
- Notation: $\mathrm{Spec}\,\mathbb C$ and $\mathrm{Spec}\,O$ denote the spectra of the commutative rings $\mathbb C$ and $O$ (objects of `CommRingCat`).
- $\mathrm{specMap}(\varphi)$ is the morphism $\mathrm{Spec}\,B\to\mathrm{Spec}\,R$ induced by a ring homomorphism $\varphi:R\to B$.
- $\mathbb 1$ denotes the monoidal unit of `Over S`, namely $S$ over itself.
- A *section* of $A$ over $S$ is a morphism $\mathbb 1\to A$ in `Over S`. When `AddObj A` holds these sections form an abelian group, and when `ModuleObj O A` holds they form an $O$-module.
- $\mathbb C[\varepsilon M]$ denotes the trivial square-zero extension `TrivSqZeroExt ℂ M`. Its two inclusions are written $\mathrm{inl}:\mathbb C\to\mathbb C[\varepsilon M]$ and $\mathrm{inr}:M\to\mathbb C[\varepsilon M]$.
- Notions from the reference material are used freely: `PointFn`, `LandsIn`, `LineBundle`, `IsHomogeneousCoords`, `IsLinearSystem`, `IsProjEmbedding`, `IsAppellHumbert`, `thetaSpace`, `IsFullRankLattice`, `FinComplexSpace`, `IsLieChart`, `HasSignature`, `IsGroupBaseChange`, and others.

The file has three parts. Each fixes its own variables.

**Part 1 (section `Uniformisation`).**
- The namespaces `CategoryTheory`, `AlgebraicGeometry`, `MonoidalCategory` and `PointFn` are open.
- Declarations D1–D8 come first. After them the following variables are in force:
  - $A:\mathrm{Over}(\mathrm{Spec}\,O)$, now **explicit**, with `AddObj A`;
  - $X$ a scheme, and $\iota,P$ in `Type`;
  - $T,M$ in an arbitrary universe;
  - `FinComplexSpace P` (universe 0);
  - $V$ in `Type` with `FinComplexSpace V`;
  - $M$ is a $\mathbb C$-module with a compatible module structure over $\mathbb C^{\mathrm{op}}$ (central scalars);
  - $L$ a $\mathbb Z$-submodule of $P$;
  - $\varphi:P\to(\mathrm{Spec}\,\mathbb C\to X)$ and $w_0\in P$.
- $P$ and $V$ lie in `Type` (universe 0).

**Part 2 (section `HolomorphicFamily`).**
- Many namespaces are open, among them `Limits`, `CartesianMonoidalCategory`, `Filter`, `Topology`, `TrivSqZeroExt`, `Variety`, `PointFn`, `LineBundle` and `Matrix`.
- The instance `Fintype.ofFinite` is made a local low-priority instance.
- Subsection `Germs`: implicit variables $X,Y$ schemes, $\iota\in$ `Type`, $T$ any type with a topology, $U$ an open of $X$, $Q$ a predicate on functions $T\to\mathbb C$, $N$ a line bundle on $X$ indexed by $\iota$, $\varphi:T\to(\mathrm{Spec}\,\mathbb C\to X)$, $w_0\in T$.
- After the class `GermClass` and its first instance, inside the namespace `HasGermAt`, the following are added: an instance `GermClass Q w₀`, `Finite ι`, a ring $R$ in `CommRingCat`, and $p:T\to\iota\to\mathbb C$.
- After the subsection `Germs`, the variables are:
  - schemes $X,Y,S$ and $s:X\to S$;
  - $P$ in any universe with `FinComplexSpace P`;
  - $\varphi,\psi:P\to(\mathrm{Spec}\,\mathbb C\to X)$ and $w_0\in P$;
  - $V,M$ in `Type`;
  - $A:\mathrm{Over}(\mathrm{Spec}\,\mathbb C)$ with `FinComplexSpace V` and `AddObj A`;
  - an explicit $u:\mathrm{Uniformisation}\,A\,V$ over $O=\mathbb C$;
  - the module hypotheses on $M$ as above;
  - $\ell:(P\to_{\mathbb C}\mathbb C)\to_{\mathbb C}M$ and $\tau,\tau':\mathrm{Spec}\,\mathbb C[\varepsilon M]\to X$;
  - $v_0\in V$, $b:\mathrm{Spec}\,\mathbb C\to S$, $g:V\to P$.
- Wherever `HolomorphicAt` or `IsJet` occurs, $P$ is forced into `Type`.

**Part 3 (section `TorsionOfTorus` and the last block).**
- Variables: $O\in$ `Type` a commutative ring with `ValuativeArc O`; $A:\mathrm{Over}(\mathrm{Spec}\,O)$ with `AddObj A`; $V\in$ `Type`, $V'$ in any universe; `FinComplexSpace` on both; an explicit $u:\mathrm{Uniformisation}\,A\,V$.
- In the last block $X:\mathrm{Over}(\mathrm{Spec}\,O)$ replaces $A$, and $V'$ lies in `Type`. Also in force are:
  - $\iota,\kappa,V\in$ `Type`;
  - $L\subseteq V$ a $\mathbb Z$-submodule;
  - $B,B'$ forms on $V$ tagged by $L$ (`ThetaTori.LatticeForm L`);
  - $\chi,\chi':V\to\mathbb C$, $\theta:V\to\iota\to\mathbb C$, $\theta':V\to\kappa\to\mathbb C$;
  - a scheme $S$, $e:V\to(\mathrm{Spec}\,\mathbb C\to S)$, line bundles $N$ (index $\iota$) and $M$ (index $\kappa$) on $S$.
- The namespaces `Complex`, `Finset`, `LineBundle` and `Submodule` are open.

---

## D1. `New.ValuativeArc` (class)

Parameter: an explicit ring $O$ in `Type`, with a commutative-ring structure.

The class extends four structures: an $O$-algebra structure on $\mathbb C$, `IsDomain O`, `ValuationRing O`, and `IsFractionRing O ℂ`. So $O$ is a valuation domain with fraction field $\mathbb C$. Fields:
1. `genericPt`: a morphism $\mathrm{Spec}\,\mathbb C\to\mathrm{Spec}\,O$.
2. `genericPt_eq`: $\mathrm{genericPt}=\mathrm{specMap}(\text{algebra map }O\to\mathbb C)$. It has the default proof by reflexivity.

The $O$-algebra parent is registered as an instance of priority 100.

## D2. `New.instValuativeArcComplex` (instance)

$\mathbb C$ is a `ValuativeArc`, with generic point the identity of $\mathrm{Spec}\,\mathbb C$. The equation `genericPt_eq` follows by simplification, since the structure map is the identity.

## D3. `New.instValuativeArcSubtypeComplexMemValuationSubring` (instance)

For each valuation subring $V$ of $\mathbb C$, the ring $V$ is a `ValuativeArc`. The generic point is $\mathrm{specMap}$ of the inclusion $V\to\mathbb C$, and `genericPt_eq` holds by reflexivity.

## D4. `New.ComplexPoint` (abbrev)

For $A:\mathrm{Over}(\mathrm{Spec}\,\mathbb C)$, $\mathrm{ComplexPoint}(A)$ is the type of sections $\mathbb 1\to A$ in $\mathrm{Over}(\mathrm{Spec}\,\mathbb C)$.

## D5. `New.instIsSchemeTheoreticallyDominantGenericPt` (instance)

For a `ValuativeArc` $O$, the morphism $\mathrm{genericPt}:\mathrm{Spec}\,\mathbb C\to\mathrm{Spec}\,O$ is scheme-theoretically dominant.

Proof.
1. The map $O\to\mathbb C$ is injective (`IsFractionRing.injective`), so its kernel is $0$ and lies in the nilradical.
2. By `PrimeSpectrum.denseRange_comap_iff_ker_le_nilRadical`, $\mathrm{specMap}(O\to\mathbb C)$ is dominant.
3. Rewrite with `genericPt_eq` and apply `IsSchemeTheoreticallyDominant.of_isDominant`.

## D6. `New.bijective_restrict_genericPt` (theorem)

Setting: $O$ a `ValuativeArc`, $A:\mathrm{Over}(\mathrm{Spec}\,O)$ (implicit), and the hypothesis that $A\to\mathrm{Spec}\,O$ is proper.

Claim: restriction of sections to the generic point, $s\mapsto(\mathrm{toUnit}(\mathrm{Over.mk}\ \mathrm{genericPt})\circ s)$, is a bijection from sections $\mathbb 1\to A$ to morphisms $\mathrm{Over.mk}(\mathrm{genericPt})\to A$.

Proof.
- *Injectivity.*
  1. If two sections $a,b$ have equal restrictions, then $\mathrm{genericPt}\circ a_{\mathrm{left}}=\mathrm{genericPt}\circ b_{\mathrm{left}}$.
  2. Both $a_{\mathrm{left}}$ and $b_{\mathrm{left}}$ are sections of $A\to\mathrm{Spec}\,O$, so they agree after composing with the structure map.
  3. By D5 and `ext_of_isDominant_of_isSeparated` (proper implies separated), $a_{\mathrm{left}}=b_{\mathrm{left}}$. Hence $a=b$.
- *Surjectivity.*
  1. Properness gives universal closedness. So the structure map satisfies the existence half of the valuative criterion.
  2. Given $t:\mathrm{Over.mk}(\mathrm{genericPt})\to A$, form the valuative square with valuation ring $O$, field $\mathbb C$, top map $t_{\mathrm{left}}$ and bottom map the identity. It commutes by $t$'s structure property and `genericPt_eq`.
  3. A lift $l$ exists. Using `genericPt_eq` and the left factorisation of $l$, $\mathrm{genericPt}\circ l=t_{\mathrm{left}}$.
  4. The morphism built from $l$ and its right factorisation is a section restricting to $t$.

## D7. `New.atGeneric` (def)

Setting: $O$ a `ValuativeArc`, $A:\mathrm{Over}(\mathrm{Spec}\,O)$ (implicit), and an index type $Z$ in any sort universe.

Arguments: $s:Z\to\mathrm{Sections}(A)$ and $z\in Z$. Value: the morphism $\mathrm{Spec}\,\mathbb C\to A_{\mathrm{left}}$ equal to the left component of $\mathrm{toUnit}(\mathrm{Over.mk}\ \mathrm{genericPt})\circ s(z)$. It is the generic-point restriction of the section $s(z)$, viewed as a $\mathbb C$-point of the total space.

## D8. `New.atGeneric_eq` (theorem, simp)

For $A:\mathrm{Over}(\mathrm{Spec}\,\mathbb C)$ and $s:Z\to\mathrm{ComplexPoint}(A)$, with $O=\mathbb C$: $\mathrm{atGeneric}\,s$ is the function $z\mapsto (s(z))_{\mathrm{left}}$. The proof is by reflexivity, since the generic point is the identity.

## D9. `New.HasGermAt` (def)

Parameters, in order: implicit scheme $X$ and topological space $T$ (any universe); explicit $Q:(T\to\mathbb C)\to\mathrm{Prop}$, $\varphi:T\to(\mathrm{Spec}\,\mathbb C\to X)$, $w_0\in T$.

Definition. For every open $U\subseteq X$ and every point-function $f$ on $X$ that is regular on $U$ (both strict-implicit), if $\varphi(w_0)$ lands in $U$, then:
1. $\varphi(w)$ lands in $U$ for all $w$ in some neighbourhood of $w_0$, and
2. $Q$ holds of the function $w\mapsto f_{\mathbb C}(\varphi(w))$.

## D10. `New.HolomorphicAt` (abbrev)

For $\varphi:P\to(\mathrm{Spec}\,\mathbb C\to X)$ and $w_0\in P$ (with $P$ finite-dimensional complex, in `Type`), `HolomorphicAt φ w₀` is `HasGermAt` for the predicate "$g$ is analytic at $w_0$", with the same $\varphi,w_0$.

## D11. `New.IsJet` (def)

Parameters: $\varphi,w_0$ explicit as above, then $\ell:(P\to_{\mathbb C}\mathbb C)\to_{\mathbb C}M$ and $\tau:\mathrm{Spec}\,\mathbb C[\varepsilon M]\to X$, where $M$ is a $\mathbb C$-module with central $\mathbb C^{\mathrm{op}}$-action.

Definition. For every open $U\subseteq X$ and every section $s\in\Gamma(X,U)$ such that $\varphi(w_0)$ lands in $U$:
- $\tau$ lands in $U$, and
- the value of $s$ at $\tau$, as an element of $\mathbb C[\varepsilon M]$, equals $\mathrm{inl}(s(\varphi(w_0)))+\mathrm{inr}\big(\ell(D)\big)$. Here $D$ is the Fréchet derivative at $w_0$ of the function $w\mapsto s(\varphi(w))$, a continuous $\mathbb C$-linear form on $P$, regarded as an element of $P\to_{\mathbb C}\mathbb C$.

## D12. `New.IsFirstOrderConst` (abbrev)

For $v\in P$, this is the statement that $\mathrm{IsJet}$ holds for $\varphi$ at $w_0$ with $M=\mathbb C$, $\ell=$ evaluation at $v$, and $\tau$ equal to the composite $\mathrm{specMap}(\mathbb C\to\mathbb C[\varepsilon\mathbb C])$ followed by $\varphi(w_0)$. So the first-order jet of $\varphi$ in direction $v$ is the constant jet.

## D13. `New.IsHolomorphicImmersionAt` (def)

For $\varphi,w_0$: $\varphi$ is holomorphic at $w_0$, and every $v\in P$ that is first-order constant (D12) is zero.

## D14. `New.Uniformisation` (structure)

Parameters, in order: implicit $O$ (in `Type`, commutative ring, `ValuativeArc`); explicit $A:\mathrm{Over}(\mathrm{Spec}\,O)$ with `AddObj A`; explicit $V$ in `Type` with `FinComplexSpace V`.

Fields, in order:
1. `expMap`: an additive homomorphism from $V$ to the group of sections $\mathbb 1\to A$.
2. `lattice`: a $\mathbb Z$-submodule of $V$.
3. `isFullRankLattice`: an instance-implicit field asserting that `lattice` is a full-rank lattice. It is registered as an instance.
4. `surjective`: `expMap` is surjective.
5. `eq_zero_iff`: for $z\in V$, $z\in$ lattice iff $\mathrm{expMap}(z)=0$. It is tagged as a simp and grind lemma.
6. `immersive`: for each $z\in V$, the map $\mathrm{atGeneric}\ \mathrm{expMap}:V\to(\mathrm{Spec}\,\mathbb C\to A_{\mathrm{left}})$ is a holomorphic immersion at $z$.
7. `universal`: for every finite-dimensional complex space $W$ in `Type` and additive $\gamma:W\to\mathrm{Sections}(A)$ with $\mathrm{atGeneric}\,\gamma$ holomorphic at $0$, there exists a continuous $\mathbb C$-linear $F:W\to V$ with $\mathrm{expMap}(F(z))=\gamma(z)$ for all $z$.

## D15. `New.HasThetaCoords` (structure)

Parameters, in order: implicit scheme $X$, $\iota\in$ `Type`, $P\in$ `Type` with `FinComplexSpace P`; explicit lattice $L\subseteq P$ and $\varphi:P\to(\mathrm{Spec}\,\mathbb C\to X)$; explicit $N$ (a line bundle on $X$ indexed by $\iota$), $B$ (a lattice-tagged form), $\chi:P\to\mathbb C$, $\theta:P\to\iota\to\mathbb C$.

Fields (all propositions):
1. `isLinearSystem`: $N$ is a linear system.
2. `isAppellHumbert`: $(B,\chi)$ is Appell–Humbert data for $L$.
3. `mem_thetaSpace`: for each $i\in\iota$, the function $z\mapsto\theta(z,i)$ is in the theta space of type $(B,\chi)$.
4. `hasFieldCoords`: for each $z\in P$, the vector $\theta(z)$ is a vector of homogeneous coordinates for $N$ at the point $\varphi(z)$.

## D16. `New.GermClass` (class)

Parameters: implicit $T$ with topology; explicit $Q$ and $w_0\in T$.

One field, `comp`. For any finite $\iota$ and any $p:T\to\iota\to\mathbb C$ (implicit) such that $Q$ holds for each coordinate function $w\mapsto p(w)_i$:
- $p$ is continuous at $w_0$; and
- for all $g:(\iota\to\mathbb C)\to\mathbb C$ and $f:T\to\mathbb C$ (implicit), if $g$ is analytic at $p(w_0)$ and $g\circ p=f$ eventually near $w_0$, then $Q(f)$.

## D17. `New.instGermClassContinuousAtComplex` (instance)

The predicate "continuous at $w_0$" is a germ class at $w_0$.

Proof. Continuity of $p$ follows from continuity of each coordinate (`continuousAt_pi`). An analytic $g$ is continuous at $p(w_0)$, so $g\circ p$ is continuous at $w_0$. Continuity passes to $f$ by the eventual equality.

## D18. `New.HasGermAt.comp_hom` (theorem)

If $\mathrm{HasGermAt}\ Q\ \varphi\ w_0$ and $f:X\to Y$ is a morphism of schemes, then $\mathrm{HasGermAt}\ Q\ (w\mapsto\varphi(w)\circ f)\ w_0$.

Proof. For $g$ regular on $U\subseteq Y$, its pullback along $f$ is regular on $f^{-1}U$ (`IsRegularOn.pull`). Apply the hypothesis to it; the statements agree by definition.

## D19. `New.HasGermAt.exists_isHomogeneousCoords` (theorem)

Hypotheses: $\mathrm{HasGermAt}\ Q\ \varphi\ w_0$ and $N$ a linear system.

Conclusion: there is $p:T\to\iota\to\mathbb C$ such that $Q$ holds for each coordinate $w\mapsto p(w)_i$, and for $w$ near $w_0$, $p(w)$ is a vector of homogeneous coordinates of $N$ at $\varphi(w)$.

Proof.
1. Choose $i$ with $\varphi(w_0)$ landing in $N$'s $i$-th open (`exists_landsIn`).
2. Each transition function $g_{ij}$ is regular on that open (`isRegularOn_transition`). Applying the germ property to $g_{ii}$ and to every $g_{ij}$ gives landing near $w_0$ and $Q$ for each $w\mapsto g_{ij}(\varphi(w))$.
3. Take $p(w)_j=g_{ij}(\varphi(w))$.
4. Near $w_0$ the linear-system property `isHomogeneousCoords_transition` makes $p(w)$ homogeneous coordinates.

## D20. `New.HasGermAt.of_affine` (theorem)

Extra hypothesis: `GermClass Q w₀`.

Hypotheses:
- $U$ is an affine open;
- $\varphi(w)$ lands in $U$ for $w$ near $w_0$;
- for each $s\in\Gamma(X,U)$, $Q$ holds of $w\mapsto s(\varphi(w))$.

Conclusion: $\mathrm{HasGermAt}\ Q\ \varphi\ w_0$.

Proof.
1. Fix an open $W$ and $f$ regular on $W$, with $\varphi(w_0)$ landing in $W$.
2. By `exists_basicOpen_le` choose $H\in\Gamma(X,U)$ with $\varphi(w_0)\in D(H)\subseteq W\cap U$.
3. Since $f$ is regular on $D(H)$, there is a section $a$ over $D(H)$ with $a(t)=f(t)$ at points landing in $D(H)$ (`IsRegularOn.exists_ofSection`).
4. By `exists_eq_pow_mul_of_isAffineOpen` there are $n$ and $G\in\Gamma(X,U)$ with $G=H^n a$ on $D(H)$.
5. Put $p(w)=(G(\varphi(w)),H(\varphi(w)))$. By the hypothesis and `GermClass.comp`, $p$ is continuous at $w_0$, and $H(\varphi(w_0))\ne0$.
6. Near $w_0$, $H(\varphi(w))\ne0$. So $\varphi(w)$ lands in $D(H)\subseteq W$ and $p(w)_0/p(w)_1^n=f(\varphi(w))$.
7. The map $q\mapsto q_0/q_1^n$ is analytic at $p(w_0)$, so the second clause of `comp` yields $Q$ for $w\mapsto f(\varphi(w))$.

## D21. `New.HasGermAt.of_isHomogeneousCoords` (theorem)

Extra hypotheses: `GermClass Q w₀`, `Finite ι`. Implicit data: a ring $R$, $s:X\to\mathrm{Spec}\,R$, $\varphi:T\to(\mathrm{Spec}\,\mathbb C\to X)$, $b:\mathrm{Spec}\,\mathbb C\to\mathrm{Spec}\,R$, $p:T\to\iota\to\mathbb C$.

Hypotheses:
- $N$ is a projective embedding of $X$ over $s$;
- $Q$ holds for every coordinate function of $p$;
- near $w_0$, $p(w)$ are homogeneous coordinates of $N$ at $\varphi(w)$;
- $\varphi(w)\circ s=b$ for all $w$.

Conclusion: $\mathrm{HasGermAt}\ Q\ \varphi\ w_0$.

Proof.
1. By `IsHomogeneousCoords.exists_ne_zero`, $p(w_0)_i\neq0$ for some $i$.
2. From `exists_affine_chart` for this $i$, take a surjection $\pi:R[X_j]_{j\in\iota}\to\Gamma(X,N_i)$ with the evaluation property `ev_π`.
3. By `GermClass.comp`, $p$ is continuous at $w_0$, so $p(w)_i\ne0$ near $w_0$. Then $\varphi(w)$ lands in the chart $N_i$ (the unit criterion for homogeneous coordinates).
4. Apply D20 with $U=N_i$, using surjectivity of $\pi$ to reduce to sections $\pi(F)$.
5. Near $w_0$ the value of $\pi(F)$ at $\varphi(w)$ equals $F$ (mapped to $\mathbb C$ through $b$) evaluated at the affine coordinates $p(w)_j/p(w)_i$.
6. That expression is an analytic function of $p(w)$ at $p(w_0)$ (a polynomial in the quotients $q_j/q_i$). Apply `comp` again.

## D22. `New.HasGermAt.of_jointly_mono` (theorem)

Extra hypotheses: `GermClass Q w₀`, `Finite ι`. Implicit data: a ring $R$; $W:\mathrm{Over}(\mathrm{Spec}\,R)$ proper over $\mathrm{Spec}\,R$; a family $Z:\iota\to\mathrm{Over}(\mathrm{Spec}\,R)$; $\varphi:T\to(\mathrm{Spec}\,\mathbb C\to W_{\mathrm{left}})$; $b:\mathrm{Spec}\,\mathbb C\to\mathrm{Spec}\,R$. Explicit data: morphisms $\pi_l:W\to Z_l$ over $\mathrm{Spec}\,R$, with each $Z_l\to\mathrm{Spec}\,R$ admitting a projective embedding (`HasProjEmbedding`).

Hypotheses:
- (joint monicity) any two morphisms $x,y:C\to W$ over $\mathrm{Spec}\,R$ that agree after every $\pi_l$ are equal;
- for each $l$, $\mathrm{HasGermAt}\ Q\ (w\mapsto\varphi(w)\circ(\pi_l)_{\mathrm{left}})\ w_0$;
- $\varphi(w)\circ W\!\to\!\mathrm{Spec}\,R=b$ for all $w$.

Conclusion: $\mathrm{HasGermAt}\ Q\ \varphi\ w_0$.

Proof.
1. For each $l$, `hasProjEmbedding_iff` gives a finite index type $\nu_l$ and a projective-embedding line bundle $N_l$ on $Z_l$.
2. D19 applied to the germ hypothesis at $l$ provides coordinates $p_l$, each with $Q$, homogeneous for $N_l$ at $\varphi(w)\circ\pi_l$ near $w_0$.
3. The product line bundle of the pullbacks $N_l$ along $\pi_l$ is a projective embedding of $W$ (`isProjEmbedding_pi`, using joint monicity).
4. Use the coordinates $p(w)_{(i_l)}=\prod_l p_l(w)_{i_l}$. Each has $Q$ by `GermClass.comp` with the analytic product map $q\mapsto\prod_l q_l$.
5. Homogeneity of these coordinates follows from `landsIn_iInf`, the criteria for each factor, and `Finset.prod_mul_distrib`.
6. Apply D21.

## D23. `New.HasGermAt.lift` (theorem)

Extra hypotheses: `GermClass Q w₀`, `Finite ι`. Data: $A:\mathrm{Over}(\mathrm{Spec}\,\mathbb C)$, $N$ a line bundle on $A_{\mathrm{left}}$ with $N$ a projective embedding over $A\to\mathrm{Spec}\,\mathbb C$, and $\varphi,\psi:T\to\mathrm{ComplexPoint}(A)$.

Hypotheses: $\mathrm{HasGermAt}\ Q\ (w\mapsto\varphi(w)_{\mathrm{left}})\ w_0$ and the same for $\psi$.

Conclusion: $\mathrm{HasGermAt}\ Q\ (w\mapsto(\mathrm{lift}(\varphi(w),\psi(w)))_{\mathrm{left}})\ w_0$, where lift is the pairing into the cartesian product $A\otimes A$.

Proof. Apply D22 with $W=A\otimes A$, index set of two elements, both $Z_l=A$, and $\pi=(\mathrm{fst},\mathrm{snd})$.
- Properness of $A\otimes A$ is that of the projection composed with the structure map, using properness of $A\to\mathrm{Spec}\,\mathbb C$ from `hN.isProper`.
- Projective embeddings come from $N$.
- Joint monicity is `hom_ext` for products.
- The base condition is `Over.w` of the lift.
- The two germ hypotheses are the given ones, after rewriting with `lift_fst` and `lift_snd`.

## D24. `New.instGermClassAnalyticAtComplex` (instance)

On a finite-dimensional complex space $P$, "analytic at $w_0$" is a germ class at $w_0$.

Proof. A finite family of analytic functions gives an analytic tuple (`AnalyticAt.pi`), hence a continuous one. If $g$ is analytic at $p(w_0)$ then $g\circ p$ is analytic, and analyticity transfers to $f$ along the eventual equality.

## D25. `New.IsJet.landsIn` (theorem)

If $\tau$ is a jet (D11) of $\varphi$ at $w_0$ for $\ell$, and $\varphi(w_0)$ lands in $U$, then $\tau$ lands in $U$. Proof: the first conjunct of the definition, applied to the zero section.

## D26. `New.IsJet.ofSection_eq` (theorem)

Hypotheses: $\tau$ is such a jet, $\varphi(w_0)$ lands in $U$, and $s\in\Gamma(X,U)$. Conclusion: $s(\tau)=\mathrm{inl}(s(\varphi(w_0)))+\mathrm{inr}(\ell(D_{w_0}[w\mapsto s(\varphi(w))]))$ in $\mathbb C[\varepsilon M]$. Proof: the second conjunct of the definition.

## D27. `New.IsJet.unique` (theorem)

If $\tau$ and $\tau'$ are both jets of $\varphi$ at $w_0$ for the same $\ell$, then $\tau=\tau'$.

Proof.
1. `exists_isAffineOpen_landsIn` gives an affine open $U$ in which $\varphi(w_0)$ lands.
2. By D25, both $\tau$ and $\tau'$ land in $U$.
3. By D26 they give equal values on every $s\in\Gamma(X,U)$.
4. Conclude with `point_eq_of_ofSection_eq`.

## D28. `New.IsJet.comp_hom` (theorem)

If $\tau$ is a jet of $\varphi$ at $w_0$ for $\ell$ and $p:X\to Y$, then $\tau\circ p$ is a jet at $w_0$ of $w\mapsto\varphi(w)\circ p$ for the same $\ell$.

Proof. For $U\subseteq Y$ and $s\in\Gamma(Y,U)$, apply the hypothesis to $p^{-1}U$ and the pulled-back section; the statements agree by definition.

## D29. `New.IsJet.congr` (theorem)

If $\tau$ is a jet of $\varphi$ at $w_0$ for $\ell$ and $\varphi=\psi$ eventually near $w_0$, then $\tau$ is a jet of $\psi$.

Proof. The functions $w\mapsto s(\varphi(w))$ and $w\mapsto s(\psi(w))$ agree near $w_0$. So their values and Fréchet derivatives at $w_0$ agree (`EventuallyEq.fderiv_eq`). Rewrite and apply the hypothesis.

## D30. `New.IsJet.fst_comp` (theorem)

If $\tau$ is a jet of $\varphi$ at $w_0$ for $\ell$, then $\mathrm{specMap}(\mathrm{fst}:\mathbb C[\varepsilon M]\to\mathbb C)\circ\tau=\varphi(w_0)$.

Proof. Choose an affine $U$ containing the image of $\varphi(w_0)$. Apply `point_eq_of_ofSection_eq`. Regularity of evaluation under ring maps, together with D26, gives $\mathrm{fst}(\mathrm{inl}(a)+\mathrm{inr}(m))=a$.

## D31. `New.IsJet.comp_base_eq` (theorem)

Hypotheses: $\tau$ is a jet of $\varphi$ at $w_0$ for $\ell$, and $\varphi(w)\circ s=b$ for all $w$ (with $s:X\to S$, $b:\mathrm{Spec}\,\mathbb C\to S$).

Conclusion: $\tau\circ s=\mathrm{specMap}(\mathbb C\to\mathbb C[\varepsilon M])\circ b$.

Proof.
1. The right side is a jet of the constant family $w\mapsto b$ for $\ell$. Indeed all derivatives vanish, since the values of sections at $b$ are constant, and $\mathrm{algebraMap}=\mathrm{inl}$.
2. By D28, $\tau\circ s$ is also a jet of that family.
3. D27 gives equality.

## D32. `New.HolomorphicAt.comp` (theorem)

If $\varphi$ is holomorphic at $g(v_0)$ and $g:V\to P$ is analytic at $v_0$, then $v\mapsto\varphi(g(v))$ is holomorphic at $v_0$.

Proof. Given $f$ regular on $U$ with $\varphi(g(v_0))$ in $U$, the hypothesis gives eventual landing and analyticity of $f\circ\varphi$ at $g(v_0)$. Pull the first back along the continuous $g$ and compose the second with the analytic $g$.

## D33. `New.HolomorphicAt.exists_isJet` (theorem)

Hypotheses: $\varphi$ holomorphic at $w_0$, and $\ell:(P\to_{\mathbb C}\mathbb C)\to_{\mathbb C}M$ (explicit). Conclusion: some $\tau:\mathrm{Spec}\,\mathbb C[\varepsilon M]\to X$ is a jet of $\varphi$ at $w_0$ for $\ell$.

Proof.
1. Let $x$ be the image of the closed point under $\varphi(w_0)$.
2. For an open $U\ni x$ and $s\in\Gamma(X,U)$, holomorphy gives that $\varphi(w)$ lands in $U$ near $w_0$, and that $w\mapsto s(\varphi(w))$ is analytic, hence differentiable, at $w_0$.
3. Define $j(f)=\mathrm{inl}(f(w_0))+\mathrm{inr}(\ell(D_{w_0}f))$. It depends only on the germ of $f$ at $w_0$.
4. The assignment $s\mapsto j(w\mapsto s(\varphi(w)))$ is a ring homomorphism $\Gamma(X,U)\to\mathbb C[\varepsilon M]$. Additivity uses `fderiv_fun_add`. Multiplicativity uses `fderiv_fun_mul` and the multiplication rule of the trivial extension. Unitality uses that the constant function $1$ is eventually $1$.
5. These homomorphisms form a cocone on the stalk diagram at $x$, compatible with restriction because $j$ only depends on germs. The colimit gives $\mathrm{stalk}_x\to\mathbb C[\varepsilon M]$.
6. Put $\tau=\mathrm{Spec}(\text{that map})$ followed by `fromSpecStalk`.
7. It lands in $U$ (`landsIn_fromSpecStalk`). Its value on $s$ is the image of the germ of $s$, which is $j(\dots)$ by `colimit.ι_desc_apply`.

## D34. `New.isJet_comp_iff` (theorem)

Implicit data: $\tau:\mathrm{Spec}\,\mathbb C[\varepsilon\mathbb C]\to X$, $v_0,v\in V$, $g':V\to_L P$ continuous $\mathbb C$-linear, $g:V\to P$.

Hypotheses: $g$ has Fréchet derivative $g'$ at $v_0$, and $\varphi$ is holomorphic at $g(v_0)$.

Conclusion: $\tau$ is a jet of $v\mapsto\varphi(g(v))$ at $v_0$ for evaluation at $v$ if and only if $\tau$ is a jet of $\varphi$ at $g(v_0)$ for evaluation at $g'(v)$.

Proof. Compare the two conditions for each $U,s$ and landing hypothesis. The chain rule, using differentiability of $w\mapsto s(\varphi(w))$ at $g(v_0)$ from holomorphy, gives $D_{v_0}(s\circ\varphi\circ g)=D_{g(v_0)}(s\circ\varphi)\circ g'$. Then simplify.

## D35. `New.isFirstOrderConst_iff` (theorem)

For $v\in P$: $\varphi$ is first-order constant in direction $v$ at $w_0$ iff for every open $U$ and $s\in\Gamma(X,U)$ with $\varphi(w_0)$ landing in $U$, the derivative of $w\mapsto s(\varphi(w))$ at $w_0$ applied to $v$ is $0$.

Proof. Unfold the jet condition. The constant point $\mathrm{specMap}(\mathrm{algebraMap})\circ\varphi(w_0)$ evaluates $s$ to $\mathrm{inl}(s(\varphi(w_0)))$ (regularity of evaluation, $\mathrm{algebraMap}=\mathrm{inl}$). Comparing the two components in the trivial extension reduces to vanishing of the derivative.

## D36. `New.Uniformisation.isHolomorphicImmersionAt_of_isPullback` (theorem)

Data: $u:\mathrm{Uniformisation}\,A\,V$ over $O=\mathbb C$; $p:A_{\mathrm{left}}\to X$; $s:X\to S$; $c:\mathrm{Spec}\,\mathbb C\to S$; $z\in V$.

Hypothesis: the square with sides $p$, $A\to\mathrm{Spec}\,\mathbb C$, $s$, $c$ is a pullback.

Conclusion: $w\mapsto\mathrm{atGeneric}(\mathrm{expMap})(w)\circ p$ is a holomorphic immersion at $z$.

Proof.
1. Take $(h_{hol},h_{imm})=u.\mathrm{immersive}\ z$.
2. Holomorphy of the composite is `h_hol.comp_hom p`.
3. Given $v$ with the composite first-order constant, obtain a jet $\tau$ of $\mathrm{atGeneric}\,\mathrm{expMap}$ at $z$ in direction $v$ (D33).
4. Show $\tau=\mathrm{specMap}(\mathrm{algebraMap})\circ\mathrm{atGeneric}\,\mathrm{expMap}(z)$ using the pullback property (`hom_ext`). After $p$ they agree by D28 and D27 with the constancy hypothesis. After the structure map they agree by D31.
5. So the original jet is constant, and `h_imm v` gives $v=0$.

## D37. `New.HolomorphicAt.isFirstOrderConst_of_nsmul` (theorem)

Data: $v\in P$; $\mathcal A:\mathrm{Over}\,X$ with `AddObj`; $\varphi:P\to(\mathrm{Spec}\,\mathbb C\to\mathcal A_{\mathrm{left}})$; $d,n\in\mathbb N$.

Hypotheses, in order:
- $\varphi$ is holomorphic at $w_0$;
- $\mathcal A\to X$ is smooth of relative dimension $d$;
- $n\ne0$;
- $w\mapsto\varphi(w)\circ(n\cdot\mathrm{id}_{\mathcal A})_{\mathrm{left}}$ is first-order constant at $w_0$ in direction $v$.

Conclusion: $\varphi$ is first-order constant at $w_0$ in direction $v$.

Proof.
1. Take a jet $\tau$ of $\varphi$ in direction $v$ (D33). Let $\tau_0$ be the constant jet $\mathrm{specMap}(\mathrm{algebraMap})\circ\varphi(w_0)$.
2. Composing with the structure map $\mathcal A\to X$ shows that the base jets agree. So $y=(\tau)$ and $y_0=(\tau_0)$ define morphisms from $\mathrm{Over.mk}(\tau_0\circ\mathcal A\to X)$ to $\mathcal A$.
3. The difference $y-y_0$ is infinitesimal for the square-zero extension $\mathrm{fst}:\mathbb C[\varepsilon\mathbb C]\to\mathbb C$. This is because `fst_comp` (D30) shows $\tau$ and $\tau_0$ restrict to $\varphi(w_0)$.
4. By D27 and the last hypothesis, $y$ and $y_0$ agree after composition with $n\cdot\mathrm{id}$. Hence $n(y-y_0)=0$.
5. Since $n$ is a unit in $\mathbb C$, smoothness and the lemma `IsInfinitesimal.eq_zero_of_isUnit_and_nsmul_eq_zero_of_cast_eq_zero` give $y=y_0$.
6. So $\tau=\tau_0$, and $\tau_0$ is a jet, as required.

## D38. `New.Uniformisation.hasSignature_iff` (theorem)

Data: $u$ a uniformisation of $A$ by $V$ over $\mathbb C$; a ring $O$ in `Type` with `ModuleObj O A`; $d\in\mathbb N$; a family $F:O\to(V\to_L V)$; a scheme $S$ with $\mathcal A:\mathrm{Over}\,S$ having `AddObj` and `ModuleObj O`; $s:\mathrm{Spec}\,\mathbb C\to S$; an open $U\subseteq\mathcal A_{\mathrm{left}}$; $z:\mathrm{Fin}\,d\to\Gamma(\mathcal A_{\mathrm{left}},U)$; $m:O\to M_d(\mathbb C)$; $p:(\mathrm{Over.map}\,s)(A)\to\mathcal A$; a ring map $\rho:O\to\mathbb C$; $b,c\in O$.

Hypotheses, in order:
- $\mathrm{expMap}(F_a(w))=a\cdot\mathrm{expMap}(w)$ for all $a\in O$, $w\in V$;
- $(U,z,m)$ is a Lie chart for $\mathcal A$ over $s$;
- $p$ is a group base change;
- $\dim_{\mathbb C}V=d$.

Conclusion: `HasSignature ρ b c m` holds iff there exist $Y\in V$, $Y\ne0$, with $F_a(Y)=\rho(a)Y$ for all $a$, and a $\mathbb C$-linear functional $\xi:V\to\mathbb C$ with $F_b(w)-\rho(c)w=\xi(w)Y$ for all $w$.

Proof outline.
1. From `u.immersive 0`, $\mathrm{atGeneric}\,\mathrm{expMap}$ is holomorphic at $0$. For each $v$ choose a jet $\tau_0(v)$ in direction $v$. Using D31 it lies over $\mathrm{Spec}\,\mathbb C[\varepsilon\mathbb C]$, giving a morphism $\tau(v)$ into $A$.
2. Using `pullSection_comp` and the Lie chart, $\mathrm{pointEquiv}(\tau(v))$ is infinitesimal for the square-zero extension $\mathrm{fst}$.
3. Define $D_0:V\to_{\mathbb C}\mathbb C^d$ with components the derivatives at $0$ of $w\mapsto z_j(\mathrm{atGeneric}\,\mathrm{expMap}(w)\circ p_{\mathrm{left}})$.
4. The tangent coordinates of $\mathrm{pointEquiv}(\tau(v))$ equal $\mathrm{inr}\circ D_0(v)$.
5. $D_0$ is injective.
   - D36 gives that the composite with $p$ has no nonzero first-order-constant direction.
   - If $D_0v=0$, the tangent coordinates vanish. By `eq_zero_of_tangentCoords_eq_zero` for the étale chart, $\mathrm{pointEquiv}(\tau(v))=0$.
   - So the composed jet is constant, and $v=0$.
6. With $\dim V=d$, $D_0$ gives a linear equivalence $D:V\simeq\mathbb C^d$.
7. $\tau(F_a v)=a\cdot\tau(v)$, using `isJet_comp_iff` (D34), the hypothesis on `expMap`, and uniqueness of jets (D27).
8. $D(F_av)=m(a)\,D(v)$, from the scalar-action clause of the Lie chart applied to tangent coordinates.
9. Transport the signature condition across $D$ using reindexing of sums, together with the standard identities for outer products and matrix–vector products. $Y$ corresponds to $D^{-1}X$, and $\xi$ to the transported covector.

## D39. `New.Uniformisation.linear_ext` (theorem)

For a uniformisation $u$ and continuous $\mathbb C$-linear $F,G:V'\to V$ with $\mathrm{expMap}(F z)=\mathrm{expMap}(G z)$ for all $z$: $F=G$.

Proof.
1. $(F-G)z\in$ lattice for each $z$, by `eq_zero_iff`.
2. The lattice is totally disconnected and the map $V'\to$ lattice is continuous, so it is constant (`TotallyDisconnectedSpace.eq_of_continuous`, using that $V'$ is connected).
3. Its value at $0$ is $0$. Hence $F-G=0$.

## D40. `New.relIndex_comap_eq_det_mul_conj_det` (theorem)

Data: $L\subseteq V$ a full-rank lattice, and $F:V\to_{\mathbb C}V$.

Hypotheses: $F(L)\subseteq L$ and $F$ is injective.

Conclusion, in $\mathbb C$: the index $[F^{-1}(L):L]$ of $L$ in $F^{-1}(L)$ (written `L.toAddSubgroup.relIndex (L.toAddSubgroup.comap F)`) equals $\det F\cdot\overline{\det F}$.

Proof.
1. Take a $\mathbb Z$-basis $b$ of $L$ (`finBasis`).
2. $\Phi$ is $F$ viewed as a $\mathbb Z$-linear automorphism of $V$ (`LinearEquiv.ofInjectiveEndo`).
3. $b'$ is the basis of $F^{-1}(L)=\mathrm{comap}\,\Phi\,L$ obtained by transporting $b$ along the inverse of $\Phi:F^{-1}(L)\xrightarrow{\sim}L$.
4. The integer matrix $M$ expresses the basis $b$ of $L$ in terms of $b'$. By `relIndex_eq_natAbs_det`, the index $[F^{-1}(L):L]$ is $|\det M|$.
5. Over $\mathbb R$, with $b_{\mathbb R}$ the real basis of $V$ from $b$, the cast of $M$ is the matrix of $F$ as an $\mathbb R$-linear map (since $M$ is equally the matrix of $F(b)$ in the basis $b$).
6. `det_restrictScalars` and `Algebra.norm_complex_apply` give $\det M=|\det F|^2$.
7. Conclude with `mul_conj` and `abs_of_nonneg`.

## D41. `New.Uniformisation.card_torsion` (theorem)

For a uniformisation $u$ of $A$ by $V$ over a `ValuativeArc` $O$, and $m\ne0$: the cardinality of the set of sections $y$ with $m\cdot y=0$ equals $m^{2\dim_{\mathbb C}V}$.

Proof.
1. Let $F=m\cdot\mathrm{id}_V$, so $F z=m z$.
2. The kernel of `expMap` is the lattice (`eq_zero_iff`).
3. The preimage under `expMap` of the $m$-torsion subgroup is $F^{-1}(\text{lattice})$.
4. By surjectivity of `expMap`, the torsion subgroup has cardinality $[F^{-1}(\text{lattice}):\text{lattice}]$, i.e. `relIndex u.lattice.toAddSubgroup (u.lattice.toAddSubgroup.comap F)` (`relIndex_ker`, `map_comap_eq_self_of_surjective`).
5. By D40, this index is $\det F\cdot\overline{\det F}$, with $\det F=m^{\dim V}$ over $\mathbb C$. So the index is $m^{2\dim V}$.
6. Injectivity of the cast of natural numbers into $\mathbb C$ finishes.

## D42. `New.Uniformisation.atGeneric_add` (theorem)

For $u$ a uniformisation of $X$ by $V$ and $a,z\in V$: $\mathrm{atGeneric}\,\mathrm{expMap}(z+a)=\mathrm{atGeneric}\,\mathrm{expMap}(z)\circ(\mathrm{translation}(\mathrm{expMap}\,a))_{\mathrm{left}}$.

Proof. Simplify using `Over.comp_left`, the definition of `atGeneric`, and `comp_add`, together with additivity of `expMap`.

## D43. `New.atGeneric_add_of_map_eq_zero` (theorem)

For an additive $s:V\to\mathrm{Sections}(X)$, $l\in V$ with $s(l)=0$, and $z\in V$: $\mathrm{atGeneric}\,s(z+l)=\mathrm{atGeneric}\,s(z)$. Proof: $s(z+l)=s(z)+0$.

## D44. `New.Uniformisation.atGeneric_add_of_mem` (theorem)

For $l$ in the lattice of $u$ and $z\in V$: $\mathrm{atGeneric}\,\mathrm{expMap}(z+l)=\mathrm{atGeneric}\,\mathrm{expMap}(z)$. Proof: D43 with $\mathrm{expMap}(l)=0$ from `eq_zero_iff`.

## D45. `New.Uniformisation.holomorphicAt` (theorem)

For $z\in V$, $\mathrm{atGeneric}\,\mathrm{expMap}$ is holomorphic at $z$. Proof: the first component of `u.immersive z`.

## D46. `New.HasThetaCoords.pull` (theorem)

Hypothesis: $h:\mathrm{HasThetaCoords}\ L\ e\ N\ B\ \chi\ \theta$. Implicit data: a scheme $S'$, a lattice $L'\subseteq V'$, $e':V'\to(\mathrm{Spec}\,\mathbb C\to S')$, and $f:S'\to S$. Explicit: a continuous $\mathbb C$-linear $F:V'\to V$.

Further hypotheses: $e(Fz)=e'(z)\circ f$ for all $z$, and $F(L')\subseteq L$.

Conclusion: $\mathrm{HasThetaCoords}\ L'\ e'\ (N\text{ pulled back along }f)\ (B\text{ pulled back along }F)\ (\chi\circ F)\ (\theta\circ F)$.

Proof, field by field.
- Linear system: `IsLinearSystem.pull`.
- Appell–Humbert: each axiom (symmetry of the real part, norm one, semicharacter) is the corresponding axiom for $h$ at the points $Fv,Fw,Fl,Fm$, using `riemannForm_def` for the Riemann form of the pulled-back form.
- Theta space: differentiability of $\theta(\cdot,i)\circ F$ since $F$ is $\mathbb C$-linear; automorphy by the automorphy of $\theta(\cdot,i)$ at $Fl$ and $Fz$.
- Field coordinates: rewrite $e(Fz)$ as $e'(z)\circ f$ and use `h.hasFieldCoords (F z)`, via `IsHomogeneousCoords.pull_iff`.

## D47. `New.HasThetaCoords.pow` (theorem)

For $h:\mathrm{HasThetaCoords}\ L\ e\ N\ B\ \chi\ \theta$ and $m\in\mathbb N$: $\mathrm{HasThetaCoords}\ L\ e\ (N^{\otimes m})\ (mB)\ (\chi^m)\ \big(z,(i_a)_{a<m}\mapsto\prod_{a<m}\theta(z,i_a)\big)$.

Proof.
- Linear system: `IsLinearSystem.pi`, since the power is the product of $m$ copies, plus `h.isLinearSystem`.
- Appell–Humbert: `h.isAppellHumbert.nsmul m`.
- Theta space: differentiability of finite products; automorphy by taking the product of the individual automorphy relations, simplified using `prod_mul_distrib`, `exp_nsmul` and `mul_pow`.
- Field coordinates: from `landsIn_iInf`, `prod_eq_zero_iff`, the per-factor field coordinates, and `prod_mul_distrib`.

## D48. `New.HasThetaCoords.pull_translate` (theorem)

Hypothesis: $h:\mathrm{HasThetaCoords}\ L\ e\ N\ B\ \chi\ \theta$. Implicit data: $f:S\to S$ and $a\in V$ with $e(z+a)=e(z)\circ f$ for all $z$.

Conclusion: $\mathrm{HasThetaCoords}\ L\ e\ (N\text{ pulled back along }f)\ B\ \big(l\mapsto\chi(l)\cdot\mathrm{riemannPhase}_B(l,a)\big)\ \big(z,i\mapsto(\mathrm{thetaShift}_B\,a\ \theta(\cdot,i))(z)\big)$.

Proof.
- Linear system: `IsLinearSystem.pull`.
- Appell–Humbert: `h.isAppellHumbert.mul_riemannPhase a`.
- Theta space: `thetaShift_mem` applied to each $\theta(\cdot,i)$.
- Field coordinates: the shifted vector at $z$ is $\exp(-(B(a,z)+B(a,a)/2))\cdot\theta(z+a)$. Rewrite $e(z)\circ f=e(z+a)$, and apply `IsHomogeneousCoords.smul` with the nonzero (hence unit) exponential.

## D49. `New.HasThetaCoords.mul` (theorem)

For $h:\mathrm{HasThetaCoords}\ L\ e\ N\ B\ \chi\ \theta$ and $h':\mathrm{HasThetaCoords}\ L\ e\ M\ B'\ \chi'\ \theta'$: $\mathrm{HasThetaCoords}\ L\ e\ (N\otimes M)\ (B+B')\ (\chi\chi')\ \big(z,(i,a)\mapsto\theta(z,i)\theta'(z,a)\big)$.

Proof, field by field.
- Linear system: `IsLinearSystem.mul`.
- Appell–Humbert: `IsAppellHumbert.add`.
- Theta space: `thetaSpace.mul`.
- Field coordinates: `IsHomogeneousCoords.mul`.

## D50. `New.HasThetaCoords.exists_theta_of_isSection` (theorem)

Hypotheses, in order:
- $h:\mathrm{HasThetaCoords}\ L\ e\ N\ B\ \chi\ \theta$ and $h':\mathrm{HasThetaCoords}\ L\ e\ M\ B'\ \chi'\ \theta'$;
- $w:\iota\times\kappa\to\mathrm{PointFn}(S)$ is a section of $N\otimes M^{-1}$;
- $e$ is holomorphic at every $z\in V$;
- $w_q(e(z+l))=w_q(e(z))$ for all $l\in L$, $z\in V$, $q\in\iota\times\kappa$ (values taken over $\mathbb C$).

Conclusion: there is $G$ in the theta space of type $(B-B',\ \chi\chi'^{-1})$ such that for all $i,a,z$ with $\theta(z,i)\ne0$ and $\theta'(z,a)\ne0$: $w_{(i,a)}(e(z))=G(z)\,\theta'(z,a)/\theta(z,i)$.

Proof.
1. By the field-coordinate criterion for landing in an open, $e(z)$ lies in the $(i,a)$-chart of $N\otimes M^{-1}$ iff $\theta(z,i)\neq0$ and $\theta'(z,a)\ne0$.
2. For each $z$ choose $p(z)$ with $e(z)$ in the $p(z)$-chart (`exists_landsIn`). Define $G(z)=w_{p(z)}(e(z))\,\theta(z,p(z)_1)/\theta'(z,p(z)_2)$.
3. For any chart index $q$ containing $e(z)$, $G(z)=w_q(e(z))\theta(z,q_1)/\theta'(z,q_2)$. This uses the cocycle relation of the section $w$ and the transition formulas $g_{jk}=v_k/v_j$ of homogeneous coordinates for $\theta$ and $\theta'$.
4. $G$ is differentiable at $z$. Near $z$ it coincides with the expression for the fixed index $p(z)$. That expression is holomorphic: the factor $w_{p(z)}\circ e$ is analytic (holomorphy of $e$ and regularity of $w$), $\theta$ is entire, and $\theta'(\cdot,p(z)_2)$ is nonzero at $z$.
5. Automorphy. Shifting by $l\in L$ multiplies $\theta$ and $\theta'$ by their theta factors. The chart $p(z+l)$ also contains $e(z)$, by the shifted nonvanishing and $w_q(e(z+l))=w_q(e(z))$. Also $\exp((B-B')(l,z)+(B-B')(l,l)/2)=\exp(B\text{-part})/\exp(B'\text{-part})$. Finite algebra gives the required quasi-periodicity of $G$.
6. The final identity is step 3 at the index $(i,a)$.

## D51. `New.HasThetaCoords.riemannForm_eq_of_isFrame` (theorem)

Hypotheses, in order:
- $h$ and $h'$ as in D50;
- $L$ is a full-rank lattice;
- $w$ is a frame (nowhere-vanishing section) of $N\otimes M^{-1}$;
- $e$ is holomorphic at every point;
- $e(z+l)=e(z)$ for all $l\in L$, $z\in V$.

Conclusion: all three of the following hold.
1. The Riemann forms of $B$ and $B'$ coincide.
2. $\chi(l)=\chi'(l)$ for all $l\in L$.
3. There is $c\in\mathbb C$ such that for all $i,a,z$ with $\theta(z,i)\ne0$ and $\theta'(z,a)\ne0$: $w_{(i,a)}(e(z))=c\,\exp\big((B(z,z)-B'(z,z))/2\big)\,\theta'(z,a)/\theta(z,i)$.

Proof.
1. A frame is a section, so D50 applies (its periodicity hypothesis follows from the one on $e$). It yields $G$ in the theta space of type $(B-B',\ \chi\chi'^{-1})$ with the quotient formula.
2. $G$ has no zeros. At any $z$ pick a chart index (`exists_landsIn`). Then $w_{(i,a)}(e(z))$ is a unit, hence nonzero, and equals $G(z)\theta'(z,a)/\theta(z,i)$.
3. $(B-B',\chi\chi'^{-1})$ is Appell–Humbert data (`IsAppellHumbert.add`, `.neg`).
4. `IsAppellHumbert.eq_exp_of_ne_zero` applied to $G$ gives: the Riemann form of $B-B'$ vanishes, $\chi\chi'^{-1}=1$ on $L$, and $G(z)=\exp\big((B-B')(z,z)/2\big)G(0)$.
5. Statement 1 follows from additivity of the Riemann form (`add_neg_eq_zero`). Statement 2 follows from $\chi(l)/\chi'(l)=1$.
6. Statement 3 follows with $c=G(0)$, by substituting the exponential formula for $G$ into the identity from D50.
