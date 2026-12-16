---
module: "src/Lib/Cohomology/ProjectiveLine/ConstantLineFormula.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "504395ff625ae1f7511590c742087d7f8a2ab25cb48213cb86104f4c75970ea1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 15, "undecided": 5, "verified": 3, "wrong": 7}
---

# Setting

- The module is a `noncomputable section` in namespace `New.Variety`. It opens `CategoryTheory`, `MonoidalCategory`, `ObjectProperty`, `CommAlgCat`, `TotalH`, `Period`, `Ideal` and `Finsupp`. It also turns off an elaboration option, which has no mathematical content.
- Ambient variables:
  - A category `C`. Every use forces `C : Type 1` with morphisms in `Type`, since `AbFunctor C` and `TestOver A` require this.
  - `ℓ : ℕ`.
  - `A : Type`, a commutative ring. It lies in `Type`, not in an arbitrary universe.
  - A functor `g : C ⥤ TestOver A`.
- The first block of declarations (D1–D6) lies in a section with the assumption `[InvertsPrime A ℓ]`. This says that `A` is a local, absolutely integrally closed domain, that `ℓ` is prime, and that `ℓ` is a unit in `A`.
- A second section takes `A` explicit and a field `k : Type` with `[IsAlgClosed k]` and `[Algebra A k]`. It contains D7–D9 (D7 does not use `IsAlgClosed k`, so Lean omits it there; D8 and D9 include it).
- A third section takes `A` explicit with `[IsAbsIntegrallyClosedLocal A]` and `[PreValuationRing A]`. It contains D10 and D11.
- D12–D15 carry their own binders.
- Notation I use in this account:
  - $H^n(N,F)$ is $\mathrm{Ext}^n(N,F)$ in the functor category `AbFunctor C`.
  - For $\alpha:N'\to N$, $\alpha^*:H^n(N,F)\to H^n(N',F)$ is precomposition (`H.map`).
  - $\mathrm{Tot}(N,F)=\bigoplus_n H^n(N,F)$ is the total Ext group (`TotalH`).
  - $[x]$ is the image of a class $x\in H^n$ in the summand of degree $n$ (`toTotalH`).
  - $u\cdot v$ is the biadditive Yoneda product on total Ext (`TotalH.comp`).
  - $\alpha^*$ on total Ext (`pullbackAlong`) is $y\mapsto[\alpha]\cdot y$, where $[\alpha]$ is `homClass`.
  - $\Phi_*$ is the map on total Ext induced by an exact functor $\Phi$ (`TotalH.map`).
  - `mapThenComp Φ u` sends $x$ to $\Phi_*(x)\cdot u$.
  - For $\varphi:D'\to D$, $\varphi^\sharp$ is restriction of functors along $\varphi$ (`restrictAlong φ`).
  - $\mathrm{Pt}$ is the one-point functor `onePointFunctor`.
  - $X_A$ is the functor $\mathrm{ringOf}(\mathrm{id})\,⋙\,\mathrm{projLine}$ on `TestOver A`, the projective line on tests.
  - $\pi_A$ is `testOfPoint A projLine`, the projection from the category of elements of $X_A$ to `TestOver A`.
  - $\Theta.\mathrm{cupClass}$ is the class `etaAt` at the tautological point, in degree 2, on the elements category of $\mathrm{projLineAlong}\,g$. It is the "multiplication by η" class.
  - $\Theta.\mathrm{lineBasis}$ is the pair of classes $(1,\eta)$ indexed by `Bool`, of degrees 0 and 2.
  - `IsLerayHirschBasis θ S` says that the Leray–Hirsch map of the family θ at S is bijective.
- Some lemmas (D5, D12, D14) are preceded by `seal` commands. These only block unfolding and do not change the statements.

## D1. `New.Variety.isLerayHirschBasis_lineBasis_of_basis` (theorem)

**Hypotheses, in order.**
- A theory `Θ : Theory g`.
- An index type `I`.
- `S : AbFunctor C` with `HasFlatValues S`.
- Degrees `d : I → ℕ`.
- For each `i : I`, a class $\theta_i\in H^{d_i}$ with source the restriction of $\Theta.\mathrm{functor}$ to the elements category of $\mathrm{projLineAlong}\,g$, and target $\Theta.\mathrm{onElements}.\mathrm{functor}$.
- A specific index `i : I`.
- `hθ_eta`: $[\theta_i]=[\Theta.\mathrm{cupClass}]$.
- `h_base`: θ is a Leray–Hirsch basis for `S`.
- `h_line`: θ is a Leray–Hirsch basis for $S\otimes\mathbb Z[\mathrm{projLineAlong}\,g]$, where $\otimes$ is the pointwise tensor `abTensor`.

**Conclusion.** `Θ.lineBasis` is a Leray–Hirsch basis for `S`.

**Proof.** Work classically and apply `isLerayHirschBasis_lineBasis_of_injective` to Θ. Two hypotheses must be supplied. Write $\tilde\eta=[\mathrm{etaClass}\,g]$.

1. *Multiplication by η is injective.* Suppose $\Theta.\mathrm{mulClass}(\tilde\eta)(v)=\Theta.\mathrm{mulClass}(\tilde\eta)(w)$.
   - Use `lerayHirsch_single`, then `hθ_eta`, then `sliceEquiv_mulClass` read backwards. This turns the Leray–Hirsch images of the single-supported families at $i$ with entries $v$ and $w$ into the two sides of the assumption. Hence they are equal.
   - Injectivity of the Leray–Hirsch map (from `h_base`) gives equality of the families.
   - `single_injective` gives $v=w$.
2. *Image condition.* Let $x$ satisfy the stated compatibility with `sliceEquiv` and the cup class.
   - Surjectivity from `h_base` gives a family $w$ whose Leray–Hirsch image is `sliceEquiv x`.
   - Apply `lerayHirsch_naturality`, with intertwining supplied by `mulClass_naturality`, to $w$ and the map $\Theta.\mathrm{mulClass}(\tilde\eta)$. Then use `lerayHirsch_single`, `map_restrictAlong_etaClass`, the equation for $w$, and `hθ_eta`. The result is that the Leray–Hirsch images of $\Theta.\mathrm{mulClass}(\tilde\eta)\circ w$ and of the single family $i\mapsto x$ agree.
   - Injectivity from `h_line` gives that the coordinatewise image of $w$ under $\Theta.\mathrm{mulClass}(\tilde\eta)$ is the single family at $i$ with value $x$.
   - Evaluating at $i$ gives $\Theta.\mathrm{mulClass}(\tilde\eta)(w_i)=x$, so $x$ is in the range.

## D2. `New.Variety.etaOneClass` (def)

**Input.** A test `c : TestOver A`, explicit. It uses `[InvertsPrime A ℓ]`.

**Value.** A class in degree 2, in $H^2(\mathbb Z[\mathrm{Hom}(c,\pi_A-)],\ \mathrm{locConstAlong}\,\pi_A)$, where the coefficient is locally constant $\mathbb Z/\ell$-valued functions on spectra. It is built in two steps.

1. Take $\Theta.\mathrm{cupClass}$ for $\Theta=$ `Theory.locallyConstant`, the theory on `TestOver A` with locally constant coefficients. Pull it back along `oneLocConst`, the map $\mathbb Z[\mathrm{Pt}]\to\mathrm{locConstAlong}$ sending the generator to the constant function 1. This gives a degree-2 class with source $\mathbb Z[\mathrm{Pt}]$.
2. Pull that class back along $\mathbb Z[\mathrm{Hom}(c,\pi_A-)]\to\mathbb Z[\mathrm{Pt}]$, the map induced by the unique map to the terminal functor.

## D3. `New.Variety.map_etaOneClass` (theorem)

**Statement.** For tests `c d : TestOver A` and a morphism `φ : c ⟶ d`, pull back `etaOneClass c` in degree 2 along the map $\mathbb Z[\mathrm{Hom}(d,\pi_A-)]\to\mathbb Z[\mathrm{Hom}(c,\pi_A-)]$ induced by precomposition with φ. The result is `etaOneClass d`.

**Proof.** This is `H.map_map`: two successive pullbacks are the pullback along the composite. The composite of the map induced by φ with the map to the terminal functor is the map to the terminal functor.

## D4. `New.Variety.comp_restrict_pull_map` (theorem)

**Data.**
- Categories `D, D' : Type 1` and a functor `φ : D' ⥤ D`.
- Objects `N, N₁, F ∈ AbFunctor D` and `N', K ∈ AbFunctor D'`.
- A morphism $\alpha:N'\to\varphi^\sharp N$.
- A morphism $f:N\to N_1$.
- A degree `n`.
- A class $x\in H^n(N_1,F)$.
- A total class $T\in\mathrm{Tot}(\varphi^\sharp F,K)$.

**Statement.** Let $y=f^*x\in H^n(N,F)$. Let $\mathrm{pull}_\alpha(y)\in H^n(N',\varphi^\sharp F)$ be the class obtained from $y$ by restricting along φ and then precomposing with α. This is the comparison pull for the restriction comparison. Then
$$[\mathrm{pull}_\alpha(y)]\cdot T=(\alpha\circ\varphi^\sharp f)^*\bigl(\varphi^\sharp_*[x]\cdot T\bigr).$$

**Proof.** Three auxiliary identities are proved.
- (a) Restricting $f^*x$ along φ gives $(\varphi^\sharp f)^*$ of the restriction of $x$. This unfolds the pullback as a Yoneda product with the degree-0 class of $f$, and uses functoriality of restriction on products and on degree-0 classes.
- (b) $\mathrm{pull}_\alpha(f^*x)$ equals $(\alpha\circ\varphi^\sharp f)^*$ of the restriction of $x$. This uses compositionality of pullback, (a), and the fact that composing with the identity degree-0 class does nothing.
- (c) The total class of that pullback is $(\alpha\circ\varphi^\sharp f)^*$ applied to $\varphi^\sharp_*[x]$. This uses the formulas for how $\Phi_*$ and pullback act on homogeneous classes.

Finally, rewrite with (b) and (c) and use associativity of the Yoneda product.

## D5. `New.Variety.comp_pull_etaOneClass_eq_pullbackAlong_oneLocConst` (theorem)

**Data.**
- A torsion coefficient `M : TorsionCoeff g`.
- A test `c : TestOver A`.
- A natural map `u : Pt ⟶ g ⋙ reprBy c`.
- A total class $T$ from the pullback to the elements category of $g\gg X_A$ of the locally constant coefficient, to $M.\mathrm{onElements}.\mathrm{functor}$. The pullback is taken along `Functor.Elements.precomp g X_A`.

**Statement.** Pull `etaOneClass c` back to the elements category of $g\gg X_A$ in degree 2. This uses the restriction comparison along `precomp g X_A` and the map induced on $\mathbb Z[\ ]$ by the restriction of $u$ along the elements projection. Multiply the total class of the result by $T$. The product equals the pullback of $[T]\cdot[M.\mathrm{cupClass}]$ along `oneLocConst`, taken for the functor $\mathrm{elementsProj}\,⋙\,g$.

**Proof.**
- Let $f$ be the composite of the map to the terminal functor with `oneLocConst`. Then `etaOneClass c` is $f^*(\Theta.\mathrm{cupClass})$, by compositionality of pullback.
- (i) The composite of the induced map of $u$ with the restriction of $f$ is `oneLocConst` for the elements category. This holds by extensionality on generators, because the identity holds on points.
- (ii) Applying `mapThenComp` along the restriction `precomp g X_A` to $T$ and then to $\Theta.\mathrm{cupClass}$ gives $T\cdot[M.\mathrm{cupClass}]$. This is `etaAt_naturality` for `Theory.locallyConstant.onElements`, `M.onElements` and $T$.

Rewrite with the formula for `etaOneClass`, apply D4 with $\varphi=$ `precomp g X_A`, then (ii) and (i).

## D6. `New.Variety.etaOneClass_eq_zero_of_hasUniversalPoints` (theorem)

**Hypotheses, in order.**
- `c : TestOver A` and `u : Pt ⟶ g ⋙ reprBy c`.
- `hu`: the restriction comparison along `g` for the locally constant functor has universal points `u`.
- `h_torsion`: `ℓ • x = 0` for every `x` in each value of `locConstAlong g`.
- `h_descent`: `locConstAlong g` has Zariski descent for the rings `ringOf g`.
- `h_zero`: the pullback along `oneLocConst` of the class of the cup class of the torsion coefficient $(\mathrm{locConstAlong}\,g,h_{\text{torsion}},h_{\text{descent}})$ is $0$.

**Conclusion.** `etaOneClass c = 0`.

**Proof.**
- Let `M` be that torsion coefficient. Let `P` be the pull along `precomp g X_A` in degree 2, for the map induced by $u$.
- Compute $[P(\mathrm{etaOneClass}\,c)]$:
  - write it as its product with the identity class (`comp_id`);
  - apply D5 with $T=[\mathrm{id}]$;
  - use `pullbackAlong_id`;
  - use `h_zero`.
  The result is $0$.
- Since `DirectSum.of` is injective in degree 2, $P(\mathrm{etaOneClass}\,c)=0$.
- `hu.on_elements.isBijective 2` shows $P$ is bijective, hence injective. So `etaOneClass c = 0`.

## D7. `New.Variety.TestOver.restrictScalars` (def)

**Parameters.** `A` explicit, `k : Type` explicit, a field with `[Algebra A k]` (`IsAlgClosed k` is omitted).

**Value.** A functor `TestOver k ⥤ TestOver A`. A test over $k$ is sent to the same ring regarded as an $A$-algebra through $A\to k\to B$ (`restrictAlg`). Morphisms are unchanged. The test property is inherited.

## D8. `New.Variety.TestOver.structurePt` (def)

**Parameters.** `A`, `k` as in D7, together with `[IsAlgClosed k]`.

**Value.** A natural transformation $\mathrm{Pt}\Rightarrow \mathrm{restrictScalars}\,A\,k\,⋙\,\mathrm{reprBy}(k)$. Here $k$ is regarded as a test over $A$ via `isTest_of_preValuationRing`. It is `sectionMap` of the section sending $B\in$ `TestOver k` to its structure map $k\to B$, viewed as an $A$-algebra map. Compatibility with morphisms holds because maps of tests over $k$ commute with structure maps.

## D9. `New.Variety.hasUniversalPoints_structurePt` (theorem)

**Hypotheses.** `A`, `k` as in D8 (including `[IsAlgClosed k]`), with `ℓ` implicit and `[InvertsPrime A ℓ]`.

**Conclusion.** The restriction comparison along `TestOver.restrictScalars A k`, for the locally constant coefficient of the theory `locallyConstant`, has universal points `TestOver.structurePt A k`.

**Proof.** Given $B$ over $A$ and a point $y$, which is an $A$-algebra map $\varphi:k\to B$:
- Give $B$ the $k$-algebra structure via φ, producing $B'$ over $k$.
- Let $s:B\to\mathrm{restrictScalars}(B')$ be the identity on rings. It is $A$-linear since φ is.
- The triple $(B',\text{the point},s)$ is the universal point.

The required properties are checked as follows.
- The compatibility with $y$ holds by definition.
- Let $f:B\to D$ be compatible with φ. Then $f$ is $k$-linear, so it defines a map $B'\to D$ over $k$. Uniqueness holds by extensionality.
- The coefficient map is the locally-constant coefficient applied to an identity morphism. It is bijective because identities are isomorphisms.

## D10. `New.Variety.TestOver.ofSelf` (abbrev)

**Parameters.** `A` explicit, with `[IsAbsIntegrallyClosedLocal A]` and `[PreValuationRing A]`.

**Value.** The test over $A$ whose underlying $A$-algebra is $A$ itself. The test property is `isTest_of_preValuationRing`.

## D11. `New.Variety.pointMap_ofSelf_bijective` (theorem)

**Hypotheses.** `A` implicit, with the instances of D10.

**Statement.** For every `D : TestOver A`, the Yoneda map is bijective. It goes from $\mathrm{Hom}(\mathrm{ofSelf}\,A,D)$ to the one-point set, and is the map attached to the unique point of $\mathrm{Pt}$.

**Proof.**
- Injective: two $A$-algebra maps from $A$ to $D$ coincide, so the Hom-set is a subsingleton.
- Surjective: the structure map $A\to D$ is a preimage of the point.

## D12. `New.Variety.lerayHirsch_lineBasis_single_false_eq_zero_of_etaOneClass_eq_zero` (theorem)

**Hypotheses, in order.**
- A category `C`, `ℓ`, and `A : Type` explicit, a commutative ring.
- `g : C ⥤ TestOver A`, with `[InvertsPrime A ℓ]` and `[PreValuationRing A]`.
- `hg`: for every `d` and every nonzero `a ∈ A`, the image of $a$ in $g(d)$ is a unit.
- `M : TorsionCoeff g`.
- `h_generic`: `etaOneClass` of the residue-field test of `ofSelf A` at the zero prime is $0$.
- A total class $y\in\mathrm{Tot}(\mathbb Z[\mathrm{Pt}],M.\mathrm{functor})$.

**Conclusion.** The Leray–Hirsch map of `M.lineBasis` at $\mathbb Z[\mathrm{Pt}]$ sends the family with the single entry $y$ at index `false` to $0$.

**Proof.**
- Let $K$ be that residue-field test. For each $d$, `hg` lets one lift the structure map to a map $K\to g(d)$, using the universal property of the residue field. These maps are compatible with all $g(f)$.
- They form a natural map $u:\mathrm{Pt}\to g\,⋙\,\mathrm{reprBy}\,K$.
- By `pullbackAlong_oneLocConst_surjective`, write $y$ as the pullback along `oneLocConst` of some $T$.
- Rewrite `lerayHirsch_single`, then `map_comp_assoc` and `map_homClass`. The expression becomes the right side of D5 for $u$.
- By D5 it equals a product whose first factor involves `etaOneClass K`. This vanishes by `h_generic`, and a simplification finishes.

## D13. `New.Variety.etaOneClass_residueTest_bot_eq_zero` (theorem)

**Hypotheses.** `ℓ`, `A` implicit, `[InvertsPrime A ℓ]`, `[PreValuationRing A]`, a test `k : TestOver A` whose ring is a field, and `h_eta_k : etaOneClass k = 0`.

**Conclusion.** `etaOneClass` of the residue-field test of `ofSelf A` at the zero prime is $0$.

**Proof.**
- Give $k$ its field structure.
- Let $Q$ be the prime of $A$ that is the preimage of $0$ under $A\to k$.
- The residue field of $A$ at $Q$ maps to $k$, by the universal property of the residue field. Both are fields.
- By `IsDetectedAtPoints.isCohomEquiv_of_isField` for the projective line, pullback along the corresponding map of representables is bijective in degree 2, hence injective. By D3 it sends `etaOneClass` of the residue test at $Q$ to `etaOneClass k`, which is $0$. So `etaOneClass` at $Q$ vanishes.
- The set of primes $P$ at which `etaOneClass` of the residue test vanishes is open. This is `isOpen_setOf_map_eq_zero` for `ofSelf A` in degree 2, after rewriting with D3.
- The zero prime specializes to $Q$, since $0\subseteq Q$. An open set containing $Q$ therefore contains the zero prime.

## D14. `New.Variety.hasLineFormula_of_lerayHirsch_ne_zero` (theorem)

**Hypotheses.** As in D12 (explicit `A`, `ℓ`, `g`, `hg`, `M`), except that `h_generic` and `y` are replaced by `h_ne`. This says it is not the case that, for all total classes $y$ of $\mathbb Z[\mathrm{Pt}]$ with values in $M.\mathrm{functor}$, the Leray–Hirsch map of `M.lineBasis` kills the single family at `false` with entry $y$.

**Conclusion.** The theory `Theory.locallyConstant` on tests over $A$ has the line formula.

**Proof.** Work classically.

1. *Reduction to fields.* By `isLerayHirschBasis_of_reprBy`, it suffices to treat the representable $\mathbb Z[\mathrm{reprBy}\,c]$. By `isLerayHirschBasis_of_forall_isField` and `isDetectedAtPoints_projLine`, this reduces further to $\mathbb Z[\mathrm{reprBy}\,k]$ for each test $k$ whose ring is a field.
2. *Setup at a field.* Such a $k$ is algebraically closed, by `IsTest.isAlgClosed`. It satisfies `InvertsPrime k ℓ`, because the image of the unit $\ell$ is a unit. Let Θ be the locally constant theory viewed along `restrictScalars A k`.
3. *Reduction to the point.* By `HasLineFormula.bijective_iff_of_hasUniversalPoints` and D9, it suffices to show that the line basis of Θ is a Leray–Hirsch basis for $\mathbb Z[\mathrm{Pt}]$ on `TestOver k`.
4. *A basis on representables.* The ideal family of the maximal ideal of $k$ is $0$ at every object. Apply `exists_isLerayHirschBasis_of_isCohomDense` to the locally constant torsion coefficient on the elements category, `isDetectedAtPoints_projLine`, density from `IsCohomDense.of_top_le`, and the class $(2,\Theta.\mathrm{cupClass})$.
   - This gives a set $b$ of homogeneous classes.
   - If the pullback of $[\Theta.\mathrm{cupClass}]$ along `oneLocConst` is nonzero, then $(2,\Theta.\mathrm{cupClass})\in b$.
   - The family $i\mapsto i.\mathrm{snd}$ is a Leray–Hirsch basis for every representable.
5. *The point.* By `isClosedClass_isLerayHirschBasis.freeAb_of_bijective` and D11 (for $k$ over itself), the basis property holds for $\mathbb Z[\mathrm{Pt}]$.
6. *Powers of the line.*
   - From `isAffinelyCovered_projLinePow.devissage_bijective`, `lerayHirsch.devissage` and `isLerayHirschBasis_iff_allBijective_truncMap`, the basis property holds for $\mathbb Z[\mathrm{ringOf}\,⋙\,\mathrm{projLinePow}\,\mathrm{Unit}]$.
   - The evaluation at the unique index is bijective at every object. This gives the basis property for $\mathbb Z[X]$, where $X$ is the projective line along `restrictScalars A k`.
7. *Tensor with a point.* The composite of the inverse of the left unitor with `freeAb.prod` is an isomorphism $\mathbb Z[X]\to\mathbb Z[\mathrm{Pt}]\otimes\mathbb Z[X]$. By `IsClosedClass.iff_of_isIso`, the basis property holds for the tensor product.
8. *Nonvanishing of η at a point.* Suppose the pullback of $[\Theta.\mathrm{cupClass}]$ along `oneLocConst` is $0$.
   - D6, with D9, `Θ.prime_smul_eq_zero` and `Θ.zariski_descent`, gives `etaOneClass k = 0`.
   - D13 gives vanishing of `etaOneClass` at the residue test of `ofSelf A` at the zero prime.
   - D12 then contradicts `h_ne`.
   - Hence the pullback is nonzero, and so $(2,\Theta.\mathrm{cupClass})\in b$.
9. *Conclusion.* Apply D1 with $S=\mathbb Z[\mathrm{Pt}]$, the family $i\mapsto i.\mathrm{snd}$ over $b$, and the index $(2,\Theta.\mathrm{cupClass})$. The identification of its total class is by reflexivity. The two basis hypotheses are those of steps 5 and 7.

## D15. `New.Variety.hasLineFormula_locallyConstant` (theorem)

**Hypotheses.** `ℓ` implicit. `A : Type` explicit, a commutative ring with `[InvertsPrime A ℓ]`, `[PreValuationRing A]`, `[Algebra A ℂ_[ℓ]]` and `[FaithfulSMul A ℂ_[ℓ]]`.

**Conclusion.** `Theory.locallyConstant` on tests over $A$ has the line formula.

**Proof.**
- Let $N=O^\flat/(p^\flat)$ (`OFlat ⧸ span {pFlat}`). It is killed by $p^\flat$.
- By `isAcyclicOnPerfect_almostCoeff`, the module coefficient `almostCoeff N` is acyclic on perfect algebras. Let Θ be `tiltTheory A _` with this acyclicity, a theory along `genericTestOver A`.
- Faithfulness of the action on $\mathbb C_\ell$ shows that every nonzero $a\in A$ maps to a unit in $\mathbb C_\ell$, hence to a unit in each generic ring $d.\mathrm{GenericRing}$ (through `genericStructureMap`).
- Apply D14 with `g = genericTestOver A` and `M = Θ.toTorsionCoeff`. It remains to refute the assumption `h_eta`: the Leray–Hirsch image of the `false`-family at $y$ vanishes for every $y$.
- `h_line`: by `hasLineFormula_tiltTheory`, `Θ.lineBasis` is a Leray–Hirsch basis for $\mathbb Z[\mathrm{Pt}]$ on `PadicTest`.
- `h_pt`: any two total classes $v,w\in\mathrm{Tot}(\mathbb Z[\mathrm{Pt}],\Theta.\mathrm{functor})$ are equal. By `h_eta` both `false`-families have image $0$, injectivity from `h_line` gives equality of the families, and `single_injective` gives $v=w$.
- Let $O$ be $O^\flat$ viewed as an $O^\flat$-algebra. Since $O$ is initial, the map $\mathbb Z[\mathrm{tilt}\,⋙\,\mathrm{reprBy}\,O]\to\mathbb Z[\mathrm{Pt}]$ is bijective at every object. By `IsCohomEquiv.of_bijective` it is a cohomology equivalence for `Θ.functor`.
- `h_classes`: any two total classes of $\mathbb Z[\mathrm{tilt}\,⋙\,\mathrm{reprBy}\,O]$ with values in `Θ.functor` are equal. Pullback along that map is surjective, by the equivalence, and `h_pt` applies.
- `h_sec`: any two elements of `moduleCoeff (almostCoeff N)` at $O$ are equal. This combines the Yoneda identification `sectionEquiv`, the injectivity from acyclicity (`bijective_totalH`), and `h_classes`.
- Let $\pi=p^\flat\in\mathfrak m$, with $p^\flat$ nonunit by `not_isUnit_pFlat`. Then $1\otimes\pi=0$ in $N\otimes_{O^\flat}\mathfrak m$, by `h_sec` and the left-unit isomorphism.
- By the description of the kernel of the tensor map (`LinearMap.ker_tensorProductMk`), $\pi\in(p^\flat)\cdot\mathfrak m'$ for the relevant submodule. Unwinding gives $a\in\mathfrak m_{O^\flat}$ with $p^\flat a=p^\flat$.
- Since $p^\flat\ne0$ (`pFlat_ne_zero`) and $O^\flat$ is a domain, cancellation gives $a=1$.
- Then $1\in\mathfrak m_{O^\flat}$, contradicting that $1$ is a unit.
