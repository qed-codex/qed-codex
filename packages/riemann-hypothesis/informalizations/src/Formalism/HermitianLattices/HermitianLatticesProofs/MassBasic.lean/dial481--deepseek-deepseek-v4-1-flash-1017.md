---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/MassBasic.lean"
declarations: ["Formalism.HermitianLatticesTheory.massBasic_sum_cast", "Formalism.HermitianLatticesTheory.massBasic_mass_eq", "Formalism.HermitianLatticesTheory.massBasic_self_mem_genus", "Formalism.HermitianLatticesTheory.massBasic"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a201430232672050a0be3bc9c45a4c707846942e69e590b929f8f2bc7ed1545b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 4, "wrong": 0}
---

# Setting

The module is a noncomputable section. It opens `NumberField` and works in the namespace `Formalism.HermitianLatticesTheory`.

For D1–D3 there is an auxiliary section `MassBasicAux` with universe-polymorphic implicit parameters `K` and `V`, both of type `Type*`. The assumptions on them are, in order: `K` is a field, a number field, and a star ring; `V` is an additive commutative group, a `K`-module, a module over `RingOfIntegers K`, and satisfies the scalar tower condition from `RingOfIntegers K` through `K` to `V`. Write `R_K = RingOfIntegers K`.

D4 lies outside that auxiliary section. It is a closed theorem proving the proposition `MassBasic`. In the reference definition, `MassBasic` quantifies its types `K` and `V` over `Type` (universe 0), not over arbitrary universes. The module uses classical choice, notably through the definition of `mass` and through the chosen finite set in D2.

## D1. `Formalism.HermitianLatticesTheory.massBasic_sum_cast`

Let `K` and `V` be the implicit parameters of the auxiliary section with the assumptions above. Let `h` be an explicit star-linear map

$$
h : V \to^\star_K (V \to_K K),
$$

and let `s` be an explicit finite set of `R_K`-submodules of `V`.

The theorem states

$$
\left(\sum_{M\in s}
\left(\left(\operatorname{Nat.card}(\operatorname{autL} h M)\right)_{\mathbb R}\right)^{-1}
\right)_{\mathbb C}
=
\operatorname{latLift} h s (\lambda M.1) (\lambda M.1),
$$

where the inner sum is a real sum, the outer notation is the cast from `ℝ` to `ℂ`, and the last two arguments of `latLift` are the constant function equal to `1`.

The proof unfolds the definitions of `latLift` and `latWt`. Since `latLift h s 1 1` is the sum over `M ∈ s` of `latWt h M`, and `latWt h M` is the complex inverse of the cardinality of `autL h M`, the right-hand side is the complex sum of the same inverse-cardinality terms. The left-hand side is the complex cast of the corresponding real sum, and finite sums and inverses are preserved by the cast. No earlier theorem of this module is used.

## D2. `Formalism.HermitianLatticesTheory.massBasic_mass_eq`

Let `K` and `V` be as in the auxiliary section. Let `h` be an explicit star-linear map as above, let `L` be an explicit `R_K`-submodule of `V`, and let `hs` be an explicit proof of

$$
\exists s,\ \operatorname{IsClassReps} h L s.
$$

The theorem states

$$
\operatorname{mass} h L
=
\sum_{M\in \operatorname{choose}(hs)}
\left(\left(\operatorname{Nat.card}(\operatorname{autL} h M)\right)_{\mathbb R}\right)^{-1},
$$

where `choose(hs)` is the finite set selected by classical choice from the existence proof `hs`.

The proof unfolds the definition of `mass`. That definition is a classical conditional: if there exists a finite set of class representatives, it uses a chosen such set and sums the reciprocal automorphism cardinalities; otherwise it is zero. Since `hs` proves existence, the positive branch applies, yielding exactly the displayed sum.

## D3. `Formalism.HermitianLatticesTheory.massBasic_self_mem_genus`

Let `K` and `V` be as in the auxiliary section. Let `h` be an explicit star-linear map, let `L` be an explicit `R_K`-submodule of `V`, and let `hL` be an explicit proof that `L` is a `K`-lattice, i.e. `Submodule.IsLattice K L`.

The theorem states

$$
L \in \operatorname{genus} h L.
$$

Equivalently, since `genus h L` consists of the `K`-lattices that are in the same genus as `L`, the conclusion says that `L` is a `K`-lattice and that `L` is in the same genus as itself: for every maximal ideal `p` of `R_K` there exists an element `g` of `isom h` such that

$$
\operatorname{gmap} g (\operatorname{loc} p L)=\operatorname{loc} p L.
$$

The proof unfolds `genus` and membership in a set. The lattice condition `hL` supplies the first component. For the same-genus condition, let `p` be any maximal ideal. The witness is the identity `K`-linear equivalence. It belongs to `isom h` because it preserves `h`; specifically the subgroup `isom h` contains its identity. The equality of submodules after applying `gmap` to `loc p L` is proved by extensionality, using the definition of `gmap` and the fact that the identity map acts as the identity on submodules.

## D4. `Formalism.HermitianLatticesTheory.massBasic`

The theorem has no explicit parameters. Its type is the proposition `MassBasic`. Written out, `MassBasic` asserts the following.

For all types `K` and `V` in `Type` (universe 0), assume `K` is a field, a number field, and a star ring; assume `V` is an additive commutative group, a `K`-module, finite-dimensional over `K`, a module over `R_K = RingOfIntegers K`, and satisfies the scalar tower condition from `R_K` through `K` to `V`. Let

$$
h : V \to^\star_K (V \to_K K)
$$

be a star-linear map. Assume `h` is symmetric (`h.IsSymm`) and positive definite in the sense

$$
\forall x\in V,\quad x\neq 0 \implies 0 < \operatorname{trace}_{\mathbb Q}^{K}(h x x).
$$

Then for every `R_K`-submodule `L` of `V` that is a `K`-lattice, the following three assertions hold:

1. There exists a finite set `s` of `R_K`-submodules of `V` such that `IsClassReps h L s`.

2. For every such finite set `s`, one has

$$
\operatorname{mass} h L
=
\sum_{M\in s}
\left(\left(\operatorname{Nat.card}(\operatorname{autL} h M)\right)_{\mathbb R}\right)^{-1}.
$$

3. One has

$$
0 < \operatorname{mass} h L.
$$

The proof proceeds as follows. First apply `Formalism.ThetaLiftIndependence.classRepsDefinite` to `K`, `V`, `h`, the symmetry hypothesis, the positivity hypothesis, `L`, and the lattice hypothesis. This supplies three pieces of data; the proof uses the first two and discards the third. The first is a witness `hex` of existence of a finite set of class representatives. The second is the statement that for every `M` in the genus of `L`, there is a positive natural number `n` such that `latWt h M = (n : ℂ)⁻¹`.

The first conjunct of `MassBasic` is then immediate from `hex`.

For the second conjunct, let `s` be any finite set satisfying `IsClassReps h L s`. Use D2, `massBasic_mass_eq`, with the existence proof `hex` to rewrite `mass h L` as the reciprocal-cardinality sum over `hex.choose`. Then apply `Formalism.ThetaLiftIndependence.latLiftIndep` to the constant-one functions `f = 1` and `Θ = 1`; their invariance under `isom h` is immediate. Since `hex.choose` and `s` are both class-representative sets, this gives

$$
\operatorname{latLift} h\, \operatorname{choose}(hex)\,1\,1
=
\operatorname{latLift} h\,s\,1\,1.
$$

Using D1, `massBasic_sum_cast`, on both sides converts this equality into equality of the complex casts of the corresponding real reciprocal-cardinality sums. Casting from `ℝ` to `ℂ` is injective, so the corresponding real sums are equal. Combined with the rewritten mass equality, this proves the required formula for arbitrary `s`.

For the third conjunct, rewrite `mass h L` again using D2 and `hex`. Let `hmem` and `huniq` be the two components of `hex.choose_spec`: every element of `hex.choose` lies in `genus h L`, and every element of `genus h L` has a unique representative in `hex.choose` up to an element of `isom h`. Use D3, `massBasic_self_mem_genus`, to obtain `L ∈ genus h L`. Applying `huniq` to this fact produces some `N ∈ hex.choose`, so `hex.choose` is nonempty.

Now take any `M ∈ hex.choose`. By `hmem`, `M ∈ genus h L`. By the second fact obtained from `classRepsDefinite`, there is a positive natural `n` with `latWt h M = (n : ℂ)⁻¹`. Since `latWt h M` is by definition the complex inverse of `Nat.card (autL h M)`, injectivity of inversion in `ℂ` gives `Nat.card (autL h M) = n`. Therefore the real summand

$$
\left(\left(\operatorname{Nat.card}(\operatorname{autL} h M)\right)_{\mathbb R}\right)^{-1}
=
\frac{1}{n}
$$

is positive. Thus every summand is positive and the finite set `hex.choose` is nonempty. By `Finset.sum_pos`, the sum is positive, proving `0 < mass h L`.
