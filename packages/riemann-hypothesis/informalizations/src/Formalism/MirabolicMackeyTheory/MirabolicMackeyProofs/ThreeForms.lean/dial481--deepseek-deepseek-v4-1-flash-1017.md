---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/ThreeForms.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen", "Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_congr", "Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_inf_self", "Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_eq_zero", "Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_mono_left", "Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_le_of_sup", "Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_anti_right", "Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_add", "Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.lidx_of_le", "Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.algebraMap_ne_zero_of_notMem", "Formalism.EigenvalueLevelCeiling.three_forms_sum", "Formalism.EigenvalueLevelCeiling.threeForms_of", "Formalism.EigenvalueLevelCeiling.three_forms", "Formalism.EigenvalueLevelCeiling.length_ramified"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2ab7d7a7424d134731078fdd5cbb22c7552deb3c74e8d9c22cda8521450ae107", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 39, "undecided": 23, "verified": 14, "wrong": 2}
---

# Setting

This module is a `noncomputable` section. The main namespace is `Formalism.EigenvalueLevelCeiling`; the declarations D1–D35 live in the nested namespace `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt`, while D36–D39 live in the outer namespace `Formalism.EigenvalueLevelCeiling`.

The following namespaces are opened: `Module`, `NumberField`, `IsDedekindDomain`, `Formalism.HermitianLatticesTheory`; inside the main namespace also `Formalism.DivisionValues`. The notation `𝓞 K` means `NumberField.RingOfIntegers K`. The notation `ℕ∞` means the type of extended natural numbers. For an ideal `p`, `p.primeCompl` is the complement of `p`. The symbols `⊓`, `⊔`, `⊤`, `⊥` denote infimum, supremum, top, and bottom of submodules or lattices. `FG` means finitely generated.

The module uses several ambient section contexts.

- In the length section: `R` and `W` are universe-polymorphic types, with `[CommRing R]`, `[AddCommGroup W]`, and `[Module R W]`.
- In the scaling section: `K` and `Z` lie in `Type` (not an arbitrary universe), with `[Field K]`, `[NumberField K]`, `[StarRing K]`, `[AddCommGroup Z]`, `[Module K Z]`, `[Module (𝓞 K) Z]`, and `[IsScalarTower (𝓞 K) K Z]`.
- In the core Smith-normal-form section: `O`, `K`, `Z` are universe-polymorphic types, with `[CommRing O]`, `[IsDomain O]`, `[IsPrincipalIdealRing O]`, `[ValuationRing O]`, `[Field K]`, `[Algebra O K]`, `[IsFractionRing O K]`, `[AddCommGroup Z]`, `[Module K Z]`, `[Module O Z]`, and `[IsScalarTower O K Z]`.
- In the split section: `K` and `Z` lie in `Type`, with `[Field K]`, `[NumberField K]`, `[StarRing K]`, `[AddCommGroup Z]`, `[Module K Z]`, `[Module (𝓞 K) Z]`, and `[IsScalarTower (𝓞 K) K Z]`.
- In the ramification section, the explicit declarations use types in `Type`.

All named objects such as `localization₂`, `lidx`, `locLen`, `sc`, `cut`, `IsLatIn`, `IdxScaleIn`, `ThreeForms`, `ThreeFormsSum`, and `LengthRamified` are as in the reference material.

---

### D1. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen`

Let `R` be a commutative ring and `W` an `R`-module. For submodules `X` and `Y` of `W`, define

$$
\operatorname{qlen}(X,Y) : \mathbb{N}_\infty
$$

to be the length over `R` of the quotient of `X` by the preimage of `Y` under the inclusion `X \hookrightarrow W`. Equivalently,

$$
\operatorname{qlen}(X,Y) = \ell_R\bigl(X/(X\cap Y)\bigr).
$$

The parameters `R` and `W` are implicit; `X` and `Y` are explicit.

---

### D2. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_congr`

Let `X` be a submodule of `W`. Let `Y` and `Y'` be submodules of `W`. If for every `x ∈ X` one has

$$
x\in Y \iff x\in Y',
$$

then

$$
\operatorname{qlen}(X,Y)=\operatorname{qlen}(X,Y').
$$

The proof shows that the two preimages in `X` are equal, then unfolds `qlen` and rewrites with this equality.

---

### D3. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_inf_self`

For submodules `X` and `Y` of `W`,

$$
\operatorname{qlen}(X,X\cap Y)=\operatorname{qlen}(X,Y).
$$

The proof applies D2 to the equivalence, for `x ∈ X`, between `x ∈ X∩Y` and `x ∈ Y`.

---

### D4. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_eq_zero`

If `X ≤ Y`, then

$$
\operatorname{qlen}(X,Y)=0.
$$

The proof observes that the preimage of `Y` in `X` is the whole of `X`, so the quotient is trivial and has length zero.

---

### D5. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_mono_left`

If `X' ≤ X`, then for every submodule `Y`,

$$
\operatorname{qlen}(X',Y)\le \operatorname{qlen}(X,Y).
$$

The proof constructs the natural map of quotients induced by the inclusion `X' \hookrightarrow X`, proves it injective, and applies the general length inequality for injective linear maps.

---

### D6. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_le_of_sup`

Let `X'`, `X`, and `Y` be submodules of `W`. Suppose `X' ≤ X` and

$$
X \le X' \sqcup (X\cap Y).
$$

Then

$$
\operatorname{qlen}(X,Y)\le \operatorname{qlen}(X',Y).
$$

The proof uses the same induced map as in D5 but now proves it surjective: every element of `X` decomposes, modulo `X∩Y`, into an element of `X'`, using the assumed covering by `X'` and `X∩Y`.

---

### D7. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_anti_right`

For a submodule `X` and submodules `Y ≤ Y'`,

$$
\operatorname{qlen}(X,Y')\le \operatorname{qlen}(X,Y).
$$

The proof uses the natural quotient map induced by the identity on `X` and the inclusion `Y ≤ Y'`; this map is surjective, and the length inequality for surjective maps applies.

---

### D8. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_add`

If `N ≤ M ≤ P` are submodules of `W`, then

$$
\operatorname{qlen}(P,N)=\operatorname{qlen}(M,N)+\operatorname{qlen}(P,M).
$$

This is exactly the reference theorem `Formalism.HermitianLatticesTheory.indexBasic_len_add` applied to `N`, `M`, `P`.

---

### D9. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_map`

Let `f : W \simeq W` be an `R`-linear equivalence. For submodules `X` and `Y` of `W`,

$$
\operatorname{qlen}(f(X),f(Y))=\operatorname{qlen}(X,Y),
$$

where `f(X)` and `f(Y)` denote images under `f`. The proof is the reference theorem `Formalism.DivisionValues.imageLcv_len_map` applied to `f`, `X`, `Y`.

---

### D10. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.lidx_of_le`

Let `p` be a prime ideal of `R`, and let `X` and `Y` be submodules of `W` with `Y ≤ X`. Then

$$
\operatorname{lidx}(p,X,Y)
=
\left(\operatorname{qlen}(\operatorname{loc}_p X,\operatorname{loc}_p Y)\right)^{\mathrm{toNat}}
$$

as an integer, where the extended natural number is converted to a natural number and then cast to `ℤ`, and where `\operatorname{loc}_p` denotes `localization₂ p`. The proof unfolds `lidx`, rewrites using `X∩Y=Y` from `Y≤X`, uses `indexBasic_locLen_self`, and identifies `locLen` with the above `qlen`.

---

### D11. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.scE`

Let `a : K` and let `h_a : a \ne 0`. Define `scE(a,h_a)` to be the `𝓞 K`-linear equivalence

$$
Z \simeq_{\mathfrak O_K} Z
$$

obtained from the `K`-linear equivalence `smulOfNeZero K Z a h_a` (multiplication by `a`) by restricting scalars from `K` to `𝓞 K`. The parameters `a` and `h_a` are explicit. The definition is noncomputable.

---

### D12. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.sc_eq_map`

For `a : K`, `h_a : a \ne 0`, and an `𝓞 K`-submodule `X` of `Z`,

$$
\operatorname{sc}(a,X)
=
X.\operatorname{map}(\operatorname{scE}(a,h_a)),
$$

where the equivalence `scE(a,h_a)` is regarded as its underlying `𝓞 K`-linear map. The proof is by extensionality and simplification using the definitions of `sc` and `scE`.

---

### D13. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.mem_sc_inv`

For `a : K` with `a \ne 0`, an `𝓞 K`-submodule `X` of `Z`, and `x : Z`,

$$
x\in \operatorname{sc}(a^{-1},X)
\iff
a\cdot x \in X.
$$

The proof is by the two directions of the equivalence: from `x=a^{-1}\cdot y` with `y∈X`, multiply by `a`; conversely, if `a\cdot x∈X`, take the element `a\cdot x` in the defining image for `sc(a^{-1},X)`.

---

### D14. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.sc_sc_inv`

For `a : K` with `a \ne 0` and an `𝓞 K`-submodule `X` of `Z`,

$$
\operatorname{sc}(a,\operatorname{sc}(a^{-1},X))=X.
$$

The proof is by extensionality, using D13 twice, the identity `a\cdot a^{-1}=1`, and the fact that `a^{-1}\ne 0`.

---

### D15. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.localization_sc`

Let `p` be a prime ideal of `𝓞 K`. For `a : K` with `a \ne 0` and an `𝓞 K`-submodule `X` of `Z`,

$$
\operatorname{localization}_2(p,\operatorname{sc}(a,X))
=
\operatorname{sc}(a,\operatorname{localization}_2(p,X)).
$$

The proof rewrites both sides using D12, then applies the reference theorem `Formalism.DivisionValues.localization_map'` for localization of images under a linear equivalence.

---

### D16. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.localization_inf`

Let `p` be a prime ideal of `𝓞 K`. For `𝓞 K`-submodules `X` and `Y` of `Z`,

$$
\operatorname{localization}_2(p,X\cap Y)
=
\operatorname{localization}_2(p,X)\cap \operatorname{localization}_2(p,Y).
$$

The proof is the reference theorem `Formalism.HermitianLatticesTheory.locBasic_locS_inf`.

---

### D17. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.algebraMap_ne_zero_of_notMem`

Let `p` be an ideal of `𝓞 K`, and let `s : 𝓞 K`. If `s \notin p`, then

$$
\operatorname{algebraMap}(\mathfrak O_K,K)(s)\ne 0.
$$

The proof argues that if the image of `s` were zero, then injectivity of the algebra map would give `s=0`, contradicting `s\notin p` because `0` belongs to every ideal.

---

### D18. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.localization_sup_eq_localization_dnN`

Let `p` be a prime ideal of `𝓞 K`. For `𝓞 K`-submodules `X` and `Y` of `Z`,

$$
\operatorname{localization}_2(p,X\sqcup Y)
=
\operatorname{localization}_2(p,X)\sqcup \operatorname{localization}_2(p,Y).
$$

The proof applies the reference theorem `Formalism.HermitianLatticesTheory.locBasic_locS_sup`, using D17 to show that every element of the prime complement maps to a nonzero element of `K`.

---

### D19. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.cut_mono`

For a `K`-submodule `W` of `Z` and `𝓞 K`-submodules `X ≤ Y`,

$$
\operatorname{cut}(W,X)\le \operatorname{cut}(W,Y).
$$

The proof is the general monotonicity of infimum on the right: `cut(W,X)=X∩W` and `cut(W,Y)=Y∩W`.

---

### D20. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.localization_cut`

Let `p` be a prime ideal of `𝓞 K`. For a `K`-submodule `W` of `Z` and an `𝓞 K`-submodule `X`,

$$
\operatorname{localization}_2(p,\operatorname{cut}(W,X))
=
\operatorname{cut}(W,\operatorname{localization}_2(p,X)).
$$

The proof unfolds `cut`, uses D16, and shows that the localization of the restricted submodule `W` is itself: one inclusion is the general inclusion into a localization, and the reverse uses D17 to divide by an element outside `p`.

---

### D21. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.split_of_snf`

In the core context, let `N` and `NB` be `O`-submodules of `Z`. Let `a : O` with `a \ne 0`. Let `ι` be a finite type, `n : ℕ`, and let

$$
\mathrm{snf} : \operatorname{Basis.SmithNormalForm}(NB.\operatorname{comap}(N.\operatorname{subtype}),\iota,n).
$$

Then there exists a `K`-submodule `W` of `Z` such that:

1. For every `x ∈ N`, there exist `y ∈ N` and `t ∈ N` with
   

$$
y\in W,\qquad a\cdot t\in NB,\qquad x=y+t.
$$

2. For every `x ∈ W`, if `a\cdot x ∈ N` and `a\cdot x ∈ NB`, then `x ∈ N`.

The proof uses the Smith normal form basis and its dual basis data. It defines `W` as the `K`-span of the basis vectors whose Smith-normal-form coefficient does not divide `a`. The first condition is obtained by splitting the expansion of `x` along the basis into the “not good” and “good” index sets; for the good part, the Smith normal form relation shows that multiplying by `a` lands in `NB`. For the second condition, linear independence over `K` forces the coefficients of `a\cdot x` to agree with those of `x`; using the valuation-ring divisibility dichotomy and the fact that coefficients on the not-good indices vanish, one shows all coefficients of `x` are integral, hence `x∈N`.

---

### D22. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.split_core`

In the core context, let `N` and `NB` be `O`-submodules of `Z`. Assume `N` is finitely generated, `NB ≤ N`, `a : O`, and `a \ne 0`. Then there exists a `K`-submodule `W` of `Z` such that:

1. For every `x ∈ N`, there exist `y ∈ N` and `t ∈ N` with
   

$$
y\in W,\qquad a\cdot t\in NB,\qquad x=y+t.
$$

2. For every `x ∈ W`, if `a\cdot x \in NB`, then `x \in N`.

The proof first uses that `N` is finite over `O` and torsion-free over `O` (because `Z` is torsion-free over `O` and `K` is its fraction field). It applies the Smith normal form existence theorem to the chosen basis of `N` and the submodule `NB.\operatorname{comap}(N.\operatorname{subtype})`, then applies D21. The second condition of D21 is weakened using `NB ≤ N`: the extra hypothesis `a\cdot x∈N` is automatic from `a\cdot x∈NB`.

---

### D23. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.OO`

For a height-one spectrum point `w` of `𝓞 K`, define `OO(w)` to be the subalgebra

$$
\operatorname{Localization.subalgebra.ofField}\bigl(K,w.\mathrm{asIdeal}.\mathrm{primeCompl},w.\mathrm{asIdeal}.\mathrm{primeCompl\_le\_nonZeroDivisors}\bigr)
$$

of `K` over `𝓞 K`. Thus `OO(w)` is the localization subalgebra of `K` at the complement of `w.asIdeal`. The parameter `w` is explicit. This is an abbreviation.

---

### D24. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.mem_OO`

For a height-one spectrum point `w` and `x : K`,

$$
x\in OO(w)
\iff
\exists a,s:\mathfrak O_K,\ s\in w.\mathrm{asIdeal}.\mathrm{primeCompl},\ 
x=\operatorname{algebraMap}(\mathfrak O_K,K)(a)\cdot
\bigl(\operatorname{algebraMap}(\mathfrak O_K,K)(s)\bigr)^{-1}.
$$

The proof is by definitional reflexivity.

---

### D25. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.isDVR_OO`

For a height-one spectrum point `w` of `𝓞 K`, the algebra `OO(w)` is a discrete valuation ring:

$$
\operatorname{IsDiscreteValuationRing}(OO(w)).
$$

The proof applies the reference theorem `IsLocalization.AtPrime.isDiscreteValuationRing_of_dedekind_domain` to the ring of integers `𝓞 K`, the nonzero prime ideal `w.asIdeal`, and the localization `OO(w)`.

---

### D26. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.mem_localization_iff_mem_span`

For a height-one spectrum point `w`, an `𝓞 K`-submodule `M` of `Z`, and `x : Z`,

$$
x\in \operatorname{localization}_2(w.\mathrm{asIdeal},M)
\iff
x\in \operatorname{span}_{OO(w)}(M),
$$

where the span is taken over the algebra `OO(w)` acting on `Z` through its inclusion into `K`. The proof has two directions. From the localization condition, write `x=s^{-1}\cdot(s\cdot x)` with `s\in w.asIdeal.primeCompl` and `s\cdot x∈M`; the inverse of the image of `s` lies in `OO(w)`, so `x` is in the `OO(w)`-span. Conversely, one inducts on the `OO(w)`-span: elements of `M` are localized by the general inclusion, and closure under addition and scalar multiplication uses the explicit fraction representation of elements of `OO(w)` from D24.

---

### D27. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.mem_OO_of_vw_nonneg`

For a height-one spectrum point `w`, let `a : K` with `a \ne 0`. If

$$
0 \le \operatorname{vw}(w,a),
$$

then

$$
a\in OO(w).
$$

The proof uses D25 to view `OO(w)` as a discrete valuation ring inside `K`. The valuation-ring dichotomy gives either `a` is integral over `OO(w)`, or `a^{-1}` is integral. In the first case one is done. In the second, write `a^{-1}=r/s` with `s\notin w.asIdeal`. If `r\in w.asIdeal`, then the counting lemmas for `vw` (`idxChange_cnt_mem`, `idxChange_cnt_unit`, `idxChange_cnt_mul`) show `vw(w,a)<0`, contradicting nonnegativity. Hence `r\notin w.asIdeal`, and then `a=s/r` lies in `OO(w)`.

---

### D28. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.exists_split`

For a height-one spectrum point `w`, let `A` and `B` be `𝓞 K`-submodules of `Z`. Assume `A` is finitely generated, `B ≤ A`, `a : K`, `a \ne 0`, and `a\in OO(w)`. Then there exists a `K`-submodule `W` of `Z` such that

$$
\operatorname{localization}_2(w.\mathrm{asIdeal},A)
\le
\operatorname{cut}\bigl(W,\operatorname{localization}_2(w.\mathrm{asIdeal},A)\bigr)
\sqcup
\left(
\operatorname{localization}_2(w.\mathrm{asIdeal},A)
\cap
\operatorname{sc}\bigl(a^{-1},\operatorname{localization}_2(w.\mathrm{asIdeal},B)\bigr)
\right),
$$

and

$$
\operatorname{cut}\bigl(W,\operatorname{sc}(a^{-1},\operatorname{localization}_2(w.\mathrm{asIdeal},B))\bigr)
\le
\operatorname{localization}_2(w.\mathrm{asIdeal},A).
$$

The proof sets `O=OO(w)`, uses D25 to obtain the discrete valuation ring structure, and applies D22 to the `OO(w)`-spans of `A` and `B`. The resulting decomposition is translated back to the localization using D26 and the membership equivalence D13 for `sc`.

---

### D29. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.le_sc_inv`

For a height-one spectrum point `w`, an `𝓞 K`-submodule `L` of `Z`, `a : K` with `a \ne 0`, and `a\in OO(w)`,

$$
\operatorname{localization}_2(w.\mathrm{asIdeal},L)
\le
\operatorname{sc}\bigl(a^{-1},\operatorname{localization}_2(w.\mathrm{asIdeal},L)\bigr).
$$

The proof takes `x` in the localization, rewrites the target membership using D13, and uses D26 to see that multiplying `x` by the element `a\in OO(w)` keeps it in the localized lattice.

---

### D30. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.sc_inv_cut`

For a `K`-submodule `W` of `Z`, an `𝓞 K`-submodule `X`, and `a : K` with `a \ne 0`,

$$
\operatorname{sc}\bigl(a^{-1},\operatorname{cut}(W,X)\bigr)
=
\operatorname{cut}\bigl(W,\operatorname{sc}(a^{-1},X)\bigr).
$$

The proof is by extensionality and D13. It reduces the equality to the pair of conditions that `x` lies in `W` and `a^{-1}\cdot x` lies in `X`, with the scalar action of `K` on `W`.

---

### D31. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.isLatIn_cut`

Let `W` be a `K`-submodule of `Z`, and let `B` be an `𝓞 K`-submodule of `Z`. If

$$
\operatorname{IsLatIn}(\top,B),
$$

meaning that `B` is finitely generated and its `K`-span is all of `Z`, then

$$
\operatorname{IsLatIn}(W,\operatorname{cut}(W,B)).
$$

The proof first obtains finite generation of `cut(W,B)` as a submodule of the finitely generated module `B`, using Noetherianity of `𝓞 K`. For the span equality, the inclusion `\operatorname{span}_K(\operatorname{cut}(W,B))\le W` is immediate. Conversely, for `x∈W`, the assumption that the `K`-span of `B` is top gives a nonzero divisor `d` with `d\cdot x∈B`; then `d\cdot x∈W`, so `d\cdot x∈cut(W,B)`, and dividing by the nonzero image of `d` in `K` shows `x` lies in the `K`-span.

---

### D32. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_ne_top`

Let `p` be a prime ideal of `𝓞 K`, and let `X` and `Y` be `𝓞 K`-submodules of `Z`. Assume `X` is finitely generated and

$$
\operatorname{span}_K(Y)=\top.
$$

Then

$$
\operatorname{qlen}\bigl(\operatorname{localization}_2(p,X),\operatorname{localization}_2(p,Y)\bigr)\ne \top.
$$

The proof uses `indexBasic_denom` to find a nonzero divisor `d` such that `d\cdot X ≤ Y`, and then `indexBasic_finLen` to show that the localized quotient has finite length. The criterion `Module.length_ne_top_iff` converts this to the stated inequality.

---

### D33. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.qlen_scale`

Assume `Z` is finite-dimensional over `K`. Let `hS : IdxScaleIn`. Let `w` be a height-one spectrum point, `W` a `K`-submodule of `Z`, `L` an `𝓞 K`-submodule of `Z`, and assume `IsLatIn(W,L)`. Let `a : K` with `a \ne 0`, let `E : ℕ`, and assume

$$
\operatorname{vw}(w,a)=(E:\mathbb Z).
$$

Then

$$
\operatorname{qlen}\bigl(
\operatorname{sc}(a^{-1},\operatorname{localization}_2(w.\mathrm{asIdeal},L)),
\operatorname{localization}_2(w.\mathrm{asIdeal},L)
\bigr)
=
\bigl(E\cdot \operatorname{finrank}_K(W)\bigr)
$$

as an extended natural number. The proof first uses D27 to get `a∈OO(w)`, and D29 to get the inclusion of the localized lattice into its `a^{-1}`-scaled version. It proves finiteness of the quotient by writing `a=r/s` with `s` a nonzero divisor and applying `indexBasic_finLen`. Then it invokes the `IdxScaleIn` property for the scaling by `a^{-1}` on `L,L`. Using D10, it computes `lix(w,L,L)=0` and expresses `lix(w,L,\operatorname{sc}(a^{-1},L))` as the negative of the above `qlen`. The valuation identity `vw(w,a^{-1})=-vw(w,a)` and the hypothesis `vw(w,a)=E` give an integer equation; casting back to `ℕ∞` using finiteness yields the stated equality.

---

### D34. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.isLocalHom_of_map_eq_pow`

Let `O` and `O'` be commutative rings, both local. Let `e : ℕ` with `e \ne 0`. Assume

$$
\operatorname{Ideal.map}(\operatorname{algebraMap}(O,O'))(\operatorname{maximalIdeal}(O))
=
\operatorname{maximalIdeal}(O')^e.
$$

Then the algebra map

$$
\operatorname{algebraMap}(O,O') : O \to O'
$$

is a local homomorphism:

$$
\operatorname{IsLocalHom}(\operatorname{algebraMap}(O,O')).
$$

The proof shows that the map reflects non-units. If an element `a` of `O` had image in the maximal ideal of `O'`, then the hypothesis puts `a` in the maximal ideal of `O`; since `e\ne 0`, the `e`-th power of the maximal ideal is contained in the maximal ideal, giving the contradiction. Equivalently, non-units map to non-units.

---

### D35. `Formalism.EigenvalueLevelCeiling.ThreeFormsAlt.exists_pow_smul_eq_zero`

Let `O` be a commutative local ring, let `\varpi \in \operatorname{maximalIdeal}(O)`, let `M` be an `O`-module, and assume `M` has finite length over `O`. Then there exists `n : ℕ` such that for every `x : M`,

$$
\varpi^n \cdot x = 0.
$$

The proof is by induction on the finite length of `M`. In the subsingleton case, take `n=0`. For a simple quotient by a submodule `N`, the induction hypothesis gives an exponent killing `N`. The simple quotient is `O/\mathfrak m` with `\mathfrak m` the maximal ideal; since `\varpi` lies in the maximal ideal, multiplication by `\varpi` maps the whole module into `N`. Hence `\varpi^{n+1}` kills `M`.

---

### D36. `Formalism.EigenvalueLevelCeiling.three_forms_sum`

The theorem states the proposition

$$
\operatorname{ThreeFormsSum}.
$$

There are no explicit parameters; all quantified data are those inside the definition of `ThreeFormsSum`. The proof unfolds `lix` and rewrites with D10 for the two inclusions `B ≤ sc(a,A)\sqcup B` and `A∩sc(a^{-1},B) ≤ A`. It then applies D18, D15, D16, and D15 again for the inverse scalar. Writing `A'` and `B'` for the localizations of `A` and `B`, it proves three equalities of `qlen`:

$$
\operatorname{qlen}(\operatorname{sc}(a,A')\sqcup B',B')
=
\operatorname{qlen}(\operatorname{sc}(a,A'),B')
$$

using D6 and D5;

$$
\operatorname{qlen}(\operatorname{sc}(a,A'),B')
=
\operatorname{qlen}(A',\operatorname{sc}(a^{-1},B'))
$$

using D14 and D9; and

$$
\operatorname{qlen}(A',A'\cap \operatorname{sc}(a^{-1},B'))
=
\operatorname{qlen}(A',\operatorname{sc}(a^{-1},B'))
$$

using D2. These equalities combine to give the desired identity of `lix` values.

---

### D37. `Formalism.EigenvalueLevelCeiling.threeForms_of`

Assume `IdxScaleIn`. Then the proposition `ThreeForms` holds:

$$
\operatorname{IdxScaleIn} \Longrightarrow \operatorname{ThreeForms}.
$$

The parameter `hS : IdxScaleIn` is explicit. The proof introduces the data quantified in `ThreeForms`. It first uses D27 to show `a∈OO(w)` from the hypothesis `vw(w,a)=E`. It establishes three identities:
1. `lix(w,A,A∩sc(a^{-1},B))` equals the cast of
   

$$
\operatorname{qlen}(\operatorname{loc}(A),\operatorname{sc}(a^{-1},\operatorname{loc}(B)))
$$

   using D10, D16, D15, and D3.
2. For every `W`, `lix(w,cut(W,A),cut(W,B))` equals the cast of
   

$$
\operatorname{qlen}(\operatorname{cut}(W,\operatorname{loc}(A)),\operatorname{cut}(W,\operatorname{loc}(B)))
$$

   using D10, D19, and D20.
3. For every `W`,
   

$$
\operatorname{qlen}(\operatorname{cut}(W,\operatorname{sc}(a^{-1},\operatorname{loc}(B))),\operatorname{cut}(W,\operatorname{loc}(B)))
   =
   (E\cdot \operatorname{finrank}_K W : \mathbb{N}_\infty)
$$

   using D30, D20, D31, and D33.

It also proves finiteness of the relevant `qlen` by D32, obtains `loc(B)≤loc(A)` by monotonicity of localization, obtains `loc(B)≤sc(a^{-1},loc(B))` from D29, and obtains the splitting decomposition from D28. After setting `A'=\operatorname{loc}(A)`, `B'=\operatorname{loc}(B)`, and `C'=\operatorname{sc}(a^{-1},B')`, it uses D8 to split `qlen` over the intermediate cut lattice and uses D6 and D5 to compare the pieces. The forward and reverse implications of the equivalence in `ThreeForms` are then proved by converting the resulting extended-natural inequalities to natural and real inequalities and finishing by linear arithmetic.

---

### D38. `Formalism.EigenvalueLevelCeiling.three_forms`

The theorem states the proposition

$$
\operatorname{ThreeForms}.
$$

There are no explicit parameters. The proof applies D37 to the reference theorem `Formalism.EigenvalueLevelCeiling.index_scale_inclusion`, whose conclusion is `IdxScaleIn`.

---

### D39. `Formalism.EigenvalueLevelCeiling.length_ramified`

The theorem states the proposition

$$
\operatorname{LengthRamified}.
$$

There are no explicit parameters. The proof introduces the data of `LengthRamified`: two discrete valuation rings `O` and `O'`, a flat algebra `O \to O'`, a natural number `e`, an equality

$$
\operatorname{map}(\operatorname{algebraMap}(O,O'))(\operatorname{maximalIdeal}(O))
=
\operatorname{maximalIdeal}(O')^e,
$$

and an `O`-module `M` of finite length. It splits on `e`.

If `e=0`, the equality says the maximal ideal maps to the whole ring, so the image of a uniformizer of `O` is a unit in `O'`. Choosing a uniformizer `\varpi`, D35 gives `n` such that `\varpi^n` kills `M`. Using the unit image, every tensor in `O'\otimes_O M` is shown to be zero, so the tensor product has length zero, matching `0\cdot \operatorname{length}_O(M)`.

If `e\ne 0`, D34 shows that `O \to O'` is a local homomorphism. The proof then applies the base-change length formula `IsLocalRing.length_baseChange` together with the equality of maximal ideals and the formula `IsDiscreteValuationRing.length_quotient_pow_maximalIdeal`, giving

$$
\operatorname{length}_{O'}(O'\otimes_O M)
=
e\cdot \operatorname{length}_O(M).
$$

This proves `LengthRamified`.
