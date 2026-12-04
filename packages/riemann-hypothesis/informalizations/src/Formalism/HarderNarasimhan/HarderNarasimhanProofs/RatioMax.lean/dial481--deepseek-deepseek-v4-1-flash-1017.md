---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/RatioMax.lean"
declarations: ["Formalism.HN.le_of_imageLattice_le", "Formalism.HN.ratioMax_of", "Formalism.HN.maximal_slope_ratio"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "59a86e157a092efc61950266f2cc72e6d4d8a7a696c28f6202e7d14ff6676d61", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is placed in a `noncomputable` section, in the namespace `Formalism.HN`, and opens the namespaces `Module` and `Submodule`. No global variables or assumptions are declared; each theorem introduces its own type parameters. All type parameters are universe-polymorphic (`Type*`), except that D2 explicitly fixes three universes `u`, `v`, `w`. No type is required to lie specifically in `Type` rather than an arbitrary universe. The scalar field for inner products is `ℝ`; rings are arbitrary rings, not assumed commutative. The module declares only the three theorems below.

---

## D1. `Formalism.HN.le_of_imageLattice_le`

Let `R`, `V`, `E` be types in arbitrary universes, with `R` a ring, `V` an additive commutative group and an `R`-module, and `E` a normed additive commutative group with a real inner product space structure. The type parameters `R`, `V`, `E` are implicit. The remaining parameters are explicit: an additive homomorphism `ρ : V →+ E`, three `R`-submodules `L`, `N₁`, `N₂` of `V`, and the following hypotheses in order:

1. `ρ` is injective on the underlying set of `L`.
2. `N₁ ≤ L`.
3. `N₂ ≤ L`.
4. `zl ρ N₁ ≤ zl ρ N₂`, where `zl ρ N` is the image ℤ-submodule of `N` under `ρ`.

The conclusion is `N₁ ≤ N₂`.

Proof: take `x ∈ N₁`. Using the membership characterization `Formalism.HN.satR_mem_zl` for `zl`, the element `ρ x` lies in `zl ρ N₁`. By hypothesis 4 it lies in `zl ρ N₂`. Applying the same membership characterization to `N₂`, obtain `y ∈ N₂` with `ρ y = ρ x`. Since `y ∈ N₂ ≤ L` and `x ∈ N₁ ≤ L`, hypothesis 1 gives `y = x`. Hence `x ∈ N₂`, as required.

---

## D2. `Formalism.HN.ratioMax_of`

For fixed universes `u`, `v`, `w`, the theorem has two explicit hypotheses in order:

1. `h1 : Formalism.HN.SatR.{u,v,w}`.
2. `h2 : Formalism.HN.SatBasic.{u,v,w}`.

The conclusion is `Formalism.HN.RatioMax.{u,v,w}`.

Proof: unfold `Formalism.HN.RatioMax`. Thus fix `R`, `V`, `E`, an additive homomorphism `ρ : V →+ E`, and submodules `L`, `S` of `V`, with `IsLat ρ L`, `IsSat ρ L S`, and `S ≠ L`. One must produce a submodule `N` such that `S < N`, `IsSat ρ L N`, and for every `N'` with `S < N'` and `N' ≤ L`, the inequality

$$
(\deg_\rho N'-\deg_\rho S)\,(\operatorname{rk}_\rho N-\operatorname{rk}_\rho S)
\le
(\deg_\rho N-\deg_\rho S)\,(\operatorname{rk}_\rho N'-\operatorname{rk}_\rho S)
$$

holds, where ranks are cast to real numbers.

From `SatBasic` for `ρ` and `L`, the proof uses the following consequences: every submodule of `L` is a lattice; rank is monotone under inclusion, and degree is monotone under inclusion when ranks are equal; a saturated submodule of `L` is determined among submodules of `L` by its rank; and `L` itself is saturated in `L`.

Since `IsSat ρ L S` gives `S ≤ L`, and `S ≠ L`, one has `S < L`. For every `N` with `S < N ≤ L`, the rank strictly increases: `rk S < rk N`. Indeed monotonicity gives `rk S ≤ rk N`, while equality would force `N = S` by the saturation-rigidity property, contradicting `S < N`.

Define

$$
f(N)=\frac{\deg_\rho N-\deg_\rho S}{\operatorname{rk}_\rho N-\operatorname{rk}_\rho S}.
$$

The denominators are positive on the region `S < N ≤ L`. The proof establishes the auxiliary bound: if `S < N ≤ L` and `f(L) ≤ f(N)`, then

$$
\deg_\rho S - |f(L)|\,\operatorname{rk}_\rho L \le \deg_\rho N.
$$

This follows by cross-multiplying `f(L) ≤ f(N)` using the positive denominator `rk N - rk S`, and using `rk N - rk S ≤ rk L` together with `f(L) ≥ -|f(L)|`.

Next consider

$$
T=\{N\mid \text{IsSat ρ L N},\ S<N,\ f(L)\le f(N)\}.
$$

The proof shows `T` is finite. For `N ∈ T`, one has `N ≤ L`, hence `N` is a lattice, so `zl ρ N` has discrete topology. The auxiliary bound and the identity `deg ρ N = -log(covol(zl ρ N))` give

$$
\operatorname{covol}(zl ρ N)
\le
\exp\bigl(-(\deg_\rho S-|f(L)|\operatorname{rk}_\rho L)\bigr),
$$

using positivity of covol from `Formalism.F.covol_pos`. Also `zl ρ N` is saturated in `zl ρ L`. Thus the map `zl ρ` sends `T` into the finite set supplied by `Formalism.F.finiteSaturated` for the lattice `zl ρ L` and that exponential bound. To see that `zl ρ` is injective on `T`, suppose `zl ρ A = zl ρ B` for `A,B ∈ T`. Since both `A` and `B` are saturated in `L`, they are contained in `L`; applying D1, `Formalism.HN.le_of_imageLattice_le`, in both directions gives `A ≤ B` and `B ≤ A`, hence `A = B`. Therefore `T` is finite.

The submodule `L` belongs to `T`: it is saturated in itself by `SatBasic`, one has `S < L`, and `f(L) ≤ f(L)`. Hence `T` is nonempty. Choose `N ∈ T` maximizing `f` on `T`. Then `S < N` and `IsSat ρ L N`.

For an arbitrary `N'` with `S < N' ≤ L`, the proof shows `f(N') ≤ f(N)`. There are two cases.

- If `f(L) ≤ f(N')`, apply `SatR` to `N'` and the hypotheses `IsLat ρ L`, `N' ≤ L`. This produces `N''` with `N' ≤ N'' ≤ L` and

  

$$
zl ρ N'' = \operatorname{satur}(zl ρ L)(zl ρ N').
$$

  Using `Formalism.HN.satBasic_zl_mono` one has `zl ρ N' ≤ zl ρ L`, so `Formalism.F.saturProps` gives that `N''` is saturated in `L` and `rk N'' = rk N'`. The equal-rank monotonicity from `SatBasic` gives `deg N' ≤ deg N''`, hence `f(N') ≤ f(N'')`. Also `f(L) ≤ f(N') ≤ f(N'')`, so `N'' ∈ T`. Maximality of `N` gives `f(N'') ≤ f(N)`, and therefore `f(N') ≤ f(N)`.

- If not `f(L) ≤ f(N')`, then `f(N') < f(L)`. Since `N ∈ T` gives `f(L) ≤ f(N)`, again `f(N') ≤ f(N)`.

Finally, cross-multiplying `f(N') ≤ f(N)` by the positive denominators `rk N' - rk S` and `rk N - rk S` yields exactly the required `RatioMax` inequality. This completes the construction of `N`.

The proof uses, in order, the extracted consequences of `SatBasic`; the rank-gap argument; the auxiliary degree bound; finiteness of `T` via `Formalism.F.finiteSaturated`, `Formalism.F.covol_pos`, and D1; the existence of a maximizer; then `SatR`, `Formalism.HN.satBasic_zl_mono`, and `Formalism.F.saturProps` in the remaining case.

---

## D3. `Formalism.HN.maximal_slope_ratio`

At any universes, the theorem `Formalism.HN.maximal_slope_ratio` asserts

$$
\text{Formalism.HN.RatioMax}.
$$

It has no explicit hypotheses or parameters.

Proof: apply D2, `Formalism.HN.ratioMax_of`, to the two reference theorems

$$
\text{Formalism.HN.real_saturation_property}
\quad\text{and}\quad
\text{Formalism.HN.saturation_basic_properties}.
$$

The first has type `Formalism.HN.SatR`, and the second has type `Formalism.HN.SatBasic`; hence D2 yields `Formalism.HN.RatioMax`.
