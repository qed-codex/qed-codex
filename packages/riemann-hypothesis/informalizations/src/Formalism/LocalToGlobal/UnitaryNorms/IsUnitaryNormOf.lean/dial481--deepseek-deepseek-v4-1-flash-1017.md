---
module: "src/Formalism/LocalToGlobal/UnitaryNorms/IsUnitaryNormOf.lean"
declarations: ["Formalism.L2.Host.hcharSub", "Formalism.L2.Host.HChar", "Formalism.L2.Host.atFin", "Formalism.L2.Host.IsUnitAt", "Formalism.L2.Host.IsUnifAt", "Formalism.L2.Host.ordF", "Formalism.L2.Host.exists_unif", "Formalism.L2.Host.unif", "Formalism.L2.Host.unif_spec", "Formalism.L2.Host.HChar.loc", "Formalism.L2.Host.HChar.locInf", "Formalism.L2.Host.HChar.locK", "Formalism.L2.Host.HChar.LevelLe", "Formalism.L2.Host.HChar.UnrAt", "Formalism.L2.Host.HChar.TameAt", "Formalism.L2.Host.HChar.val", "Formalism.L2.Host.HChar.valTw", "Formalism.L2.Host.HChar.OrderDvd", "Formalism.L2.Host.HChar.ValuesIn", "Formalism.L2.Host.HChar.unrAt_iff", "Formalism.L2.Host.HChar.val_eq", "Formalism.L2.Host.HChar.loc_mul", "Formalism.L2.Host.HChar.loc_inv", "Formalism.L2.Host.HChar.loc_one", "Formalism.L2.Host.HChar.locInf_mul", "Formalism.L2.Host.HChar.locInf_inv", "Formalism.L2.Host.HChar.val_mul", "Formalism.L2.Host.HChar.val_inv"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0f23b61342cd2f73a3c235e291c02390f069aa6aba9d5ca2baa8b93212ad0222", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 54, "undecided": 23, "verified": 28, "wrong": 3}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.L2.Host`. It opens the namespaces `NumberField`, `IsDedekindDomain`, `Neutral.B1`, `ReciprocityTheory.Neutral.Bridge.HCFR`, and `nonZeroDivisors`.

Throughout, `L` is a type in Lean’s `Type` (not an arbitrary universe), equipped with a field structure and a number-field structure. We write `L^\times` for its unit group, `𝓞 L` for its ring of integers, `Ideles L` for the idèle group of `L` from `Neutral.B1`, and `diagUnits L : L^\times \to Ideles L` for the diagonal embedding. Finite places are elements of `HeightOneSpectrum (𝓞 L)`; infinite places are elements of `InfinitePlace L`. For a finite place `v`, `v.adicCompletion L` is the corresponding local completion, and for an infinite place `w`, `w.Completion` is the corresponding completion. We use `Valued.v` for the multiplicative valuation on these completions, with value-group notation `WithZero.exp` and `WithZero.log`. The notation `∏ᶠ` denotes a finitary product.

An element of `HChar L` is a continuous monoid homomorphism `Ideles L \to ℂ^\times` which is trivial on the diagonal image of `L^\times`. Since `HChar L` is defined as a subgroup, it inherits pointwise multiplication, inverse, and powers. When `χ` is an element of `HChar L`, we write `χ(x)` for the value of its underlying monoid homomorphism at an idèle `x`.

In the later “Res” part, `F` is also a type in Lean’s `Type`, with a field structure and a number-field structure, and `L` is equipped with an algebra structure over `F`. Thus `L` is regarded as an extension of `F`. The type parameters `I` in D25–D26 and `C` in D30 are also explicitly types in Lean’s `Type`.

## D1. `Formalism.L2.Host.hcharSub`

Parameters: `L` is explicit, with field and number-field instances implicit. There are no other explicit parameters.

This defines the subgroup `hcharSub L` of the monoid of monoid homomorphisms `Ideles L \to ℂ^\times`. Its carrier consists of those homomorphisms `χ` such that:

1. `χ` is continuous;
2. for every unit `k \in L^\times`, one has `χ(diagUnits L k) = 1`.

The identity homomorphism is continuous and trivial on diagonal units; the pointwise product of two such homomorphisms is continuous and again trivial on diagonal units; and the pointwise inverse of such a homomorphism is continuous and again trivial on diagonal units. These are the subgroup closure proofs.

## D2. `Formalism.L2.Host.HChar`

Parameters: `L` is explicit, with field and number-field instances implicit.

This is an abbreviation for the underlying type of the subgroup `hcharSub L`. Thus an element of `HChar L` is a continuous monoid homomorphism `Ideles L \to ℂ^\times` which is trivial on `diagUnits L(L^\times)`. The group structure is inherited from the subgroup.

## D3. `Formalism.L2.Host.atFin`

Parameters: the ambient `L` is implicit; the finite place `v` is explicit.

For a finite place `v`, this defines a monoid homomorphism

$$
L^\times \longrightarrow (v.\mathrm{adicCompletion}\,L)^\times
$$

induced by the algebra map from `L` into the local completion at `v`. Concretely, a unit `k` of `L` is sent to the unit represented by its image in `v.adicCompletion L`.

## D4. `Formalism.L2.Host.atInf`

Parameters: the ambient `L` is implicit; the infinite place `w` is explicit.

For an infinite place `w`, this defines a monoid homomorphism

$$
L^\times \longrightarrow (w.\mathrm{Completion})^\times
$$

induced by the algebra map from `L` into the completion at `w`. A unit `k` is sent to the unit represented by its image in `w.Completion`.

## D5. `Formalism.L2.Host.IsUnitAt`

Parameters: `L` is implicit; the finite place `v` and the unit `x \in (v.\mathrm{adicCompletion}\,L)^\times` are explicit.

This is the proposition

$$
\operatorname{Valued.v}(x)=1,
$$

where on the left `x` is regarded as an element of `v.adicCompletion L`. Thus `x` is a local unit at `v` in the valuation-theoretic sense.

## D6. `Formalism.L2.Host.IsUnifAt`

Parameters: `L` is implicit; the finite place `v` and the unit `x \in (v.\mathrm{adicCompletion}\,L)^\times` are explicit.

This is the proposition

$$
\operatorname{Valued.v}(x)=\mathrm{WithZero.exp}(-1).
$$

Thus `x` has the valuation of a uniformizer at `v`.

## D7. `Formalism.L2.Host.ordF`

Parameters: `L` is implicit; the finite place `v` and the unit `k \in L^\times` are explicit.

This defines

$$
\operatorname{ordF}_v(k)
=
-\operatorname{WithZero.log}\bigl(v.\mathrm{valuation}\,L(k)\bigr)
\in \mathbb Z.
$$

So it is the negative logarithm of the `v`-adic valuation of the unit `k`.

## D8. `Formalism.L2.Host.infDiag`

Parameters: `L` is implicit; there are no other explicit parameters.

This defines a monoid homomorphism

$$
L^\times \longrightarrow Ideles L
$$

as the product over all infinite places `w` of the composite

$$
L^\times \xrightarrow{\operatorname{atInf}_w} (w.\mathrm{Completion})^\times
\xrightarrow{\operatorname{infIdele}_L,w} Ideles L .
$$

Thus it is the diagonal embedding of `L^\times` into the infinite part of the idèles.

## D9. `Formalism.L2.Host.exists_unif`

Parameters: `L` is implicit; the finite place `v` is explicit.

The theorem states:

$$
\exists k \in L^\times,\quad \operatorname{IsUnifAt}_v(\operatorname{atFin}_v(k)).
$$

That is, there exists a unit of `L` whose image in the local completion at `v` has uniformizer valuation.

Proof. The proof applies `HeightOneSpectrum.valuation_exists_uniformizer` to obtain a uniformizer `π` in `L`, with `v.valuation L π = WithZero.exp(-1)`. It shows `π ≠ 0` because otherwise its valuation would be zero, contradicting `WithZero.exp_ne_zero`. It then forms the unit `k` associated to `π`. Finally it uses `HeightOneSpectrum.valuedAdicCompletion_eq_valuation'` to identify the valuation of the image of `π` in the completion with the valuation of `π` in `L`.

## D10. `Formalism.L2.Host.unif`

Parameters: `L` is implicit; the finite place `v` is explicit.

This is defined by classical choice from `exists_unif v`:

$$
\operatorname{unif}_v
=
\text{the chosen } k \in L^\times \text{ satisfying }
\operatorname{IsUnifAt}_v(\operatorname{atFin}_v(k)).
$$

It is a chosen uniformizer unit at `v`.

## D11. `Formalism.L2.Host.unif_spec`

Parameters: `L` is implicit; the finite place `v` is explicit.

The theorem states:

$$
\operatorname{IsUnifAt}_v\bigl(\operatorname{atFin}_v(\operatorname{unif}_v)\bigr).
$$

The proof is exactly the classical choice property for `exists_unif v`.

## D12. `Formalism.L2.Host.HChar.loc`

Parameters: `L` is implicit; `χ \in HChar L` and the finite place `v` are explicit.

This defines a monoid homomorphism

$$
(v.\mathrm{adicCompletion}\,L)^\times \longrightarrow ℂ^\times
$$

by composing the underlying character `χ` with the local embedding `localIdele L v` from the completion at `v` into the idèles. Thus it is the local component of `χ` at the finite place `v`.

## D13. `Formalism.L2.Host.HChar.locInf`

Parameters: `L` is implicit; `χ \in HChar L` and the infinite place `w` are explicit.

This defines a monoid homomorphism

$$
(w.\mathrm{Completion})^\times \longrightarrow ℂ^\times
$$

by composing `χ` with `infIdele L w`. Thus it is the local component of `χ` at the infinite place `w`.

## D14. `Formalism.L2.Host.HChar.locK`

Parameters: `L` is implicit; `χ \in HChar L` and the finite place `v` are explicit.

This defines a monoid homomorphism

$$
L^\times \longrightarrow ℂ^\times
$$

as the composite `χ.loc v` after `atFin v`. Concretely,

$$
k \longmapsto χ.\mathrm{loc}_v(\operatorname{atFin}_v(k)).
$$

It is the restriction of the local finite character to principal units of `L`.

## D15. `Formalism.L2.Host.HChar.inf`

Parameters: `L` is implicit; `χ \in HChar L` is explicit.

This defines a monoid homomorphism

$$
L^\times \longrightarrow ℂ^\times
$$

by composing `χ` with `infDiag`. Thus

$$
k \longmapsto χ(\operatorname{infDiag}(k)),
$$

the infinite-part value of `χ` on the diagonal unit `k`.

## D16. `Formalism.L2.Host.HChar.LevelLe`

Parameters: `L` is implicit; `χ \in HChar L`, the finite place `v`, and the natural number `n` are explicit.

This is the proposition: for every unit

$$
x \in (v.\mathrm{adicCompletion}\,L)^\times,
$$

if `IsUnitAt v x`, i.e. `Valued.v(x)=1`, and if

$$
\operatorname{Valued.v}(x-1)
\le
\mathrm{WithZero.exp}(-(n:\mathbb Z)),
$$

then

$$
χ.\mathrm{loc}_v(x)=1.
$$

So it says that the local character at `v` is trivial on the `n`-th congruence subgroup of local units.

## D17. `Formalism.L2.Host.HChar.UnrAt`

Parameters: `L` is implicit; `χ \in HChar L` and the finite place `v` are explicit.

This is the proposition:

$$
\forall x \in (v.\mathrm{adicCompletion}\,L)^\times,\quad
\operatorname{IsUnitAt}_v(x) \Longrightarrow χ.\mathrm{loc}_v(x)=1.
$$

Thus `χ` is trivial on the local units at `v`, i.e. unramified at `v` in this sense.

## D18. `Formalism.L2.Host.HChar.TameAt`

Parameters: `L` is implicit; `χ \in HChar L` and the finite place `v` are explicit.

This is defined by

$$
χ.\mathrm{TameAt}_v := χ.\mathrm{LevelLe}_v(1).
$$

So it is the level-at-most-one condition at `v`.

## D19. `Formalism.L2.Host.HChar.IsCond`

Parameters: `L` is implicit; `χ \in HChar L` and the ideal `𝔣` of `𝓞 L` are explicit.

This is the proposition that:

1. `𝔣 \ne 0`;
2. for every finite place `v` and every natural number `n`,

$$
χ.\mathrm{LevelLe}_v(n)
\Longleftrightarrow
\neg\bigl(v.\mathrm{asIdeal}^{\,n+1} \mid 𝔣\bigr).
$$

Thus `𝔣` is a nonzero conductor-type ideal whose divisibility exactly records the levels of the local characters.

## D20. `Formalism.L2.Host.HChar.val`

Parameters: `L` is implicit; `χ \in HChar L` and the finite place `v` are explicit.

This is defined as

$$
χ.\mathrm{val}_v
=
χ.\mathrm{locK}_v(\operatorname{unif}_v)
\in ℂ^\times.
$$

It is the value of the local finite character at the chosen uniformizer unit at `v`.

## D21. `Formalism.L2.Host.HChar.onId`

Parameters: `L` is implicit; `χ \in HChar L` and the fractional ideal

$$
I \in \operatorname{FractionalIdeal}(𝓞 L)^0 L
$$

are explicit.

This defines

$$
χ.\mathrm{onId}(I)
=
\prod_{v}{}^{f}
χ.\mathrm{val}_v^{\,\operatorname{FractionalIdeal.count}_L(v,I)}
\in ℂ^\times,
$$

where the finitary product is over all finite places `v`. The exponent is the integer count of `v` in the fractional ideal `I`.

## D22. `Formalism.L2.Host.HChar.valTw`

Parameters: `L` is implicit; `χ \in HChar L`, the real number `s`, and the finite place `v` are explicit.

This defines a complex number

$$
χ.\mathrm{valTw}_s(v)
=
(χ.\mathrm{val}_v : ℂ)
\cdot
\bigl((\operatorname{Ideal.absNorm}(v.\mathrm{asIdeal}) : ℕ) : ℂ\bigr)^{-(s:ℂ)}.
$$

It is the finite value `χ.val v` twisted by the negative complex power of the absolute norm of `v`.

## D23. `Formalism.L2.Host.HChar.IsUnitary`

Parameters: `L` is implicit; `χ \in HChar L` is explicit.

This is the proposition

$$
\forall x \in Ideles L,\quad
\left| (χ(x) : ℂ) \right| = 1,
$$

where `|·|` is the complex modulus. Thus all values of the character on idèles have complex absolute value `1`.

## D24. `Formalism.L2.Host.HChar.OrderDvd`

Parameters: `L` is implicit; `χ \in HChar L` and the natural number `n` are explicit.

This is the proposition

$$
χ^n = 1
$$

in the group `HChar L`. So the order of `χ` divides `n` in this sense.

## D25. `Formalism.L2.Host.HChar.HasInf`

Parameters: `L` is implicit; `χ \in HChar L` is explicit. The index type `I` is an implicit type in `Type` with an implicit `Fintype I` instance. The map `φ : I \to (L \to+* ℂ)` and the integer-valued function `n : I \to ℤ` are explicit.

This is the proposition: for every unit `k \in L^\times`,

$$
(χ.\mathrm{inf}(k) : ℂ)
=
\prod_{i \in I}
\left(
\frac{\varphi_i(k)}
{\bigl(\|\varphi_i(k)\| : ℝ\bigr) : ℂ}
\right)^{n_i}.
$$

Here each `φ_i` is a ring homomorphism from `L` to `ℂ`, and the denominator is the real absolute value of `φ_i(k)` regarded as a complex number.

## D26. `Formalism.L2.Host.HChar.HasInfQ`

Parameters: `L` is implicit; `χ \in HChar L` is explicit. The index type `I` is implicit in `Type` with an implicit `Fintype I` instance. The map `φ : I \to (L \to+* ℂ)` and the rational-valued function `a : I \to ℚ` are explicit.

This is the proposition that there exists an integer-valued function `n : I \to ℤ` such that:

1. for every `i \in I`, `(n_i : ℚ) = 2 a_i`;
2. `χ.HasInf φ n` holds.

Thus the infinite part is a product of normalized embeddings with integer exponents which are twice the given rational exponents.

## D27. `Formalism.L2.Host.HChar.IsAlg`

Parameters: `L` is implicit; `χ \in HChar L` and the function

$$
n : (L \to+* ℂ) \to ℤ
$$

are explicit.

This is the proposition: for every unit `k \in L^\times`,

$$
(χ.\mathrm{inf}(k) : ℂ)
=
\prod_{\varphi : L \to+* ℂ}
\varphi(k)^{n(\varphi)}.
$$

The product is over all ring homomorphisms from `L` to `ℂ`, and the exponent is the integer assigned by `n`.

## D28. `Formalism.L2.Host.HChar.IsAbsPow`

Parameters: `L` is implicit; `χ \in HChar L` and the real number `s` are explicit.

This is the conjunction of three statements:

1. `χ` is unramified at every finite place `v`;
2. for every finite place `v`,

$$
(χ.\mathrm{val}_v : ℂ)
=
\bigl((\operatorname{Ideal.absNorm}(v.\mathrm{asIdeal}) : ℕ) : ℂ\bigr)^{-(s:ℂ)};
$$

3. for every unit `k \in L^\times`,

$$
(χ.\mathrm{inf}(k) : ℂ)
=
\prod_{\varphi : L \to+* ℂ}
\left(\bigl(\|\varphi(k)\| : ℝ\bigr) : ℂ\right)^{s:ℂ}.
$$

So `χ` is an absolute power of the norm character with exponent `s`.

## D29. `Formalism.L2.Host.HChar.IsUnitaryNormOf`

Parameters: `L` is implicit; `χ \in HChar L`, another character `χ' \in HChar L`, and the real number `s` are explicit.

This is the proposition

$$
χ.\mathrm{IsUnitary}
\land
\exists \nu \in HChar L,\quad
\nu.\mathrm{IsAbsPow}(s)
\land
χ' = χ \cdot \nu.
$$

Thus `χ` is unitary and `χ'` is obtained from `χ` by multiplying by an absolute power character of exponent `s`.

## D30. `Formalism.L2.Host.HChar.ValuesIn`

Parameters: `L` is implicit; `χ \in HChar L` and the real number `s` are explicit. The field `C` is an implicit type in `Type` with an implicit field structure, and the ring homomorphism `e : C \to+* ℂ` is explicit.

This is the proposition:

$$
\forall v,\quad
χ.\mathrm{UnrAt}_v
\Longrightarrow
\exists y \in C,\quad
e(y)=χ.\mathrm{valTw}_s(v).
$$

So at every finite place where `χ` is unramified, the twisted local value lies in the image of `C` under `e`.

## D31. `Formalism.L2.Host.HChar.ProductRule`

Parameters: `L` is implicit; `χ \in HChar L` is explicit.

This is the proposition: for every finite set `S` of finite places of `L`, if `χ` is unramified at every finite place not in `S`, then for every unit `k \in L^\times`,

$$
χ.\mathrm{inf}(k)
\cdot
\left(\prod_{v \in S} χ.\mathrm{locK}_v(k)\right)
\cdot
\left(\prod_{v \notin S}{}^{f} χ.\mathrm{val}_v^{\,\operatorname{ordF}_v(k)}\right)
=1
$$

in `ℂ^\times`. The second product is finitary over all finite places outside `S`.

## D32. `Formalism.L2.Host.HChar.unrAt_iff`

Parameters: `L` is implicit; `χ \in HChar L` and the finite place `v` are explicit.

The theorem states:

$$
χ.\mathrm{UnrAt}_v
\Longleftrightarrow
χ.\mathrm{LevelLe}_v(0).
$$

Proof. For the forward direction, if `χ` is trivial on all local units, then in particular it satisfies the level-zero condition by ignoring the congruence inequality. For the reverse direction, assume `χ.LevelLe_v(0)`. Let `x` be a local unit. The ultrametric inequality for the valuation gives

$$
\operatorname{Valued.v}(x-1)
\le
\max(\operatorname{Valued.v}(x),\operatorname{Valued.v}(1)).
$$

Since `x` is a local unit, `Valued.v(x)=1`, and `Valued.v(1)=1`; hence the right-hand side is `1`. Since the level-zero bound is `WithZero.exp(0)=1`, the hypothesis of `χ.LevelLe_v(0)` is satisfied, so `χ.loc_v(x)=1`. Thus `χ.UnrAt v`.

## D33. `Formalism.L2.Host.HChar.val_eq`

Parameters: `L` is implicit; `χ \in HChar L` is explicit. The finite place `v` is implicit; the unramifiedness hypothesis `h : χ.UnrAt v`, the unit `x \in (v.\mathrm{adicCompletion}\,L)^\times`, and the uniformizer hypothesis `hx : IsUnifAt v x` are explicit.

The theorem states:

$$
χ.\mathrm{loc}_v(x)=χ.\mathrm{val}_v.
$$

Thus, when `χ` is unramified at `v`, its local value is independent of the choice of uniformizer.

Proof. By `unif_spec`, the chosen `unif v` satisfies

$$
\operatorname{IsUnifAt}_v(\operatorname{atFin}_v(\operatorname{unif}_v)).
$$

The quotient

$$
x \cdot \operatorname{atFin}_v(\operatorname{unif}_v)^{-1}
$$

is a local unit: its valuation is the product of two uniformizer valuations, followed by the inverse, hence equals `1`. Since `χ` is unramified at `v`, `χ.loc v` takes value `1` on this quotient. The calculation

$$
χ.\mathrm{loc}_v(x)
=
χ.\mathrm{loc}_v\bigl(x \cdot \operatorname{atFin}_v(\operatorname{unif}_v)^{-1}\bigr)
\cdot
χ.\mathrm{loc}_v\bigl(\operatorname{atFin}_v(\operatorname{unif}_v)\bigr)
=
χ.\mathrm{loc}_v\bigl(\operatorname{atFin}_v(\operatorname{unif}_v)\bigr)
=
χ.\mathrm{val}_v
$$

then gives the claim.

## D34. `Formalism.L2.Host.HChar.loc_mul`

Parameters: `L` is implicit; `χ, χ' \in HChar L`, the finite place `v`, and `x \in (v.\mathrm{adicCompletion}\,L)^\times` are explicit.

The theorem states:

$$
(χχ').\mathrm{loc}_v(x)
=
χ.\mathrm{loc}_v(x)\cdot χ'.\mathrm{loc}_v(x).
$$

Proof: by reflexivity; multiplication in `HChar L` is pointwise.

## D35. `Formalism.L2.Host.HChar.loc_inv`

Parameters: `L` is implicit; `χ \in HChar L`, the finite place `v`, and `x \in (v.\mathrm{adicCompletion}\,L)^\times` are explicit.

The theorem states:

$$
(χ^{-1}).\mathrm{loc}_v(x)
=
(χ.\mathrm{loc}_v(x))^{-1}.
$$

Proof: by reflexivity.

## D36. `Formalism.L2.Host.HChar.loc_one`

Parameters: `L` is implicit; the finite place `v` and `x \in (v.\mathrm{adicCompletion}\,L)^\times` are explicit.

The theorem states:

$$
(1_{HChar L}).\mathrm{loc}_v(x)=1.
$$

Proof: by reflexivity.

## D37. `Formalism.L2.Host.HChar.locInf_mul`

Parameters: `L` is implicit; `χ, χ' \in HChar L`, the infinite place `w`, and `x \in (w.\mathrm{Completion})^\times` are explicit.

The theorem states:

$$
(χχ').\mathrm{locInf}_w(x)
=
χ.\mathrm{locInf}_w(x)\cdot χ'.\mathrm{locInf}_w(x).
$$

Proof: by reflexivity.

## D38. `Formalism.L2.Host.HChar.locInf_inv`

Parameters: `L` is implicit; `χ \in HChar L`, the infinite place `w`, and `x \in (w.\mathrm{Completion})^\times` are explicit.

The theorem states:

$$
(χ^{-1}).\mathrm{locInf}_w(x)
=
(χ.\mathrm{locInf}_w(x))^{-1}.
$$

Proof: by reflexivity.

## D39. `Formalism.L2.Host.HChar.val_mul`

Parameters: `L` is implicit; `χ, χ' \in HChar L` and the finite place `v` are explicit.

The theorem states:

$$
(χχ').\mathrm{val}_v
=
χ.\mathrm{val}_v\cdot χ'.\mathrm{val}_v.
$$

Proof: by reflexivity, using the pointwise multiplicativity of `locK`.

## D40. `Formalism.L2.Host.HChar.val_inv`

Parameters: `L` is implicit; `χ \in HChar L` and the finite place `v` are explicit.

The theorem states:

$$
(χ^{-1}).\mathrm{val}_v
=
(χ.\mathrm{val}_v)^{-1}.
$$

Proof: by reflexivity.

## D41. `Formalism.L2.Host.HChar.inf_mul`

Parameters: `L` is implicit; `χ, χ' \in HChar L` and `k \in L^\times` are explicit.

The theorem states:

$$
(χχ').\mathrm{inf}(k)
=
χ.\mathrm{inf}(k)\cdot χ'.\mathrm{inf}(k).
$$

Proof: by reflexivity.

## D42. `Formalism.L2.Host.HChar.inf_inv`

Parameters: `L` is implicit; `χ \in HChar L` and `k \in L^\times` are explicit.

The theorem states:

$$
(χ^{-1}).\mathrm{inf}(k)
=
(χ.\mathrm{inf}(k))^{-1}.
$$

Proof: by reflexivity.

## D43. `Formalism.L2.Host.HChar.bar`

Parameters: `L` is implicit; `χ \in HChar L` is explicit.

This defines the complex-conjugate character `χ.bar \in HChar L` by

$$
χ.\mathrm{bar}(x)=\overline{χ(x)}
$$

for idèles `x`, using the induced conjugation map on `ℂ^\times`.

It is shown to be an element of `HChar L`: continuity follows from continuity of `χ` and of complex conjugation on units; triviality on diagonal units follows from `χ(diagUnits L k)=1` and conjugation fixing `1`.

## D44. `Formalism.L2.Host.AlgHChar`

Parameters: `L` is explicit, with field and number-field instances implicit.

This is the subtype

$$
\operatorname{AlgHChar} L
=
\{χ \in HChar L \mid \exists n,\ χ.\mathrm{IsAlg}(n)\},
$$

where `n` ranges over functions `(L \to+* ℂ) \to ℤ`. Thus an algebraic Hecke character is represented by a character whose infinite part is a product of algebraic embeddings with integer exponents.

## D45. `Formalism.L2.Host.finite_aboveF`

Parameters: `F` is explicit, with field and number-field instances implicit; the algebra structure from `F` to `L` is implicit; the finite place `v` of `F` is explicit. The ambient `L` is implicit.

The theorem states that the set

$$
\{P \in \operatorname{HeightOneSpectrum}(𝓞 L)
\mid P.\mathrm{under}(𝓞 F)=v\}
$$

is finite. Thus only finitely many finite places of `L` lie over a given finite place of `F`.

Proof. Let `I` be the prime ideal `v.asIdeal`. The extended ideal `I·𝓞 L` is nonzero because `v` is nonzero and the map `𝓞 F \to 𝓞 L` is injective. By `Ideal.finite_factors`, the set of prime ideal factors of this nonzero extended ideal is finite. If a finite place `P` of `L` lies over `v`, then the contraction of `P.asIdeal` to `𝓞 F` is `v`. Using the relations between ideal divisibility, ideal map, ideal comap, and the `under_asIdeal` description of the place below, one shows that `P.asIdeal` is a factor of the extended ideal. Hence the set of such `P` is contained in the finite set of prime factors, so it is finite.

## D46. `Formalism.L2.Host.aboveF`

Parameters: `F` is explicit with its field, number-field, and algebra assumptions; the finite place `v` of `F` is explicit; `L` is implicit.

This defines the finite set

$$
\operatorname{aboveF}(v)
=
\{P \in \operatorname{HeightOneSpectrum}(𝓞 L)
\mid P.\mathrm{under}(𝓞 F)=v\}
$$

as a `Finset`, obtained from the finiteness theorem `finite_aboveF F v`.

## D47. `Formalism.L2.Host.aboveInf`

Parameters: `F` is explicit with its field, number-field, and algebra assumptions; the infinite place `w` of `F` is explicit; `L` is implicit. The definition uses classical decidability.

This defines the finite set

$$
\operatorname{aboveInf}(w)
=
\{w' \in \operatorname{InfinitePlace} L
\mid w'.\mathrm{comap}(\operatorname{algebraMap} F L)=w\}.
$$

It is the finite set of infinite places of `L` lying over the infinite place `w` of `F`.

## D48. `Formalism.L2.Host.upF`

Parameters: `F` is explicit with its field, number-field, and algebra assumptions; `L` is implicit.

This defines a monoid homomorphism

$$
F^\times \longrightarrow L^\times
$$

induced by the algebra map `F \to L`. A unit of `F` is sent to its image as a unit of `L`.

## D49. `Formalism.L2.Host.HChar.resFin`

Parameters: `F` is implicit with its field, number-field, and algebra assumptions; `L` is implicit; `χ \in HChar L` and the finite place `v` of `F` are explicit.

This defines a monoid homomorphism

$$
F^\times \longrightarrow ℂ^\times
$$

by

$$
k \longmapsto
\prod_{P \in \operatorname{aboveF}(v)}
χ.\mathrm{locK}_P(\operatorname{upF}(k)).
$$

Thus it is the product, over all finite places `P` of `L` above `v`, of the local finite character `χ.locK P` evaluated on the image of `k` in `L^\times`.

## D50. `Formalism.L2.Host.HChar.resInf`

Parameters: `F` is implicit with its field, number-field, and algebra assumptions; `L` is implicit; `χ \in HChar L` and the infinite place `w` of `F` are explicit.

This defines a monoid homomorphism

$$
F^\times \longrightarrow ℂ^\times
$$

by

$$
k \longmapsto
\prod_{w' \in \operatorname{aboveInf}(w)}
χ.\mathrm{locInf}_{w'}\bigl(\operatorname{atInf}_{w'}(\operatorname{upF}(k))\bigr).
$$

Thus it is the product, over all infinite places `w'` of `L` above `w`, of the local infinite character `χ.locInf w'` evaluated on the image of `k` in `L^\times` and then in the completion at `w'`.

## D51. `Formalism.L2.Host.HChar.TrivOn`

Parameters: `F` is explicit with its field, number-field, and algebra assumptions; `L` is implicit; `χ \in HChar L` is explicit.

This is the proposition that `χ` is trivial on `F`-units in both the finite and infinite senses:

1. for every finite place `v` of `F` and every `k \in F^\times`, `χ.resFin v k = 1`;
2. for every infinite place `w` of `F` and every `k \in F^\times`, `χ.resInf w k = 1`.

## D52. `Formalism.L2.Host.etaFin`

Parameters: `F` is explicit with its field, number-field, and algebra assumptions; `L` is implicit; the finite place `v` of `F` and `k \in F^\times` are explicit.

This defines the unit complex number

$$
\operatorname{etaFin}(v,k)
=
\begin{cases}
(-1)^{\operatorname{ordF}_v(k)}, &
\text{if the number of places of } L \text{ above } v \text{ is } 1,\\
1, &
\text{otherwise}.
\end{cases}
$$

The exponent is an integer, and `-1` is regarded in `ℂ^\times`.

## D53. `Formalism.L2.Host.etaInf`

Parameters: `F` is explicit with its field, number-field, and algebra assumptions; the infinite place `w` of `F` and `k \in F^\times` are explicit.

This defines the unit complex number

$$
\operatorname{etaInf}(w,k)
=
\begin{cases}
-1, &
\text{if } \operatorname{Re}(w.\mathrm{embedding}(k))<0,\\
1, &
\text{otherwise}.
\end{cases}
$$

Here `w.embedding` is the complex embedding associated with the infinite place `w`, evaluated on the unit `k`.

## D54. `Formalism.L2.Host.HChar.ResEta`

Parameters: `F` is explicit with its field, number-field, and algebra assumptions; `L` is implicit; `χ \in HChar L` is explicit.

This is the proposition consisting of two conditions:

1. for every finite place `v` of `F` and every `k \in F^\times`,

$$
χ.\mathrm{resFin}_v(k)=\operatorname{etaFin}_v(k);
$$

2. for every infinite place `w` of `F` and every `k \in F^\times`,

$$
χ.\mathrm{resInf}_w(k)=\operatorname{etaInf}_w(k).
$$

Thus the restrictions of `χ` to `F`-units agree with the prescribed finite and infinite eta sign characters.
