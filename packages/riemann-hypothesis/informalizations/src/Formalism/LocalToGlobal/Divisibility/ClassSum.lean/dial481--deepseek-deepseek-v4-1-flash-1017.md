---
module: "src/Formalism/LocalToGlobal/Divisibility/ClassSum.lean"
declarations: ["Formalism.L2.DIV.CSD"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5f631dfbe8999ec4969f757783e96c78c9ecce60fcfc805a08350c33570af6a6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 17, "undecided": 7, "verified": 1, "wrong": 9}
---

# Setting

This is a noncomputable module in the namespace `Formalism.L2.DIV`. It opens `Module`, `NumberField`, `IsDedekindDomain`, and the scoped notations `Matrix` and `ComplexOrder`. The ambient field is a type `K` lying in `Type` (universe 0), with instances `Field K`, `NumberField K`, and `StarRing K`. The ring of integers of `K` is denoted `𝓞 K`.

Inside the namespace `CSD`, all declarations D3–D17 use a fixed structure element `S : CSD K`. All type fields of `CSD`—namely `Cl`, `V`, `ιV`, and each `Gam c`—lie in `Type` (universe 0), not in an arbitrary universe. The subfield `Formalism.DivisionValues.cmMax K`, the construction `Formalism.DivisionValues.valLatF`, and the dual-lattice construction `Formalism.HermitianLatticesTheory.dual` are used as in the reference material.

The instance fields of `CSD` are registered as global instances: `finCl`, `addV`, `modV`, `modOV`, `towV`, `finιV`, `decιV`, `grpGam`, and `finGam`.

## D1. `Formalism.L2.DIV.CSD`

For a small type `K` with `Field K`, `NumberField K`, and `StarRing K`, the structure `CSD K` has the following fields, in order. Instance fields are marked.

1. `Cl` : `Type` (universe 0).
2. `finCl` : `Fintype Cl` (instance).
3. `V` : `Type` (universe 0).
4. `addV` : `AddCommGroup V` (instance).
5. `modV` : `Module K V` (instance).
6. `modOV` : `Module (𝓞 K) V` (instance).
7. `towV` : `IsScalarTower (𝓞 K) K V` (instance).
8. `ιV` : `Type` (universe 0).
9. `finιV` : `Fintype ιV` (instance).
10. `decιV` : `DecidableEq ιV` (instance).
11. `bV` : `Basis ιV K V`.
12. `pair` : a star-linear map
    

$$
V \to_{\star K} (V \to_K K),
$$

    i.e. a `K`-valued pairing on `V`, star-linear in the first argument and linear in the second.
13. `Gam` : `Cl → Type`; each `Gam c` lies in `Type` (universe 0).
14. `grpGam` : `∀ c, Group (Gam c)` (instance).
15. `finGam` : `∀ c, Fintype (Gam c)` (instance).
16. `ρ` : `∀ c, Gam c →* Module.End K V`; for each `c`, a monoid homomorphism from `Gam c` to the monoid of `K`-linear endomorphisms of `V`.
17. `Nab` : `Cl → Submodule (𝓞 K) V`.
18. `Del` : `Cl → Submodule (𝓞 K) V`.

No symmetry, nondegeneracy, lattice, stability, or positivity assumptions are built into `CSD` itself.

## D2. `Formalism.L2.DIV.CSD.instFiniteDimensionalV`

For every `K` as above and every `S : CSD K`, there is an instance

$$
\text{FiniteDimensional}_K(S.V).
$$

The proof applies `Module.Finite.of_basis` to the basis `S.bV`. Since the index type `S.ιV` is finite via the instance field `S.finιV`, this proves that `S.V` is finite-dimensional over `K`.

## D3. `Formalism.L2.DIV.CSD.Forms`

For fixed `S : CSD K`, `Forms` is the `K`-submodule of the pointwise module `S.Cl → S.V` whose carrier consists of all functions

$$
f : S.Cl \to S.V
$$

such that, for every `c : S.Cl` and every `γ : S.Gam c`,

$$
S.ρ(c,γ)(f(c)) = f(c).
$$

Thus a function belongs to `Forms` exactly when each component `f(c)` is fixed by the whole action of `S.Gam c` on `S.V`.

## D4. `Formalism.L2.DIV.CSD.dim`

For fixed `S : CSD K`,

$$
\dim(S) = \operatorname{finrank}_K(S.Forms),
$$

the `K`-dimension of the submodule `Forms`.

## D5. `Formalism.L2.DIV.CSD.IsRat`

For fixed `S : CSD K`, `IsRat` is a predicate on functions

$$
f : S.Cl \to S.V.
$$

It asserts that for every `c : S.Cl` and every basis index `i : S.ιV`, the `i`-th coordinate of `f(c)` with respect to the basis `S.bV`,

$$
(S.bV.\mathrm{repr}(f(c)))_i,
$$

lies in the subfield `Formalism.DivisionValues.cmMax K` of `K`.

## D6. `Formalism.L2.DIV.CSD.HasRatBasis`

For fixed `S : CSD K`, `HasRatBasis` is the proposition asserting that there exists a `K`-basis

$$
b : \operatorname{Fin}(S.\dim) \to S.Forms
$$

of `Forms` such that every basis vector, viewed as a function `S.Cl → S.V`, satisfies `S.IsRat`. In other words, all coordinates of all basis vectors with respect to `S.bV` lie in `cmMax K`.

## D7. `Formalism.L2.DIV.CSD.basis`

For fixed `S : CSD K`, `basis` is a chosen `K`-basis of `Forms` indexed by `Fin(S.dim)`. It is defined noncomputably using classical choice:
- if `S.HasRatBasis` holds, then `basis` is a chosen witness basis from that proposition;
- otherwise, `basis` is the standard chosen finite basis `finBasis K S.Forms` of the finite-dimensional `K`-vector space `Forms`.

Thus in the first case all basis vectors are rational in the sense of `IsRat`; in the fallback case no such rationality assertion is made.

## D8. `Formalism.L2.DIV.CSD.I`

For fixed `S : CSD K`, `I` is the `K`-linear map

$$
I : (\operatorname{Fin}(S.\dim) \to K) \to (S.Cl \to S.V).
$$

It is obtained by first identifying a coordinate vector in $K^{\operatorname{Fin}(S.\dim)}$ with an element of `Forms` via the inverse coordinate equivalence of the basis `S.basis`, and then including that element into the ambient function space `S.Cl → S.V`.

Equivalently, for $x : \operatorname{Fin}(S.\dim) \to K$,

$$
I(x)(c) = \sum_{i} x_i \cdot S.basis_i(c)
$$

in `S.V`. The image of `I` is exactly `Forms`.

## D9. `Formalism.L2.DIV.CSD.wt`

For fixed `S : CSD K` and `c : S.Cl`, the weight is

$$
\mathrm{wt}(c) = \#(S.Gam c),
$$

the cardinality of the finite group `S.Gam c`, as a natural number.

## D10. `Formalism.L2.DIV.CSD.DGam`

For fixed `S : CSD K`, `DGam` is the natural number defined as the least common multiple of all weights `S.wt(c)` over `c : S.Cl`. In formula,

$$
\mathrm{DGam} = \operatorname{lcm}_{c : S.Cl} \mathrm{wt}(c).
$$

## D11. `Formalism.L2.DIV.CSD.csum`

For fixed `S : CSD K`, `csum` is a `K`-valued binary operation on functions `S.Cl → S.V`:

$$
\mathrm{csum}(f,g)
  =
  \sum_{c : S.Cl}
    \left((\mathrm{wt}(c) : K)\right)^{-1}
    \cdot S.pair(f(c), g(c)).
$$

The sum is over the finite type `S.Cl`; each weight is cast from `ℕ` to `K` and inverted in `K`.

## D12. `Formalism.L2.DIV.CSD.H`

For fixed `S : CSD K`, `H` is the square matrix of size `S.dim` with entries in `K` given by

$$
H_{ij}
  =
  \mathrm{csum}\bigl(S.basis_i, S.basis_j\bigr),
$$

where `S.basis_i` and `S.basis_j` are viewed as functions `S.Cl → S.V`. Thus `H` is the Gram matrix of the chosen basis of `Forms` with respect to the weighted sum `csum`.

## D13. `Formalism.L2.DIV.CSD.nabLat`

For fixed `S : CSD K`, `nabLat` is the `𝓞 K`-submodule of the coordinate space

$$
\operatorname{Fin}(S.\dim) \to K
$$

defined by

$$
\mathrm{nabLat} = \mathrm{valLatF}(S.I, S.Nab).
$$

Explicitly,

$$
\mathrm{nabLat}
  =
  \left\{
    x : \operatorname{Fin}(S.\dim) \to K
    \;\middle|\;
    \forall c : S.Cl,\; S.I(x)(c) \in S.Nab(c)
  \right\}.
$$

The `𝓞 K`-module structure is the usual one on coordinates, using the scalar tower from `𝓞 K` to `K`.

## D14. `Formalism.L2.DIV.CSD.delLat`

For fixed `S : CSD K`, `delLat` is the `𝓞 K`-submodule of the coordinate space

$$
\operatorname{Fin}(S.\dim) \to K
$$

defined by

$$
\mathrm{delLat} = \mathrm{valLatF}(S.I, S.Del).
$$

Explicitly,

$$
\mathrm{delLat}
  =
  \left\{
    x : \operatorname{Fin}(S.\dim) \to K
    \;\middle|\;
    \forall c : S.Cl,\; S.I(x)(c) \in S.Del(c)
  \right\}.
$$

## D15. `Formalism.L2.DIV.CSD.gramV`

For fixed `S : CSD K`, `gramV` is the square matrix indexed by `S.ιV` with entries in `K` given by

$$
\mathrm{gramV}_{ij}
  =
  S.pair(S.bV_i, S.bV_j).
$$

Thus `gramV` is the Gram matrix of the basis `S.bV` with respect to the pairing `S.pair`.

## D16. `Formalism.L2.DIV.CSD.Good`

For fixed `S : CSD K` and a natural number `s : ℕ`, `Good s` is a proposition-valued structure. Its fields, in order, are:

1. `symm` : `S.pair.IsSymm`.
2. `nondeg` : `S.pair.Nondegenerate`.
3. `inv` : for every `c : S.Cl`, every `γ : S.Gam c`, and all `x,y : S.V`,
   

$$
S.pair(S.ρ(c,γ)(x), S.ρ(c,γ)(y)) = S.pair(x,y).
$$

4. `nab_lat` : for every `c : S.Cl`, the submodule `S.Nab(c)` satisfies `Submodule.IsLattice K`.
5. `del_le` : for every `c : S.Cl`, `S.Del(c) ≤ S.Nab(c)`.
6. `del_stable` : for every `c : S.Cl`, every `γ : S.Gam c`, and every `y ∈ S.Del(c)`,
   

$$
S.ρ(c,γ)(y) ∈ S.Del(c).
$$

7. `s_pos` : `0 < s`.
8. `dual_le` : for every `c : S.Cl` and every
   

$$
y ∈ \operatorname{dual}(S.pair, S.Nab(c)),
$$

   one has
   

$$
(s : 𝓞 K) \cdot y ∈ S.Del(c).
$$

9. `del_dual` : for every `c : S.Cl` and every `y ∈ S.Del(c)`, one has
   

$$
(s : 𝓞 K) \cdot y
     ∈ \operatorname{dual}(S.pair, S.Nab(c)).
$$

Here `(s : 𝓞 K)` denotes the natural number `s` viewed as an element of the ring of integers.

## D17. `Formalism.L2.DIV.CSD.Rat`

For fixed `S : CSD K`, `Rat` is a proposition-valued structure. Its fields, in order, are:

1. `pair_rat` : for all `i,j : S.ιV`,
   

$$
\mathrm{gramV}_{ij} \in \mathrm{cmMax}(K).
$$

2. `act_rat` : for every `c : S.Cl`, every `γ : S.Gam c`, and all `i,j : S.ιV`, the `i`-th coordinate with respect to `S.bV` of the vector
   

$$
S.ρ(c,γ)(S.bV_j)
$$

   lies in `cmMax(K)`:
   

$$
\bigl(S.bV.\mathrm{repr}(S.ρ(c,γ)(S.bV_j))\bigr)_i
     \in \mathrm{cmMax}(K).
$$

3. `pos` : for every infinite place `v : InfinitePlace K`, the complex matrix obtained by applying the embedding `v.embedding` entrywise to `gramV`,
   

$$
\mathrm{gramV}.\mathrm{map}(v.\mathrm{embedding}),
$$

   satisfies the positive-definiteness predicate `Matrix.PosDef`.
