---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/PlaceSplit.lean"
declarations: ["Formalism.HN.PlaceDecomposition.dense_comb", "Formalism.HN.PlaceDecomposition.realize_apply", "Formalism.HN.PlaceDecomposition.fcoord_smul", "Formalism.HN.PlaceDecomposition.li_map", "Formalism.HN.PlaceDecomposition.mem_placePart", "Formalism.HN.PlaceDecomposition.fcoord_osmul", "Formalism.HN.PlaceDecomposition.re_comb", "Formalism.HN.PlaceDecomposition.im_comb", "Formalism.HN.PlaceDecomposition.split_eq", "Formalism.HN.PlaceDecomposition.span_real_eq_complex", "Formalism.HN.PlaceDecomposition.finrank_span_complex", "Formalism.HN.PlaceDecomposition.finrank_real_span", "Formalism.HN.place_decomposition"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2a265f7ddf8c562dedbbbb3f579b1f31c20e204421caec4aff3bdc78cb2ed990", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 28, "undecided": 13, "verified": 13, "wrong": 2}
---

# Setting

The module is a noncomputable section. It opens the namespaces `Module`, `NumberField`, and `Matrix`. All declarations D1–D27 lie in the namespace `Formalism.HN.PlaceDecomposition`; D28 lies in `Formalism.HN`. The notation `𝓞 K` denotes the ring of integers of `K`, `InfinitePlace K` denotes the infinite places of `K`, and `EuclideanSpace ℝ (P × ι × Fin 2)` denotes the real Euclidean space indexed by that product. The index type `Free.ChooseBasisIndex ℤ (𝓞 K)` indexes a chosen integral basis, and `RingOfIntegers.basis K k` is the corresponding element of `𝓞 K`.

Most declarations use one of the following variable contexts, repeated in each section below. Unless stated otherwise, types are in arbitrary universes. The only declaration whose quantified types are forced to be in `Type` rather than an arbitrary universe is D28, through the reference definition `Formalism.HN.PlaceSplit`, where the quantified types `K`, `V`, and `ι` are explicitly in `Type`.

- Projection context: types `P` and `ι` with `[Fintype P]`, `[DecidableEq P]`, and `[Fintype ι]`.
- Main context: types `K`, `V`, `ι` with `[Field K]`, `[NumberField K]`, `[StarRing K]`, `[AddCommGroup V]`, `[Module K V]`, `[Fintype ι]`, `[DecidableEq ι]`. Later sections add `[IsTotallyComplex K]`, `[Module (𝓞 K) V]`, and `[IsScalarTower (𝓞 K) K V]`, and some sections add `[DecidableEq (InfinitePlace K)]`.

## D1. `Formalism.HN.PlaceDecomposition.dense_comb` (theorem)

Let `K` be a type in an arbitrary universe with `[Field K]`, `[NumberField K]`, and `[IsTotallyComplex K]`. For every function `t : InfinitePlace K → ℂ`, there exists a function

$$
r : \mathrm{Free.ChooseBasisIndex}\ \mathbb Z\ (\mathcal O_K) \to \mathbb R
$$

such that for every infinite place `u` of `K`,

$$
\sum_k (r_k : \mathbb C)\, u.\mathrm{embedding}\big((\mathrm{RingOfIntegers.basis}\ K\ k : \mathcal O_K) : K\big) = t(u).
$$

The sum is finite over the chosen integral basis.

In the proof, one chooses an element of the mixed space of `K` whose complex component is the prescribed function `t`. Since `K` is totally complex, every infinite place is complex. One represents this mixed-space element in the lattice basis of the mixed embedding, obtaining the real coefficients `r_k`. Applying the complex component of the representation at an infinite place `u` and using the definition of the lattice basis gives the displayed sum.

## D2. `Formalism.HN.PlaceDecomposition.realize_apply` (theorem)

Let `K`, `V`, `ι` satisfy `[Field K]`, `[NumberField K]`, `[StarRing K]`, `[AddCommGroup V]`, `[Module K V]`, `[Fintype ι]`, and `[DecidableEq ι]`. Let `b` be a `K`-basis of `V`, let `X : InfinitePlace K → Matrix ι ι ℂ`, let `x : V`, and let `p : InfinitePlace K × ι × Fin 2`. Write `p = (v,i,ε)`. Then

$$
\mathrm{realize}(b,X)(x)(p)
=
\begin{cases}
\operatorname{Re}\big(\mathrm{fcoord}(b,X,v,x)(i)\big), & \varepsilon=0,\\
\operatorname{Im}\big(\mathrm{fcoord}(b,X,v,x)(i)\big), & \varepsilon=1.
\end{cases}
$$

The proof is coordinatewise: `realize` is defined by transporting the raw coordinate function through the `L^2`-coordinate equivalence, and the raw coordinate is exactly the displayed real or imaginary part.

## D3. `Formalism.HN.PlaceDecomposition.fcoord_smul` (theorem)

In the same context as D2, for `b`, `X`, an infinite place `v`, an element `a : K`, and `x : V`,

$$
\mathrm{fcoord}(b,X,v,a\cdot x)
=
v.\mathrm{embedding}(a)\cdot \mathrm{fcoord}(b,X,v,x),
$$

where the scalar multiplication on the right is complex scalar multiplication on functions `ι → ℂ`.

The proof first shows the corresponding identity for `vecAt`: the `i`-th coordinate of `vecAt` after scalar multiplication is the embedding of `a` times the original coordinate, using multiplicativity of the embedding. Then it applies the linear operation “multiply by the inverse matrix `(X v)^{-1}`”.

## D4. `Formalism.HN.PlaceDecomposition.li_map` (theorem)

Let `K` and `L` be fields in arbitrary universes, and let `σ : K →+* L` be a ring homomorphism. Let `n` and `m` be finite types with decidable equality. Let `u : n → m → K`. If `u` is linearly independent over `K`, then the family

$$
(k,i) \mapsto \sigma(u_k(i))
$$

is linearly independent over `L`.

In the proof, one forms the linear map from coefficient functions `n → K` to functions `m → K` given by

$$
c \mapsto \sum_k c_k u_k.
$$

The hypothesis that `u` is linearly independent makes this map injective, so it has a left inverse. Using this left inverse, one obtains the coefficient identity

$$
\sum_i \sigma(u_k(i))\,\sigma(g(e_i)(k')) = \delta_{k'k}.
$$

Then any linear relation among the transformed vectors is used coordinatewise to show every coefficient is zero.

## D5. `Formalism.HN.PlaceDecomposition.prj` (def)

Let `P` and `ι` be types with `[Fintype P]`, `[DecidableEq P]`, and `[Fintype ι]`. For each `v : P`, the definition gives a real-linear map

$$
\mathrm{prj}\ v :
\mathrm{EuclideanSpace}\ \mathbb R\ (P\times ι\times \mathrm{Fin}\ 2)
\to
\mathrm{EuclideanSpace}\ \mathbb R\ (P\times ι\times \mathrm{Fin}\ 2).
$$

For `w` in that Euclidean space and a coordinate `p : P × ι × Fin 2`,

$$
(\mathrm{prj}\ v\,w)(p)=
\begin{cases}
w(p), & p.1=v,\\
0, & p.1\neq v.
\end{cases}
$$

Thus it keeps precisely the coordinates whose first component is `v` and kills all other coordinates. Linearity is proved coordinatewise by splitting on `p.1 = v`.

## D6. `Formalism.HN.PlaceDecomposition.psi` (def)

In the same projection context, for each `v : P`, the definition gives a real-linear map

$$
\mathrm{psi}\ v : (ι\to \mathbb C) \to
\mathrm{EuclideanSpace}\ \mathbb R\ (P\times ι\times \mathrm{Fin}\ 2),
$$

where `ι → ℂ` is regarded as a real vector space. For `z : ι → ℂ` and a coordinate `p = (u,i,ε)`,

$$
(\mathrm{psi}\ v\,z)(p)=
\begin{cases}
0, & u\neq v,\\
\operatorname{Re}(z_i), & u=v \text{ and } \varepsilon=0,\\
\operatorname{Im}(z_i), & u=v \text{ and } \varepsilon=1.
\end{cases}
$$

Linearity is proved coordinatewise by splitting on `p.1 = v` and `p.2.2 = 0`.

## D7. `Formalism.HN.PlaceDecomposition.prj_apply` (theorem)

In the projection context, for every `v : P`, `w` in `EuclideanSpace ℝ (P × ι × Fin 2)`, and coordinate `p`,

$$
(\mathrm{prj}\ v\,w)(p)=
\begin{cases}
w(p), & p.1=v,\\
0, & p.1\neq v.
\end{cases}
$$

The proof is immediate from the definition.

## D8. `Formalism.HN.PlaceDecomposition.psi_apply` (theorem)

In the projection context, for every `v : P`, `z : ι → ℂ`, and coordinate `p = (u,i,ε)`,

$$
(\mathrm{psi}\ v\,z)(p)=
\begin{cases}
0, & u\neq v,\\
\operatorname{Re}(z_i), & u=v \text{ and } \varepsilon=0,\\
\operatorname{Im}(z_i), & u=v \text{ and } \varepsilon=1.
\end{cases}
$$

The proof is immediate from the definition.

## D9. `Formalism.HN.PlaceDecomposition.psi_injective` (theorem)

In the projection context, for every `v : P`, the map `psi v` is injective.

If `psi v z = psi v z'`, then for each `k : ι` one compares the coordinate `(v,k,0)` to get equality of real parts and the coordinate `(v,k,1)` to get equality of imaginary parts. Extensionality for complex numbers then gives `z = z'`.

## D10. `Formalism.HN.PlaceDecomposition.mem_placePart` (theorem)

In the projection context, for every `v : P` and `w` in `EuclideanSpace ℝ (P × ι × Fin 2)`,

$$
w\in \mathrm{placePart}\ v
\iff
\forall p : P\times ι\times \mathrm{Fin}\ 2,\quad p.1\neq v \implies w(p)=0.
$$

This follows directly from the reference definition of `placePart v` as the intersection of the kernels of all coordinate projections whose first coordinate is not `v`.

## D11. `Formalism.HN.PlaceDecomposition.prj_mem` (theorem)

In the projection context, for every `v : P` and `w`,

$$
\mathrm{prj}\ v\,w \in \mathrm{placePart}\ v.
$$

By D10 it suffices to check that for every coordinate `p` with `p.1 ≠ v`, the projected coordinate is zero. This is exactly the definition of `prj`.

## D12. `Formalism.HN.PlaceDecomposition.prj_of_mem` (theorem)

In the projection context, for every `v : P` and `w`, if `w ∈ placePart v`, then

$$
\mathrm{prj}\ v\,w = w.
$$

The proof is coordinatewise. If `p.1 = v`, the projection keeps the coordinate. If `p.1 ≠ v`, then `w(p)=0` by D10, and the projected coordinate is also zero.

## D13. `Formalism.HN.PlaceDecomposition.sum_prj` (theorem)

In the projection context, for every `w`,

$$
\sum_{v:P} \mathrm{prj}\ v\,w = w.
$$

The proof is coordinatewise: for a fixed coordinate `p`, all summands with `v ≠ p.1` vanish, and the summand with `v = p.1` equals `w(p)`.

## D14. `Formalism.HN.PlaceDecomposition.fcoord_osmul` (theorem)

Let `K`, `V`, `ι` satisfy `[Field K]`, `[NumberField K]`, `[StarRing K]`, `[IsTotallyComplex K]`, `[AddCommGroup V]`, `[Module K V]`, `[Module (𝓞 K) V]`, `[IsScalarTower (𝓞 K) K V]`, `[Fintype ι]`, and `[DecidableEq ι]`. Let `b` be a `K`-basis of `V`, let `X : InfinitePlace K → Matrix ι ι ℂ`, let `v` be an infinite place, let `a : 𝓞 K`, and let `x : V`. Then

$$
\mathrm{fcoord}(b,X,v,a\cdot x)
=
v.\mathrm{embedding}((a:K))\cdot \mathrm{fcoord}(b,X,v,x).
$$

The proof rewrites the `𝓞 K`-scalar multiplication as scalar multiplication by the image of `a` under the algebra map `K`, using the scalar-tower assumption, and then applies D3.

## D15. `Formalism.HN.PlaceDecomposition.fcoord_lincomb` (theorem)

In the same main context as D14, let `n` be a finite type. For `c : n → K`, `y : n → V`, and an infinite place `v`,

$$
\mathrm{fcoord}\left(b,X,v,\sum_{k:n} c_k\cdot y_k\right)
=
\sum_{k:n} v.\mathrm{embedding}(c_k)\cdot \mathrm{fcoord}(b,X,v,y_k).
$$

The proof first observes that `fcoord` is additive in its vector argument: this follows from additivity of `vecAt` and of matrix-vector multiplication. It is also zero-preserving, using D3 with scalar zero. These make `fcoord` an additive map, and the result follows from additivity over finite sums together with D3.

## D16. `Formalism.HN.PlaceDecomposition.realize_mem` (theorem)

In the main context, let `b`, `X`, and `N : Submodule (𝓞 K) V` be given. If `x : V` satisfies `x ∈ N`, then

$$
\mathrm{realize}(b,X)(x)
\in
\operatorname{span}_{\mathbb R}\big(\mathrm{zl}(\mathrm{realize}(b,X),N)\big).
$$

Here `zl(realize(b,X),N)` is the integer submodule of the Euclidean space obtained as the image of `N` under `realize(b,X)`. The proof observes that `realize(b,X)(x)` is one of the generators of that image, so it lies in its real span.

## D17. `Formalism.HN.PlaceDecomposition.re_comb` (theorem)

Let `κ` be a finite type. For `r : κ → ℝ`, `c : κ → ℂ`, and `f : ℂ`,

$$
\sum_{k:\kappa} r_k \operatorname{Re}(c_k f)
=
\operatorname{Re}\left(\left(\sum_{k:\kappa} (r_k:\mathbb C)c_k\right) f\right).
$$

The proof rewrites the right side as a sum of real parts, uses additivity of the real part, and uses that multiplication by a real scalar commutes with taking the real part.

## D18. `Formalism.HN.PlaceDecomposition.im_comb` (theorem)

Let `κ` be a finite type. For `r : κ → ℝ`, `c : κ → ℂ`, and `f : ℂ`,

$$
\sum_{k:\kappa} r_k \operatorname{Im}(c_k f)
=
\operatorname{Im}\left(\left(\sum_{k:\kappa} (r_k:\mathbb C)c_k\right) f\right).
$$

The proof is the imaginary-part analogue of D17.

## D19. `Formalism.HN.PlaceDecomposition.prj_realize` (theorem)

In the main context with the additional assumption `[DecidableEq (InfinitePlace K)]`, for every basis `b`, matrix family `X`, infinite place `v`, and vector `x : V`,

$$
\mathrm{prj}\ v\big(\mathrm{realize}(b,X)(x)\big)
=
\mathrm{psi}\ v\big(\mathrm{fcoord}(b,X,v,x)\big).
$$

The proof is coordinatewise. One uses the coordinate formula for `prj` and `psi` and D2 for `realize`, then splits on whether the first coordinate equals `v` and whether the last coordinate is `0` or `1`.

## D20. `Formalism.HN.PlaceDecomposition.prj_realize_comb` (theorem)

In the same context as D19, let `r : Free.ChooseBasisIndex ℤ (𝓞 K) → ℝ` satisfy, for every infinite place `u`,

$$
\sum_k (r_k:\mathbb C)\,u.\mathrm{embedding}\big((\mathrm{RingOfIntegers.basis}\ K\ k:\mathcal O_K):K\big)
=
\begin{cases}
1,&u=v,\\
0,&u\neq v.
\end{cases}
$$

Then for every `x : V`,

$$
\mathrm{prj}\ v\big(\mathrm{realize}(b,X)(x)\big)
=
\sum_k r_k\cdot \mathrm{realize}(b,X)\big((\mathrm{RingOfIntegers.basis}\ K\ k:\mathcal O_K)\cdot x\big).
$$

The proof works coordinatewise. For a fixed coordinate, one uses D14 to move the integral-basis scalar through `fcoord`, then D17 or D18 to combine the real coefficients with the complex embedding sum. The hypothesis on `r` makes the resulting scalar equal to `1` when the coordinate’s place is `v` and `0` otherwise, matching the projection.

## D21. `Formalism.HN.PlaceDecomposition.prj_mem_span` (theorem)

In the same context as D19, let `N : Submodule (𝓞 K) V`, let `v` be an infinite place, and let `w` be an element of

$$
\operatorname{span}_{\mathbb R}\big(\mathrm{zl}(\mathrm{realize}(b,X),N)\big).
$$

Then

$$
\mathrm{prj}\ v\,w
\in
\operatorname{span}_{\mathbb R}\big(\mathrm{zl}(\mathrm{realize}(b,X),N)\big).
$$

The proof reduces to the generators of the span. For a generator `realize(b,X)(x)` with `x ∈ N`, one uses D1 with the function that is `1` at `v` and `0` elsewhere to obtain coefficients `r`. D20 expresses `prj v (realize(b,X)(x))` as a finite real combination of the vectors `realize(b,X)(basis_k · x)`. Since `N` is an `𝓞 K`-submodule, each `basis_k · x` lies in `N`, so each summand is again a generator. Hence the projection lies in the span.

## D22. `Formalism.HN.PlaceDecomposition.split_eq` (theorem)

In the same context as D19, for `b`, `X`, and `N : Submodule (𝓞 K) V`,

$$
\operatorname{span}_{\mathbb R}\big(\mathrm{zl}(\mathrm{realize}(b,X),N)\big)
=
\bigvee_{v:\mathrm{InfinitePlace}\ K}
\left(
\operatorname{span}_{\mathbb R}\big(\mathrm{zl}(\mathrm{realize}(b,X),N)\big)
\cap
\mathrm{placePart}\ v
\right).
$$

For the inclusion from left to right, one writes an arbitrary element `w` of the span as `∑_v prj v w` using D13. Each `prj v w` lies in the original span by D21 and lies in `placePart v` by D11, so it belongs to the corresponding intersection. For the reverse inclusion, each intersection is contained in the original span, so the supremum is also contained in it.

## D23. `Formalism.HN.PlaceDecomposition.span_real_eq_complex` (theorem)

In the main context with `[IsTotallyComplex K]`, `[Module (𝓞 K) V]`, and `[IsScalarTower (𝓞 K) K V]`, but without a decidable-equality assumption on infinite places, for `b`, `X`, `N : Submodule (𝓞 K) V`, and an infinite place `v`,

$$
\left(
\operatorname{span}_{\mathbb C}\big(\mathrm{fcoord}(b,X,v)\text{''}N\big)
\right)\!\restriction_{\mathbb R}
=
\operatorname{span}_{\mathbb R}\big(\mathrm{fcoord}(b,X,v)\text{''}N\big).
$$

Here the right side is the real span of the same image set in `ι → ℂ`.

The proof shows that the real span is closed under all complex scalar multiplications. First, D14 gives closure under scalar multiplication by `v.embedding(c)` for `c : 𝓞 K`. Then D1 is used to write an arbitrary complex scalar as a finite real combination of embeddings of an integral basis. This makes the real span into a complex submodule. The complex span is contained in this complex submodule, and the complex submodule is contained in the restriction of the complex span. Hence they are equal.

## D24. `Formalism.HN.PlaceDecomposition.finrank_span_complex` (theorem)

In the same context as D23, let `hX` be the hypothesis that for every infinite place `w`, the determinant of `X w` is a unit. For every `N : Submodule (𝓞 K) V` and infinite place `v`,

$$
\dim_{\mathbb C}\left(
\operatorname{span}_{\mathbb C}\big(\mathrm{fcoord}(b,X,v)\text{''}N\big)
\right)
=
\mathrm{rkK}(N),
$$

where `rkK(N)` is the reference `K`-dimension of the `K`-span of `N`.

The proof first uses invertibility of `X v` to show that multiplication by `(X v)^{-1}` is injective. Since `fcoord` is the composition of `vecAt` with this inverse matrix, its image span has the same complex dimension as the span of the `vecAt` image. One then chooses a `K`-linearly independent subset of `N` whose `K`-span is the `K`-span of `N`. Transporting this family through the basis coordinate map and applying the embedding `v.embedding`, D4 shows that the resulting `vecAt` family is `ℂ`-linearly independent. The `ℂ`-span of the whole `vecAt` image of `N` is then shown to equal the `ℂ`-span of this independent family. Therefore the complex dimension equals the cardinality of that family, which is the `K`-dimension of the `K`-span of `N`, i.e. `rkK(N)`.

## D25. `Formalism.HN.PlaceDecomposition.finrank_real_span` (theorem)

In the same context as D23, with the same determinant-unit hypothesis `hX`, for every `N` and infinite place `v`,

$$
\dim_{\mathbb R}\left(
\operatorname{span}_{\mathbb R}\big(\mathrm{fcoord}(b,X,v)\text{''}N\big)
\right)
=
2\,\mathrm{rkK}(N).
$$

The proof rewrites the real span using D23 as the restriction of the complex span, applies D24 to compute its complex dimension, and then uses the standard fact that a complex vector space has real dimension twice its complex dimension.

## D26. `Formalism.HN.PlaceDecomposition.piece_eq_map` (theorem)

In the main context with `[DecidableEq (InfinitePlace K)]`, for `b`, `X`, `N : Submodule (𝓞 K) V`, and infinite place `v`,

$$
\operatorname{span}_{\mathbb R}\big(\mathrm{zl}(\mathrm{realize}(b,X),N)\big)
\cap
\mathrm{placePart}\ v
=
\left(
\operatorname{span}_{\mathbb R}\big(\mathrm{fcoord}(b,X,v)\text{''}N\big)
\right)
$$

under the map `psi v`. Equivalently, the right side is the image of the real span of the `fcoord`-image of `N` under `psi v`.

For the inclusion from left to right, take `w` in the intersection. Since `w` lies in `placePart v`, D12 gives `w = prj v w`. It suffices to check the inclusion on generators `realize(b,X)(x)` with `x ∈ N`. D19 gives

$$
\mathrm{prj}\ v(\mathrm{realize}(b,X)(x))
=
\mathrm{psi}\ v(\mathrm{fcoord}(b,X,v,x)),
$$

and `fcoord(b,X,v,x)` lies in the `fcoord`-image of `N`, hence in its real span. Thus `w` lies in the image.

For the reverse inclusion, one uses that the image of a span under a linear map is the span of the images of generators. A generator is `psi v(fcoord(b,X,v,x))` with `x ∈ N`. By D19 this equals `prj v(realize(b,X)(x))`. The vector `realize(b,X)(x)` lies in the span by D16, its projection lies in the same span by D21, and the projection lies in `placePart v` by D11. Hence the generator lies in the intersection.

## D27. `Formalism.HN.PlaceDecomposition.finrank_piece` (theorem)

In the same context as D26, with the determinant-unit hypothesis `hX`, for every `N` and infinite place `v`,

$$
\dim_{\mathbb R}\left(
\operatorname{span}_{\mathbb R}\big(\mathrm{zl}(\mathrm{realize}(b,X),N)\big)
\cap
\mathrm{placePart}\ v
\right)
=
2\,\mathrm{rkK}(N).
$$

The proof rewrites the intersection using D26. Since `psi v` is injective by D9, mapping by `psi v` preserves the real dimension. The desired dimension is therefore the real dimension of the real span of the `fcoord`-image of `N`, which is computed by D25.

## D28. `Formalism.HN.place_decomposition` (theorem)

The declaration `Formalism.HN.place_decomposition` is a proof of the proposition `Formalism.HN.PlaceSplit` from the reference material. In particular, it has no explicit parameters in its signature; its conclusion is exactly `Formalism.HN.PlaceSplit`.

To prove it, one unfolds `PlaceSplit`. Thus one introduces types `K`, `V`, and `ι` in `Type`, the listed field, number-field, star-ring, totally-complex, additive-group, module, ring-of-integers-module, scalar-tower, finite-type, and decidable-equality assumptions, a basis `b : Basis ι K V`, a family of matrices `X : InfinitePlace K → Matrix ι ι ℂ` whose determinants are all units, and a finitely generated submodule `N : Submodule (𝓞 K) V`. One uses classical logic to obtain decidable equality on infinite places. The first conjunct of `PlaceSplit` is then exactly D22, `split_eq b X N`. The second conjunct, for each infinite place `v`, is exactly D27, `finrank_piece b X hX N v`. The hypothesis that `N` is finitely generated is not used in this proof.
