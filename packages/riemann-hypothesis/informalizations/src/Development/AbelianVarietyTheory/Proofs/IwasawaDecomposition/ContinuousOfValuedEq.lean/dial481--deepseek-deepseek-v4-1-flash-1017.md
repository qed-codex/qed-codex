---
module: "src/Development/AbelianVarietyTheory/Proofs/IwasawaDecomposition/ContinuousOfValuedEq.lean"
declarations: ["GlobalTheory.Mem.Chr.continuous_of_valued_eq", "GlobalTheory.Mem.Chr.exists_finCompl_map", "GlobalTheory.Mem.Chr.conjPl_symm_iff", "GlobalTheory.Mem.Chr.exists_isConjI"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "cbfda7e139cc851eae91aee71d3abe4abddc6f19543e1a4133465fea5762b030", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 4, "wrong": 2}
---

# Setting

All declarations are in the namespace `GlobalTheory.Mem.Chr`. The module opens the namespaces `NumberField`, `IsDedekindDomain`, `Formalism.BasicNotions`, `Formalism.FrobeniusOrbits`, `Neutral.B1`, `ReciprocityTheory.Neutral.Bridge.HCFR`, `Formalism.L2.Host`, and `GlobalTheory.Mem.Chr`; it uses the associated notation, in particular finite places as `HeightOneSpectrum (𝓞 L)`, infinite places as `InfinitePlace L`, completions `v.adicCompletion L` and `w.Completion`, ideles `Ideles L`, the maps `diagUnits`, `localIdele`, `infIdele`, `atFin`, `atInf`, and the predicates `ConjPl` and `IsConjI`.

For D1 the ambient types `A`, `B`, `Γ` are arbitrary-universe types (`Type*`). `A` and `B` are rings, `Γ` is a linear ordered commutative group with zero, and `A`, `B` are valued in `Γ`. For D2–D6, the number field `L` lies in `Type` (universe 0); for D3 the `NumberField L` assumption is omitted, so only `Field L` is required there. D5 uses `ι : Type` and `M : ι → Type`, also in universe 0. D6 explicitly quantifies `L : Type`. D2 is stated with scoped `WithZeroTopology` notation open. D6 is proved using classical choice. All declarations in this module are theorems.

---

## D1. `GlobalTheory.Mem.Chr.continuous_of_valued_eq`

Let `A` and `B` be rings, let `Γ` be a linear ordered commutative group with zero, and suppose `A` and `B` are valued in `Γ`. Suppose the valuation map `Valued.v : A → Γ` is surjective. Let `f : A →+* B` be a ring homomorphism such that, for every `x : A`,

$$
\operatorname{val}_B(f(x))=\operatorname{val}_A(x).
$$

Then `f` is continuous with respect to the valuation topologies on `A` and `B`.

The proof shows continuity at zero. It uses `continuous_of_continuousAt_zero`. For each basic neighbourhood of zero in the target, given by the basis `Valued.hasBasis_nhds_zero B`, one chooses by surjectivity of the valuation on `A` an element whose valuation realizes the required value-group element. Using the pointwise valuation equality for `f`, the corresponding basic neighbourhood of zero in `A` is mapped into the target neighbourhood. The relevant basis and restricted-valuation comparison lemmas are `Valued.hasBasis_nhds_zero`, `Valuation.restrict_lt_iff`, and `Valuation.restrict_lt_iff_lt_embedding`.

---

## D2. `GlobalTheory.Mem.Chr.exists_finCompl_map`

Let `L` be a number field, let `c : L ≃+* L` be a ring automorphism, and let `v` and `v'` be finite places of `L` (height-one primes of the ring of integers). Assume

$$
\operatorname{ConjPl}(c,v,v'),
$$

i.e. for every `x : L`,

$$
\operatorname{val}_{v'}(c(x))=\operatorname{val}_v(x).
$$

Then there exists a ring homomorphism

$$
\varphi : L_v \longrightarrow L_{v'}
$$

from the `v`-adic completion of `L` to the `v'`-adic completion of `L` such that:

1. `φ` is continuous.
2. For every `k : L`, with the natural embeddings of `L` into the two completions,

$$
\varphi(k)=c(k).
$$

3. For every `x : L_v`,

$$
\operatorname{val}_{v'}(\varphi(x))=\operatorname{val}_v(x).
$$

For the proof, the hypothesis `ConjPl c v v'` is first used together with D1 to obtain continuity of the map induced by `c` on the corresponding valued structures. A ring homomorphism `φ` is then constructed by composing the completion equivalence at `v`, the completion functorial map induced by that continuous map, and the inverse completion equivalence at `v'`. Its continuity follows from continuity of the completion map and of the completion equivalences. Its agreement with `c` on `L` is checked by extensionality for adic completions and the lemma describing the completion map on the embedded copy of `L` (`UniformSpace.Completion.mapRingHom_coe`). Finally, the valuation equality for all elements of the completion is proved by density of `L` in the completion and closedness of the equality of two continuous valuation expressions; on elements of `L` it reduces to the hypothesis `ConjPl c v v'` and the identification of the completed valuation with the original valuation (`HeightOneSpectrum.valuedAdicCompletion_eq_valuation'`). The proof uses `HeightOneSpectrum.adicCompletion.equiv`, `HeightOneSpectrum.denseRange_algebraMap`, `Valued.continuous_valuation_of_surjective`, and `HeightOneSpectrum.valuedAdicCompletion_eq_valuation'`.

---

## D3. `GlobalTheory.Mem.Chr.exists_infCompl_map`

Let `L` be a field (the `NumberField` assumption is omitted for this theorem), let `c : L ≃+* L` be a ring automorphism, and let `w` be an infinite place of `L`. Then there exists a ring homomorphism

$$
\varphi : (w\circ c)\text{-completion} \longrightarrow w\text{-completion},
$$

more precisely

$$
\varphi : (w.\mathrm{comap}\,c).\mathrm{Completion} \longrightarrow w.\mathrm{Completion},
$$

such that:

1. `φ` is continuous.
2. For every `k : L`,

$$
\varphi(k)=c(k)
$$

under the natural embeddings of `L` into these completions.

The proof constructs the map on the level of absolute values using `WithAbs.map` for the automorphism `c` and the two infinite places. This map is an isometry, hence continuous. One then passes to completions using `UniformSpace.Completion.mapRingHom` together with the completion equivalences for infinite places. Continuity follows from continuity of the induced completion map and of the completion equivalences. Agreement with `c` on `L` is checked by `InfinitePlace.Completion.ext` and `UniformSpace.Completion.mapRingHom_coe`.

---

## D4. `GlobalTheory.Mem.Chr.conjPl_symm_iff`

Let `L` be a number field, let `c : L ≃+* L`, and let `v,v'` be finite places of `L`. Then

$$
\operatorname{ConjPl}(c^{-1},v',v)
\iff
\operatorname{ConjPl}(c,v,v').
$$

Equivalently, using `c.symm` for the inverse automorphism,

$$
\operatorname{ConjPl}(c.symm,v',v)
\iff
\operatorname{ConjPl}(c,v,v').
$$

The proof is immediate from the definition of `ConjPl`. In one direction, from `ConjPl(c.symm,v',v)` one applies the defining equality to `c(x)` and simplifies using `c.symm (c x)=x`. In the other direction, from `ConjPl(c,v,v')` one applies the defining equality to `c.symm(x)` and simplifies similarly.

---

## D5. `GlobalTheory.Mem.Chr.map_update_one`

Let `ι` be a type with decidable equality. For each `i : ι`, let `M i` be a ring. Let `f : ι → ι` be injective. For each `j : ι`, let

$$
\varphi_j : M(f(j)) \to M(j)
$$

be a ring homomorphism. Fix `j : ι` and `x : M(f(j))`. Then the family

$$
i \longmapsto \varphi_i\bigl(\text{the element of }M(f(i))\text{ that is }x\text{ if }f(i)=f(j)\text{ and }1\text{ otherwise}\bigr)
$$

is equal to the family that is `1` at every index except at `j`, where it is `φ_j(x)`.

In `Function.update` notation, the statement is that the function

$$
i \mapsto \varphi_i\bigl(\operatorname{update}(\text{constant }1,\, f(j),\,x)(f(i))\bigr)
$$

equals

$$
\operatorname{update}(\text{constant }1,\, j,\, \varphi_j(x)).
$$

The proof is by function extensionality. If `i = j`, both sides reduce to `φ_j(x)`. If `i ≠ j`, injectivity of `f` gives `f(i) ≠ f(j)`, so the updated family evaluates to `1` at `f(i)`, and the ring homomorphism sends `1` to `1`; this matches the right-hand side at `i`. The proof uses `Function.update_of_ne` and `map_one`.

---

## D6. `GlobalTheory.Mem.Chr.exists_isConjI`

For every number field `L` and every ring automorphism `c : L ≃+* L`, there exists a monoid homomorphism

$$
C : \operatorname{Ideles}(L) \to \operatorname{Ideles}(L)
$$

such that

$$
\operatorname{IsConjI}(c,C)
$$

holds.

The proof is by classical choice and proceeds as follows.

1. For each finite place `v`, use `existsUnique_conjPl c.symm v` to choose the unique place `f(v)` such that
   

$$
\operatorname{ConjPl}(c.symm, v, f(v)).
$$

   By D4 (`conjPl_symm_iff`) this is equivalent to
   

$$
\operatorname{ConjPl}(c, f(v), v).
$$

   The uniqueness part also gives that if `ConjPl(c,v,v')`, then `v = f(v')`, and in particular `f` is injective.

2. For each finite place `v`, apply D2 to the hypothesis `ConjPl(c, f(v), v)`. This gives a continuous ring homomorphism
   

$$
\varphi_v : L_{f(v)} \longrightarrow L_v
$$

   extending `c` on `L` and preserving valuations.

3. For each infinite place `w`, apply D3 to `c` and `w`. This gives a continuous ring homomorphism
   

$$
\psi_w : (w.\mathrm{comap}\,c)\text{-completion} \longrightarrow w\text{-completion}
$$

   extending `c` on `L`.

4. The identity
   

$$
(w.\mathrm{comap}\,c.symm).\mathrm{comap}\,c = w
$$

   is verified for infinite places, and the map `w ↦ w.comap c` is shown injective. The valuation-preservation property of the maps `φ_v` implies that, for all but finitely many places, `φ_v` maps the adic integer ring at `f(v)` into the adic integer ring at `v`. Therefore the local maps `φ_v` assemble, via `RestrictedProduct.mapAlongRingHom`, into a continuous ring endomorphism `Φ` of the finite adele ring. The maps `ψ_w` assemble by product into a continuous ring endomorphism `Ψ` of the infinite adele ring. Then
   

$$
A = \Psi \times \Phi
$$

   is a continuous ring endomorphism of the full adele ring, and `C` is the induced map on its unit group, the ideles.

5. The resulting `C` is checked against the fields of `IsConjI c C`:
   - Continuity comes from continuity of `A`.
   - The diagonal condition is checked using the extension properties of the local maps `φ_v` and `ψ_w`.
   - The infinite-place condition and infinite range condition are obtained from the maps `ψ_w`, the identity `(w.comap c.symm).comap c = w`, and D5 to compute the updated infinite component.
   - The finite-place condition and finite range condition use the uniqueness result for `f`: if `ConjPl(c,v,v')`, then `v = f(v')`, so the finite component at `v'` of `C` is given by `φ_{v'}`. The formula on principal ideles follows from the extension property of `φ_{v'}`; the existential range follows directly from the same local map.
   - The valuation condition uses again that `v = f(v')` and the valuation-preservation property of `φ_{v'}`. Since `φ_{v'}` is a ring homomorphism, it also sends `a_v - 1` to `φ_{v'}(a_v) - 1`, giving the required equality for the valuations of the component and of the component minus `1`.

The proof uses, in order, `existsUnique_conjPl`, D4 (`conjPl_symm_iff`), D2 (`exists_finCompl_map`), D3 (`exists_infCompl_map`), D5 (`map_update_one`), and the restricted-product and product constructions for adele rings.
