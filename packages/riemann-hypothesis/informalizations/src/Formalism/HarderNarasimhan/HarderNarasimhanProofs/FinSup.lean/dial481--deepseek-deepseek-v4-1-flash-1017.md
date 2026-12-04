---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/FinSup.lean"
declarations: ["Formalism.HN.finite_supremum_slopes"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "19787e6b4e01a9d34c37ab05359404f672b4b16b6cf806e55744ababfc801d20", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is placed in the namespace `Formalism.HN` and in a `noncomputable section`. It opens `Module` and `Submodule`. There are no ambient variables declared once for all; the single theorem is a closed proof of the proposition `Formalism.HN.FinSup`. Consequently, all of its parameters are quantified inside that proposition. The types `R`, `V`, and `E` are universe-polymorphic (`Type*`); `E` carries the structure of a finite-dimensional real inner product space, and `V` is an `R`-module. The proof uses the reference definitions `Formalism.HN.FinSup`, `Formalism.HN.IsLat`, and `Formalism.HN.zl`, together with a private auxiliary membership lemma for `zl`.

## D1. `Formalism.HN.finite_supremum_slopes`

The theorem asserts exactly the proposition `Formalism.HN.FinSup`. Unfolding that reference definition, the statement is as follows.

For every triple of types `R`, `V`, `E` in arbitrary universes, with
- `Ring R`,
- `AddCommGroup V`,
- `Module R V`,
- `NormedAddCommGroup E`,
- `InnerProductSpace ℝ E`,
- `FiniteDimensional ℝ E`,

and for every additive homomorphism `ρ : V →+ E`, every submodule `L : Submodule R V`, and every set `S : Set (Submodule R V)`, if
1. `IsLat ρ L` holds, where `IsLat ρ L` means that `ρ` is injective on `L` and that the ℤ-submodule `zl ρ L` has discrete topology, and
2. every `N ∈ S` satisfies `N ≤ L`,

then there exists a finite set `t` of submodules of `V` such that
- the underlying set of `t` is contained in `S`, and
- the supremum of `S` in the complete lattice of `R`-submodules of `V` equals the finite supremum of the identity over `t`:
  

$$
\operatorname{sSup} S = t.\operatorname{sup} \operatorname{id}.
$$

Here `t.sup id` denotes the supremum in the submodule lattice of the finitely many submodules belonging to `t`; if `t` is empty, this is the bottom submodule. Thus the theorem says that, under the isotropy hypothesis on `L`, any set of submodules lying below `L` has the same supremum as some finite subset of itself.

In the proof, the theorem first introduces `R`, `V`, `E`, the listed typeclass assumptions, `ρ`, `L`, `S`, the hypothesis `hL : IsLat ρ L`, and the hypothesis `hS : ∀ N ∈ S, N ≤ L`. From `hL` it records the discreteness of `zl ρ L`. It then uses the private auxiliary fact that, for any submodule `N` and any `x : E`,

$$
x \in zl\,\rho\,N \quad\Longleftrightarrow\quad \exists y \in N,\ \rho(y)=x.
$$

First, it proves monotonicity of `zl`: if `A ≤ B`, then `zl ρ A ≤ zl ρ B`. Indeed, an element of `zl ρ A` is `ρ(y)` for some `y ∈ A`; since `A ≤ B`, the same element lies in `zl ρ B`.

Second, it proves a converse implication on submodules of `L`: if `B ≤ L`, `zl ρ B ≤ zl ρ A`, and `A ≤ L`, then `B ≤ A`. For `y ∈ B`, one has `ρ(y) ∈ zl ρ B`, hence `ρ(y) ∈ zl ρ A`, so `ρ(y)=ρ(z)` for some `z ∈ A`. Since both `y` and `z` lie in `L`, and `ρ` is injective on `L`, it follows that `y=z ∈ A`.

Next, consider the subtype `Set.Iic L` of submodules `N` with `N ≤ L`. The proof defines a map

$$
g : \operatorname{Set.Iic} L \to \operatorname{Submodule}_{\mathbb Z}(zl\,\rho\,L)
$$

by sending `N` to the ℤ-submodule of `zl ρ L` consisting of those elements whose underlying element of `E` lies in `zl ρ N`. Equivalently, it is the comap of `zl ρ N` along the inclusion `zl ρ L ↪ E`. The proof shows that `g` is strictly monotone. If `A < B` in `Set.Iic L`, then `A ≤ B`, so `g(A) ≤ g(B)` by monotonicity of `zl`. If equality `g(A)=g(B)` held, then every element of `zl ρ B` would lie in `zl ρ A`; the converse implication above would then give `B ≤ A`, contradicting `A < B`. Hence `g(A) < g(B)`.

Because `zl ρ L` is discrete and `E` is finite-dimensional over `ℝ`, the lattice of ℤ-submodules of `zl ρ L` satisfies the ascending chain condition. Since `g` is strictly monotone, this property transfers to `Set.Iic L`, so `Set.Iic L` is well-founded for strict inclusion. The proof then applies `CompleteLattice.WellFoundedGT.isSupFiniteCompact` to the complete lattice `Set.Iic L` and to the subset

$$
S' = \{ N \in \operatorname{Set.Iic} L \mid N \in S \}.
$$

This gives a finite set `t'` of elements of `Set.Iic L`, contained in `S'`, whose supremum in `Set.Iic L` equals the supremum of `S'` in `Set.Iic L`.

Let `t` be the image of `t'` under the forgetful map from `Set.Iic L` to `Submodule R V`. Then `t` is a finite set of submodules of `V`, and because `t' ⊆ S'`, every member of `t` lies in `S`, so `t ⊆ S`. Let `U` be the supremum in `Submodule R V` of the finite set `t`. Since every element of `t` is `≤ L`, one has `U ≤ L`, so `U` may be regarded as an element of `Set.Iic L`. The proof shows that the supremum of `t'` in `Set.Iic L` is below this element `U`: each member of `t'` is one of the submodules occurring in `t`, hence is `≤ U` in the subtype.

Finally, the proof establishes

$$
\operatorname{sSup} S = U = \sup_{N \in t} N.
$$

For the inequality `sSup S ≤ U`, take any `N ∈ S`. Then `N ≤ L`, so `N` gives an element of `Set.Iic L`. It is below the supremum of `S'`, which by the finite-compactness result is the supremum of `t'`, and that supremum is below `U`; hence `N ≤ U`. Since this holds for every `N ∈ S`, `sSup S ≤ U`. For the reverse inequality `U ≤ sSup S`, take any `N ∈ t`. Then `N` comes from some member of `t'`, hence `N ∈ S`, so `N ≤ sSup S` by the defining property of the supremum. Therefore `U ≤ sSup S`. By antisymmetry, `sSup S = U`. This produces the required finite subset `t` and completes the proof of `Formalism.HN.FinSup`.
