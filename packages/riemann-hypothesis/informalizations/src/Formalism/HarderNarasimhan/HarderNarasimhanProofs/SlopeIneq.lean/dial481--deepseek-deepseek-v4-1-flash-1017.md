---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SlopeIneq.lean"
declarations: ["Formalism.HN.range_comp_eq_imageLattice", "Formalism.HN.eq_zero_of_injOn", "Formalism.HN.slopeIneq_of", "Formalism.HN.slope_inequality_general"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "06b616070f3834a06d6798ae3c6c8fc837c7ff239cf1083d16d1e4e9003b69e3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 3, "verified": 4, "wrong": 0}
---

# Setting

The module is a `noncomputable` section in the namespace `Formalism.HN`. It opens `Module` and `Submodule`. The public declarations are the seven theorems below; the only other declarations are private auxiliary lemmas used in their proofs.

All type variables in the signatures are universe-polymorphic (`Type*`); no type is required to lie specifically in `Type` rather than a higher universe. The real field is fixed as `ℝ`.

The module refers to the notions and propositions from the reference material, including `Formalism.F.rk`, `Formalism.F.deg`, `Formalism.F.quot`, `Formalism.F.IsSaturated`, `Formalism.F.saturProps`, `Formalism.F.degQuot`, `Formalism.HN.zl`, `Formalism.HN.IsLat`, `Formalism.HN.IsSat`, `Formalism.HN.MuChar`, `Formalism.HN.SatR`, `Formalism.HN.SatBasic`, and `Formalism.HN.SlopeIneq`. These are used with their reference meanings.

For D1–D4 there is an ambient section with implicit variables `E` and `F`, both real normed inner-product spaces finite-dimensional over `ℝ`. In each theorem only the variables actually appearing in its signature are parameters.

---

## D1. `Formalism.HN.rank_range_eq_and_degree_le`

Let `E` and `F` be real normed inner-product spaces, finite-dimensional over `ℝ`. Let `G` be an additive commutative group. Let `α : G → E` and `β : G → F` be additive homomorphisms. Assume

- for every `g : G`, if `α g = 0` then `β g = 0`;
- for every `g : G`, if `β g = 0` then `α g = 0`;
- the ℤ-submodule `LinearMap.range α.toIntLinearMap` of `E` has discrete topology;
- the ℤ-submodule `LinearMap.range β.toIntLinearMap` of `F` has discrete topology.

Let `C : ℝ` with `0 < C`. Assume

$$
\|\beta g\| \le C\|\alpha g\|\qquad\text{for all }g:G.
$$

Then

$$
\operatorname{Formalism.F.rk}\bigl(\operatorname{LinearMap.range} \beta.toIntLinearMap\bigr)
  =
  \operatorname{Formalism.F.rk}\bigl(\operatorname{LinearMap.range} \alpha.toIntLinearMap\bigr)
$$

and

$$
\operatorname{Formalism.F.deg}\bigl(\operatorname{LinearMap.range} \alpha.toIntLinearMap\bigr)
  -
  \bigl(\operatorname{Formalism.F.rk}(\operatorname{LinearMap.range} \alpha.toIntLinearMap) : \mathbb R\bigr)
    \log C
  \le
  \operatorname{Formalism.F.deg}\bigl(\operatorname{LinearMap.range} \beta.toIntLinearMap\bigr).
$$

**Proof description.** The two kernel implications give equality of the kernels of `α.toIntLinearMap` and `β.toIntLinearMap`. Using the quotient-by-kernel equivalences with the ranges, the proof constructs a ℤ-linear equivalence between the two ranges that sends the class of `α g` to `β g`. Hence the two ranges have the same ℤ-rank.

For the degree inequality, take a ℤ-basis `b` of the range of `α.toIntLinearMap`. The proof uses `Formalism.F.covolEqGram` to express both covolumes as square roots of Gram determinants, using the basis `b` for the first range and the image basis under the constructed equivalence for the second range. An auxiliary rounding argument shows that the pointwise norm bound for `β` against `α` implies the same bound for all real linear combinations of the basis vectors. Then `Formalism.F.gramDetLe` gives the determinant inequality

$$
\det(\operatorname{gram} \text{ of the second basis})
  \le
  C^{2\operatorname{rk}}
  \det(\operatorname{gram} \text{ of the first basis}),
$$

where `rk` is the ℤ-rank of the first range. Taking square roots and using positivity of covolumes (`Formalism.F.covolPos`) and positivity of Gram determinants (`Formalism.F.det_gram_basis_pos`) gives

$$
\operatorname{covol}(\text{second range})
  \le
  C^{\operatorname{rk}}
  \operatorname{covol}(\text{first range}).
$$

Applying `Real.log`, using `Real.log_le_log`, `Real.log_mul`, and `Real.log_pow`, and unfolding `Formalism.F.deg` and `Formalism.F.rk` gives the stated degree inequality.

---

## D2. `Formalism.HN.norm_starProjection_le`

Let `E` and `F` be real normed inner-product spaces, finite-dimensional over `ℝ`. Let `G` be an additive commutative group. Let `α : G → E` and `β : G → F` be additive homomorphisms. Let `C : ℝ`. Assume

$$
\|\beta g\| \le C\|\alpha g\|\qquad\text{for all }g:G.
$$

Let `S : Set G`. Let `U'` be a real submodule of `F`. Assume

$$
\beta s \in U' \qquad\text{for all }s\in S.
$$

Then for every `g : G`,

$$
\left\| U'^{\perp}.\mathrm{starProjection}(\beta g) \right\|
  \le
  C \left\| (\operatorname{span}_{\mathbb R}(\alpha'' S))^{\perp}.\mathrm{starProjection}(\alpha g) \right\|.
$$

Here `ᗮ` denotes orthogonal complement, `span ℝ` denotes real span, and `starProjection` denotes orthogonal projection.

**Proof description.** If `C < 0`, the norm inequality and nonnegativity of norms force `β g = 0` and `α g = 0` for every `g`, so the claim is immediate. Otherwise `C ≥ 0`.

Put

$$
K = \operatorname{span}_{\mathbb R}(\alpha'' S).
$$

The proof writes `α g` as the sum of its orthogonal projection onto `K^⊥` and a finite real linear combination

$$
\alpha g = P(\alpha g) + \sum_i c_i \alpha(s_i),
$$

with `s_i ∈ S`. For each `s_i`, one has `β(s_i) ∈ U'`, hence the projection of `β(s_i)` onto `U'^⊥` is zero. For a positive integer `n`, apply the assumed norm inequality to

$$
n g - \sum_i \operatorname{round}(n c_i)\, s_i .
$$

The projection onto `U'^⊥` of the `β`-image of this element is exactly `n` times the projection of `β g`, because the `β(s_i)` project to zero. The norm of the corresponding `α`-image is bounded by

$$
n \left\| K^\perp.\mathrm{starProjection}(\alpha g)\right\|
  + \sum_i \|\alpha(s_i)\|,
$$

using the auxiliary rounding-error bound. This yields, for every positive integer `n`,

$$
n\, \|U'^\perp.\mathrm{starProjection}(\beta g)\|
  \le
  C\left(
    n\,\|K^\perp.\mathrm{starProjection}(\alpha g)\|
    + K_0
  \right)
$$

for a fixed constant `K_0`. A separate limit lemma for inequalities holding for all positive natural multipliers then gives the desired inequality.

---

## D3. `Formalism.HN.range_comp_eq_imageLattice`

Let `R` be a ring, `V` an `R`-module, `E` a real normed inner-product space, and `G` an additive commutative group. Let `ρ : V → E` be an additive homomorphism. Let `N` be an `R`-submodule of `V`. Let `j : G → V` be an additive homomorphism. Assume

$$
v \in N \quad\Longleftrightarrow\quad \exists g:G,\; j g = v
$$

for every `v : V`. Then

$$
\operatorname{LinearMap.range}(ρ \circ j).toIntLinearMap
  =
  \operatorname{Formalism.HN.zl} ρ N.
$$

**Proof description.** Extensionality reduces the equality to membership in both directions. If `x` is in the range of `ρ ∘ j`, then `x = ρ(j g)`. By the hypothesis, `j g ∈ N`, so `x` lies in the image under `ρ` of `N`, i.e. in `zl ρ N`. Conversely, if `x ∈ zl ρ N`, then `x = ρ v` for some `v ∈ N`. The hypothesis gives `v = j g` for some `g`, so `x = (ρ ∘ j) g`, hence `x` lies in the range of the composition.

---

## D4. `Formalism.HN.map_range_toIntLinearMap`

Let `E` be a real normed inner-product space, finite-dimensional over `ℝ`. Let `G` be an additive commutative group. Let `α : G → E` be an additive homomorphism. Let `p : E → E` be a continuous real-linear map. Then

$$
\bigl(\operatorname{LinearMap.range} \alpha.toIntLinearMap\bigr)
  \cdot
  \bigl(p \text{ restricted to a } \mathbb Z\text{-linear map}\bigr)
  =
  \operatorname{LinearMap.range}
  \bigl((p \circ \alpha).toIntLinearMap\bigr).
$$

More precisely, the image of the ℤ-submodule `LinearMap.range α.toIntLinearMap` under the ℤ-linear map obtained by restricting `p` to ℤ-scalars equals the range of the ℤ-linear map associated to the additive homomorphism `p ∘ α`.

**Proof description.** Extensionality again reduces to membership. If `x` is in the image of the range under `p`, then `x = p(α g)` for some `g`, so `x = (p ∘ α) g` and lies in the range of `p ∘ α`. Conversely, if `x = (p ∘ α) g`, then `x = p(y)` with `y = α g` in the range of `α`, so `x` lies in the image of that range under `p`.

---

## D5. `Formalism.HN.eq_zero_of_injOn`

Let `R` be a ring, `V` an `R`-module, and `E` a real normed inner-product space. Let `ρ : V → E` be an additive homomorphism and `L` an `R`-submodule of `V`. Assume that `ρ` is injective on the underlying set of `L`:

$$
\operatorname{Set.InjOn} ρ (L : \operatorname{Set} V).
$$

Let `x : V` with `x ∈ L`. Assume `ρ x = 0`. Then `x = 0`.

**Proof description.** Since `0 ∈ L`, and `ρ 0 = 0`, the assumed equality `ρ x = 0` gives `ρ x = ρ 0`. Injectivity of `ρ` on `L` then gives `x = 0`.

---

## D6. `Formalism.HN.slopeIneq_of`

For any universe levels `uR, uV, uW, uE, uF`, assume the following five propositions:

1. `Formalism.HN.MuChar` for the universe triple `(uR, uV, uE)`;
2. `Formalism.HN.MuChar` for the universe triple `(uR, uW, uF)`;
3. `Formalism.HN.SatR` for the universe triple `(uR, uW, uF)`;
4. `Formalism.HN.SatBasic` for the universe triple `(uR, uV, uE)`;
5. `Formalism.HN.SatBasic` for the universe triple `(uR, uW, uF)`.

Then the proposition

$$
\operatorname{Formalism.HN.SlopeIneq}_{uR,uV,uW,uE,uF}
$$

holds.

The explicit arguments are, in order: the first `MuChar`, the second `MuChar`, the `SatR`, the first `SatBasic`, and the second `SatBasic`.

**Proof description.** The proof unfolds `SlopeIneq` and fixes the data `R,V,W,E,F`, the additive homomorphisms `ρ : V → E` and `ρ' : W → F`, submodules `L ≤ V` and `M ≤ W`, the hypotheses `IsLat ρ L` and `IsLat ρ' M`, a linear map `φ : L → M`, a constant `C > 0`, and the norm bound

$$
\|ρ'(φ x)\| \le C\|ρ x\| \qquad (x:L).
$$

It uses the two `SatBasic` assumptions to obtain the basic saturation facts for `L` and `M`. It also records that `zl ρ` and `zl ρ'` are monotone with respect to submodule inclusion.

Let

$$
Im = (\operatorname{LinearMap.range} φ).\mathrm{map}(M.\mathrm{subtype})
$$

be the image of `φ` inside `W`. The proof shows `Im ≤ M`, and by the first clause of `SatBasic` for `M`, `IsLat ρ' Im`. It then applies `SatBasic` to `Im` as well.

For the first part of `SlopeIneq`, assume `φ ≠ 0`. The proof shows `Im ≠ ⊥`, `M ≠ ⊥`, and `L ≠ ⊥`. It applies `MuChar` to `L` and to `Im`. To prove

$$
\operatorname{muMin} ρ L - \log C \le \operatorname{muMin} ρ' Im,
$$

it uses the characterization of `muMin` from `MuChar` for `Im`. For an arbitrary `N' ≤ Im`, the `SatR` assumption produces a submodule `N''` with

$$
N' \le N'' \le Im
$$

and

$$
zl ρ' N'' = \operatorname{Formalism.F.satur}(zl ρ' Im)(zl ρ' N').
$$

The `Formalism.F.saturProps` result gives that `zl ρ' N''` is saturated in `zl ρ' Im` and that `rk N'' = rk N'`. The `SatBasic` properties for `Im` give `deg ρ' N' ≤ deg ρ' N''`.

Next the proof defines

$$
N = \bigl((N''.\mathrm{comap}(M.\mathrm{subtype} \circ φ)).\mathrm{map}(L.\mathrm{subtype})\bigr),
$$

and proves that for `g : L`, one has `g ∈ N` iff `φ g ∈ N''`. It also proves a key implication: if `ρ'(φ g)` lies in the real span of `zl ρ' N''`, then `g ∈ N`. This uses the saturation of `zl ρ' N''` in `zl ρ' Im`.

The proof then applies D2, `Formalism.HN.norm_starProjection_le`, to the maps

$$
α_0 = ρ \circ L.\mathrm{subtype}, \qquad
  β_0 = ρ' \circ (M.\mathrm{subtype} \circ φ),
$$

the set `S = {g : L | g ∈ N}`, and the submodule `U' = span ℝ (zl ρ' N'')`. The hypothesis `β_0(S) ⊆ U'` holds by construction. This gives a projection norm inequality. Using the auxiliary fact that a vector whose projection onto `K^⊥` is zero lies in `K`, the proof shows that if `ρ(g)` lies in `span ℝ (zl ρ N)`, then `g ∈ N`. Hence `zl ρ N` is saturated in `zl ρ L`.

Let `pE` and `pF` be the orthogonal projections onto the orthogonal complements of `span ℝ (zl ρ N)` and `span ℝ (zl ρ' N'')`, respectively. The proof shows that the kernels of `pE ∘ α_0` and `pF ∘ β_0` imply each other. It then uses D3, `Formalism.HN.range_comp_eq_imageLattice`, and D4, `Formalism.HN.map_range_toIntLinearMap`, to identify the ranges of these projected maps with

$$
\operatorname{Formalism.F.quot}(zl ρ L)(zl ρ N)
$$

and

$$
\operatorname{Formalism.F.quot}(zl ρ' Im)(zl ρ' N''),
$$

respectively. The discreteness and rank/degree decomposition of these quotients are obtained from `Formalism.F.degQuot` for the two saturated pairs.

Applying D1, `Formalism.HN.rank_range_eq_and_degree_le`, to the projected maps gives equality of the quotient ranks and the degree inequality

$$
\deg(\text{quotient for } L,N)
  - \operatorname{rk}(\text{quotient for } L,N)\log C
  \le
  \deg(\text{quotient for } Im,N'').
$$

Using the last clause of `SatBasic` for `L` and `Im`, together with `rk N'' = rk N'`, the proof rearranges this into

$$
\operatorname{muMin} ρ L - \log C \le \operatorname{muMin} ρ' Im.
$$

Then it uses `MuChar` for `Im` to get `muMin ρ' Im ≤ muMax ρ' Im`, and uses `MuChar` for `M` to get `muMax ρ' Im ≤ muMax ρ' M`. Hence

$$
\operatorname{muMin} ρ L \le \operatorname{muMax} ρ' M + \log C.
$$

For the second part of `SlopeIneq`, assume `φ` is injective and `L ≠ ⊥`. The proof first shows `M ≠ ⊥`. For an arbitrary `N ≤ L`, define

$$
N' = \bigl((N.\mathrm{comap}(L.\mathrm{subtype})).\mathrm{map}(M.\mathrm{subtype} \circ φ)\bigr).
$$

Then `N' ≤ M`, and `w ∈ N'` iff there exists `x : L` with `x ∈ N` and `φ x = w`. The proof invokes an auxiliary comparison lemma (proved using D3, D5, and D1) to obtain

$$
\operatorname{rk} ρ' N' = \operatorname{rk} ρ N
$$

and

$$
\deg ρ N - (\operatorname{rk} ρ N)\log C \le \deg ρ' N'.
$$

The `MuChar` characterization for `M` gives

$$
\deg ρ' N' \le \operatorname{muMax} ρ' M \cdot \operatorname{rk} ρ' N'.
$$

Substituting the rank equality and rearranging yields

$$
\deg ρ N \le
  (\operatorname{muMax} ρ' M + \log C)\operatorname{rk} ρ N.
$$

Since this holds for every `N ≤ L`, the `MuChar` characterization of `muMax` for `L` gives

$$
\operatorname{muMax} ρ L \le \operatorname{muMax} ρ' M + \log C.
$$

This completes the proof of `SlopeIneq`.

---

## D7. `Formalism.HN.slope_inequality_general`

For every choice of the five universe parameters, the proposition

$$
\operatorname{Formalism.HN.SlopeIneq}
$$

holds. There are no explicit hypotheses.

**Proof description.** The proof is a direct application of D6, `Formalism.HN.slopeIneq_of`, with the following five inputs, in order:

1. `Formalism.HN.slope_characterization` as the first `MuChar`;
2. `Formalism.HN.slope_characterization` as the second `MuChar`;
3. `Formalism.HN.real_saturation_property` as `SatR`;
4. `Formalism.HN.saturation_basic_properties` as the first `SatBasic`;
5. `Formalism.HN.saturation_basic_properties` as the second `SatBasic`.

Thus D6 immediately yields `Formalism.HN.SlopeIneq`.
