---
module: "src/Formalism/SharpRestriction/GlobalSchurBounds/GeneralLinearActions/GenusMassVolumes.lean"
declarations: ["Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.AllSome", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsCMExt", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsHermND", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.hE", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.gramE", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.sigR", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.inclR", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.JR", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HR", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HFin", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HFinIn", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.hR", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.BR", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.qR", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.gramR", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HermR", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.pairHerm", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.ratTup", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.actTup", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.topTens", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measTens", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HA", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instTopologicalSpaceHA", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instMeasurableSpaceHAOfTopologicalSpace", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HA.mat", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.meanC", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.meanL", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SelfDual", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SelfDual.eq_of_test", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsContDensity", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsContDensityOn", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsFibreFamily", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.AF", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Ainf", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Af", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Fv", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measAF", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measAinf", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measAf", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measFv", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.pairA", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.fstA", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.sndA", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.evalV", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.singleV", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsCharAF", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.psiInf", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.psiV", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.projInf", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.projFin", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.projV", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsSB", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsProdInfFin", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.map_mem_HermR", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.hermOf", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measHerm", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SdW", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SdR", "Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SdHerm"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "68d00a43c19969e690c89a777a97752e1a5b337d9c243b15762c65f297bc6667", "reformalizer": "gpt-6.2-sol", "total": 73, "undecided": 14, "verified": 59, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. The whole file is one `noncomputable section`. Inside it, the namespace `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes` is opened and closed several times (five blocks). Each block begins with `open scoped TensorProduct` and with `open NumberField IsDedekindDomain MeasureTheory Topology`. Scoped instances declared in one block (with `scoped instance`) are active in later blocks, because each block reopens the same namespace.

Blocks and their section variables, in order:
1. Two top-level defs (D1, D2), then `section Alg` (D3–D19):
    * first, implicit types `{F E : Type}` with `[Field F]`, `[Field E]` and `[Algebra F E]`;
    * from D6 on, also explicit `(R : Type)` with `[CommRing R]` and `[Algebra F R]`.
2. `section Top` (D20–D27):
    * the same `{F E}` with its three instances;
    * after D22, also `(R : Type)`, `[CommRing R]`, `[Algebra F R]`, explicit `σ`, an $F$-algebra endomorphism of $E$, implicit `{M : ℕ}` and explicit `(J …)`, an $M\times M$ matrix over $E$.

   The block then continues at namespace level (no variables) with D28–D34.
3. `section Adeles` (D35–D38), with explicit `(F : Type)`, `[Field F]` and `[NumberField F]`.
4. `section AdeleAnalysis` (D39–D50) and `section Tuples` (D51–D60), with the variables stated in those entries.
5. `section More` (D61–D66) and `section HMeasures` (D67–D73), with the variables stated in those entries.

Rule for section variables (Lean 4):
* Definitions, abbrevs, structures and instances take exactly the section variables used by their header or body, including instances found by instance resolution.
* Theorems take the variables mentioned in their statement, plus instance variables whose variables are all included.
* Taken section variables come first, in `variable` order, followed by the declaration's own binders.

Throughout, `R ⊗[F] E` is the tensor product of $F$-algebras, written $R_E$. `GL (Fin M) A` is the group of invertible $M\times M$ matrices over $A$.

Helpers from `Formalism.UG` (context):
* `hform σ J x y` is $\sum_i\sum_j \sigma(x_i)\,J_{ij}\,y_j$, for a ring endomorphism $\sigma$, a square matrix $J$ and vectors $x, y$.
* `UJ σ J` is the subgroup of `GL n A` consisting of those $g$ with $g^{*}Jg = J$. Here $g^*$ is the $\sigma$-conjugate transpose `cT σ g`.
* `bc φ` is the group hom `GL n A →* GL n B` induced by a ring hom $\varphi$ on entries.

## D1. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.AllSome`

A def. Arguments: an implicit `α` in an arbitrary universe `Sort*`, then explicit predicates `P` and `Q` on `α` (each `α → Prop`). Its type is `Prop`. Value: there exists `a` with `P a`, and every `a` satisfying `P` also satisfies `Q`.

## D2. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsCMExt`

A def (`Prop`). Arguments, in order:
* explicit `F E : Type`;
* `[Field F]`, `[NumberField F]`, `[Field E]`, `[NumberField E]` and `[Algebra F E]`;
* explicit `σ : E →ₐ[F] E`.

Value, the conjunction of:
1. $F$ is totally real (`NumberField.IsTotallyReal F`);
2. $E$ is totally complex (`NumberField.IsTotallyComplex E`);
3. `Module.finrank F E = 2`;
4. for every ring hom `τ : E →+* ℂ` and every `x : E`, `τ (σ x)` equals `star (τ x)`, the complex conjugate.

So $E/F$ is a CM extension and $\sigma$ is its complex conjugation.

## D3. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsHermND`

A def (`Prop`) in `section Alg`. Arguments: `{F E}`, `[Field F]`, `[Field E]`, `[Algebra F E]`, then explicit `σ : E →ₐ[F] E`, implicit `{M : ℕ}`, and explicit `J`, an $M\times M$ matrix (`Matrix` indexed by `Fin M` twice) over `E`. Value: the conjunction of
* for all `i j`, applying `σ` to the entry of `J` at `(j, i)` gives the entry at `(i, j)` ($J$ is $\sigma$-Hermitian);
* `J.det ≠ 0`.

## D4. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.hE`

A def. Arguments: `{F E}` with the three instances; explicit `σ`; `{M : ℕ}`; explicit `J` ($M\times M$ over `E`); explicit vectors `x y : Fin M → E`. Its type is `E`. Value: `Formalism.UG.hform` applied to `σ` coerced to a ring hom `(σ : E →+* E)`, then to `J`, `x` and `y`.

## D5. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.gramE`

A def. Arguments: `{F E}` with instances; explicit `σ`; implicit `{M n : ℕ}`; explicit `J`; explicit `X`, an $n$-tuple of vectors in $E^M$ (type `Fin n → Fin M → E`). Its type is the $n\times n$ matrices over `E`. Value: the entry at `a b` is `hE` with `σ` and `J` evaluated at the vectors `X a` and `X b`: the Gram matrix of the tuple.

## D6. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.sigR`

A def. Arguments: `{F E}` with instances; explicit `R` with `[CommRing R]` and `[Algebra F R]`; explicit `σ`. Its type is ring homs from $R_E$ to $R_E$. Value: the underlying `toRingHom` of `Algebra.TensorProduct.map` applied to the identity `AlgHom.id F R` and `σ`, i.e. $\mathrm{id}_R\otimes\sigma$.

## D7. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.inclR`

A def. Arguments: `{F E}` with instances; explicit `R` with `[CommRing R]` and `[Algebra F R]`. (No `σ`.) Its type is ring homs `E →+* R ⊗[F] E`. Value: `toRingHom` of `Algebra.TensorProduct.includeRight`, ascribed the type of $F$-algebra homs from $E$ to $R_E$. That is $e\mapsto 1\otimes e$.

## D8. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.JR`

A def. Arguments: `{F E}` with instances; `(R)`, `[CommRing R]`, `[Algebra F R]`; `{M : ℕ}`; explicit `J` ($M\times M$ over `E`). Its type is $M\times M$ matrices over $R_E$. Value: `J.map (inclR R)`, entrywise base change.

## D9. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HR`

A def. Arguments: `{F E}` with instances; `(R)` with its two instances; explicit `σ`; `{M}`; explicit `J`. Its type is subgroups of `GL (Fin M)` over $R_E$. Value: `Formalism.UG.UJ` applied to the endomorphism `sigR R σ` and the matrix `JR R J`: the unitary group of the base-changed form over $R$.

## D10. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HFin`

A def. Arguments: as in D9. Its type is subgroups of `GL (Fin M)` over $R_E$. Value: the image (`Subgroup.map`) of the rational unitary group `Formalism.UG.UJ` of `(σ : E →+* E)` and `J` (a subgroup of `GL (Fin M) E`) under `Formalism.UG.bc (inclR R)`.

## D11. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HFinIn`

A def. Arguments: as in D9. Its type is subgroups of the group `HR R σ J` (as a type). Value: `Subgroup.subgroupOf` of `HFin R σ J` inside `HR R σ J`: the rational points viewed inside $H(R)$.

## D12. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.hR`

A def. Arguments: as in D9, followed by explicit vectors `x` and `y` in $R_E^M$ (functions on `Fin M`). Its type is $R_E$. Value: `Formalism.UG.hform` with the endomorphism `sigR R σ`, the matrix `JR R J`, and `x`, `y`.

## D13. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.BR`

A def. Arguments: `{F E}` with instances; `(R)` with instances; explicit `σ`; implicit `{M n : ℕ}`; explicit `J`; explicit tuples `X Y`, each an $n$-tuple of vectors in $R_E^M$. Its type is `R`. Value: the sum over `a` of the trace `Algebra.trace` (from $R_E$ to $R$) applied to `hR` (for `R`, `σ`, `J`) at the pair of vectors `X a` and `Y a`.

## D14. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.qR`

A def. Arguments: as in D9, then an explicit vector `x` in $R_E^M$. Its type is `R`. Value: the product of
* the image under `algebraMap F R` of $1/2 \in F$;
* the trace from $R_E$ down to $R$ (`Algebra.trace`) of `hR R σ J x x`.

## D15. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.gramR`

A def. Arguments: `{F E}` with instances; `(R)` with instances; `σ`; `{M n : ℕ}`; `J`; explicit tuple `X` ($n$ vectors in $R_E^M$). Its type is $n\times n$ matrices over $R_E$. Value: entry `a b` is `hR` (for `R`, `σ`, `J`) evaluated at `X a` and `X b`.

## D16. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HermR`

A def. Arguments: `{F E}` with instances; `(R)` with instances; explicit `σ`; explicit `n : ℕ`. Its type is `AddSubgroup` of the $n\times n$ matrices over $R_E$.

Value (`where`):
* `carrier`: the set of matrices $S$ such that, for all `a b`, `sigR R σ` applied to `S b a` equals `S a b`.
* `zero_mem'`: introduce `a b`, then `simp`.
* `add_mem'`: introduce `S T hS hT a b`. Then `simp only [Set.mem_setOf_eq] at *`, then `simp` with `map_add`, `hS a b` and `hT a b`.
* `neg_mem'`: introduce `S hS a b`. Then the same `simp only`, then `simp` with `map_neg` and `hS a b`.

## D17. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.pairHerm`

A def. Arguments: `{F E}` with instances; `(R)` with instances; `σ`; explicit `n : ℕ`; explicit `S T`, elements of `HermR R σ n`. Its type is `R`. Value: `algebraMap F R (1 / 2)` times the trace from $R_E$ to $R$ of
$$\sum_a\sum_b S_{ab}\,T_{ba}.$$
Here $S$ and $T$ are coerced to matrices, and the trace is the trace of $S T$.

## D18. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.ratTup`

A def. Arguments: `{F E}` with instances; `(R)` with instances (no `σ`); implicit `{M n : ℕ}`; explicit `X`, an $n$-tuple of vectors in $E^M$. Its type is $n$-tuples of vectors in $R_E^M$. Value: component `a i` is `inclR R (X a i)`.

## D19. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.actTup`

A def. Arguments: `{F E}` with instances; `(R)` with instances; implicit `{M n : ℕ}`; explicit `g`, an element of `GL (Fin M)` over $R_E$; explicit tuple `X` ($n$ vectors in $R_E^M$). Its type is the same kind of tuple. Value: component `a` is the matrix–vector product `mulVec` of `g` (coerced to a matrix) with `X a`.

## D20. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.topTens`

A `scoped instance` in `section Top`. Arguments: `{F E}`, `[Field F]`, `[Field E]`, `[Algebra F E]`; explicit `R : Type` with `[CommRing R]`, `[Algebra F R]` and `[TopologicalSpace R]`. Its type is `TopologicalSpace` on $R_E$. Value: `moduleTopology R` of $R_E$, the module topology over $R$.

## D21. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measTens`

A `scoped instance`. Arguments: exactly as in D20. Its type is `MeasurableSpace` on $R_E$. Value: `borel` of $R_E$, for the topology of D20.

## D22. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HA`

A def. Arguments: `{F E}` with the three instances; explicit `R : Type` with `[CommRing R]` and `[Algebra F R]`; explicit `σ`; `{M : ℕ}`; explicit `J`. Its type is `Type`. Value: `HR R σ J`, coerced to a type. It is a type synonym for the unitary group over $R$.

## D23. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instGroupHA`

An anonymous instance (auto-named). Arguments: the section variables `{F E}` with the three instances, `(R)`, `[CommRing R]`, `[Algebra F R]`, `(σ)`, `{M}`, `(J)`. Its type is `Group (HA R σ J)`. Value: `inferInstanceAs` the group structure of the subgroup `HR R σ J`.

## D24. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instTopologicalSpaceHA`

An anonymous instance. Arguments: the section variables as in D23, then its own `[TopologicalSpace R]`. Its type is `TopologicalSpace (HA R σ J)`. Value: `inferInstanceAs` the topology of `HR R σ J`. That is the subspace topology inside `GL`, built from the topology of D20.

## D25. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instMeasurableSpaceHAOfTopologicalSpace`

An anonymous instance. Arguments: as in D23, then `[TopologicalSpace R]`. Its type is `MeasurableSpace (HA R σ J)`. Value: `borel (HA R σ J)`.

## D26. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instMulActionSubtypeGeneralLinearGroupFinTensorProductMemSubgroupHRHFinInHA`

An anonymous instance. Arguments: as in D23. Its type is `MulAction` of the group `HFinIn R σ J` on `HA R σ J`. Value: `inferInstanceAs` the action of `HFinIn R σ J` on `HR R σ J`. This is the action of a subgroup on the ambient group by left multiplication.

## D27. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HA.mat`

A def. Arguments: as in D23, then explicit `h : HA R σ J`. Its type is `GL (Fin M)` over $R_E$. Value: `let h'` be `h` viewed as an element of `HR R σ J`; return its underlying element `h'.1`.

## D28. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.meanC`

Kind: def (top level of the namespace, no section variables). It is the normalised (average) value of a complex-valued function over a set.

Arguments, in order:
1. implicit `{G : Type}`;
2. instance `[MeasurableSpace G]`;
3. explicit `(μ : Measure G)`;
4. explicit `(𝓕 : Set G)`;
5. explicit `(f : G → ℂ)`.

Result type: `ℂ`.

Value: take the measure $\mu(\mathcal F)$ (an extended nonnegative real), convert it to a real number with `ENNReal.toReal`, and invert that real number (real inverse, so a set of measure $0$ or $\infty$ gives the scalar $0$). This real number acts by real scalar multiplication `•` on the Bochner set integral over $\mathcal F$ of $f$ with respect to $\mu$ (i.e. the integral against the restricted measure `μ.restrict 𝓕`). In formulas:
$$\mathrm{meanC}\ \mu\ \mathcal F\ f \;=\; \big(\mu(\mathcal F).\mathrm{toReal}\big)^{-1} \bullet \int_{h\in\mathcal F} f(h)\,d\mu(h).$$

## D29. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.meanL`

Kind: def (top level, no section variables). The analogue of `meanC` for functions valued in the extended nonnegative reals.

Arguments, in order:
1. implicit `{G : Type}`;
2. instance `[MeasurableSpace G]`;
3. explicit `(μ : Measure G)`;
4. explicit `(𝓕 : Set G)`;
5. explicit `(f : G → ENNReal)`.

Result type: `ENNReal`.

Value: the `ENNReal` inverse of $\mu(\mathcal F)$ (no conversion to reals), multiplied (ordinary product `*` in `ENNReal`, inverse on the left) by the lower Lebesgue integral `∫⁻` over the set $\mathcal F$ of $f$ with respect to $\mu$:
$$\mathrm{meanL}\ \mu\ \mathcal F\ f \;=\; \mu(\mathcal F)^{-1} \cdot \int^{-}_{h\in\mathcal F} f(h)\,d\mu(h).$$

## D30. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SelfDual`

Kind: def, a `Prop`-valued predicate (top level, no section variables). It says that $\mu$ is a Haar measure which is self-dual for the "pairing kernel" $\chi$, in the sense that Fourier inversion holds with the same measure on both sides.

Arguments, in order:
1. implicit `{V : Type}`;
2. instance `[AddCommGroup V]`;
3. instance `[TopologicalSpace V]`;
4. instance `[MeasurableSpace V]`;
5. explicit `(μ : Measure V)`;
6. explicit `(χ : V → V → ℂ)` (a two-variable complex kernel; $\chi(x,y)$ means `χ x y`).

Result type: `Prop`.

Value: a conjunction of two clauses.
- First clause: `μ` is an additive Haar measure, i.e. `Measure.IsAddHaarMeasure μ` (written with dot notation on `μ`).
- Second clause: for every function `Φ : V → ℂ`, if `Φ` is continuous (`Continuous Φ`), and has compact support (`HasCompactSupport Φ`), and the "transform" $T(y) := \int \Phi(x)\,\chi(x,y)\,d\mu(x)$ (Bochner integral over all of `V`, integrand the product `Φ x * χ x y` in this order) defines, as a function of $y$, a function `Integrable` with respect to `μ`, then for every `z : V` one has
$$\int T(y)\,\chi(y,z)\,d\mu(y) \;=\; \Phi(-z),$$
where the integrand is the product of $T(y)$ (the inner integral, written out in place) times `χ y z`, the outer integral is again a Bochner integral over the whole space against `μ`, and the right-hand side is `Φ` evaluated at the additive negation of `z`. The hypotheses are curried implications in the order continuity, compact support, integrability, and then a universal quantifier over `z` (with `z`'s type `V` inferred).

## D31. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SelfDual.eq_of_test`

Kind: theorem (top level, no section variables). Uniqueness of self-dual measures: two measures that are both self-dual for the same kernel coincide, as soon as one test function witnesses a nonzero value.

Arguments, in order:
1. implicit `{V : Type}`;
2. instances, in this order: `[AddCommGroup V]`, `[TopologicalSpace V]`, `[IsTopologicalAddGroup V]`, `[LocallyCompactSpace V]`, `[SecondCountableTopology V]`, `[MeasurableSpace V]`, `[BorelSpace V]`;
3. implicit measures `{μ ν : Measure V}` (two implicit binders, `μ` first, then `ν`);
4. implicit kernel `{χ : V → V → ℂ}`;
5. explicit `(hμ : SelfDual μ χ)`;
6. explicit `(hν : SelfDual ν χ)`;
7. explicit `(Φ : V → ℂ)`;
8. explicit `(hc : Continuous Φ)`;
9. explicit `(hs : HasCompactSupport Φ)`;
10. explicit `hI`: integrability, with respect to `μ`, of the function $y \mapsto \int \Phi(x)\,\chi(x,y)\,d\mu(x)$ (same inner transform $T_\mu$ as in `SelfDual`, integrand `Φ x * χ x y`), i.e. `Integrable` of that lambda against `μ`;
11. explicit `(z : V)`;
12. explicit `hz`: the statement $\Phi(-z) \neq 0$.

Conclusion: `ν = μ` (with `ν` on the left).

Proof, step by step:
1. From the first components `hμ.1` and `hν.1` put the facts "`μ` is an additive Haar measure" and "`ν` is an additive Haar measure" into the local context (anonymous `have`s, so they act as instances).
2. Call `e` the equation $\nu = c \bullet \mu$, where $c$ is the Haar scalar factor `Measure.addHaarScalarFactor ν μ`; this is obtained from the lemma `Measure.isAddLeftInvariant_eq_smul` applied to `ν` and `μ` (this is where local compactness, second countability, Borel-ness and the topological group structure are used). Then `set` the abbreviation `c : NNReal` for this factor (recording its definition), so $c$ replaces the factor everywhere.
3. Prove `hT`: for every $y$, the $\nu$-transform equals $c$ times the $\mu$-transform, $\int \Phi(x)\chi(x,y)\,d\nu(x) = (c:\mathbb C)\cdot \int \Phi(x)\chi(x,y)\,d\mu(x)$. After introducing $y$, rewrite with `e`, then with `integral_smul_nnreal_measure` (integral against an `NNReal`-scaled measure is the scaled integral), then `NNReal.smul_def`, then `Complex.real_smul` (real scalar action on ℂ is multiplication by the cast).
4. Let `h1` be the inversion identity for $\mu$: apply the second component `hμ.2` to `Φ`, `hc`, `hs`, `hI` and `z`, giving $\int T_\mu(y)\chi(y,z)\,d\mu(y) = \Phi(-z)$.
5. Prove `hI'`: the $\nu$-transform is integrable with respect to $\nu$. Simplify with `hT` (only), rewrite the measure by `e`, and conclude by taking `hI`, multiplying by the constant $(c:\mathbb C)$ (`Integrable.const_mul`), and then passing to the scaled measure (`Integrable.smul_measure_nnreal`).
6. Let `h2` be the inversion identity for $\nu$: `hν.2` applied to `Φ`, `hc`, `hs`, `hI'`, `z`. Simplify it with `hT` (only), so the inner integrals become $(c:\mathbb C)\cdot T_\mu(y)$, and then rewrite in `h2` using the same chain as in step 3 (namely `e`; then `integral_smul_nnreal_measure`; then the unfolding lemma `NNReal.smul_def`; finally `Complex.real_smul`), so that `h2` reads $c \cdot \int (c\cdot T_\mu(y))\,\chi(y,z)\,d\mu(y) = \Phi(-z)$.
7. Prove `h3`: $\int (c\cdot T_\mu(y))\,\chi(y,z)\,d\mu(y) = c\cdot \int T_\mu(y)\,\chi(y,z)\,d\mu(y)$. Rewrite the right side backwards with `integral_const_mul`, and then close by `integral_congr_ae` with an everywhere-true pointwise equality (`ae_of_all`), each pointwise identity being proved by `ring`.
8. Rewrite `h2` with `h3`, then `h1`, then reassociate (`mul_assoc` from right to left), giving $c\cdot c\cdot \Phi(-z) = \Phi(-z)$.
9. Get `h4`: $(c:\mathbb C)\cdot(c:\mathbb C) = 1$ via `mul_right_cancel₀` with the nonvanishing hypothesis `hz`, the needed equation $c\cdot c\cdot\Phi(-z) = 1\cdot\Phi(-z)$ coming from rewriting with `h2` and `one_mul`.
10. Get `h5`: $c\cdot c = 1$ in `NNReal`, by `exact_mod_cast` from `h4`.
11. Get `h6`: $c = 1$. First transfer to reals ($(c:\mathbb R)\cdot c = 1$, by casting `h5`), then deduce $(c:\mathbb R)=1$ by `nlinarith` using the nonnegativity fact `c.coe_nonneg`, and cast back.
12. Finish by rewriting the goal with `e`, then `h6`, then `one_smul`, so the goal $c\bullet\mu = \mu$ becomes $1\bullet\mu=\mu$ and closes.

## D32. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsContDensity`

Kind: def, a `Prop` (top level, no section variables). It expresses that the push-forward-type set function "integrate $\Phi$ over the preimage under $f$ of the image under $\iota$ of $S$" has a continuous density $g$ with respect to $\nu$ on compact sets.

Arguments, in order:
1. implicit types `{V X Y : Type}` (three binders, in order `V`, `X`, `Y`);
2. instances `[MeasurableSpace V]`, then `[TopologicalSpace X]`, then `[MeasurableSpace X]` (no structure on `Y`);
3. explicit `(μ : Measure V)`;
4. explicit `(f : V → Y)`;
5. explicit `(ι : X → Y)`;
6. explicit `(ν : Measure X)`;
7. explicit `(Φ : V → ℂ)`;
8. explicit `(g : X → ℂ)`.

Result type: `Prop`.

Value: the conjunction of
- `Continuous g`, and
- for every `S : Set X` with `IsCompact S`: the Bochner set integral of `Φ` against `μ` over the set $f^{-1}(\iota(S))$ (preimage `⁻¹'` under `f` of the image `''` of `S` under `ι`) equals the Bochner set integral of `g` over `S` against `ν`:
$$\int_{v\in f^{-1}(\iota(S))} \Phi(v)\,d\mu(v) = \int_{b\in S} g(b)\,d\nu(b).$$

## D33. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsContDensityOn`

Kind: def, a `Prop` (top level, no section variables). Relative version of `IsContDensity` on a subset `B`.

Arguments, in order:
1. implicit types `{V X Y : Type}`;
2. instances `[MeasurableSpace V]`, `[TopologicalSpace X]`, `[MeasurableSpace X]`;
3. explicit `(μ : Measure V)`;
4. explicit `(f : V → Y)`;
5. explicit `(ι : X → Y)`;
6. explicit `(ν : Measure X)`;
7. explicit `(B : Set X)`;
8. explicit `(Φ : V → ℂ)`;
9. explicit `(g : X → ℂ)`.

Result type: `Prop`.

Value: the conjunction of
- `ContinuousOn g B`, and
- for every `S : Set X`, if `IsCompact S` and then (a second curried hypothesis) $S \subseteq B$, the same identity as in `IsContDensity`: the set integral of `Φ` against `μ` over $f^{-1}(\iota(S))$ equals the set integral of `g` over `S` against `ν`.

## D34. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsFibreFamily`

Kind: def, a `Prop` (top level, no section variables). It says that `fib` is a disintegration of $\mu|_U$ along the fibres of $f$ over the points $\iota(b)$, with continuity of fibre integrals on `B`.

Arguments, in order:
1. implicit types `{V X Y : Type}`;
2. instances, in order: `[TopologicalSpace V]`, `[MeasurableSpace V]`, `[TopologicalSpace X]`, `[MeasurableSpace X]`;
3. explicit `(μ : Measure V)`;
4. explicit `(f : V → Y)`;
5. explicit `(ι : X → Y)`;
6. explicit `(U : Set V)`;
7. explicit `(ν : Measure X)`;
8. explicit `(B : Set X)`;
9. explicit `(fib : X → Measure V)`.

Result type: `Prop`.

Value: a three-fold conjunction (right-nested, `P₁ ∧ (P₂ ∧ P₃)`):
- P₁ (concentration on fibres): for every `b`, the measure `fib b` gives mass $0$ to the complement `ᶜ` of the set $f^{-1}(\{\iota(b)\}) \cap U$ (preimage under `f` of the singleton of `ι b`, intersected with `U`); i.e. `fib b` applied to that complement equals `0`.
- P₂ (disintegration): for every `φ : V → ENNReal` that is `Measurable`, the lower Lebesgue integral of `φ` over the set `U` against `μ` equals the iterated lower integral $\int^{-}\big(\int^{-}\varphi(v)\,d(\mathrm{fib}\ b)(v)\big)\,d\nu(b)$, both integrals `∫⁻` over the whole space (the inner one against `fib b`, the outer one in `b` against `ν`).
- P₃ (regularity on `B`): for every real-valued `φ : V → ℝ`, if `φ` is continuous, has compact support, and its topological support `tsupport φ` is contained in `U` (three curried hypotheses in this order), then both: (a) for every `b` in `B` (bounded quantifier `∀ b ∈ B`), `φ` is `Integrable` with respect to `fib b`; and (b) the function $b \mapsto \int \varphi(v)\,d(\mathrm{fib}\ b)(v)$ (real Bochner integral over all of `V`) is `ContinuousOn` the set `B`.

## D35. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.AF`

Kind: abbrev (reducible def), declared inside `section Adeles`, whose section variables are an explicit type `F` together with the instances `Field F` and `NumberField F`. All three are used here (the ring of integers and its Dedekind structure need `NumberField F`).

Arguments, in order: explicit `(F : Type)`, instance `[Field F]`, instance `[NumberField F]`.

Value (a `Type`): the adele ring of the number field `F`, namely Mathlib's `AdeleRing` taken with Dedekind domain `𝓞 F` (the ring of integers `NumberField.RingOfIntegers F`) and fraction field `F`, i.e. `AdeleRing (𝓞 F) F`.

## D36. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Ainf`

Kind: abbrev in `section Adeles`.

Arguments, in order: explicit `(F : Type)` and the instance `[Field F]` only. The infinite adele ring needs no `NumberField` structure, so by the rule for definitions the unused section instance `NumberField F` is not taken.

Value (a `Type`): the infinite adele ring of `F`, i.e. `NumberField.InfiniteAdeleRing F` (product of the completions of `F` at its infinite places).

## D37. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Af`

Kind: abbrev in `section Adeles`.

Arguments, in order: explicit `(F : Type)`, instance `[Field F]`, instance `[NumberField F]`.

Value (a `Type`): the finite adele ring of `F` relative to its ring of integers, `IsDedekindDomain.FiniteAdeleRing` applied to `𝓞 F` and then `F`.

## D38. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Fv`

Kind: abbrev in `section Adeles`.

Arguments, in order: explicit `(F : Type)`, instance `[Field F]`, instance `[NumberField F]`, then its own explicit argument `(v : HeightOneSpectrum (𝓞 F))` (a finite place of `F`, i.e. a height-one prime of the ring of integers; `HeightOneSpectrum` is `IsDedekindDomain.HeightOneSpectrum`).

Value (a `Type`): the `v`-adic completion of `F`, written with dot notation on `v` as `adicCompletion` with field argument `F`; i.e. `IsDedekindDomain.HeightOneSpectrum.adicCompletion F v`.

## D39. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measAF`

Kind: a **scoped instance** (declared with the `scoped` modifier, so it is only active where the namespace `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes` is open), with the explicit name `measAF`. It is the first declaration of `section AdeleAnalysis`, whose section variables are: an implicit type `F`, then instance arguments `[Field F]` and `[NumberField F]` (at this point $F$ is still implicit).

Arguments, in order: implicit `{F : Type}`; instance `[Field F]`; instance `[NumberField F]`. Nothing else.

Type: `MeasurableSpace (AF F)`, i.e. a σ-algebra on the adele ring $\mathbb A_F$.

Value: `borel _` — the Borel σ-algebra of the existing topology on `AF F` (the placeholder is the carrier type, filled by unification).

## D40. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measAinf`

Kind: scoped instance named `measAinf`, same section and same section variables as D39.

Arguments, in order: implicit `{F : Type}` and instance `[Field F]` only. The infinite adele ring and its topology need no `NumberField` structure, so the section instance `NumberField F` is unused and not taken.

Type: `MeasurableSpace (Ainf F)` (a σ-algebra on the infinite adeles $\mathbb A_{F,\infty}$).

Value: the Borel σ-algebra, written `borel _`.

## D41. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measAf`

Kind: scoped instance named `measAf`, same section and section variables as D39.

Arguments, in order: implicit `{F : Type}`; instance `[Field F]`; instance `[NumberField F]`.

Type: `MeasurableSpace (Af F)` (a σ-algebra on the finite adeles $\mathbb A_{F,f}$).

Value: `borel _`, the Borel σ-algebra of its topology.

## D42. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measFv`

Kind: scoped instance named `measFv`, same section and section variables as D39, plus one own explicit argument.

Arguments, in order: implicit `{F : Type}`; instance `[Field F]`; instance `[NumberField F]`; explicit `v`, a height-one prime of the ring of integers, of type `HeightOneSpectrum (𝓞 F)` (here `𝓞 F` is the ring of integers of $F$, notation from the opened `NumberField` namespace).

Type: `MeasurableSpace (Fv F v)`, a σ-algebra on the $v$-adic completion $F_v$.

Value: `borel _` (Borel σ-algebra).

## D43. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.pairA`

Kind: def. Immediately before it the section issues `variable (F)`, so from here to the end of `section AdeleAnalysis` (D43–D50) the variable $F$ is an **explicit** argument, still followed by the two instance arguments.

Arguments, in order: explicit `(F : Type)`; instance `[Field F]`; instance `[NumberField F]`; explicit `x : Ainf F`; explicit `y : Af F`.

Result type: `AF F`.

Value: the anonymous ordered pair $(x, y)$, written `(x, y)`. This typechecks because Mathlib's adele ring `AdeleRing (𝓞 F) F` is by definition the product of the infinite adele ring (first factor) with the finite adele ring (second factor). So `pairA F x y` is the adele whose archimedean part is $x$ and whose finite part is $y$.

## D44. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.fstA`

Kind: def.

Arguments, in order: explicit `(F : Type)`; instance `[Field F]`; instance `[NumberField F]`. No further arguments.

Type: an $F$-algebra homomorphism from the adeles to the infinite adeles, `AF F →ₐ[F] Ainf F`.

Value: Mathlib's first-projection algebra homomorphism out of a product, `AlgHom.fst`, applied explicitly to three arguments in this order: the base ring `F`, the first factor `Ainf F`, the second factor `Af F`. (Its literal type is the product of the two factors to the first one, which agrees definitionally with the stated type.)

## D45. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.sndA`

Kind: def.

Arguments, in order: explicit `(F : Type)`; instance `[Field F]`; instance `[NumberField F]`.

Type: `AF F →ₐ[F] Af F` ($F$-algebra map from adeles to finite adeles).

Value: the second-projection algebra homomorphism `AlgHom.snd`, applied explicitly to `F`, then `Ainf F`, then `Af F` (same three arguments, same order, as in D44).

## D46. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.evalV`

Kind: def.

Arguments, in order: explicit `(F : Type)`; instance `[Field F]`; instance `[NumberField F]`; explicit `v : HeightOneSpectrum (𝓞 F)`.

Type: an $F$-algebra homomorphism (arrow `→ₐ[F]`) whose source is `Af F` and whose target is the completion `Fv F v`.

Value: a structure instance written with the `{ s with … }` syntax. The source structure $s$ is the evaluation ring homomorphism of restricted products, `RestrictedProduct.evalRingHom R v`, where $R$ is the family of completions indexed by height-one primes, given as the lambda sending `w : HeightOneSpectrum (𝓞 F)` to `w.adicCompletion F` (the binder type of `w` is written explicitly); this ring hom takes a finite adele to its $v$-component. All ring-hom fields are copied from $s$, and the one extra field needed for an algebra hom, `commutes'`, is supplied as `fun _ => rfl` (compatibility with the structure maps from $F$ holds by definitional unfolding).

## D47. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.singleV`

Kind: def, preceded by `open Classical in`, so the def is elaborated with classical decidability available (this supplies the decidable equality on height-one primes required by the `single` construction).

Arguments, in order: explicit `(F : Type)`; instance `[Field F]`; instance `[NumberField F]`; explicit `v : HeightOneSpectrum (𝓞 F)`; explicit `y : Fv F v`.

Result type: `Af F`.

Value: `RestrictedProduct.single A v y`, where the first explicit argument $A$ is the family of integer subrings, the lambda sending `w : HeightOneSpectrum (𝓞 F)` (binder type written) to `w.adicCompletionIntegers F`; the next two arguments are `v` and `y`. Mathematically: the finite adele whose $v$-coordinate is $y$ and whose other coordinates are all $0$.

## D48. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsCharAF`

Kind: def, a predicate (`Prop`).

Arguments, in order: explicit `(F : Type)`; instance `[Field F]`; instance `[NumberField F]`; explicit `ψ`, an additive character of the adeles with complex values, of type `AddChar (AF F) ℂ`.

Value (with ψ coerced to a function wherever it is applied): the right-nested conjunction of four clauses, $P_1\wedge(P_2\wedge(P_3\wedge P_4))$, written without extra parentheses:

- $P_1$: `Continuous ψ`;
- $P_2$: every value has norm one: for all `x` (in `AF F`), `‖ψ x‖ = 1`;
- $P_3$: ψ is trivial on the diagonal copy of $F$: for all `a : F`, $\psi$ applied to `algebraMap F (AF F) a` equals $1$;
- $P_4$: ψ is nontrivial: there exists `x` with `ψ x ≠ 1`.

## D49. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.psiInf`

Kind: def.

Arguments, in order: explicit `(F : Type)`; instance `[Field F]`; instance `[NumberField F]`; explicit `ψ : AddChar (AF F) ℂ`; explicit `x : Ainf F`.

Result type: `ℂ`.

Value: ψ evaluated at the adele with infinite part $x$ and finite part zero, i.e. `ψ (pairA F x 0)` (D43 with explicit first argument `F`).

## D50. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.psiV`

Kind: def; the last declaration of `section AdeleAnalysis`.

Arguments, in order: explicit `(F : Type)`; instance `[Field F]`; instance `[NumberField F]`; explicit `ψ : AddChar (AF F) ℂ`; explicit `v : HeightOneSpectrum (𝓞 F)`; explicit `y : Fv F v`.

Result type: `ℂ`.

Value: ψ evaluated at the adele whose infinite part is $0$ and whose finite part is `singleV F v y` (D47), i.e. $\psi$ applied to `pairA F 0 (singleV F v y)`.

## D51. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.projInf`

Kind: def. This opens `section Tuples`, whose single `variable` line introduces, in this order: implicit types `F` and `E` (both of type `Type`), then instance arguments `[Field F]`, `[NumberField F]`, `[Field E]`, `[Algebra F E]`. Every declaration D51–D57 and D59–D60 mentions $F$ and $E$ (through tensor products over $F$ with $E$), so each of them begins with exactly these six binders: `{F : Type}`, `{E : Type}`, `[Field F]`, `[NumberField F]`, `[Field E]`, `[Algebra F E]`. (D58 is the exception; see there.)

Notation used in D51–D60. Tensor products are over $F$ (scoped notation `⊗[F]`). Write $\mathbb A\otimes E$ for `AF F ⊗[F] E`, $\mathbb A_\infty\otimes E$ for `Ainf F ⊗[F] E`, $\mathbb A_f\otimes E$ for `Af F ⊗[F] E`, and $F_v\otimes E$ for `Fv F v ⊗[F] E`. For a type $Q$ and naturals $n, M$, write $\mathrm{Arr}(Q)$ for the curried array type `Fin n → Fin M → Q` (outer index in `Fin n`, inner index in `Fin M`; i.e. an $n$-tuple of length-$M$ vectors).

Arguments of `projInf`, in order: the six section binders above; then implicit `{M : ℕ}`; implicit `{n : ℕ}` (declared together as `{M n : ℕ}`, $M$ first); explicit `X : Arr(𝔸⊗E)`, i.e. of type `Fin n → Fin M →` $\mathbb A\otimes E$.

Result type: $\mathrm{Arr}(\mathbb A_\infty\otimes E)$.

Value: entrywise base change along the first projection: `fun a i => T (X a i)`, where $T$ is the tensor-product algebra map `Algebra.TensorProduct.map f g` with `f := fstA F` (D44) and `g := AlgHom.id F E` (identity on $E$). Thus `T` sends $\alpha\otimes e$ to $\alpha_\infty\otimes e$.

## D52. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.projFin`

Kind: def (section `Tuples`).

Arguments, in order: the six section binders `{F}`, `{E}`, `[Field F]`, `[NumberField F]`, `[Field E]`, `[Algebra F E]`; implicit `{M : ℕ}`; implicit `{n : ℕ}`; explicit `X` of type $\mathrm{Arr}(\mathbb A\otimes E)$.

Result type: $\mathrm{Arr}(\mathbb A_f\otimes E)$.

Value: same pattern as D51 with the second projection: `fun a i =>` applied to `X a i` the map `Algebra.TensorProduct.map (sndA F) g` with $g$ the identity algebra hom `AlgHom.id F E`.

## D53. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.projV`

Kind: def (section `Tuples`).

Arguments, in order: the six section binders; explicit `v : HeightOneSpectrum (𝓞 F)`; then implicit `{M : ℕ}`; implicit `{n : ℕ}`; explicit `X` of type $\mathrm{Arr}(\mathbb A_f\otimes E)$. (Note $v$ comes **before** the implicit naturals.)

Result type: $\mathrm{Arr}(F_v\otimes E)$, i.e. `Fin n → Fin M →` $F_v\otimes E$.

Value: `fun a i =>` the image of `X a i` under the tensor-product algebra map `Algebra.TensorProduct.map (evalV F v) g`, with $g$ = `AlgHom.id F E`; evaluation at $v$ (D46) on the adelic factor, identity on $E$.

## D54. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.sizeInf`

Kind: def (section `Tuples`).

Arguments, in order: five of the section binders, namely `{F}`, `{E}`, `[Field F]`, `[Field E]`, `[Algebra F E]` (only infinite adeles and infinite places occur, so the instance `NumberField F` is unused and not taken); implicit `{d : ℕ}`; explicit `b`, an $F$-basis of $E$ indexed by `Fin d`, of type `Module.Basis (Fin d) F E`; explicit `y` of type $\mathbb A_\infty\otimes E$.

Result type: `ℝ`.

Value: let $\beta$ be the base-changed basis `Algebra.TensorProduct.basis (Ainf F) b` (a basis of $\mathbb A_\infty\otimes E$ over `Ainf F`, indexed by `Fin d`). Then the value is
$$\sum_{k}\ \sum_{v : \texttt{InfinitePlace F}} \big\| (\beta.\mathrm{repr}\ y)\ k\ v \big\|,$$
written `∑ k, ∑ v : InfinitePlace F, ‖…‖`: the outer sum runs over all `k : Fin d`, the inner over all infinite places `v` of $F$ (binder type written explicitly); `β.repr y` is the coordinate finsupp of $y$, its value at $k$ is an element of `Ainf F` (a function on infinite places), which is then evaluated at $v$ to give an element of the completion at $v$, whose norm is taken.

## D55. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.sizeTup`

Kind: def (section `Tuples`).

Arguments, in order: five of the section binders, namely `{F}`, `{E}`, `[Field F]`, `[Field E]`, `[Algebra F E]` (only infinite adeles and infinite places occur, so the instance `NumberField F` is unused and not taken); implicit `{d : ℕ}`, `{M : ℕ}`, `{n : ℕ}` (in that order, declared as `{d M n : ℕ}`); explicit `b`, a basis of type `Module.Basis (Fin d) F E`; explicit `X` of type $\mathrm{Arr}(\mathbb A_\infty\otimes E)$.

Result type: `ℝ`.

Value: a double sum (written with two `∑` binders), outer over all `a : Fin n`, inner over all `i : Fin M`, of the summand `sizeInf b (X a i)`, i.e. D54 at basis $b$ and entry `X a i`.

## D56. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.RapidDecay`

Kind: def, a predicate (`Prop`), in section `Tuples`.

Arguments, in order: five of the section binders, namely `{F}`, `{E}`, `[Field F]`, `[Field E]`, `[Algebra F E]` (only infinite adeles and infinite places occur, so the instance `NumberField F` is unused and not taken); implicit `{d : ℕ}`, `{M : ℕ}`, `{n : ℕ}`; explicit `b`, a basis of type `Module.Basis (Fin d) F E`; explicit `Φ`, a complex-valued function on $\mathrm{Arr}(\mathbb A_\infty\otimes E)$, i.e. of type $\mathrm{Arr}(\mathbb A_\infty\otimes E)\to$ `ℂ`.

Value: for every `N : ℕ` there exists `C : ℝ` such that for every `X` (of type $\mathrm{Arr}(\mathbb A_\infty\otimes E)$, inferred),
$$\|\Phi\,X\| \cdot \big(1 + \texttt{sizeTup}\ b\ X\big)^{N} \le C,$$
where the power is the natural-number power and binds tighter than the product (Lean: norm of `Φ X`, times `(1 + sizeTup b X) ^ N`, then `≤ C`).

## D57. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.latV`

Kind: def (section `Tuples`).

Arguments, in order: the six section binders; implicit `{d : ℕ}`, `{M : ℕ}`, `{n : ℕ}`; explicit `b`, a basis of type `Module.Basis (Fin d) F E`; explicit `v : HeightOneSpectrum (𝓞 F)`.

Result type: `Set` of $\mathrm{Arr}(F_v\otimes E)$, i.e. a set of functions `Fin n → Fin M →` $F_v\otimes E$.

Value: the set-builder set `{Y | …}` of those `Y` such that for all `a`, `i`, `k` (types inferred: `Fin n`, `Fin M`, `Fin d`), the $k$-th coordinate of `Y a i` with respect to the base-changed basis $\beta_v$ (built by `Algebra.TensorProduct.basis` from the algebra `Fv F v` and the basis `b`) lies in the valuation ring at $v$; precisely: `β_v.repr (Y a i) k` is a member of `v.adicCompletionIntegers F`.

## D58. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsSB`

Kind: def, a predicate (`Prop`), in section `Tuples`, but it mentions neither $F$ nor $E$, so **none** of the section variables are included.

Arguments, in order: implicit `{V : Type}`; instance `[TopologicalSpace V]`; explicit `Φ : V → ℂ`.

Value: `IsLocallyConstant Φ ∧ HasCompactSupport Φ` ($\Phi$ is locally constant and compactly supported, i.e. Schwartz–Bruhat on a totally disconnected space).

## D59. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsProdInfFin`

Kind: def, a predicate (`Prop`), in section `Tuples`.

Arguments, in order: the six section binders; implicit `{M : ℕ}`; implicit `{n : ℕ}`; then three explicit complex-valued functions:
- `Φ` on $\mathrm{Arr}(\mathbb A\otimes E)$ (type $\mathrm{Arr}(\mathbb A\otimes E)\to$ `ℂ`);
- `Φinf` on $\mathrm{Arr}(\mathbb A_\infty\otimes E)$ (to `ℂ`);
- `Φf` on $\mathrm{Arr}(\mathbb A_f\otimes E)$ (to `ℂ`).

Value: for every `X` (in $\mathrm{Arr}(\mathbb A\otimes E)$), `Φ X` equals the product of `Φinf (projInf X)` and `Φf (projFin X)` (D51, D52, with all their implicit arguments inferred), in that order of factors.

## D60. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsPureFin`

Kind: def, a predicate (`Prop`), last declaration of section `Tuples`.

Arguments, in order: the six section binders; implicit `{d : ℕ}`, `{M : ℕ}`, `{n : ℕ}`; explicit `b`, a basis of type `Module.Basis (Fin d) F E`; explicit `Φf`, of type $\mathrm{Arr}(\mathbb A_f\otimes E)\to$ `ℂ`; explicit `Φv`, a dependent family of local functions: for each `v : HeightOneSpectrum (𝓞 F)` a function $\mathrm{Arr}(F_v\otimes E)\to$ `ℂ` (a Π-type written with `∀ v : HeightOneSpectrum (𝓞 F), …`).

Value: the right-nested conjunction $Q_1\wedge(Q_2\wedge Q_3)$:

- $Q_1$: for every `v`, `IsSB (Φv v)` (D58; the topology on $\mathrm{Arr}(F_v\otimes E)$ is found by instance search);
- $Q_2$: for all but finitely many `v` — expressed as the eventually-quantifier `∀ᶠ v in Filter.cofinite` — the function `Φv v` equals the indicator function of the lattice set `latV b v` (D57, with $M, n$ inferred) with value the constant function `1`, i.e. `(latV b v).indicator 1`;
- $Q_3$: for every `X` (in $\mathrm{Arr}(\mathbb A_f\otimes E)$), `Φf X` equals the finite product (`finprod`, notation `∏ᶠ v, …`) over all `v` of `Φv v (projV v X)` (D53).

## D61. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.map_mem_HermR`

Kind: theorem (stated in the section `More` of the fourth namespace block).

Arguments, in this exact order (the first seven come from the section `variable` line, the rest are the theorem's own binders):

1. implicit `{F}` of type `Type`;
2. implicit `{E}` of type `Type`;
3. instance argument: `Field` structure on $F$;
4. instance argument: `Field` structure on $E$;
5. instance argument: an $F$-algebra structure on $E$ (`Algebra F E`);
6. explicit `(R : Type)`;
7. instance arguments, in order: commutative ring structure on $R$ (`CommRing`), then an $F$-algebra structure on $R$ (`Algebra F R`);
8. explicit `σ`, an $F$-algebra homomorphism from $E$ to itself (type `E →ₐ[F] E`);
9. implicit `{n : ℕ}`;
10. explicit `T`, a square matrix over $E$ whose rows and columns are both indexed by `Fin n`;
11. explicit hypothesis `hT`: for every pair of indices $a, b$ one has $\sigma(T_{b\,a}) = T_{a\,b}$ (written with `σ` applied to the entry `T b a`, equated to the entry `T a b`).

Statement: the matrix obtained from $T$ by applying the ring map `inclR R` (that is, $e \mapsto 1 \otimes e$ from $E$ into $R \otimes_F E$) to every entry, i.e. `Matrix.map` of $T$ along `inclR R`, lies in the additive subgroup `HermR R σ n` (membership `∈`).

Proof sketch: membership in `HermR R σ n` is by definition the condition that for all indices $a, b$, applying `sigR R σ` to the $(b,a)$ entry gives the $(a,b)$ entry. So one introduces $a$ and $b$ and closes the goal by `simp`, unfolding `sigR` and `inclR`, rewriting entries of a mapped matrix with `Matrix.map_apply`, and using the specialised hypothesis `hT a b`. Mathematically: `sigR R σ` sends $1 \otimes T_{ba}$ to $1 \otimes \sigma(T_{ba}) = 1 \otimes T_{ab}$.

## D62. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.hermOf`

Kind: definition (section `More`).

Arguments: exactly the same eleven arguments, with the same names, binder kinds and order, as D61 `map_mem_HermR`: implicit $F$, $E$ : `Type`; instances `Field F`, `Field E`, `Algebra F E`; explicit `R : Type`; instances `CommRing R`, `Algebra F R`; explicit `σ : E →ₐ[F] E`; implicit `n : ℕ`; explicit $T$ an `Fin n`-indexed square matrix over $E$; explicit `hT` stating $\sigma(T_{ba}) = T_{ab}$ for all $a, b$.

Result type: the type of elements of the additive subgroup `HermR R σ n` (the subgroup coerced to a type, i.e. a subtype of the $n\times n$ matrices over $R\otimes_F E$).

Value: the element built with the anonymous constructor from the pair (matrix, proof), where the matrix is $T$ mapped entrywise by `inclR R` and the proof is the term `map_mem_HermR R σ T hT` (D61, applied to explicit arguments $R$, `σ`, $T$, `hT`).

## D63. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.instMulActionTup`

Kind: instance, named `instMulActionTup` (section `More`, after the second `variable` line that adds `σ`, $M$, $J$).

Arguments, in order:

1. implicit $F$ : `Type`; 2. implicit $E$ : `Type`;
3. instances `Field F`, then `Field E`, then `Algebra F E`;
4. explicit `R : Type`;
5. instances `CommRing R`, then `Algebra F R`;
6. explicit `σ : E →ₐ[F] E`;
7. implicit `{M : ℕ}`;
8. explicit $J$, an $M\times M$ matrix over $E$ (rows and columns indexed by `Fin M`);
9. explicit `(n : ℕ)` (the instance's own binder).

Type: a multiplicative action `MulAction` of the group `HA R σ J` (the earlier type synonym for the unitary group `HR R σ J`, with its `Group` instance) on the type $X_n$ of $n$-tuples of column vectors, where $X_n$ denotes the function type `Fin n → Fin M → T` with $T = R\otimes_F E$ (written `R ⊗[F] E`).

Fields:

- `smul`: an element `h` of `HA R σ J` acts on a tuple `X` by `actTup R` applied to the matrix $g_h$ := `HA.mat R σ J h` and then to `X`, i.e. by multiplying each vector `X a` on the left by the invertible matrix $g_h$ (the underlying element of `GL (Fin M)` over $T$).
- `one_smul`: for every `X`, after function extensionality in the index $a$, the goal is restated (via `show`, by definitional unfolding) as: the coercion to a matrix of the unit $1$ of the general linear group over $T$, applied with `Matrix.mulVec` to `X a`, equals `X a`; this is closed by `simp`.
- `mul_smul`: for `g`, `h` and `X`, after extensionality in $a$, the goal is restated via `show` as: the matrix underlying the product (in `GL (Fin M)` over $T$) of `HA.mat R σ J g` and `HA.mat R σ J h`, applied by `mulVec` to `X a`, equals the matrix of `g` applied by `mulVec` to (the matrix of `h` applied by `mulVec` to `X a`). It is proved by rewriting with `Units.val_mul` (the matrix of a product is the product of matrices) and then `Matrix.mulVec_mulVec`.

## D64. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.Hstab`

Kind: definition (section `More`).

Arguments, in order: implicit $F$, $E$ : `Type`; instances `Field F`, `Field E`, `Algebra F E`; explicit `R : Type`; instances `CommRing R`, `Algebra F R`; explicit `σ : E →ₐ[F] E`; implicit `M : ℕ`; explicit $J$ an $M\times M$ matrix over $E$; explicit `x`, a one-element tuple of vectors over $E$, i.e. `x` has the function type `Fin 1 → Fin M → E`.

Result type: `Subgroup (HA R σ J)`.

Value: the stabilizer (`MulAction.stabilizer`), for the action D63 of the group `HA R σ J` on $1$-tuples over $R\otimes_F E$, of the rational tuple `ratTup R x` (the entrywise image of `x` under $e\mapsto 1\otimes e$); in the term, the implicit field argument of `ratTup` is supplied by name as `(F := F)`.

## D65. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.HstabFin`

Kind: definition (section `More`).

Arguments: identical to D64 `Hstab` (same names, binders and order, ending with explicit `x` of type `Fin 1 → Fin M → E`).

Result type: subgroups of the stabilizer, i.e. `Subgroup` of the subgroup `Hstab R σ J x` viewed as a group.

Value: write $S$ for `Hstab R σ J x`. Take the infimum (intersection, `⊓`) of the subgroup `HFinIn R σ J` (the rational points, regarded as a subgroup of `HA R σ J`) with $S$, and then pull this subgroup back into $S$ using `Subgroup.subgroupOf` with respect to $S$; in other words, the elements of the stabilizer that are rational.

## D66. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.measHerm`

Kind: instance named `measHerm` (section `More`). It does not use $M$ or $J$.

Arguments, in order: implicit $F$, $E$ : `Type`; instances `Field F`, `Field E`, `Algebra F E`; explicit `R : Type`; instances `CommRing R`, `Algebra F R`; explicit `σ : E →ₐ[F] E`; then its own binders: an instance argument `[TopologicalSpace R]`, and explicit `(n : ℕ)`.

Type: a `MeasurableSpace` structure on (the type of) `HermR R σ n`.

Value: the Borel $\sigma$-algebra (`borel` applied to the placeholder `_`) of the topology on `HermR R σ n`, which is the subspace topology inherited from $n\times n$ matrices over $R\otimes_F E$, the latter carrying the scoped module topology `topTens`.

## D67. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsHaarH`

Kind: definition (section `HMeasures`, fifth namespace block). The section variables there are: explicit `F`, explicit `E` (both `Type`), instances `Field F`, `NumberField F`, `Field E`, `Algebra F E`, explicit `σ : E →ₐ[F] E`, explicit `(M : ℕ)`, explicit $J$ an $M\times M$ matrix over $E$. Note $F$, $E$ and $M$ are explicit in this section.

Notation (used in D67 to D73): $\mathbb A$ is `AF F` (adeles of $F$), $\mathbb A_\infty$ is `Ainf F`, $\mathbb A_f$ is `Af F`; for a finite place $v$ (an element of `HeightOneSpectrum (𝓞 F)`), $F_v$ is `Fv F v`. Write $G$ for the group `HA (AF F) σ J` (adelic unitary group with its topology and Borel structure).

Arguments, in order: `(F E : Type)`, `[Field F]`, `[NumberField F]`, `[Field E]`, `[Algebra F E]`, `(σ)`, `(M : ℕ)`, `(J)`, and then explicit `μ`, a measure on $G$ (type `Measure` of $G$).

Value: the proposition that `μ` is a Haar measure on the topological group $G$, i.e. `μ.IsHaarMeasure`.

## D68. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsFDH`

Kind: definition (section `HMeasures`).

Arguments, in order: the nine section variables as in D67 (`F`, `E`, `Field F`, `NumberField F`, `Field E`, `Algebra F E`, `σ`, `M`, `J`, all explicit except the four instances), then explicit `μ`, a measure on $G$, then explicit `𝓕`, a subset of $G$ (`Set` of $G$).

Value: `IsFundamentalDomain` for the action of the subgroup `HFinIn (AF F) σ J` (rational points) on $G$ (the `MulAction` instance on `HA` from earlier), applied to the set `𝓕` and the measure `μ` (arguments in that order: acting group, set, measure).

## D69. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SdW`

Kind: definition (section `HMeasures`). It uses the section variables $F$, $E$, their `Field` instances, `Algebra F E`, `σ`, $M$ and $J$, but not `NumberField F`.

Arguments, in order:

1. explicit `F`, explicit `E` : `Type`;
2. instances `Field F`, `Field E`, `Algebra F E`;
3. explicit `σ : E →ₐ[F] E`; explicit `M : ℕ`; explicit $J$ ($M\times M$ over $E$);
4. own binders: explicit `R : Type`; instances `CommRing R`, `Algebra F R`, `TopologicalSpace R`;
5. explicit `ψR`, a function from $R$ to `ℂ`;
6. explicit `(n : ℕ)`;
7. explicit `μ`, a measure on the tuple space $X_n(R)$ := `Fin n → Fin M → T` with $T = R\otimes_F E$ (its measurable structure is the product one built from the scoped Borel structure `measTens`; its topology from `topTens`).

Value: `SelfDual μ χ` where the pairing $\chi$ sends two tuples `X`, `Y` to `ψR` evaluated at `BR R σ J X Y` (the $R$-valued trace form of the Hermitian form).

## D70. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SdR`

Kind: definition (section `HMeasures`). It uses none of the section variables.

Arguments, in order: explicit `R : Type`; instances `CommRing R`, `TopologicalSpace R`, `MeasurableSpace R`; explicit `ψR`, a map from $R$ to `ℂ`; explicit `ν`, a measure on $R$.

Value: `SelfDual ν` with respect to the pairing on $R$ given by $(s,t)\mapsto \psi_R(s\cdot t)$, i.e. `ψR` of the ring product.

## D71. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.SdHerm`

Kind: definition (section `HMeasures`). It uses the section variables $F$, $E$, their `Field` instances, `Algebra F E` and `σ`, but not `NumberField F`, $M$ or $J$.

Arguments, in order: explicit `F`, `E` : `Type`; instances `Field F`, `Field E`, `Algebra F E`; explicit `σ : E →ₐ[F] E`; own binders: explicit `R : Type`; instances `CommRing R`, `Algebra F R`, `TopologicalSpace R`; explicit `ψR` from $R$ to `ℂ`; explicit `(n : ℕ)`; explicit `ν`, a measure on the type `HermR R σ n` (with measurable structure D66 `measHerm`).

Value: `SelfDual ν` for the pairing sending Hermitian matrices `S`, `T` to `ψR` applied to `pairHerm R σ n S T`.

## D72. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsXbetaMeasure`

Kind: definition (section `HMeasures`), a `Prop`.

Arguments, in order: explicit `F`, `E` : `Type`; instances `Field F`, `NumberField F`, `Field E`, `Algebra F E`; explicit `σ`; explicit `(M : ℕ)`; explicit $J$; then own binders: explicit `ψ`, an additive character of the adeles, type `AddChar` from $\mathbb A$ to `ℂ`; explicit `(β : F)`; explicit `νX`, a measure on $V_{\mathbb A}$, where for a ring $R$ we write $V_R$ for the $1$-tuple type `Fin 1 → Fin M → T_R` with $T_R = R\otimes_F E$.

Below, for a tuple `X` in $V_R$, `X 0` is its only vector, and $q_R(X)$ denotes `qR R σ J (X 0)` (the quadratic value in $R$). Also $\beta_{\mathbb A}$, $\beta_\infty$, $\beta_v$ denote the images of `β` under `algebraMap F` into $\mathbb A$, $\mathbb A_\infty$, $F_v$ respectively. The variable $v$ always ranges over `HeightOneSpectrum (𝓞 F)`. Recall `AllSome P Q` means: some $a$ satisfies $P$, and every $a$ satisfying $P$ satisfies $Q$.

Value: a conjunction (`∧`) of

(i) `νX` gives measure zero to the set of $X \in V_{\mathbb A}$ with $q_{\mathbb A}(X) \ne \beta_{\mathbb A}$; and

(ii) a chain of six nested `AllSome` statements, each one's second argument being a lambda containing the next:

1. `AllSome` over `μinf` with predicate `SdW F E σ M J` at ring $R$ = `Ainf F`, character `psiInf F ψ` and $n = 1$ (so `μinf` is a measure on $V_{\mathbb A_\infty}$, self-dual for the character `psiInf F ψ`, with $n = 1$);
2. then `AllSome` over `νinf` with predicate `SdR (Ainf F) (psiInf F ψ)` (`νinf` a self-dual measure on $\mathbb A_\infty$);
3. then `AllSome` over `μv`, a dependent family assigning to each $v$ a measure on $V_{F_v}$, with predicate: for all $v$, `SdW F E σ M J` at ring `Fv F v`, character `psiV F ψ v`, $n = 1$, holds for `μv v`;
4. then `AllSome` over `νv`, a family assigning to each $v$ a measure on $F_v$, with predicate: for all $v$, `SdR` at the ring $F_v$ with character `psiV F ψ v` holds for `νv v`;
5. then `AllSome` over `fibInf`, a function from $\mathbb A_\infty$ to measures on $V_{\mathbb A_\infty}$, with predicate `IsFibreFamily` applied to, in order: the measure `μinf`; the map $X \mapsto q_{\mathbb A_\infty}(X)$; the identity `id`; the whole set `Set.univ`; the measure `νinf`; the set of $c \in \mathbb A_\infty$ all of whose components are nonzero (for all infinite places `w`, `c w ≠ 0`); and `fibInf`;
6. then `AllSome` over `fibV`, a dependent family giving for each $v$ a function from $F_v$ to measures on $V_{F_v}$, with predicate: for all $v$, `IsFibreFamily` applied to `μv v`, the map $X\mapsto q_{F_v}(X)$, `id`, `Set.univ`, `νv v`, the set of nonzero $c\in F_v$, and `fibV v`.

Innermost body (the conclusion under all six): for every `(d : ℕ)`, every basis `b` of $E$ over $F$ indexed by `Fin d` (`Module.Basis`), every `Φ` from $V_{\mathbb A}$ to `ℂ`, every `Φinf` from $V_{\mathbb A_\infty}$ to `ℂ`, every `Φf` from $V_{\mathbb A_f}$ to `ℂ`, and every dependent family `Φv` giving for each $v$ a function from $V_{F_v}$ to `ℂ` (quantified in exactly this order: d, b, Φ, Φinf, Φf, Φv), the following implication chain holds: if `Φinf` is continuous, and `Φinf` has compact support (`HasCompactSupport`), and `IsPureFin b Φf Φv`, and `IsProdInfFin Φ Φinf Φf`, then the conjunction of three facts:

(a) `Φ` is integrable with respect to `νX` (`Integrable Φ νX`);

(b) the function $v \mapsto \int \Phi_v(v)(X)\, d(\mathrm{fibV}\ v\ \beta_v)(X)$ (Bochner integral of `Φv v` against the fibre measure `fibV v` evaluated at $\beta_v$) is `Multipliable`;

(c) the integral of `Φ` against `νX` equals the product of the integral of `Φinf` against `fibInf` evaluated at $\beta_\infty$ with the unconditional infinite product `∏'` over $v$ of the integrals from (b).

The three facts are joined by right-nested `∧`; the four hypotheses are curried implications.

## D73. `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes.IsCompatible`

Kind: definition (section `HMeasures`), a `Prop`.

Arguments, in order: explicit `F`, `E` : `Type`; instances `Field F`, `NumberField F`, `Field E`, `Algebra F E`; explicit `σ`; explicit `(M : ℕ)`; explicit $J$; then own binders: explicit `x`, of type `Fin 1 → Fin M → E`; explicit `μ`, a measure on $G$ (= `HA (AF F) σ J`); explicit `μ'`, a measure on the stabilizer subgroup $S_x$ := `Hstab (AF F) σ J x` (viewed as a type, with the subtype measurable structure); explicit `νX`, a measure on $V_{\mathbb A}$ (1-tuples over $\mathbb A\otimes_F E$, as in D72).

Let $x_{\mathbb A}$ denote `ratTup (AF F) x` (the field $F$ is inferred). Value: for every function `f` from $G$ to `ENNReal` that is `Measurable`, and for every function `s` from $V_{\mathbb A}$ to $G$ such that

- for every `y` in $V_{\mathbb A}$, if there exists `g` in $G$ with `g • x_A = y` (action D63), then `s y • x_A = y` (so `s` is a section of the orbit map on the orbit),

the lower Lebesgue integrals satisfy: $\int^{-} f(g)\, d\mu(g)$ equals the iterated lower integral, outer with respect to `νX` over `y`, of the inner lower integral with respect to `μ'` over `h'` of `f` evaluated at the product `s y * h'`, where `h'` is coerced from $S_x$ into $G$.
