---
module: "src/Lib/Cohomology/Etale/FilteredLimits.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4ef0e19097b4006e4c652be6fbbdae74af173cb5567cb92c66ce862f22896cfd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 41, "undecided": 20, "verified": 2, "wrong": 19}
---

# Account of the module (Lean 4, Mathlib at 56a005855ea1)

## Setting

* The whole file lies in a `noncomputable section`. Declarations live in the namespace `New.Variety`. The Envelope block (D16–D22) lives in `New.Variety.Envelope`.
* The scoped notations of `New.Variety` are in force: a functor, a natural transformation or a subfunctor can be applied directly to an object.
* The file has five parts:
  1. Filtered colimits (D1–D5).
  2. Acyclic tests (D6–D15).
  3. The test envelope (D16–D22). Here the variables are stated at root level, outside the namespace.
  4. Relative affineness (D23–D28).
  5. The continuity atlas (D29–D41).
* Standing conventions from the reference material:
  * `C : Type 1` is a category with morphisms in `Type 0`.
  * `AbFunctor C` is the category of functors `C ⥤ AddCommGrpCat.{1}`.
  * `H N F n` is $\mathrm{Ext}^n(N,F)$ in `AbFunctor C`; it lies in `Type 2`.
  * `PointFunctor` is `CommRingCat.{0} ⥤ Type 1`.
  * `TestRing` is the full subcategory of `CommRingCat.{0}` on rings satisfying `IsTest`.
  * `testIncl` is the inclusion of `TestRing` into `CommRingCat`.
  * $h_R$ denotes `reprBy R`, the functor $\mathrm{Hom}(R,-)$ lifted to `Type 1`.
  * $\mathbb Z[Y]$ denotes `freeAb.obj Y`.
  * `locConstCoeff Λ` is the coefficient functor on test rings sending $A$ to the locally constant functions $\mathrm{Spec}A\to\Lambda$. Here $\Lambda$ is a small abelian group.

**Part 1.** Variables:
* `C : Type 1`, a category;
* `F : AbFunctor C`;
* `J : Type`, a small category with morphisms in `Type 0`, filtered;
* `D : Jᵒᵖ ⥤ (C ⥤ Type 1)`;
* `T : Type*`, a category in any universe.

Several namespaces are open, including those of limits, colimits, `Arrow`, `LongExactSeq`, `H` and `Comparison`. In this part, `desc` means the canonical map `colimit.desc`.

**Part 2.** Variables:
* `Λ : Ab`;
* `J : Type _`, a small filtered category;
* rings `B, B' : CommRingCat`;
* functors `T, T' : TestRing ⥤ Type 1`;
* `q : T ⟶ testIncl ⋙ h_B`, explicit until after D8, then implicit;
* `q' : T' ⟶ testIncl ⋙ h_{B'}`, implicit;
* `L : J ⥤ CommRingCat`.

The statement D15 needs `J : Type`, because it uses `ContinuousUpTo`.

**Part 3.** Variables:
* a ring `B` in any universe, explicit while in force;
* rings `W, V` in `Type` (universe 0), and a type `J : Type`;
* a ring homomorphism `g : W →+* V`, explicit until after D18.

After D18, `B` and `g` become implicit. `IsSolutionClosed` forces `W` and `V` to be in `Type`.

**Part 4.** Variables:
* `X Y W V : PointFunctor`;
* `p : X ⟶ Y`, `u : W ⟶ Y`, `q : V ⟶ W`, `v : V ⟶ X`, all implicit;
* `R : CommRingCat`;
* `s : X ⟶ h_R`, explicit;
* `I : Set R`, explicit.

**Part 5.** Variables:
* `X Y W : PointFunctor`;
* `s : X ⟶ Y`, explicit, used first for `TestCohomology.map_comp`.

Later in this part the variables are redeclared:
* `Λ : Ab`;
* `R S T : CommRingCat`;
* `s : X ⟶ h_R`, explicit;
* a preorder `α : Type*`, a family `V : α → Subfunctor Y`, and `hV : Antitone V`, explicit.

From D31 onward, the option `backward.isDefEq.respectTransparency` is set to `false`.

---

## D1. `New.Variety.IsFilteredColimit`

This is a definition of a `Prop`. The parameters are an implicit diagram `X : J ⥤ Ab` and an explicit cocone `c` over `X`.

`IsFilteredColimit c` is the conjunction of two statements.
1. If $x\in X(j)$ has $c_j(x)=0$ in the vertex, then there are $i$ and $f:j\to i$ with $X(f)(x)=0$.
2. Every element $y$ of the vertex equals $c_j(x)$ for some $j$ and $x\in X(j)$.

## D2. `New.Variety.cohomologyFunctor`

This is an abbreviation. The parameters are explicit `F : AbFunctor C` and `n : ℕ`; the category `T` is implicit.

Its value is a functor $(T\Rightarrow \mathrm{AbFunctor}\,C)^{op}\to (T^{op}\to \mathrm{Ab})$.

It is built in two steps.
* Convert an op-functor into a functor $T^{op}\to(\mathrm{AbFunctor}\,C)^{op}$ (the functor `opHom`).
* Compose with the functor $(\mathrm{AbFunctor}\,C)^{op}\to\mathrm{Ab}$ sending $N$ to $H^n(N^{unop},F)=\mathrm{Ext}^n(N,F)$ and $\alpha$ to the map `H.map F α.unop n`. Functoriality is `H.map_id` and `H.map_comp`.

Hence the value at $\Phi$, evaluated at $t$, is $\mathrm{Ext}^n(\Phi(t),F)$.

## D3. `New.Variety.ContinuousUpTo`

This is a definition. The parameters are `F : AbFunctor C` and a cone `c` over `D : Jᵒᵖ ⥤ (C ⥤ Type 1)`. It returns a predicate on `ℕ`.

Construction:
* Consider the contravariant functor $Y\mapsto H^n(\mathbb Z[Y],F)$, namely `(cohomologyFunctor F n).obj ⟨freeAb⟩`.
* Apply it to the cocone obtained from `c` by `coconeRightOpOfCone`. This gives a cocone over the diagram $j\mapsto H^n(\mathbb Z[D(j)],F)$ with vertex $H^n(\mathbb Z[c.pt],F)$.
* Let $\varphi_n$ be the canonical map from the colimit of the diagram to the vertex.

Then `ContinuousUpTo F c r` means that the family $(\varphi_n)_n$ satisfies `BijectiveUpTo` for the number $r$. That is, the first $r$ of the conditions "$\varphi_0$ injective, $\varphi_0$ surjective, $\varphi_1$ injective, …" hold.

After this definition, the instance `preservesSmallestFilteredColimits_of_preservesFilteredColimits` is made a local instance.

## D4. `New.Variety.isFilteredColimit_iff_bijective`

Let `X : J ⥤ Ab.{2}` (with `J` filtered) and let `c` be a cocone over `X`. Then `IsFilteredColimit c` holds iff the canonical map `colimit X ⟶ c.pt` is bijective.

Proof:
* The disjoint union of the $X(j)$ surjects onto the colimit, by `Concrete.from_union_surjective_of_isColimit`.
* An element $x\in X(j)$ maps to $0$ in the colimit iff some transition map kills it, by `eq_iff'` of the colimit.
* Injectivity of an additive map is equivalent to "kernel zero". The two halves are matched with the two conjuncts. Surjectivity of the union map is used to quantify over representatives.

## D5. `New.Variety.ContinuousUpTo.of_cech`

Hypotheses, in order:
* a diagram `A : Jᵒᵖ ⥤ Arrow (C ⥤ Type 1)` and a cone `a` over it;
* `hp`: for every `j`, the map $A(j).\mathrm{hom}$ is a cover for $F$ (`IsCover`);
* `hq`: the structure map of the vertex `a.pt` is a cover for $F$;
* `r : ℕ`;
* `h_src`: `ContinuousUpTo F` holds for `r` on the image cone of `a` under the source functor `leftFunc`;
* `h_cech`: for every `m`, `ContinuousUpTo F` holds for `r-1` on the image of `a` under `cechFunctor m`.

Conclusion: `ContinuousUpTo F` holds for `r` on the image cone of `a` under the target functor `rightFunc`.

Proof:
1. For each `n`, define a functor $k_n$ from $(\mathrm{Arrow}(\mathrm{Type}\,1)\Rightarrow \mathrm{Ab})^{op}$ to $(\mathrm{Arrow}(C\Rightarrow \mathrm{Type}\,1))^{op}\Rightarrow\mathrm{Ab}$. It sends $N$ and an arrow $t$ to $\mathrm{Ext}^n(N\circ t^\flat,F)$, where $t^\flat:C\to\mathrm{Arrow}(\mathrm{Type}\,1)$ is `toArrowFunctor.obj t`. It is built from `toArrowFunctor`, left whiskering, flip, op, and `cohomologyFunctor`.
2. Let $G$ be "restrict along the op of `A` and take the colimit". Let $\eta:G\to \mathrm{ev}_{a.pt}$ be the canonical natural map built from the `desc` maps.
3. $G$ preserves exactness of sequences that are objectwise exact. This is shown with `exact_of_app` and exactness of filtered colimits (using the local instance).
4. Let $\varphi_N$ be the component of $\eta$ at $k_n(N)$.
5. Step claim. For a short exact sequence $S$ of functors $\mathrm{Arrow}(\mathrm{Type}\,1)\to\mathrm{Ab}$: if $\varphi_{S.X_2}$ satisfies `BijectiveUpTo` for $r$ and $\varphi_{S.X_1}$ for $r-1$, then $\varphi_{S.X_3}$ satisfies `BijectiveUpTo` for $r$. Proof of the step claim:
   * For each arrow $t$ there is the contravariant long exact sequence of $\mathrm{Ext}(-\circ t^\flat,F)$.
   * The connecting maps are natural in $t$. This follows from `pull_hom_contravariant` for the identity comparison.
   * Applying $G$ yields a long exact sequence (injectivity of the first map uses that `colimMap` preserves monomorphisms).
   * $\eta$ gives a morphism from this long exact sequence to the one at `a.pt`, by naturality.
   * Apply `Hom.four_lemma`.
6. By `cech_descent_step`, applied to $\varphi$ with the stepwise four lemma from the step claim, `h_src` and `h_cech`: the family $\varphi$ at $\mathbb Z[\mathrm{range}(\text{source}\to\text{target})]$ satisfies `BijectiveUpTo` for $r$.
7. The inclusion of the range into the target induces bijections at every $n$:
   * after $G$, because it is a filtered colimit of bijections (by `hp`);
   * at `a.pt` (by `hq`).

Conclude with `BijectiveUpTo.congr` and the naturality squares of $\eta$.

---

## D6. `New.Variety.isFilteredColimit_locConstSpec`

The parameters are an implicit `Λ : Ab`, a filtered diagram `L : J ⥤ CommRingCat`, and an implicit cocone `c` over `L`.

Hypotheses:
* `h_surj`: every element of the vertex is $c_j(x)$ for some $j$ and $x\in L(j)$;
* `h_zero`: if $c_j(x)=0$ then some transition map $f:j\to i$ has $L(f)(x)=0$.

Conclusion: the image of `c` under `locConstSpec Λ` (the functor $A\mapsto\mathrm{LC}(\mathrm{Spec}A,\Lambda)$) satisfies `IsFilteredColimit`.

Proof of condition 1.
* Let $x$ be a locally constant function on $\mathrm{Spec}\,L(j)$ whose image on $\mathrm{Spec}$ of the vertex is zero.
* The set $\{x=0\}$ is clopen, so it equals $V(e)$ for some idempotent $e\in L(j)$.
* The image of $e$ in the vertex lies in every prime, because $x$ vanishes at the pulled-back prime. So it is nilpotent. An idempotent that is nilpotent is zero.
* By `h_zero`, some $L(f)(e)=0$.
* Then every prime of $L(i)$ contains $L(f)(e)$, so it lies over $V(e)$. Hence the pullback of $x$ to $\mathrm{Spec}\,L(i)$ is zero.

Proof of condition 2.
* By `locallyConstant_mem_of_indicator`, it suffices to hit, for $a\in\Lambda$ and an idempotent $e$ of the vertex, the function that is $a$ on the clopen set of $e$ and $0$ elsewhere (the indicator).
* Lift $e=c_j(e')$ by `h_surj`. Since $e'^2-e'$ maps to zero, `h_zero` gives $f:j\to i$ such that $L(f)(e')$ is idempotent.
* The indicator on $\mathrm{Spec}\,L(i)$ of that idempotent, with constant value $a$, maps to the required function (compatibility of the cocone).
* So every locally constant $y$ is in the range of the canonical map from the colimit. Representing the preimage by an element at some stage (`colimit_exists_rep`) finishes.

## D7. `New.Variety.locConstClass`

A noncomputable definition. Implicit: `Λ`, the ring `B` and the functor `T`. Explicit: `q : T ⟶ testIncl ⋙ h_B`.

For each `n : ℕ` it gives an additive map $\mathrm{LC}(\mathrm{Spec}B,\Lambda)\to H^n(\mathbb Z[T],\text{locConstCoeff }\Lambda)$.

* Degree $0$ is a composite of three additive maps.
  1. The map `up`, sending a locally constant function to its `ULift`.
  2. The map `homOfValue` for the comparison (inclusion of test rings, identity coefficient map) with $u=q$. It sends $f$ to the natural transformation $\mathbb Z[T]\to\text{locConstCoeff }\Lambda$ taking a generator $[t]$, with $t\in T(C)$, to the pullback of $f$ along the ring map $q_C(t):B\to C$.
  3. The map `mk₀`, viewed as additive.
* Degree $n+1$: the zero map.

## D8. `New.Variety.IsAcyclicOver`

A definition of a `Prop`. Implicit: `B`, `T`. Explicit: `q` and `Λ : Ab`.

`IsAcyclicOver q Λ` means that `locConstClass q 0` is injective and, for every `n`, `locConstClass q n` is surjective.

After this definition, `q` is again an implicit variable.

## D9. `New.Variety.map_locConstClass`

Implicit data: `e : T' ⟶ T`, `f` in the group of locally constant functions on $\mathrm{Spec}B$, `f'` the same for $B'$, and `q`, `q'`.

Hypothesis `h_eq`: for every test ring $c$ and $x\in T'(c)$, pulling back $f$ along the ring map $q_c(e_c x)$ equals pulling back $f'$ along $q'_c(x)$ (both pullbacks via `locConstSpec Λ`).

Conclusion: for every $n$, the map `H.map` for $\mathbb Z[e]$ sends `locConstClass q n f` to `locConstClass q' n f'`.

Proof:
* For $n=0$, use `mk₀_comp_mk₀`. The two natural transformations out of $\mathbb Z[T']$ agree because they agree on generators (`freeAb.hom_ext`, the definition of `up`, and `h_eq`).
* For $n+1$, both sides are $0$.

## D10. `New.Variety.bijective_const_of_isDomain`

Let `Λ : Type*` and let $B$ be a ring that is a domain. Then $a\mapsto \mathrm{up}(\text{const}_a)$ from $\Lambda$ to the `ULift` of the locally constant functions $\mathrm{Spec}B\to\Lambda$ is bijective.

* Injective: evaluate at the prime $\bot$.
* Surjective: $\mathrm{Spec}B$ is connected, so a locally constant function is constant, equal to its value at $\bot$ (`LocallyConstant.eq_const`).

## D11. `New.Variety.IsAcyclicOver.isCohomEquiv`

Hypotheses, in order:
* `hB`: $B$ is a domain;
* `hB'`: $B'$ is a domain;
* `u : T' ⟶ T`, with no compatibility with $q,q'$ assumed;
* `hT : IsAcyclicOver q Λ`;
* `hT' : IsAcyclicOver q' Λ`.

Conclusion: `IsCohomEquiv (locConstCoeff Λ) (freeAb.map u)`.

Proof, by degree.
* Degree $0$.
  * The maps $x\mapsto \mathrm{locConstClass}\,q\,0(\text{const}_x)$ and the same for $q'$ are bijective from $\Lambda$. Each is a composite of the bijection from acyclicity, the bijection `ULift.down`, and D10.
  * The square with `H.map` commutes. This is D9, because pulling back a constant function gives the same constant.
  * Apply `Comparison.bijective_iff_of_comm_sq` with the identity map of $\Lambda$ on the left. Hence `H.map` is bijective in degree $0$.
* Degree $n+1$. Surjectivity of the zero map $\mathrm{locConstClass}(n+1)$ means that $H^{n+1}(\mathbb Z[T],\ldots)$ and the $T'$ version have only the zero element. Hence `H.map` is bijective.

## D12. `New.Variety.IsTest.filtered_colimit`

Hypothesis: `hL`, every `L.obj j` is a test ring, for `L : J ⥤ CommRingCat` with `J` filtered. Conclusion: the colimit ring is a test ring.

Proof:
* Choose a representative $y_x$ at a stage $j_x$ for every element $x$ of the colimit.
* For every finite set $s$ of elements, choose a common stage and lifts of all elements of $s$ there.
* Absolute integral closure.
  * A monic polynomial of positive degree over the colimit has finitely many coefficients; lift them to a common stage.
  * Apply `IsAbsIntegrallyClosed.exists_root_of_coeffs_subset_range` at that stage.
* Comparability for $f,g$.
  * Lift both to a common stage, using the finite set $\{f,g\}$.
  * Take the idempotent $e$ from `isComparableRing` of that stage.
  * Map $e$ to the colimit. Idempotency and the two divisibilities are preserved (`map_dvd`).
* Reducedness. Suppose $x^n=0$.
  * Then $\iota(y_x^n)=\iota(0)$, so $y_x^n$ vanishes after some transition (`eq_iff'`).
  * Reducedness of that stage kills $y_x$ there.
  * Hence $x=0$.

## D13. `New.Variety.IsAcyclicOver.of_bijective`

With `q` implicit. Hypotheses:
* `hB`: $B$ is a test ring;
* `hq`: for every test ring $C$, the map $q_C$ is bijective.

Conclusion: `IsAcyclicOver q Λ`.

Proof:
* Let `cmp` be the comparison with functor `testIncl` and coefficient map the identity of `testIncl ⋙ liftCoeff (locConstSpec Λ)`.
* The identity of $h_B$ restricted to tests gives a bijective comparison. This is `isBijective_of_repr` applied to the point $B$ of the test category. It uses `pointMap_id_bijective_of_fullyFaithful testIncl` and bijectivity of the identity for the coefficient condition.
* By `Comparison.IsBijective.precomp_of_bijective`, with `hq` and the identity law, `cmp` is bijective for $\mathbb Z[q]$.
* Apply `isBijective_reprBy_iff` to get two facts: `homOfValue` is bijective, and $H^{n+1}(\mathbb Z[T],\cdot)$ is a subsingleton for all $n$.
* Then `locConstClass q 0` is bijective, as the composite of the bijections `up`, `homOfValue` and `mk₀` (`mk₀_bijective`). This gives injectivity, and surjectivity in degree $0$.
* In degree $n+1$, every element is the image of $0$, because the target is a subsingleton.

## D14. `New.Variety.onTests`

An abbreviation: the functor $(\mathrm{CommRingCat}\Rightarrow\mathrm{Type}\,1)\to(\mathrm{TestRing}\Rightarrow\mathrm{Type}\,1)$ given by `restrictAlong` along `testIncl` with values in `Type 1`. This is precomposition with `testIncl`.

## D15. `New.Variety.continuousUpTo_locConstCoeff`

Here `J : Type` is small and filtered. Hypothesis `hL`: every `L j` is a test ring. Conclusion: for every `r`, `ContinuousUpTo (locConstCoeff Λ)` holds for $r$ on the cone obtained from the colimit cocone of `L` as follows. Take the op of the colimit cocone, apply `reprFunctor`, then `onTests`. This is a cone over $j\mapsto h_{L(j)}$ with vertex $h_{\mathrm{colim}L}$, restricted to tests.

Proof:
* `class_nat`: for a ring map $\varphi:A\to B$ and $x\in\mathrm{LC}(\mathrm{Spec}A,\Lambda)$, the `H.map` for $\mathbb Z[\text{reprMap }\varphi]$ in degree $0$ sends `locConstClass (𝟙) 0 x` to `locConstClass (𝟙) 0 (φ-pullback of x)`. This is D9 with $q=q'=\mathrm{id}$.
* `h_acyclic`: for a test ring $A$, the identity $q$ of $h_A$ on tests is acyclic. This is D13 with the identity bijective. By D12 the colimit ring is a test ring, so it is acyclic too.
* Use `allBijective_iff_forall_bijectiveUpTo` and D4 to reduce to `IsFilteredColimit` of the degree-$n$ cohomology cocone for each $n$.
* Degree $0$.
  * The image of the colimit cocone under `locConstSpec Λ` satisfies `IsFilteredColimit`, by D6. Its hypotheses come from `colimit_exists_rep` and `eq_iff'`.
  * Transport the two conditions through the bijections `locConstClass … 0` of each stage and of the colimit (`class_nat`, `map_eq_zero_iff`).
* Degree $n+1$. The cohomology groups have only the zero element, because `locConstClass` in degree $n+1$ is zero and surjective. The conditions of `IsFilteredColimit` then hold trivially, using that every index $j$ has a later index.

---

## D16. `New.Variety.Envelope.IsSolution`

A definition. Implicit: the ring `V`. Explicit: `a : ℕ → V`, `x : V`. It gives a predicate on `ℕ`, defined by cases on the index:
* index $0$: $x$ is idempotent, $a_0\mid x a_1$ and $a_1\mid(1-x)a_0$;
* index $1$: for all $n$, $a_0^{\,n}\mid a_{n+1}-x$;
* index $n+2$: $\sum_{k<n}a_kx^k=0$.

## D17. `New.Variety.Envelope.SolutionName`

An inductive type with one explicit parameter, the ring `B` (any universe). It has one constructor `op` with arguments, in order:
* `o : ℕ`;
* `n : ℕ → ℕ`;
* a family of polynomials $P_k\in B[x_i:i<n_k]$ for $k\in\mathbb N$, with variables indexed by `Fin (n k)`;
* `t`, assigning to each $k$ and each $i<n_k$ an element of `SolutionName B`.

## D18. `New.Variety.Envelope.IsSolutionClosed`

A definition of a `Prop`. The parameter is `g : W →+* V` with `W, V : Type`. It holds iff:
* $g$ is injective, and
* for every `o` and sequence `a : ℕ → W`, if some `x : V` satisfies `IsSolution` for $g\circ a$ at index $o$, then some `x : W` satisfies it with the value $g(x)$.

## D19. `New.Variety.Envelope.exists_isSolutionClosed`

Implicit: the ring `B`, and `V : Type`. Hypothesis: `φ : B →+* V`.

Conclusion: there is a ring homomorphism $g:B[\text{SolutionName}\,B]\to V$ with $g\circ C=\varphi$ ($C$ the constants), such that the induced injective map from the quotient by $\ker g$ to $V$ (`kerLift`) is solution closed.

Proof:
* Define $\mathrm{val}$ on names by recursion. $\mathrm{val}(\mathrm{op}\ o\ n\ P\ t)$ is a choice (`Classical.epsilon`) of an $x\in V$ with `IsSolution` at index $o$ for the sequence $k\mapsto P_k(\mathrm{val}\circ t_k)$, evaluated through $\varphi$.
* Take $g=$ the evaluation homomorphism sending $b$ to $\varphi(b)$ and each variable $N$ to $\mathrm{val}(N)$. Then $g\circ C=\varphi$, and `kerLift` is injective (`RingHom.kerLift_injective`).
* Closedness. Given $o$, a sequence $a$ in the quotient and a solution in $V$:
  * Lift each $a_k$ to a polynomial, and express it (`exists_fin_rename`) as a renaming of a polynomial $P_k$ in finitely many variables $n_k$, with variables sent by $t_k$.
  * The class of the variable $X_{\mathrm{op}\,o\,n\,P\,t}$ is the required solution.
  * Correctness follows from `Classical.epsilon_spec` applied to the given solution, together with `eval₂_rename`.

## D20. `New.Variety.Envelope.IsSolutionClosed.map_dvd_iff`

Hypotheses: `h : IsSolutionClosed g`, and `x y : W`. Conclusion: $g(x)\mid g(y)\iff x\mid y$.

Proof:
* "$\Leftarrow$" is `map_dvd`.
* "$\Rightarrow$": suppose $g(y)=g(x)c$. Use closedness with $o=4$ and the sequence $(-y,x,x,\dots)$. The solution $c$ gives $\sum_{k<2}a_kc^k=-g(y)+g(x)c=0$.
* Closedness gives $z\in W$ with $g(-y+xz)=g(0)$.
* Injectivity of $g$ gives $y=xz$.

## D21. `New.Variety.Envelope.IsSolutionClosed.isTest`

Hypotheses: `h : IsSolutionClosed g` and `hV : IsTest V`. Conclusion: `IsTest W`.

Proof:
* Reducedness: $g$ is injective and $V$ is reduced.
* Absolute integral closure.
  * For a monic $P$ of positive degree over $W$, `exists_eval₂_eq_zero` for $g$ gives a root $x\in V$ of the image of $P$.
  * This is a solution at index $\deg P+3$ for the coefficient sequence of $P$.
  * Closedness gives $x'\in W$ with $g(\sum P_kx'^k)=g(0)$. Injectivity gives $P(x')=0$.
* Comparability. For $x,y$:
  * `hV.isComparableRing (g x) (g y)` gives an index-$0$ solution for the sequence $(x,y,y,\dots)$ pushed along $g$;
  * closedness gives $e\in W$;
  * injectivity of $g$ makes $e$ idempotent;
  * the two divisibilities follow from D20.

## D22. `New.Variety.Envelope.exists_natTrans_isTest_and_factors`

Here `J : Type` and `R : J → CommRingCat`. Conclusion: there exist a functor $E:\mathrm{CommRingCat}\to\mathrm{CommRingCat}$ and a natural transformation $\theta:\mathrm{id}\to E$ such that:
* $E(A)$ is a test ring for every $A$;
* for every $o\in J$, every test ring $A$ and every ring map $\varphi:R(o)\to A$, there is $\psi:E(R(o))\to A$ with $\theta_{R(o)}\circ\psi=\varphi$ (composition in diagrammatic order).

Proof:
* Let `Fam` be the type of pairs $(o,I)$ with $I$ an ideal of $R(o)[\text{SolutionName}(R(o))]$ whose quotient $Q_{(o,I)}$ is a test ring.
* For a ring $S$, let $\mathrm{Idx}(S)=\sum_{q\in\text{Fam}}\mathrm{Hom}(S,Q_q)$.
* Put $E(S)=\prod_{x\in\mathrm{Idx}(S)}Q_{x.1}$. It is a test ring, by `IsTest.pi`.
* On a morphism $f$, $E(f)$ is the product over $x$ of the projections to the factor indexed by $(x.1,f\circ x.2)$.
* $\theta_S$ is the product map with components $x.2$.
* Factorisation. Given $\varphi$:
  * D19 gives $g$ with $g\circ C=\varphi$ and `kerLift g` solution closed.
  * By D21, the quotient $R(o)[\text{names}]/\ker g$ is a test ring, since $A$ is one. So $q=(o,\ker g)\in\text{Fam}$.
  * Take $\psi=\text{kerLift}\,g\circ\mathrm{proj}$ at the index $(q,\text{canonical map})$.
  * Then $\theta\circ\psi=\varphi$, by `hom_ext` and $g\circ C=\varphi$.

---

## D23. `New.Variety.IsRelAffine`

An abbreviation for the morphism property on `PointFunctor` given by being relatively representable with respect to `reprFunctor`. Thus $p:X\to Y$ is relatively affine iff for every ring $R$ and every map $h_R\to Y$ there exist a ring $Q$, a ring map $R\to Q$ and a map $h_Q\to X$ forming a pullback square over $h_R\to Y$. The square maps $h_Q\to h_R$ via precomposition with $R\to Q$.

## D24. `New.Variety.IsRelAffine.baseChange`

Hypotheses: `hp : IsRelAffine p` and a pullback square `h_sq` ($V\to X$, $V\to W$, $p$, $u$). Conclusion: `IsRelAffine q`.

Proof: this is the stability of relative representability under base change (`IsRelAffine.of_isPullback`).

## D25. `New.Variety.IsRelAffine.comp`

Hypotheses: `v : W ⟶ X` (implicit), `hv : IsRelAffine v`, `hp : IsRelAffine p`. Conclusion: `IsRelAffine (v ≫ p)`.

Proof: the closure of relative representability under composition (`comp_mem`).

## D26. `New.Variety.unitPoints_le_range_reprMap`

Setting: a ring $R$, a type $L$ with a commutative ring structure and an $R$-algebra structure, a submonoid $M$ of $R$, and `IsLocalization M L`.

Conclusion: the subfunctor of $h_R$ of ring maps sending $M$ to units (this is `unitPoints` for the identity of $h_R$) is contained in the range of `reprMap` of $R\to L$. In other words, a ring map $R\to B$ inverting $M$ factors through $R\to L$.

Proof: for $f:R\to B$ with units property, take $\mathrm{lift}:L\to B$ from the universal property of localization. Then `lift_comp` shows the factorisation, and `hom_ext` identifies the two ring maps.

## D27. `New.Variety.isRelAffine_ι_of_forall_map_mem_iff`

Hypotheses: a subfunctor `U` of `Y`, and

`h`: for every ring $R$ and point $y\in Y(R)$, there are subsets $A,N\subseteq R$ such that for every ring map $f:R\to B$, the image of $y$ in $Y(B)$ lies in $U(B)$ iff $f$ kills every element of $A$ and sends every element of $N$ to a unit.

Conclusion: the inclusion of `U` into `Y` is relatively affine.

Proof:
* By the Yoneda correspondence, it suffices to treat a point $y\in Y(R)$. Obtain $A,N$.
* Let $L$ be the localization of $R$ at the submonoid generated by $N$, and let $Q=L/(\text{image of }A)$.
* By `h`, the image of $y$ in $Y(Q)$ lies in $U(Q)$.
* Build the pullback square from $R\to Q$ and the point of $U(Q)$ given by this element, using `isPullback_iff`.
* Existence: given $f:R\to B$ with $f(y)\in U(B)$, by `h` it kills $A$ and inverts $N$. By D26, it factors through $L$. The kernel of the factorisation contains the image of $A$, so it factors through $Q$. Compatibility with the point is functoriality of $Y$.
* Uniqueness: two factorisations agree on $L$ by `IsLocalization.ringHom_ext`, hence on $Q$ by `Ideal.Quotient.ringHom_ext`.

## D28. `New.Variety.isRelAffine_zeroPoints`

For `s : X ⟶ h_R` and `I : Set R` (both explicit), the inclusion of `zeroPoints s I` into `X` is relatively affine.

Proof: apply D27 with $Y:=X$. For $y\in X(R')$, take $A=\text{image of }I$ under the structure ring map of $y$ (`baseRingMap s y`), and $N=\emptyset$. The required equivalence reduces by simplification to the definition of `zeroPoints`, using `baseRingMap_map`.

---

## D29. `New.Variety.TestCohomology.map_comp`

Hypotheses: `u : W ⟶ X`, `s : X ⟶ Y`, implicit `Λ : Ab` and `n`, and an element `x` of $H^n(\mathbb Z[Y|_{\text{tests}}],\text{locConstCoeff}\,\Lambda)$.

Conclusion: the pullback `TestCohomology.map Λ (u ≫ s) n x` equals `TestCohomology.map Λ u n (TestCohomology.map Λ s n x)`.

Proof: unfold `H.map` and simplify (functoriality of `freeAb` and of restriction to tests, then `H.map_comp`).

## D30. `New.Variety.baseChangeOf.ext`

Setting: rings $A,R,B$, a map `s : X ⟶ h_R`, a ring map $\varphi:R\to A$. Take $x,y$ in the base change `baseChangeOf s φ` at $B$. Their underlying data are a point of $X(B)$ together with a ring map $A\to B$.

Hypotheses:
* the two points of $X(B)$ agree;
* the two ring maps $A\to B$ agree on every element of $A$.

Conclusion: $x=y$.

Proof: use extensionality of subtypes and of pairs. For the second component, use injectivity of `ULift.down` and ring-hom extensionality.

## D31. `New.Variety.pullbackOver`

A definition. The parameter is `s : X ⟶ Y`. The value is a functor `Over Y ⥤ Over X`.
* On objects, $Z\mapsto$ the fibre product of $X$ and the left object of $Z$ over $Y$, regarded over $X$ by the first projection.
* On a morphism $f:Z\to Z'$, the map sending $(x,z)$ to $(x,f(z))$. It lands in the fibre product because $f$ commutes with the structure maps. Naturality is checked automatically.

## D32. `New.Variety.instIsRightAdjointOverPointFunctorPullbackOver`

An instance: for `s : X ⟶ Y`, the functor `pullbackOver s` is a right adjoint.

Proof: componentwise, `pullbackOver s` is isomorphic to the standard pullback functor along $s$. The isomorphism is built from the pullback isomorphism of `isPullback_fibreProd`. The standard pullback is right adjoint to `Over.map s` (`mapPullbackAdj`). Transport the adjunction across the natural isomorphism with `Adjunction.ofNatIsoRight`.

## D33. `New.Variety.IsCohomContinuous`

A definition of a `Prop`. Parameters: `Λ : Ab`, `X : PointFunctor`.

`IsCohomContinuous Λ X` states the following. For every small filtered category `J : Type` (strict-implicit), every diagram `D : Jᵒᵖ ⥤ Over X`, and every cone `c` over it: if
1. the image of `c` under the forgetful functor `Over X ⥤ PointFunctor` is a limit cone, and
2. every structure map $(D\,j).\mathrm{hom}$ is relatively affine,

then for every `r`, `ContinuousUpTo (locConstCoeff Λ)` holds for $r$ on the image of $c$ under the forgetful functor followed by `onTests`.

## D34. `New.Variety.IsCohomContinuous.of_isRelAffine`

Hypotheses: an implicit `q : X ⟶ Y`, `h : IsRelAffine q`, and `hY : IsCohomContinuous Λ Y`. Conclusion: `IsCohomContinuous Λ X`.

Proof: given `D`, `c`, a limit hypothesis and a relative-affineness hypothesis, apply `hY` to the cone obtained from `c` by `Over.map q`.
* Forgetting after `Over.map q` is the same as forgetting from `Over X`, so the same limit hypothesis works.
* The structure maps are relatively affine by D25, namely the composite of the given structure map with `q`.

The conclusion of `hY` is then the required one.

## D35. `New.Variety.TestCohomology.antitoneFamily`

A noncomputable abbreviation. Parameters: `hV : Antitone V` (explicit; $V:\alpha\to\text{Subfunctor }Y$ and $\alpha$ a preorder), `Λ : Ab`, and `n : ℕ`. The value is a functor `α ⥤ AddCommGrpCat`.

It is the composite of three functors.
* The functor $\alpha\to\mathrm{PointFunctor}^{op}$ sending $a$ to the op of the functor underlying $V(a)$. A morphism $g$ goes to the op of the inclusion given by $V(\text{target})\le V(\text{source})$ (from `hV`).
* The op of `onTests`.
* `cohomologyFunctor (locConstCoeff Λ) n` applied to $\mathbb Z[-]$.

On objects it gives $a\mapsto H^n(\mathbb Z[V(a)|_{\text{tests}}],\text{locConstCoeff }\Lambda)$.

## D36. `New.Variety.IsCohomContinuous.isFilteredColimit_antitoneFamily`

Hypotheses, in order:
* `hV : Antitone V`;
* a small filtered `J : Type` and `D : J ⥤ α` (implicit);
* `h : IsCohomContinuous Λ Y`;
* `h_rep`: for every $a\in\alpha$, the inclusion of $V(a)$ into $Y$ is relatively affine;
* a cocone `m` over `D`;
* `h_inter`: for every ring $A$ and $x\in Y(A)$, if $x\in V(D\,j)(A)$ for all $j$, then $x\in V(m.pt)(A)$;
* `n : ℕ`.

Conclusion: `IsFilteredColimit` holds for the image of `m` under `TestCohomology.antitoneFamily hV Λ n`.

Proof:
* Let $F:\alpha^{op}\to\text{Subfunctor }Y$ be $a\mapsto V(a)$ and let $c=F(m^{op})$, a cone over $D^{op}\circ F$.
* $V(m.pt)$ is the greatest lower bound of the $V(D\,j)$: it is a lower bound by antitonicity, and it is the greatest by `h_inter`. So `c` is a limit cone (`isLimitOfIsGLB`).
* Let $G$ be the functor from subfunctors of $Y$ to `Over Y` (the equivalence with monomorphisms over $Y$, followed by forgetting). It preserves limits, and so does `Over.forget`.
* Hence the image of $c$ under $G$ followed by `Over.forget Y` is a limit.
* Apply `h`; the relative affineness hypothesis is `h_rep`.
* This gives `ContinuousUpTo` for all $r$, hence bijectivity of the canonical map (`allBijective_iff_forall_bijectiveUpTo`). Conclude by D4.

## D37. `New.Variety.baseChangeFunctor`

A definition. Setting: `s : X ⟶ h_R` (explicit). The value is a functor `(Under R)ᵒᵖ ⥤ PointFunctor`. It is the composite of four functors.
* The inverse of the equivalence `opEquivOpUnder R`.
* Postcomposition of the structure map with `uliftCoyoneda` (`Over.post`).
* `pullbackOver s`.
* The forgetful functor `Over.forget X`.

It sends $(R\to B)$ to the base change $X\times_{h_R}h_B$, which is `baseChangeOf s (R → B)`.

## D38. `New.Variety.baseChangeTransition`

An abbreviation. Setting: `s : X ⟶ h_R`. For ring maps `a : R ⟶ S`, `b : R ⟶ T`, `f : S ⟶ T` and a proof `h : a ≫ f = b`, the value is a map `baseChangeOf s b ⟶ baseChangeOf s a`. It is `baseChangeFunctor s` applied to the op of the morphism of `Under R` from `a` to `b` determined by `f` and `h`.

## D39. `New.Variety.IsCohomContinuous.isFilteredColimit_adjoin`

Implicit: `X`, `Λ`, `R`, `S`. Explicit: `s : X ⟶ h_R`. Hypotheses, in order:
* `h : IsCohomContinuous Λ X`;
* `T : Type` with a commutative ring structure and an $S$-algebra structure;
* `a : R ⟶ S`;
* `n : ℕ`.

Conclusion: `IsFilteredColimit` holds for a certain cocone of abelian groups. It is built as follows.
* The index category is `Finset T`.
* The diagram in `Under S` sends a finite set $t$ to the $S$-subalgebra $S[t]$ of $T$, with structure map from $S$. The transition maps are the inclusions $S[t]\subseteq S[t']$ for $t\subseteq t'$.
* The cocone legs are the inclusions $S[t]\subseteq T$.
* Push this cocone along `Under.map a`, to get a cocone in `Under R`.
* Apply the functor `Under R ⥤ Ab` that sends $(R\to B)$ to $H^n(\mathbb Z[X_B|_{\text{tests}}],\text{locConstCoeff}\,\Lambda)$. It is the composite of `baseChangeFunctor s`, `onTests`, a right-op, and `cohomologyFunctor` for `locConstCoeff Λ`.

Proof:
* Use D4 and `allBijective_iff_forall_bijectiveUpTo` to reduce to bijectivity for every $r$. Apply the continuity hypothesis `h`.
* Its limit hypothesis comes from preservation of limits by the first three functors of D37's composite. That is, the equivalence, `Over.post uliftCoyoneda` and `pullbackOver s` (a right adjoint, by D32). They are applied to the op of a colimit cocone.
* To see that this cocone is a colimit in `Under R`, reflect through the forgetful functors `Under R → CommRingCat → Type`. Use the filtered-colimit criterion `isColimitOf'` in `Type`: every element lies in $S[\{x\}]$, and equality in the union is given by `Subtype.ext`.
* Relative affineness of the structure maps comes from `IsRelAffine.baseChange`, applied to `IsRelAffine.map uliftCoyoneda` and `isPullback_fibreProd`.

## D40. `New.Variety.isCorepresentable_cech`

For `m : ℕ`, the functor $\mathrm{Arrow}(\mathrm{Type}\,1)\to\mathrm{Type}\,1$ sending an arrow $f:E\to Y$ to the set of $(m+1)$-tuples in $E$ with equal image in $Y$ (`cech` for the left-to-right transformation) is corepresentable.

The representing object is the unique map from `ULift (Fin (m+1))` to the terminal type `PUnit`.

Proof: give the hom-equivalence explicitly.
* A morphism $g$ from the representing arrow to $f$ goes to the image under the functor of the tuple of `ULift.up` indices, i.e. the tuple $g$ of the images of $i\in\mathrm{Fin}(m+1)$.
* A tuple $e$ goes to the morphism with left component $i\mapsto e_i$ and right component the constant map at $f(e_0)$. Compatibility uses that all $f(e_i)$ are equal.
* The left-inverse law is checked with `Arrow.hom_ext`.

## D41. `New.Variety.IsCohomContinuous.of_hasCohomDenseImage`

Implicit: `Y`, `Λ`, a ring `T`, and `q : h_T ⟶ Y`. Hypotheses:
* `hq_rep`: `q` is relatively affine;
* `hq`: `HasCohomDenseImage Λ q` (the image of $q$ restricted to tests is cohomologically dense for locally constant coefficients).

Conclusion: `IsCohomContinuous Λ Y`.

Proof. Fix $J$, $D$, $c$, the limit hypothesis `hc` and the affineness hypothesis `hD`. Prove `ContinuousUpTo` for $r=n$ by induction on $n$, generalising over $D$, $c$ and the hypotheses. $J$ is connected because it is filtered.

* $n=0$: `BijectiveUpTo` for $0$ is vacuous.
* $n+1$:
  1. Representing the pullbacks.
     * By `(hD j).isPullback q` and `isPullback_fibreProd`, each $D(j)\times_Y h_T$ is representable.
     * This gives a diagram $B:J\to\mathrm{CommRingCat}$ and a natural isomorphism $e$ from $h_{B(-)}$ to $D$ pulled back along $q$ (then forgotten to `PointFunctor`).
  2. The test envelope.
     * Let $R':\text{Option }J\to\mathrm{CommRingCat}$ send `none` to $\mathrm{colim}B$ and `some j` to $B(j)$.
     * D22 gives $E$, $\theta$, `h_test` (each $E(A)$ a test ring) and `h_univ` (the factorisation property).
  3. The cover.
     * Let $\varepsilon$ be the natural transformation from the forgotten pullback of $D$ along $q$ to $\mathrm{forget}\,Y$ given by the second projection of the fibre product.
     * Let $p:h_{E(B(-))}\to D$ be the composite of $\theta$ whiskered, $e$, and $\varepsilon$.
     * Each component $p_j$ is relatively affine: it is a composite of `IsRelAffine.map uliftCoyoneda`, an isomorphism, and the base change of `hq_rep` along the fibre-product square.
  4. Density.
     * For an index $o$ and an isomorphism $e'$ from $h_{R'(o)}$ to the pullback of an object $D'$ over $Y$, the composite of `reprMap (θ.app (R' o))`, $e'$, and $\varepsilon$ has cohomologically dense image.
     * This follows from `hq.of_preimage_le` applied to the structure map of $D'$ restricted to tests. A point of $D'$ lying in the preimage of the image of $q$ gives a pair in the fibre product. That pair factors through $E(R'(o))$ by `h_univ`, since the point lives at a test ring.
  5. The cone.
     * Build a cone $a$ over the diagram of the maps $p_j$ (as arrows). Use `coneOfPreserves`, the image of the op of the colimit cocone of $B\Rightarrow E$ under `reprFunctor`, and `hc`.
  6. Applying D5.
     * Apply `ContinuousUpTo.of_cech` to $a$ restricted to tests (`onTests` on arrows).
     * Cover hypotheses at the stages: the density statements of step 4, via `IsCohomDense.isCohomEquiv`.
     * `h_src` is D15, applied to the test rings $E(B(j))$ (`h_test`).
     * Cover hypothesis at the vertex.
       * Let $e'$ be the isomorphism $h_{\mathrm{colim}B}\cong$ the vertex of the pulled-back cone. It comes from preservation of limits by `uliftCoyoneda` and by the pullback functor.
       * Show the factorisation $\mathrm{reprMap}(\theta_{\mathrm{colim}B})\circ e'\circ\varepsilon=\mathrm{reprMap}(\text{post})\circ(\text{structure map of }a.pt)$. This is checked on the limit projections using the naturality of $\varepsilon$ and $\theta$.
       * The density from step 4 (at `none`) is transported with `HasCohomDenseImage.mono` along `range_comp_le`.
  7. The Čech terms.
     * For each $m$, apply the induction hypothesis to the diagram of arrows $\mathrm{cech.proj}\circ p\circ(\text{structure map})$ into $Y$, built with `Over.lift`. Use the cone `raiseCone` of `(cechFunctor m).mapCone a`.
     * Limit hypothesis: by D40 the Čech functor is corepresentable, so it preserves limits. Combine with `evaluationJointlyReflectsLimits`, `fstSndJointlyReflectLimit` and `hc`.
     * Affineness: by induction on $k$, the first projection `cech.proj (p j) k 0` is relatively affine.
       * $k=0$: an isomorphism.
       * Step: base change of the $k$-th (composed with $p_j$) via `isPullback_cech`.
       * Finally compose with $p_j$ and $D(j)$'s structure map (D25) for the affineness hypothesis at $m$.
