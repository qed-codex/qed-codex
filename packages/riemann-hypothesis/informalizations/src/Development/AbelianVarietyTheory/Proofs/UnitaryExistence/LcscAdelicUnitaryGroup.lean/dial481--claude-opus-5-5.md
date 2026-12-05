---
module: "src/Development/AbelianVarietyTheory/Proofs/UnitaryExistence/LcscAdelicUnitaryGroup.lean"
declarations: ["GlobalTheory.AdelicUnitaryTop.secondCountable_restrictedProduct", "GlobalTheory.AdelicUnitaryTop.properSpace_adicCompletion", "GlobalTheory.AdelicUnitaryTop.compactSpace_adicCompletionIntegers", "GlobalTheory.AdelicUnitaryTop.countable_heightOneSpectrum", "GlobalTheory.AdelicUnitaryTop.locallyCompact_finiteAdele", "GlobalTheory.AdelicUnitaryTop.secondCountable_finiteAdele", "GlobalTheory.AdelicUnitaryTop.t2Space_finiteAdeleRing_of_numberField", "GlobalTheory.AdelicUnitaryTop.secondCountable_infiniteAdele", "GlobalTheory.AdelicUnitaryTop.t2Space_infiniteAdeleRing_of_numberField_field", "GlobalTheory.AdelicUnitaryTop.locallyCompact_adele", "GlobalTheory.AdelicUnitaryTop.secondCountable_adele", "GlobalTheory.AdelicUnitaryTop.t2Space_adeleRing_numberField", "GlobalTheory.AdelicUnitaryTop.nonempty_homeomorph", "GlobalTheory.AdelicUnitaryTop.continuous_sigR", "GlobalTheory.AdelicUnitaryTop.lcsc_HA", "GlobalTheory.AdelicUnitaryTop.lcsc_adelicUnitary"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "740259d0cc2e9137fcc8b1edd3a81fea003d20131217b8adcd7c77a3a7630c06", "reformalizer": "gpt-6.2-sol", "total": 16, "undecided": 0, "verified": 16, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. The file opens:
* `MeasureTheory`;
* `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes` (this activates its scoped instances, in particular the module topology on `R ⊗[F] E`);
* `NumberField`, `IsDedekindDomain`, `Topology` and `Filter`;
* the scoped notations `TensorProduct` and `RestrictedProduct`.

All targets are theorems in the namespace `GlobalTheory.AdelicUnitaryTop`.

Notation: `Πʳ i, [R i, A i]` is the restricted product of the family $R_i$ with respect to the subsets $A_i$, along the cofinite filter. A subscript filter `_[𝓕]` indicates a different filter. `𝓞 F` is the ring of integers of $F$. `HeightOneSpectrum (𝓞 F)` is the set of finite places $v$; `v.adicCompletion F` is the completion $F_v$ and `v.adicCompletionIntegers F` its ring of integers $\mathcal O_v$. `FiniteAdeleRing (𝓞 F) F`, `InfiniteAdeleRing F` and `AdeleRing (𝓞 F) F` are the finite, infinite and full adele rings.

From `GenusMassVolumes`:
* `sigR R σ` is the ring endomorphism $\mathrm{id}_R\otimes\sigma$ of $R\otimes_F E$.
* `HA R σ J` is the unitary group of the base-changed form $J$ over $R\otimes_F E$, as a topological group.
* `AF F` is the adele ring.

Sections and their variables. Theorems take the variables mentioned in their statement, plus every instance variable whose variables are all included.
* `section Restricted` (D1) has no variables.
* `section Adeles` (D2–D12) has explicit `(F : Type)` with `[Field F]` and `[NumberField F]`. Every theorem there mentions `F`, so each takes these three arguments first.
* `section Tensor` (D13–D15) has, in order:
    * implicit types `{F E : Type}`;
    * `[Field F]`, `[Field E]`, `[Algebra F E]` and `[FiniteDimensional F E]`;
    * explicit `(R : Type)`;
    * `[CommRing R]`, `[Algebra F R]`, `[TopologicalSpace R]` and `[IsTopologicalRing R]`.

  Each theorem there mentions `R`, `F` and `E`, so it takes all ten in this order, then its own binders.

## D1. `GlobalTheory.AdelicUnitaryTop.secondCountable_restrictedProduct`

A theorem. Arguments, in order:
* implicit index type `ι : Type` with `[Countable ι]`;
* explicit family of types `R : ι → Type`;
* instance arguments: every `R i` carries a `TopologicalSpace` and is `SecondCountableTopology` (two families of instances, in that order);
* explicit subsets `A`, one subset of `R i` for each `i`;
* explicit `hA`: each `A i` is open.

Statement: the restricted product of the `R i` relative to the `A i` (over the cofinite filter) has `SecondCountableTopology`.

Proof:
1. `hS`: for every finset $T$ of indices, `cofinite ≤ 𝓟` of the complement of $T$. Proof: `le_principal_iff.2` applied to `compl_mem_cofinite` of the finiteness `finite_toSet` of $T$.
2. `hsc`: for every $T$, the restricted product over the principal filter of $T^c$ is second countable. Proof: `RestrictedProduct.isEmbedding_coe_of_principal.secondCountableTopology`.
3. `he T`: the inclusion from the principal-filter product into the cofinite one is an open embedding. Proof: `RestrictedProduct.isOpenEmbedding_inclusion_principal` with `hA` and `hS T`.
4. As instances, for each $T$ the range of `RestrictedProduct.inclusion R A (hS T)` is second countable. This is transported along `.symm` of the homeomorphism onto its range, which is `toHomeomorph` of the embedding underlying `he T`.
5. Apply `TopologicalSpace.secondCountableTopology_of_countable_cover`, using that each range is open (`(he T).isOpen_range`). The remaining goal is that the ranges cover everything.
6. Via `Set.eq_univ_of_forall` and `Set.mem_iUnion.2`, take a point $x$. `hx` says the set of $i$ with $x_i\notin A_i$ is finite, by `eventually_cofinite.1 x.2`. Use the finset `hx.toFinset`.
7. Apply `RestrictedProduct.exists_inclusion_eq_of_eventually R A (hS _)`. For $i$ outside the finset with hypothesis `hi`, argue `by_contra h` and conclude with `hi` and `simpa using h`.

## D2. `GlobalTheory.AdelicUnitaryTop.properSpace_adicCompletion`

A theorem. Arguments: `(F)`, `[Field F]`, `[NumberField F]`, explicit `v : HeightOneSpectrum (𝓞 F)`. Statement: `ProperSpace (v.adicCompletion F)`.

Proof: `refine` the reverse direction (`.2`) of the Mathlib criterion `Valued.integer.properSpace_iff_completeSpace_and_isDiscreteValuationRing_integer_and_finite_residueField`, with the triple
* completeness, by `inferInstance`;
* the integers form a DVR, by `inferInstanceAs` with `IsDiscreteValuationRing` of `v.adicCompletionIntegers F`;
* a finite residue field, from `Formalism.UG.P.glint_finite_residueField v`.

## D3. `GlobalTheory.AdelicUnitaryTop.compactSpace_adicCompletionIntegers`

A theorem. Arguments: `(F)`, `[Field F]`, `[NumberField F]`, explicit `v`. Statement: `CompactSpace (v.adicCompletionIntegers F)`. Proof: the forward direction of `Valued.integer.properSpace_iff_compactSpace_integer`, applied to D2 at `F` and `v`.

## D4. `GlobalTheory.AdelicUnitaryTop.countable_heightOneSpectrum`

A theorem. Arguments: `(F)`, `[Field F]`, `[NumberField F]`. Statement: `Countable (HeightOneSpectrum (𝓞 F))`.

Proof:
1. `𝓞 F` is countable. First $F$ is countable, since the coordinate map `equivFun` of `Module.finBasis ℚ F` is injective into a countable type. Then use injectivity of the coercion `RingOfIntegers.coe_injective`.
2. `Ideal (𝓞 F)` is countable. It is the image of the surjection sending a finset $s$ to `Ideal.span` of $s$. Surjectivity holds since every ideal is finitely generated (`IsNoetherian.noetherian I`, read as `I.FG`).
3. Conclude by `Function.Injective.countable` for the map taking a prime to its `asIdeal`, injective by `HeightOneSpectrum.ext`.

## D5. `GlobalTheory.AdelicUnitaryTop.locallyCompact_finiteAdele`

A theorem. Arguments: `(F)`, `[Field F]`, `[NumberField F]`. Statement: `LocallyCompactSpace (FiniteAdeleRing (𝓞 F) F)`.

Proof:
1. Provide a `Fact` that every $\mathcal O_v$ is open in $F_v$, via `Valued.isOpen_valuationSubring _`.
2. Add D2 as an instance family.
3. Apply `RestrictedProduct.locallyCompactSpace_of_addGroup` to the family $v\mapsto F_v$. The required eventual compactness is `.of_forall`: for each $v$, `isCompact_iff_compactSpace.2` of D3.

## D6. `GlobalTheory.AdelicUnitaryTop.secondCountable_finiteAdele`

A theorem. Arguments: `(F)`, `[Field F]`, `[NumberField F]`. Statement: `SecondCountableTopology (FiniteAdeleRing (𝓞 F) F)`.

Proof: add D2 and D4 as instances. Then apply D1 with:
* the family $v\mapsto F_v$;
* the subsets $v\mapsto \mathcal O_v$, as sets;
* the openness proofs `Valued.isOpen_valuationSubring _`.

## D7. `GlobalTheory.AdelicUnitaryTop.t2Space_finiteAdeleRing_of_numberField`

A theorem. Arguments: `(F)`, `[Field F]`, `[NumberField F]`. Statement: `T2Space (FiniteAdeleRing (𝓞 F) F)`. Proof: `inferInstanceAs` the Hausdorff property of the restricted product, over finite places $v$, of the $F_v$ relative to the $\mathcal O_v$.

## D8. `GlobalTheory.AdelicUnitaryTop.secondCountable_infiniteAdele`

A theorem. Arguments: `(F)`, `[Field F]`, `[NumberField F]`. Statement: `SecondCountableTopology (InfiniteAdeleRing F)`.

Proof:
1. For every infinite place $v$, the completion `v.Completion` is second countable. It embeds isometrically via `InfinitePlace.Completion.isometry_extensionEmbedding v`, and its `isEmbedding.secondCountableTopology` applies.
2. Conclude by `inferInstanceAs` second countability of the dependent function type over `InfinitePlace F` of the completions.

## D9. `GlobalTheory.AdelicUnitaryTop.t2Space_infiniteAdeleRing_of_numberField_field`

A theorem. Arguments: `(F)`, `[Field F]`, `[NumberField F]`. Statement: `T2Space (InfiniteAdeleRing F)`. Proof: `inferInstanceAs` the `T2Space` of the product over infinite places $v$ of `v.Completion`.

## D10. `GlobalTheory.AdelicUnitaryTop.locallyCompact_adele`

A theorem. Arguments: `(F)`, `[Field F]`, `[NumberField F]`. Statement: `LocallyCompactSpace (AdeleRing (𝓞 F) F)`. Proof (term mode): `haveI` D5 at `F`, then `inferInstanceAs` local compactness of the product of `InfiniteAdeleRing F` with the finite adele ring.

## D11. `GlobalTheory.AdelicUnitaryTop.secondCountable_adele`

A theorem. Arguments: `(F)`, `[Field F]`, `[NumberField F]`. Statement: `SecondCountableTopology (AdeleRing (𝓞 F) F)`. Proof: `haveI` D6 and D8 at `F`, then `inferInstanceAs` second countability of the product (infinite adeles first, then finite adeles).

## D12. `GlobalTheory.AdelicUnitaryTop.t2Space_adeleRing_numberField`

A theorem. Arguments: `(F)`, `[Field F]`, `[NumberField F]`. Statement: `T2Space (AdeleRing (𝓞 F) F)`. Proof: `haveI` D7 and D9 at `F`, then `inferInstanceAs` the Hausdorff property of the same product.

## D13. `GlobalTheory.AdelicUnitaryTop.nonempty_homeomorph`

A theorem. Arguments: the ten `section Tensor` variables in the order given in the Setting. Let $d$ = `Module.finrank F E`. Statement: there is (`Nonempty`) a homeomorphism (`≃ₜ`) from `R ⊗[F] E` to the function space `Fin d → R`.

Proof:
1. Record `IsModuleTopology R (R ⊗[F] E)`, true by `⟨rfl⟩` since the scoped topology is the module topology.
2. Deduce `IsTopologicalRing` of the tensor product from `IsModuleTopology.isTopologicalRing R _`.
3. Let `e` be the `equivFun` of the base-changed basis `Algebra.TensorProduct.basis R` of `Module.finBasis F E`, a linear equivalence with coordinate space.
4. Return the structure built from `e.toEquiv`. Both continuity fields come from `IsModuleTopology.continuous_of_linearMap`, applied to `e.toLinearMap` and to `e.symm.toLinearMap`.

## D14. `GlobalTheory.AdelicUnitaryTop.continuous_sigR`

A theorem. Arguments: the ten `section Tensor` variables, then explicit `σ : E →ₐ[F] E`. Statement: `sigR R σ` is `Continuous`.

Proof: the same two facts as in D13 (module topology by `⟨rfl⟩`, and topological ring). Then `IsModuleTopology.continuous_of_linearMap` applied to the linear map underlying `Algebra.TensorProduct.map` of `AlgHom.id R R` and `σ`.

## D15. `GlobalTheory.AdelicUnitaryTop.lcsc_HA`

A theorem. Arguments:
* the ten `section Tensor` variables;
* instances `[LocallyCompactSpace R]`, `[SecondCountableTopology R]` and `[T2Space R]`;
* explicit `σ : E →ₐ[F] E`;
* explicit `M : ℕ`;
* explicit `J`, an $M\times M$ matrix over `E`.

Statement: `HA R σ J` is locally compact, second countable and Hausdorff (a three-fold `∧`, in that order).

Proof: `apply` the external lemma `lcsc_HA` of the root namespace `UpperTheory.Reformulated.B.Yzd4` (written with the `_root_` prefix), and close all remaining goals with `assumption`.

## D16. `GlobalTheory.AdelicUnitaryTop.lcsc_adelicUnitary`

A theorem with no arguments; its statement is a single universally quantified proposition. For all
* `F E : Type`;
* instances `Field F`, `NumberField F`, `Field E`, `NumberField E`, `Algebra F E` (bound with instance brackets, in this order);
* `σ : E →ₐ[F] E`;
* `M : ℕ`;
* `J`, an $M\times M$ matrix over `E`;

the group `HA (AF F) σ J` over the adeles is locally compact, second countable and T2 (three-fold `∧`).

Proof:
1. Introduce `F E`, five anonymous instances, then `σ M J`.
2. `haveI` D10, D11 and D12 at `F`.
3. Finish with D15 applied to `AF F`, `σ`, `M`, `J`. Its `FiniteDimensional F E` and topological-ring arguments are found by instance search.
