---
module: "src/Development/AbelianVarietyTheory/Definitions/AutomorphicMembership/IsRationalUnitaryDeterminantMapRationalUnitaryTo.lean"
declarations: ["GlobalTheory.Mem.Chr.unitIdl", "GlobalTheory.Mem.Chr.locF", "GlobalTheory.Mem.Chr.ConjPl", "GlobalTheory.Mem.Chr.ordSub", "GlobalTheory.Mem.Chr.SplitsC", "GlobalTheory.Mem.Chr.framePsiFintype", "GlobalTheory.Mem.Chr.mem_unitIdl", "GlobalTheory.Mem.Chr.conjPl_refl_iff", "GlobalTheory.Mem.Chr.ordF_unif_self", "GlobalTheory.Mem.Chr.ordSub_span_singleton", "GlobalTheory.Mem.Chr.negTwoFact", "GlobalTheory.Mem.Chr.NegTwoField", "GlobalTheory.Mem.Chr.negTwoNumberField", "GlobalTheory.Mem.Chr.negTwoConj", "GlobalTheory.Mem.Chr.negTwo_roots"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1c4a8f2c53687b5b6aa004500c0279d9893ba8450bac070d94240f2f6af9d648", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 51, "undecided": 15, "verified": 15, "wrong": 21}
---

# Setting

The module is noncomputable and lives in the namespace `GlobalTheory.Mem.Chr`. It opens the namespaces `NumberField`, `IsDedekindDomain`, `Formalism.BasicNotions`, `Formalism.FrobeniusOrbits`, `Neutral.B1`, `ReciprocityTheory.Neutral.Bridge.HCFR`, and `Formalism.L2.Host`.

For D1–D10 there is an ambient number field `L`. In D1–D2 it is an explicit parameter; after that it is implicit except in D9, where the definition rebinds its own explicit `L`. For D12–D23 and D44–D51 there are ambient variables `R : Formalism.BasicNotions.Ranks` (implicit) and `H : Formalism.BasicNotions.Host R` (explicit). The API section D24–D37 has an implicit number field `L`. D38–D43 have no ambient field variables.

We write `Ideles L` for the unit group of the adele ring of `L`, and `O L` for the ring of integers. A finite place is a height-one spectrum of `O L`; an infinite place is a real or complex embedding. The group `HChar L` is the group of continuous idele characters trivial on principal ideles, as in the reference material. For D18, D19, and D23 the unitary group of `H.E` is taken with the star structure `H.cmStar`.

Most objects are in `Type`; `IsConjI`, `CMData`, and `IsRationalUnitaryDeterminantMap` are propositions. `DtPack` has a field `Dt : Type`, so `DtPack` itself is in `Type 1`. Several definitions use classical choice, especially D15 and D19.

---

## D1. `GlobalTheory.Mem.Chr.unitIdl`

For a number field `L`, define `unitIdl L` as the subgroup of `Ideles L` consisting of ideles whose finite component at every finite place `v` has valuation equal to `1`. In symbols, an idele `a` belongs to this subgroup exactly when, for every finite place `v` of `L`,

$$
\operatorname{Valued.v}\bigl((a)_2(v)\bigr)=1,
$$

where `(a)_2(v)` denotes the component of the adele at `v`.

The subgroup laws are checked componentwise: the identity has value `1`, valuation is multiplicative, and the inverse of an idele with all finite valuations `1` again has all finite valuations `1`.

---

## D2. `GlobalTheory.Mem.Chr.finPartI`

For a number field `L`, define a group homomorphism

$$
\mathrm{finPartI}_L : \mathrm{Ideles}\,L \to \mathrm{Ideles}\,L
$$

by sending an adele `(x_{\mathrm{inf}}, x_{\mathrm{fin}})` to `(1, x_{\mathrm{fin}})`. Thus it keeps the finite part and replaces the infinite part by the identity.

---

## D3. `GlobalTheory.Mem.Chr.locF`

Let `L` be a number field. Let `F` be a number field with an algebra structure over `L`, let `v` be a finite place of `F`, and let `k` be a unit of `F`. Define

$$
\operatorname{locF}(F,v,k)
=
\prod_{Q \in \operatorname{aboveF}(F,v)}
\operatorname{localIdele}_L(Q)\bigl(\operatorname{atFin}_Q(\operatorname{upF}_F(k))\bigr),
$$

where `aboveF F v` is the finite set of finite places of `L` lying above `v`, `upF_F` maps units of `F` into units of `L`, `atFin_Q` maps a unit of `L` into the units of the `Q`-adic completion, and `localIdele L Q` embeds that local unit group into `Ideles L`. The product is finite.

---

## D4. `GlobalTheory.Mem.Chr.ConjPl`

Let `L` be a number field, let `c : L →+* L` be a ring equivalence, and let `v` and `v'` be finite places of `L`. Define `ConjPl c v v'` to mean

$$
\forall x : L,\quad v'.\mathrm{valuation}_L(c(x)) = v.\mathrm{valuation}_L(x).
$$

Thus `v'` is the conjugate of `v` under `c`.

---

## D5. `GlobalTheory.Mem.Chr.IsConjI`

Let `L` be a number field, let `c : L →+* L` be a ring equivalence, and let `C : Ideles L →* Ideles L` be a group homomorphism. The structure `IsConjI c C` is a proposition with the following fields, in order.

1. `cont`: `C` is continuous.
2. `diag`: for every unit `k` of `L`,
   

$$
C(\operatorname{diagUnits}_L(k))
   =
   \operatorname{diagUnits}_L(c(k)).
$$

3. `inf`: for every infinite place `w` of `L` and every unit `k` of `L`,
   

$$
C\bigl(\operatorname{infIdele}_L(w)(\operatorname{atInf}_w(k))\bigr)
   =
   \operatorname{infIdele}_L(w\circ c^{-1})
   \bigl(\operatorname{atInf}_{w\circ c^{-1}}(c(k))\bigr).
$$

4. `infRange`: for every infinite place `w` and every unit `y` of the completion at `w`, there exists `y'` such that
   

$$
C(\operatorname{infIdele}_L(w)(y))
   =
   \operatorname{infIdele}_L(w\circ c^{-1})(y').
$$

5. `loc`: for finite places `v` and `v'` satisfying `ConjPl c v v'`, and for every unit `k` of `L`,
   

$$
C(\operatorname{localIdele}_L(v)(\operatorname{atFin}_v(k)))
   =
   \operatorname{localIdele}_L(v')(\operatorname{atFin}_{v'}(c(k))).
$$

6. `locRange`: for finite places `v` and `v'` satisfying `ConjPl c v v'`, and for every local unit `x` at `v`, there exists a local unit `x'` at `v'` such that
   

$$
C(\operatorname{localIdele}_L(v)(x))
   =
   \operatorname{localIdele}_L(v')(x').
$$

7. `val`: for finite places `v` and `v'` satisfying `ConjPl c v v'`, and for every idele `a`, the following two equalities hold:
   

$$
\operatorname{Valued.v}\bigl((C(a))_2(v')\bigr)
   =
   \operatorname{Valued.v}\bigl((a)_2(v)\bigr),
$$

   

$$
\operatorname{Valued.v}\bigl((C(a))_2(v')-1\bigr)
   =
   \operatorname{Valued.v}\bigl((a)_2(v)-1\bigr).
$$

---

## D6. `GlobalTheory.Mem.Chr.TameLoc`

Let `L` be a number field, let `v` be a finite place of `L`, and let `θ` be a homomorphism from the unit group of the `v`-adic completion of `L` to the nonzero complex numbers. Define `TameLoc v θ` as the conjunction of:

1. For every local unit `x`, the complex absolute value of `θ(x)` is `1`.
2. For every local unit `x` that is principal of level at least one, meaning
   

$$
\operatorname{Valued.v}(x-1)\le \operatorname{WithZero.exp}(-1),
$$

   one has `θ(x)=1`.

---

## D7. `GlobalTheory.Mem.Chr.detSub`

Let `L` be a number field, let `N` be a natural number, and let `M` be a submodule of `(Fin N → L)` over the ring of integers of `L`. Define `detSub M` as the submodule of `L` over `O L` generated by all determinants of `N × N` matrices whose rows all lie in `M`. Equivalently,

$$
\operatorname{detSub}(M)
=
\operatorname{span}_{O L}
\left\{
z : L
\;\middle|\;
\exists x : \operatorname{Fin}N \to \operatorname{Fin}N \to L,\ 
(\forall i,\ x_i \in M)\land z=\det(x)
\right\}.
$$

---

## D8. `GlobalTheory.Mem.Chr.ordSub`

Let `L` be a number field, let `w` be a finite place of `L`, and let `A` be a submodule of `L` over `O L`. Define

$$
\operatorname{ordSub}(w,A)
=
\inf
\left\{
n : ℤ
\;\middle|\;
\exists k : L^\times,\ (k : L)\in A
\ \text{and}\ \operatorname{ordF}(w,k)=n
\right\}.
$$

Thus it is the infimum of the orders at `w` of units of `L` whose underlying field element lies in `A`.

---

## D9. `GlobalTheory.Mem.Chr.SplitsC`

Let `L` be a number field and let `p` be a natural number. Define `SplitsC L p` by

$$
\left|\{v : \text{finite place of }L \mid (p : O L)\in v.\mathrm{asIdeal}\}\right|
=
\operatorname{finrank}_{\mathbb Q} L.
$$

The left side is the cardinality of the set of finite places of `L` above `p`; the right side is the degree of `L` over `Q`.

---

## D10. `GlobalTheory.Mem.Chr.CMData`

Let `L` be a number field, let `F` be a number field with an algebra structure over `L`, let `c` be an `F`-algebra equivalence from `L` to `L`, let `I` be a type, and let `φ : I → (L →+* ℂ)`. The structure `CMData F c φ` is a proposition with the following fields, in order.

1. `real`: `F` is totally real.
2. `cplx`: `L` is totally complex.
3. `rank`: the degree `[L : F]` is `2`.
4. `ne`: `c` is not the identity.
5. `bij`: the map from `I` to the infinite places of `L` given by `i ↦ InfinitePlace.mk(φ i)` is bijective.

---

## D11. `GlobalTheory.Mem.Chr.framePsiFintype`

For every frame `φ`, there is an instance giving a `Fintype` structure on the subgroup `φ.Psi` of `φ.GG`. It is obtained from the already existing finiteness of `φ.Psi` via `Fintype.ofFinite`.

---

## D12. `GlobalTheory.Mem.Chr.congG`

Let `R` be a rank datum and let `H` be a host over `R`. Define `congG H` as the subset of `Ideles H.E` consisting of ideles `a` such that:

1. `a` belongs to `unitIdl H.E`;
2. for every `k : Fin 2` and every finite place `v` of `H.E` with `OverP H (H.g k) v`, one has
   

$$
\operatorname{Valued.v}\bigl((a)_2(v)-1\bigr)<1.
$$

---

## D13. `GlobalTheory.Mem.Chr.KD`

Let `R` and `H` be as above. Define `KD H` as the subgroup of `Ideles H.E` generated by the union of `congG H` with the set of all elements of the form `locF H.F v k`, where `v` is a finite place of `H.F` and `k` is a unit of `H.F`.

---

## D14. `GlobalTheory.Mem.Chr.DtT`

Let `R` and `H` be as above. Define `DtT H` as the quotient group

$$
\mathrm{Ideles}\,H.E \big/ \mathrm{KD}\,H.
$$

This is an abbreviation and a `Type`.

---

## D15. `GlobalTheory.Mem.Chr.tildeD`

Let `R`, `H`, and a Hecke character `χ : HChar H.E` be given. Define a group homomorphism

$$
\widetilde D(\chi) : \mathrm{DtT}\,H \to ℂ^\times.
$$

If the subgroup `KD H` is contained in the kernel of the composite of the underlying idele character of `χ` with `finPartI H.E`, then `widetilde D(χ)` is the induced homomorphism on the quotient. Otherwise it is the trivial homomorphism. The definition uses classical choice for the conditional.

---

## D16. `GlobalTheory.Mem.Chr.muTilT`

Let `R`, `H`, a function `mu : Fin R.m → HChar H.E`, and a natural number `j` be given. Define

$$
\operatorname{muTilT}(mu,j): \mathrm{DtT}\,H \to ℂ^\times
$$

as follows. If `1 ≤ j` and `j ≤ R.m`, then it is `widetilde D` applied to the character `mu` at the index `j-1` in `Fin R.m`. Otherwise it is the trivial homomorphism.

---

## D17. `GlobalTheory.Mem.Chr.UOT`

Let `R` and `H` be as above. Define `UOT H` as the image in `DtT H` of `unitIdl H.E` under the quotient map from ideles to `DtT H`.

---

## D18. `GlobalTheory.Mem.Chr.IsRationalUnitaryDeterminantMap`

Let `R`, `H`, and a homomorphism

$$
f : \operatorname{unitary}(H.E) \to \mathrm{DtT}\,H
$$

be given, where the unitary group is taken with the star structure `H.cmStar`. Define `IsRationalUnitaryDeterminantMap H f` as the proposition that for every unit `k` of `H.E` and every unitary `z` of `H.E`, if

$$
(z : H.E)\cdot H.\mathrm{conj}(k)=k,
$$

then the class of `diagUnits H.E k` in `DtT H` equals `f(z)`.

---

## D19. `GlobalTheory.Mem.Chr.e1T`

Let `R` and `H` be as above. Define

$$
e1T_H : \operatorname{unitary}(H.E) \to \mathrm{DtT}\,H
$$

as follows. If there exists a homomorphism `f` satisfying `IsRationalUnitaryDeterminantMap H f`, then choose such an `f` classically and use it. Otherwise use the trivial homomorphism.

---

## D20. `GlobalTheory.Mem.Chr.relDetT`

Let `R`, `H`, a natural number `N`, and two submodules

$$
M,M' \subseteq (Fin N → H.E)
$$

over `O H.E` be given. Define

$$
\operatorname{relDetT}_H(N,M,M') \in \mathrm{DtT}\,H \big/ \mathrm{UOT}\,H
$$

as the double quotient class of the finite product over all finite places `w` of `H.E`:

$$
\prod_{w}^{\mathrm{fin}}
\operatorname{localIdele}_{H.E}(w)
\bigl(\operatorname{atFin}_w(\operatorname{unif}_w)\bigr)
^{\ \operatorname{toNat}\bigl(
\operatorname{ordSub}_w(\operatorname{detSub} M')
-
\operatorname{ordSub}_w(\operatorname{detSub} M)
\bigr)}.
$$

Here `toNat` is the natural-number truncation of the integer difference, so negative values become zero. The product is regarded in `Ideles H.E`, then mapped to `DtT H`, and finally to the quotient by `UOT H`.

---

## D21. `GlobalTheory.Mem.Chr.IsTwist`

Let `R`, `H`, a set `S` of natural numbers, and a Hecke character `ξ : HChar H.E` be given. Define `IsTwist H S ξ` as the conjunction of:

1. `ξ` has finite order: there exists `n > 0` such that `ξ` to the power `n` is trivial.
2. `ξ` is trivial on `H.F`.
3. `ξ` is tame at every finite place.
4. For every finite place `v`, if `ξ` is not unramified at `v`, then:
   - `IsSplitPl H v`;
   - the absolute norm of `v` is prime;
   - the integer `absNorm(v)` is not in `v^2`;
   - `absNorm(v)` is not an element of `S`.

---

## D22. `GlobalTheory.Mem.Chr.HFrame`

Let `R`, `H`, and a function `e : Fin R.m → R.Psi → ℚ` be given. The structure `HFrame H e` is a `Type` with the following fields, in order.

1. `P : PiBar H`.
2. `W : Omg H`.
3. `mu0 : Fin R.m → HChar H.E`.
4. `eta : HChar H.E`.
5. `chiPsi : HChar H.E`.
6. `del : HChar H.E`.
7. `del' : HChar H.E`.
8. `isMu0`: for every `j : Fin R.m`, the character `mu0 j` satisfies `IsMu0 P W (e j) j.1`, where `j.1` is the underlying natural number of `j`.
9. `isEta`: `eta` satisfies `IsEtaT H`.
10. `isChi`: `chiPsi` satisfies `IsChiPsi H`.
11. `isDel`: `del` satisfies `IsDelta H.pde`.
12. `isDel'`: `del'` satisfies `IsDelta H.pde'`.

---

## D23. `GlobalTheory.Mem.Chr.DtPack`

Let `R` and `H` be as above. The structure `DtPack H` is a `Type 1` with the following fields, in order.

1. `Dt : Type`.
2. An instance field `instDt` making `Dt` a commutative group.
3. `muTil : ℕ → Dt →* ℂ^×`.
4. `chiD : Dt →* ℂ^×`.
5. `UO : Subgroup Dt`.
6. `chiD_UO`: for every `x ∈ UO`, `chiD x = 1`.
7. `e1Dt : unitary H.E →* Dt`, with the star structure `H.cmStar` on `H.E`.
8. `rest_detCharacter_on_unitary_eq`: with `H.cmStar` in force, for every unitary `z : unitary H.E`,
   

$$
((\chi_D(e1Dt(z)) : ℂ^\times) : ℂ)
   =
   \prod_{\tau : R.\mathrm{Psi}}
   \bigl(H.\mathrm{emb}(\tau : R.\mathrm{GG})((z : H.E))\bigr)^{-1}.
$$

9. `relDet`: with `H.cmStar` in force, for every `N`, a function
   

$$
\mathrm{SDLat}(H.E,N) \to \mathrm{SDLat}(H.E,N) \to Dt/UO.
$$

10. `relDet_self`: with `H.cmStar` in force, for every `N` and every lattice `L`,
    

$$
relDet(N,L,L)=1.
$$

11. `relDet_mul`: with `H.cmStar` in force, for every `N` and lattices `L,L',L''`,
    

$$
relDet(N,L,L')\cdot relDet(N,L',L'')=relDet(N,L,L'').
$$

12. `relDet_smul`: with `H.cmStar` in force, for every `N`, lattices `L,L' : SDLat(H.E,N)`, and every unitary matrix `γ : Matrix.unitaryGroup (Fin N) H.E`, if
    

$$
L'.1 = \operatorname{SDLat.smulLat}(\gamma)(L.1),
$$

    then
    

$$
relDet(N,L,L')
    =
    \text{the class in }Dt/UO\text{ of }
    e1Dt(\langle \det(\gamma), \operatorname{Matrix.det_of_mem_unitary}(\gamma.2)\rangle).
$$

---

## D24. `GlobalTheory.Mem.Chr.mem_unitIdl`

For a number field `L` and idele `a`, one has

$$
a\in \mathrm{unitIdl}\,L
\iff
\forall v,\ \operatorname{Valued.v}((a)_2(v))=1,
$$

where `v` ranges over finite places of `L`. The proof is definitional.

---

## D25. `GlobalTheory.Mem.Chr.finPartI_fst`

For a number field `L` and idele `a`, the infinite component of `finPartI L a` is `1`. The proof is definitional.

---

## D26. `GlobalTheory.Mem.Chr.finPartI_snd`

For a number field `L` and idele `a`, the finite component of `finPartI L a` equals the finite component of `a`. The proof is definitional.

---

## D27. `GlobalTheory.Mem.Chr.finPartI_idem`

For a number field `L` and idele `a`,

$$
\operatorname{finPartI}_L(\operatorname{finPartI}_L(a))
=
\operatorname{finPartI}_L(a).
$$

The proof uses unit extensionality and reflexivity of the underlying adele equality.

---

## D28. `GlobalTheory.Mem.Chr.finPartI_eq_self`

For a number field `L` and idele `a`, assume that for every infinite place `w` of `L`, the infinite component of `a` at `w` is `1`. Then

$$
\operatorname{finPartI}_L(a)=a.
$$

The proof uses unit extensionality, function extensionality for the infinite components, and reflexivity for the finite components.

---

## D29. `GlobalTheory.Mem.Chr.finPartI_mem_unitIdl`

For a number field `L` and idele `a`,

$$
\operatorname{finPartI}_L(a)\in \mathrm{unitIdl}\,L
\iff
a\in \mathrm{unitIdl}\,L.
$$

The proof is definitional, since `finPartI` leaves the finite component unchanged.

---

## D30. `GlobalTheory.Mem.Chr.conjPl_refl_iff`

For a number field `L` and finite places `v,v'`,

$$
\operatorname{ConjPl}(\mathrm{id}_L,v,v')
\iff
v=v'.
$$

For the forward direction, one shows the corresponding ideals are equal by extensionality, using the valuation characterization of membership and the hypothesis on all elements. The reverse direction is immediate by substitution.

---

## D31. `GlobalTheory.Mem.Chr.isConjI_refl`

For a number field `L`, the identity homomorphism of `Ideles L` satisfies

$$
\operatorname{IsConjI}(\mathrm{id}_L,\operatorname{id}_{\mathrm{Ideles}\,L}).
$$

Each field is checked: continuity of the identity, reflexive equalities for the diagonal, infinite, local, and valuation conditions, and the range fields take the same local unit as witness. The condition D30 is used to reduce `v'` to `v`.

---

## D32. `GlobalTheory.Mem.Chr.tameLoc_one`

For a number field `L` and finite place `v`, the trivial local character satisfies `TameLoc v 1`. The first condition holds because the complex absolute value of `1` is `1`; the second holds by reflexivity.

---

## D33. `GlobalTheory.Mem.Chr.tameLoc_loc`

Let `χ : HChar L` be a Hecke character. Suppose `χ` is unitary and suppose `χ` is tame at a finite place `v`. Then the local character `χ.loc v` satisfies `TameLoc v (χ.loc v)`. The first condition follows from unitarity; the second is exactly tameness at level one.

---

## D34. `GlobalTheory.Mem.Chr.det_mem_detSub`

Let `N` be a natural number, `M` a submodule of `(Fin N → L)` over `O L`, and `x` an `N × N` matrix with entries in `L` whose rows all lie in `M`. Then

$$
\det(x)\in \operatorname{detSub}(M).
$$

The proof uses that `detSub M` is a span and applies the subset-span introduction with witness `x`.

---

## D35. `GlobalTheory.Mem.Chr.detSub_mono`

Let `M ≤ M'` be submodules of `(Fin N → L)` over `O L`. Then

$$
\operatorname{detSub}(M)\le \operatorname{detSub}(M').
$$

The proof applies span monotonicity: every determinant whose rows lie in `M` also has rows in `M'`.

---

## D36. `GlobalTheory.Mem.Chr.ordF_unif_self`

For a number field `L` and finite place `w`,

$$
\operatorname{ordF}_w(\operatorname{unif}_w)=1.
$$

The proof uses the specification of `unif w`, which says its valuation is `exp(-1)`, rewrites the valued completion valuation, and simplifies the definition of `ordF` as the negative logarithm.

---

## D37. `GlobalTheory.Mem.Chr.ordSub_span_singleton`

For a number field `L`, a finite place `w`, and a unit `u` of `L`,

$$
\operatorname{ordSub}_w\bigl(\operatorname{span}_{O L}\{(u:L)\}\bigr)
=
\operatorname{ordF}_w(u).
$$

The proof shows that `ordF w u` is the least element of the set defining `ordSub`, using the fact that any element of the span is a multiple of `u` and valuation is bounded by `1` on the ring of integers. It then applies the least-element description of the infimum.

---

## D38. `GlobalTheory.Mem.Chr.negTwoFact`

There is an instance proving the fact that for every rational number `r`,

$$
r^2\ne -2+0\cdot r.
$$

The proof uses that a rational square is nonnegative, so it cannot equal `-2`.

---

## D39. `GlobalTheory.Mem.Chr.NegTwoField`

Define

$$
\mathrm{NegTwoField} := \mathrm{QuadraticAlgebra}(\mathbb Q,-2,0).
$$

This is a `Type`.

---

## D40. `GlobalTheory.Mem.Chr.negTwoNumberField`

There is a `NumberField` instance on `NegTwoField`. It is obtained from the general construction that gives a number-field structure to a finite module over `Q`.

---

## D41. `GlobalTheory.Mem.Chr.negTwoConj`

Define `negTwoConj` as the `Q`-algebra automorphism of `NegTwoField` induced by the star-ring automorphism. The proof that it fixes scalars is by extensionality and simplification.

---

## D42. `GlobalTheory.Mem.Chr.negTwo_roots`

Let `x` be an element of `NegTwoField`. Suppose there exists a positive natural number `m` such that `x^m=1`. Then

$$
x=1 \quad\text{or}\quad x=-1.
$$

The proof shows that `x` and its conjugate are algebraic integers, hence their trace is an algebraic integer and, since the ring of integers is integrally closed, the trace is an integer `t`. The norm of `x` is `1`. Writing `x` in the quadratic algebra gives

$$
(t:\mathbb Q)^2+8(\operatorname{im} x)^2=4.
$$

Thus `t` is an integer with `t^2 ≤ 4`, so `t ∈ {-2,-1,0,1,2}`. The values `-1`, `0`, and `1` are excluded because they would make `6` or `2` a rational square. The remaining values force the imaginary part to be zero and the real part to be `-1` or `1`, giving the two conclusions.

---

## D43. `GlobalTheory.Mem.Chr.cmData_negTwo`

The data

$$
\mathrm{CMData}(\mathbb Q,\ \mathrm{negTwoConj},\ (w\mapsto w.\mathrm{embedding}))
$$

holds, where `w` ranges over infinite places of `NegTwoField`. The fields are verified as follows. The base field `Q` is totally real. Every infinite place of `NegTwoField` is complex: if a place were real, applying its real embedding to `ω^2=-2` would make a real square equal to `-2`, impossible. The degree over `Q` is `2`. The automorphism `negTwoConj` is not the identity because it changes the imaginary part of `ω`. Finally, the map from infinite places to infinite places induced by the embeddings is bijective, in fact the identity on infinite places.

---

## D44. `GlobalTheory.Mem.Chr.mem_KD_of_congG`

Let `R` and `H` be as above, and let `a` be an idele of `H.E`. If `a ∈ congG H`, then

$$
a\in \mathrm{KD}\,H.
$$

The proof uses that `KD H` is generated by a union containing `congG H`, so the left inclusion into the union followed by the subgroup closure gives membership.

---

## D45. `GlobalTheory.Mem.Chr.locF_mem_KD`

Let `R` and `H` be as above. For every finite place `v` of `H.F` and every unit `k` of `H.F`,

$$
\operatorname{locF}_{H.F}(v,k)\in \mathrm{KD}\,H.
$$

The proof uses the right inclusion into the generating union, with witnesses `v` and `k`.

---

## D46. `GlobalTheory.Mem.Chr.tildeD_mk`

Let `χ : HChar H.E` be a Hecke character. Suppose

$$
\mathrm{KD}\,H \le \ker(\chi\circ \operatorname{finPartI}_{H.E}),
$$

where we write `χ` for its underlying idele character. Then for every idele `a` of `H.E`,

$$
\widetilde D(\chi)(\text{class of }a)
=
\chi(\operatorname{finPartI}_{H.E}(a)).
$$

The proof unfolds `widetilde D`, takes the positive branch of the conditional using the hypothesis, and then uses reflexivity.

---

## D47. `GlobalTheory.Mem.Chr.muTilT_succ`

Let `mu : Fin R.m → HChar H.E` and `j : Fin R.m`. Then

$$
\operatorname{muTilT}(mu,j.1+1)
=
\widetilde D(\mu(j)).
$$

The proof unfolds `muTilT`; the inequality conditions `1 ≤ j.1+1` and `j.1+1 ≤ R.m` hold automatically from the finite index, so the positive branch applies and the equality is reflexive.

---

## D48. `GlobalTheory.Mem.Chr.mem_UOT`

For an element `x` of `DtT H`, one has

$$
x\in \mathrm{UOT}\,H
\iff
\exists a : \mathrm{Ideles}\,H.E,\ 
\bigl(\forall v,\ \operatorname{Valued.v}((a)_2(v))=1\bigr)
\land
(\text{class of }a)=x.
$$

The proof is definitional.

---

## D49. `GlobalTheory.Mem.Chr.isRationalUnitaryDeterminantMap_rationalUnitaryToDeterminants`

Let `R` and `H` be as above. Suppose there exists a homomorphism `f` satisfying `IsRationalUnitaryDeterminantMap H f`. Then the chosen map `e1T H` also satisfies `IsRationalUnitaryDeterminantMap H (e1T H)`. The proof unfolds `e1T`, takes the positive branch of the conditional using the existence hypothesis, and applies the specification of the chosen witness.

---

## D50. `GlobalTheory.Mem.Chr.relDetT_self`

Let `R`, `H`, a natural number `N`, and a submodule `M` of `(Fin N → H.E)` over `O H.E` be given. Then

$$
\operatorname{relDetT}_H(N,M,M)=1.
$$

The proof unfolds `relDetT`; the exponent difference is zero, the product is trivial, and the quotient class of `1` is `1`.

---

## D51. `GlobalTheory.Mem.Chr.isTwist_one`

Let `R` and `H` be as above, and let `S` be a set of natural numbers. The trivial Hecke character satisfies

$$
\operatorname{IsTwist}_H(S,1).
$$

The proof verifies the four conditions. The trivial character has finite order, witnessed by `n=1`. It is trivial on `H.F` by the corresponding property of the trivial class function. It is tame at every finite place by reflexivity. Finally, it is unramified at every finite place, so the implication “if not unramified at `v`, then …” is vacuously true.
