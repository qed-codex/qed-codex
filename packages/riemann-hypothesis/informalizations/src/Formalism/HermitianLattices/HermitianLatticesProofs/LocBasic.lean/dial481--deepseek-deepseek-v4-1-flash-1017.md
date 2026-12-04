---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/LocBasic.lean"
declarations: ["Formalism.HermitianLatticesTheory.locBasic_mem_locS", "Formalism.HermitianLatticesTheory.locBasic_le_locS", "Formalism.HermitianLatticesTheory.locBasic_locS_mono", "Formalism.HermitianLatticesTheory.locBasic_locS_le_of_le", "Formalism.HermitianLatticesTheory.locBasic_locS_idem", "Formalism.HermitianLatticesTheory.locBasic_locS_inf", "Formalism.HermitianLatticesTheory.locBasic_locS_sup", "Formalism.HermitianLatticesTheory.locBasic_hcompl_le", "Formalism.HermitianLatticesTheory.locBasic_hcompl_not_mem", "Formalism.HermitianLatticesTheory.locBasic_mem_hcompl", "Formalism.HermitianLatticesTheory.locBasic_hcompl_le_conj", "Formalism.HermitianLatticesTheory.locBasic"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e9c9f537f91b98b94f616298a097bb2056899a79ab3907f68894c1c11f5518fb", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 4, "verified": 12, "wrong": 0}
---

# Setting

The module is a `noncomputable section` in the namespace `Formalism.HermitianLatticesTheory`. All definitions in it are noncomputable. All ambient types are universe-polymorphic; none is required to lie specifically in `Type` rather than in a higher universe.

The module uses the following ambient variables and assumptions.

- In the first section, `R` is a commutative ring, `W` is an additive commutative group with an `R`-module structure, `S` is a submonoid of `R`, `L,M` are `R`-submodules of `W`, and `x : W`.
- In the second section, `R` is a commutative ring, `K` is a field with an `R`-algebra structure, `V` is an additive commutative group with both `K`-module and `R`-module structures, and the scalar tower `R → K → V` is assumed. `S` is a submonoid of `R`, and `L,M` are `R`-submodules of `V`.
- In the third section, `R` is a commutative ring, `K` is a field with a star-ring structure and an `R`-algebra structure. No `V` occurs in this section.
- The final theorem proves the closed proposition `Formalism.HermitianLatticesTheory.LocBasic`, which itself quantifies over universe-polymorphic `R,K,V` with `CommRing R`, `IsDomain R`, `Field K`, `StarRing K`, `Algebra R K`, `AddCommGroup V`, `Module K V`, `Module R V`, and `IsScalarTower R K V`.

## D1. `Formalism.HermitianLatticesTheory.locBasic_mem_locS`

For a commutative ring `R`, an additive commutative group `W` with `R`-module structure, a submonoid `S` of `R`, an `R`-submodule `L` of `W`, and `x : W`, one has

$$
x\in \operatorname{locS}_S(L)
\iff
\exists s\in S,\ s\cdot x\in L.
$$

This is true by definition of `locS`: its carrier is exactly the set of such `x`. The proof is immediate definitional equality.

## D2. `Formalism.HermitianLatticesTheory.locBasic_le_locS`

In the same setting, for every submonoid `S` and submodule `L`,

$$
L\le \operatorname{locS}_S(L).
$$

Proof: take `x ∈ L`. Use D1 with witness `1 ∈ S`; then `1 • x = x ∈ L`, so `x ∈ locS S L`.

## D3. `Formalism.HermitianLatticesTheory.locBasic_locS_mono`

For a submonoid `S` and submodules `L,M` of `W`, if `L ≤ M`, then

$$
\operatorname{locS}_S(L)\le \operatorname{locS}_S(M).
$$

Proof: if `x ∈ locS S L`, D1 gives `s ∈ S` with `s • x ∈ L`. Since `L ≤ M`, also `s • x ∈ M`, and D1 gives `x ∈ locS S M`.

## D4. `Formalism.HermitianLatticesTheory.locBasic_locS_le_of_le`

For submonoids `S,T` of `R` and a submodule `L`, if `S ≤ T`, then

$$
\operatorname{locS}_S(L)\le \operatorname{locS}_T(L).
$$

Proof: if `x ∈ locS S L`, D1 gives `s ∈ S` with `s • x ∈ L`. Since `S ≤ T`, also `s ∈ T`; the same witness gives `x ∈ locS T L`.

## D5. `Formalism.HermitianLatticesTheory.locBasic_locS_idem`

For a submonoid `S` and submodule `L`,

$$
\operatorname{locS}_S(\operatorname{locS}_S(L))
=
\operatorname{locS}_S(L).
$$

Proof: one inclusion is D2. For the other, suppose `x ∈ locS S (locS S L)`. By D1 there is `s ∈ S` with `s • x ∈ locS S L`. Applying D1 again gives `t ∈ S` with `t • (s • x) ∈ L`. Then `t s ∈ S`, and `(t s) • x = t • (s • x) ∈ L` by associativity of scalar multiplication. Hence D1 gives `x ∈ locS S L`.

## D6. `Formalism.HermitianLatticesTheory.locBasic_locS_inf`

For a submonoid `S` and submodules `L,M`,

$$
\operatorname{locS}_S(L\cap M)
=
\operatorname{locS}_S(L)\cap \operatorname{locS}_S(M).
$$

Proof: the inclusion `≤` follows from D3 applied to the two projections `L ∩ M ≤ L` and `L ∩ M ≤ M`, then using `le_inf`.

For the reverse inclusion, suppose `x` lies in both `locS S L` and `locS S M`. By D1 there are `s,t ∈ S` with `s • x ∈ L` and `t • x ∈ M`. Then `s t ∈ S`. One checks

$$
(s t)\cdot x = t\cdot(s\cdot x)\in L
$$

using commutativity of `R`, and

$$
(s t)\cdot x = s\cdot(t\cdot x)\in M.
$$

Thus `(s t) • x ∈ L ∩ M`, and D1 gives `x ∈ locS S (L ∩ M)`.

## D7. `Formalism.HermitianLatticesTheory.locBasic_lg`

Let `S` assign to each ideal `p` of `R` a submonoid `S p`. Assume that for every maximal ideal `p`, every `s ∈ S p` satisfies `s ∉ p`. Let `L` be a submodule of `W` and `x : W`. If for every maximal ideal `p`,

$$
x\in \operatorname{locS}_{S p}(L),
$$

then `x ∈ L`.

Proof: argue by contradiction. Define the ideal

$$
I=\{r\in R\mid r\cdot x\in L\},
$$

equivalently the comap of `L` under the linear map `r ↦ r • x`. If `x ∉ L`, then `1 ∉ I`, so `I ≠ ⊤`. By the standard maximal-ideal theorem, choose a maximal ideal `p` with `I ≤ p`. The hypothesis gives `x ∈ locS (S p) L`, so D1 gives `s ∈ S p` with `s • x ∈ L`. Then `s ∈ I ≤ p`, contradicting the assumption that no element of `S p` lies in `p`. Hence `x ∈ L`.

## D8. `Formalism.HermitianLatticesTheory.locBasic_locS_sup`

In the setting with `R`, `K`, `V`, let `S` be a submonoid of `R` such that

$$
\forall s\in S,\quad \operatorname{algebraMap}_R^K(s)\ne 0.
$$

For submodules `L,M` of `V`,

$$
\operatorname{locS}_S(L+ M)
=
\operatorname{locS}_S(L)+\operatorname{locS}_S(M).
$$

Proof: the inclusion `≥` follows from D3 applied to `L ≤ L+M` and `M ≤ L+M`, then using `sup_le`.

For `≤`, suppose `x ∈ locS S (L+M)`. D1 gives `s ∈ S` with `s • x ∈ L+M`. Write `s • x = l + m` with `l ∈ L`, `m ∈ M`. Put `a = algebraMap R K s`, which is nonzero by hypothesis. Using the scalar tower and the algebra action, one has `s • (a⁻¹ • v) = v` for every `v ∈ V`. Therefore

$$
x = a^{-1}\cdot l + a^{-1}\cdot m.
$$

The first summand lies in `locS S L`, because `s • (a⁻¹ • l)=l∈L` and `s∈S`. Similarly the second lies in `locS S M`. Hence `x` lies in the supremum.

## D9. `Formalism.HermitianLatticesTheory.locBasic_hcompl_le`

Let `p` be a prime ideal of `R`. Then

$$
\operatorname{hcompl}_K(p)\le p^{\mathrm{primeCompl}},
$$

where `p.primeCompl` is the submonoid of elements of `R` not lying in `p`.

Proof: `hcompl p` is the submonoid closure of the set of elements `s` satisfying `s ∉ p` and a further condition. To show the closure is contained in `p.primeCompl`, it suffices to show every generator lies in `p.primeCompl`. The first conjunct of the generator condition is exactly `s ∉ p`.

## D10. `Formalism.HermitianLatticesTheory.locBasic_hcompl_not_mem`

Let `p` be a prime ideal, `s : R`, and assume `s ∈ hcompl p`. Then

$$
s\notin p.
$$

Proof: D9 gives `s ∈ p.primeCompl`; by definition of `primeCompl`, this means `s ∉ p`.

## D11. `Formalism.HermitianLatticesTheory.locBasic_mem_hcompl`

Let `p` be an ideal of `R` and `u : R`. If

$$
u\notin p
\quad\text{and}\quad
u\notin \operatorname{conjIdeal}_K(p),
$$

then

$$
u\in \operatorname{hcompl}_K(p).
$$

Proof: by definition, `hcompl p` is the submonoid closure of the set of `s` such that `s ∉ p` and for every `t`, if `algebraMap t = star(algebraMap s)`, then `t ∉ p`. It suffices to show `u` satisfies this generator condition. The first part is `u ∉ p`. For the second, suppose `t ∈ p` and `algebraMap t = star(algebraMap u)`. Then `u` lies in `conjIdeal p`: the generator `t ∈ p` witnesses it, after applying `star` to the displayed equality and using `star_star`. This contradicts `u ∉ conjIdeal p`. Hence the generator condition holds, so `u ∈ hcompl p`.

## D12. `Formalism.HermitianLatticesTheory.locBasic_sigma`

Assume:
- `algebraMap R K` is injective;
- for every `r : R`, the element `star(algebraMap r)` belongs to the range of `algebraMap`.

Then `locBasic_sigma` defines a noncomputable ring homomorphism

$$
\sigma : R \to R
$$

by choosing, for each `r`, an element `σ(r)` satisfying

$$
\operatorname{algebraMap}(\sigma(r))=\operatorname{star}(\operatorname{algebraMap}(r)).
$$

The choice is made using the second hypothesis. The ring homomorphism laws are verified using injectivity of `algebraMap`: the map sends `1` to `1`, `0` to `0`, preserves addition, and preserves multiplication. The proofs use the corresponding star identities (`star_one`, `star_zero`, `star_add`, and the multiplicativity of star, in particular `star_mul'`).

## D13. `Formalism.HermitianLatticesTheory.locBasic_sigma_spec`

With the same hypotheses as D12, for every `r : R`,

$$
\operatorname{algebraMap}\bigl(\operatorname{locBasic\_sigma}(r)\bigr)
=
\operatorname{star}\bigl(\operatorname{algebraMap}(r)\bigr).
$$

This is exactly the specification of the chosen preimage used in the definition of `locBasic_sigma`.

## D14. `Formalism.HermitianLatticesTheory.locBasic_conj_eq`

With injective `algebraMap R K` and the hypothesis that every `star(algebraMap r)` lies in the range of `algebraMap`, let `σ = locBasic_sigma`. For every ideal `p` of `R`,

$$
\operatorname{conjIdeal}_K(p)
=
p.\mathrm{comap}(\sigma).
$$

Proof: first note that `σ(σ(r))=r` for all `r`. Indeed, applying D13 twice and `star_star`, injectivity of `algebraMap` gives the equality.

For the inclusion `conjIdeal p ≤ p.comap σ`, it suffices to check generators. Let `r` be generated by some `s ∈ p` with

$$
\operatorname{algebraMap}(r)=\operatorname{star}(\operatorname{algebraMap}(s)).
$$

By D13 for `s`, the right side is `algebraMap(σ(s))`; injectivity gives `r=σ(s)`. Hence `σ(r)=σ(σ(s))=s∈p`, so `r ∈ p.comap σ`.

For the reverse inclusion, suppose `r ∈ p.comap σ`, i.e. `σ(r)∈p`. The element `σ(r)` is in `p`, and

$$
\operatorname{algebraMap}(r)
=
\operatorname{star}\bigl(\operatorname{algebraMap}(\sigma(r))\bigr)
$$

by D13 and `star_star`. Hence `r` is a generator of `conjIdeal p`, so `r ∈ conjIdeal p`.

## D15. `Formalism.HermitianLatticesTheory.locBasic_hcompl_le_conj`

Assume `algebraMap R K` is injective and every `star(algebraMap r)` lies in the range of `algebraMap`. Let `p` be an ideal of `R` such that `conjIdeal p` is prime. Then

$$
\operatorname{hcompl}_K(p)\le (\operatorname{conjIdeal}_K(p))^{\mathrm{primeCompl}}.
$$

Proof: `hcompl p` is a submonoid closure. It suffices to show every generator `s` lies outside `conjIdeal p`. The generator condition includes: for every `t`, if `algebraMap t = star(algebraMap s)`, then `t ∉ p`. Apply this to `t = σ(s)`, where `σ = locBasic_sigma`. By D13,

$$
\operatorname{algebraMap}(\sigma(s))=\operatorname{star}(\operatorname{algebraMap}(s)),
$$

so `σ(s) ∉ p`. By D14, `conjIdeal p = p.comap σ`; therefore `s ∉ conjIdeal p`. Thus every generator lies in the prime complement of `conjIdeal p`, and the closure is contained there.

## D16. `Formalism.HermitianLatticesTheory.locBasic`

The theorem proves the proposition

$$
\texttt{Formalism.HermitianLatticesTheory.LocBasic}.
$$

This is the universal proposition stated in the reference material: for every universe-polymorphic `R,K,V` with `CommRing R`, `IsDomain R`, `Field K`, `StarRing K`, `Algebra R K`, `AddCommGroup V`, `Module K V`, `Module R V`, and `IsScalarTower R K V`, assuming `algebraMap R K` is injective, it asserts the five conjuncts of `LocBasic`:
1. for every prime ideal `p` and submodules `L,M`, the localization `loc p` satisfies
   

$$
L\le \operatorname{loc}_p(L),
$$

   is monotone, is idempotent, commutes with infimum, and commutes with supremum;
2. for every submodule `L`,
   

$$
\bigcap_{p\text{ maximal}}\operatorname{loc}_p(L)=L;
$$

3. if `loc p L ≤ loc p M` for every maximal ideal `p`, then `L ≤ M`;
4. for every prime ideal `p` and submodule `L`,
   

$$
\operatorname{loc}_p(L)\le \operatorname{localization}_2(p,L);
$$

5. if every `star(algebraMap r)` lies in the range of `algebraMap`, then for every prime ideal `p` there is a prime ideal `conjIdeal p` such that for every submodule `L`,
   

$$
\operatorname{loc}_p(L)
   =
   \operatorname{localization}_2(p,L)
   \cap
   \operatorname{localization}_2(\operatorname{conjIdeal} p,L).
$$

Proof outline: the proof unfolds `loc` and `localization₂`, so that

$$
\operatorname{loc}_p(L)=\operatorname{locS}_{\operatorname{hcompl} p}(L),
\qquad
\operatorname{localization}_2(p,L)=\operatorname{locS}_{p^{\mathrm{primeCompl}}}(L).
$$

It first records two auxiliary facts.

- For a prime ideal `p`, every `s ∈ hcompl p` has nonzero image in `K` under `algebraMap`. If the image were zero, injectivity would give `s=0`, contradicting D10 because `0∈p`.
- For a maximal ideal `p`, every `s ∈ hcompl p` satisfies `s∉p`, directly from D10 since maximal ideals are prime.

Then the five conjuncts are proved in order.

1. Fix a prime ideal `p` and submodules `L,M`. The inequality `L≤loc p L` is D2. Monotonicity is D3. Idempotence is D5. Compatibility with infimum is D6. Compatibility with supremum is D8, using the first auxiliary fact to supply the nonzero-denominator hypothesis.

2. For a submodule `L`, prove `⋂_{p maximal} loc p L = L`. The inclusion `L≤⋂` follows from D2 for each maximal `p`. For the reverse inclusion, if `x` lies in every `loc p L` for maximal `p`, apply D7 to the assignment `p↦hcompl p` and the second auxiliary fact to conclude `x∈L`.

3. Suppose `loc p L ≤ loc p M` for every maximal `p`. Take `x∈L`. For each maximal `p`, D2 gives `x∈loc p L`, hence `x∈loc p M`. Applying D7 to the assignment `p↦hcompl p` and the second auxiliary fact gives `x∈M`. Thus `L≤M`.

4. For a prime ideal `p`, D9 gives `hcompl p ≤ p.primeCompl`. Since `locS` is monotone in the submonoid parameter (D4),

$$
\operatorname{loc}_p(L)
=
\operatorname{locS}_{\operatorname{hcompl} p}(L)
\le
\operatorname{locS}_{p^{\mathrm{primeCompl}}}(L)
=
\operatorname{localization}_2(p,L).
$$

5. Assume every `star(algebraMap r)` lies in the range of `algebraMap`. Let `σ = locBasic_sigma`. For a prime ideal `p`, D14 gives

$$
\operatorname{conjIdeal} p = p.\mathrm{comap}(\sigma).
$$

Hence `conjIdeal p` is prime, being the preimage of the prime ideal `p` under the ring homomorphism `σ`. Fix this prime instance.

   For the inclusion
   

$$
\operatorname{loc}_p(L)
   \le
   \operatorname{localization}_2(p,L)
   \cap
   \operatorname{localization}_2(\operatorname{conjIdeal} p,L),
$$

   use D9 and D4 for the first factor, and D15 and D4 for the second factor.

   For the reverse inclusion, suppose `x` lies in both localizations. Then there are `s∉p` with `s•x∈L`, and `t∉conjIdeal p` with `t•x∈L`. By D14, `t∉conjIdeal p` is equivalent to `σ(t)∉p`. The proof uses the following key observation: if `u•x∈L`, `u∉p`, and `σ(u)∉p`, then `x∈locS (hcompl p) L`. Indeed, D11 gives `u∈hcompl p` (because `u∉p` and `u∉conjIdeal p`), and `u` is then a valid witness in D1.

   Now split into cases. If `σ(s)∉p`, apply the key observation with `u=s`. If `σ(s)∈p` and `t∉p`, apply it with `u=t`. If both `σ(s)∈p` and `t∈p`, apply it with `u=s+t`. In this last case, `(s+t)•x∈L`; also `s+t∉p`, because otherwise `s=(s+t)-t∈p`; and `σ(s+t)=σ(s)+σ(t)∉p`, because otherwise `σ(t)=σ(s+t)-σ(s)∈p`. Thus in all cases `x∈locS (hcompl p) L = loc p L`. This proves the desired equality.

All five conjuncts of `LocBasic` are therefore established.
