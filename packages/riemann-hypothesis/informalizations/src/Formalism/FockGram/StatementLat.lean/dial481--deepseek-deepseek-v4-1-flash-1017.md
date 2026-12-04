---
module: "src/Formalism/FockGram/StatementLat.lean"
declarations: ["Formalism.E.sgram", "Formalism.E.orthSum", "Formalism.E.GramChange"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9c73aee6c4e336d500ce5d79c2e71a55577134a2b91ef1ccfc222ab1650e1b09", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 7, "verified": 3, "wrong": 1}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.E`, with the namespaces `Matrix`, `LinearMap`, and `Module` opened. All declarations below are definitions, not theorem statements; in particular, the later declarations define closed propositions. In D1–D3 the type parameters are universe-polymorphic (`Type*`). In D4–D11 every quantified type is in `Type` (universe 0), not an arbitrary universe. D1–D3 have implicit type parameters and explicit data parameters; D4–D11 are closed propositions with no external parameters, only explicitly bound variables inside the proposition.

## D1. `Formalism.E.sgram`

For implicit types `R`, `M`, `ι`, with `R` a commutative semiring, `R` equipped with a star operation, `M` an additive commutative monoid and an `R`-module, and for an explicit star-sesquilinear form `B` on `M` over `R` (star-linear in the first argument and `R`-linear in the second), and an explicit family `v : ι → M`, the definition is the `ι × ι` matrix over `R` whose `(i,j)` entry is

$$
B(v_i,v_j).
$$

No symmetry or nondegeneracy of `B` is assumed.

## D2. `Formalism.E.bgram`

For implicit types `R`, `M`, `ι`, with `R` a commutative semiring, `M` an additive commutative monoid and an `R`-module, for an explicit `R`-bilinear form `B` on `M`, and an explicit family `v : ι → M`, the definition is the `ι × ι` matrix over `R` whose `(i,j)` entry is

$$
B(v_i,v_j).
$$

This is the non-star version of D1.

## D3. `Formalism.E.orthSum`

For implicit types `R`, `M₁`, `M₂`, with `R` a commutative semiring with a star operation, `M₁` and `M₂` additive commutative monoids and `R`-modules, and for explicit star-sesquilinear forms `B₁` on `M₁` and `B₂` on `M₂`, the definition is the star-sesquilinear form on the product `M₁ × M₂` given by

$$
(x_1,x_2),(y_1,y_2)\mapsto B_1(x_1,y_1)+B_2(x_2,y_2).
$$

It is the direct sum form on the product; no orthogonality condition is assumed.

## D4. `Formalism.E.GramChange`

`Formalism.E.GramChange` is the proposition asserting the following. For every `R`, `M`, `ι`, `κ` in `Type`, with `R` a commutative ring with star, `M` an additive commutative group and `R`-module, `ι` finite with decidable equality, for every star-sesquilinear form `B` on `M`, every `R`-basis `b` of `M` indexed by `ι`, and every family `v : κ → M`, one has

$$
\operatorname{sgram}(B,v)
=
(b.\mathrm{toMatrix}\,v)^{\dagger}
\cdot \operatorname{sgram}(B,b)
\cdot b.\mathrm{toMatrix}\,v .
$$

Here `b.toMatrix v` is the `ι × κ` coordinate matrix of `v` in the basis `b`, and `†` denotes the conjugate transpose with respect to the star operation. No finiteness condition is imposed on `κ`.

## D5. `Formalism.E.GramChangeDet`

`Formalism.E.GramChangeDet` is the proposition asserting the following. For every `R`, `M`, `ι` in `Type`, with `R` a commutative ring with star, `M` an additive commutative group and `R`-module, `ι` finite with decidable equality, for every star-sesquilinear form `B` on `M`, every `R`-basis `b` of `M` indexed by `ι`, and every family `v : ι → M`, one has

$$
\det(\operatorname{sgram}(B,v))
=
\overline{\det(b.\mathrm{toMatrix}\,v)}
\cdot
\det(b.\mathrm{toMatrix}\,v)
\cdot
\det(\operatorname{sgram}(B,b)).
$$

Here `b.det v` denotes the determinant of the coordinate matrix of `v` in the basis `b`, and the bar is the star operation on `R`.

## D6. `Formalism.E.SubIndexNorm`

`Formalism.E.SubIndexNorm` is the proposition asserting the following. For every `S`, `M`, `ι` in `Type`, with `S` a commutative ring, `M` an additive commutative group and `S`-module, `S` free and finite as a module over `ℤ`, `ι` finite with decidable equality, for every `S`-basis `b` of `M` indexed by `ι`, every `S`-submodule `N` of `M`, and every `S`-basis `bN` of `N` indexed by the same `ι`, one has

$$
\operatorname{Nat.card}(M/N)
=
\operatorname{natAbs}\!\left(
\operatorname{Norm}_{\mathbb{Z}}
\left(
\det_b\big((bN_i)_i\big)
\right)
\right).
$$

Here `det_b` is the determinant relative to the basis `b` of the family of images of the basis vectors of `N` in `M`, and the norm is the `ℤ`-algebra norm from `S` to `ℤ`.

## D7. `Formalism.E.SubIndexZ`

`Formalism.E.SubIndexZ` is the proposition asserting the following. For every `M`, `ι` in `Type`, with `M` an additive commutative group, `ι` finite with decidable equality, for every `ℤ`-bilinear form `B` on `M`, every `ℤ`-basis `b` of `M` indexed by `ι`, every `ℤ`-submodule `N` of `M`, and every `ℤ`-basis `bN` of `N` indexed by the same `ι`, one has

$$
\det\big(\operatorname{bgram}(B,(bN_i)_i)\big)
=
\left(\operatorname{Nat.card}(M/N)\right)^2
\cdot
\det(\operatorname{bgram}(B,b)),
$$

where the cardinality is regarded as an integer.

## D8. `Formalism.E.OrthSumGram`

`Formalism.E.OrthSumGram` is the proposition asserting the following. For every `R`, `M₁`, `M₂`, `ι₁`, `ι₂` in `Type`, with `R` a commutative ring with star, `M₁` and `M₂` additive commutative groups and `R`-modules, and `ι₁`, `ι₂` finite with decidable equality, for every star-sesquilinear forms `B₁` on `M₁` and `B₂` on `M₂`, and every families `v₁ : ι₁ → M₁`, `v₂ : ι₂ → M₂`, define the combined family on the disjoint union `ι₁ ⊕ ι₂` by

$$
w(\mathrm{inl}\,i)=(v_1(i),0),\qquad
w(\mathrm{inr}\,j)=(0,v_2(j)).
$$

Then

$$
\operatorname{sgram}(\operatorname{orthSum}(B_1,B_2),w)
=
\begin{pmatrix}
\operatorname{sgram}(B_1,v_1) & 0\\
0 & \operatorname{sgram}(B_2,v_2)
\end{pmatrix},
$$

and also

$$
\det(\operatorname{sgram}(\operatorname{orthSum}(B_1,B_2),w))
=
\det(\operatorname{sgram}(B_1,v_1))
\cdot
\det(\operatorname{sgram}(B_2,v_2)).
$$

The zeros are zero matrices of the appropriate sizes.

## D9. `Formalism.E.TensorGram`

`Formalism.E.TensorGram` is the proposition asserting the following. For every `R`, `M₁`, `M₂`, `ι₁`, `ι₂` in `Type`, with `R` a commutative ring, `M₁` and `M₂` additive commutative groups and `R`-modules, and `ι₁`, `ι₂` finite with decidable equality, for every `R`-bilinear forms `B₁` on `M₁` and `B₂` on `M₂`, and every families `v₁ : ι₁ → M₁`, `v₂ : ι₂ → M₂`, consider the bilinear form `B₁.tmul B₂` on the tensor product `M₁ ⊗_R M₂` characterized by

$$
(B_1\otimes B_2)(x_1\otimes x_2,y_1\otimes y_2)
=
B_1(x_1,y_1)\,B_2(x_2,y_2),
$$

and the family on `ι₁ × ι₂` given by

$$
p\mapsto v_1(p.1)\otimes v_2(p.2).
$$

Then its Gram matrix is the Kronecker product of the two Gram matrices:

$$
\operatorname{bgram}(B_1\otimes B_2,(v_1\otimes v_2)_{(i,j)})
=
\operatorname{Kron}\big(\operatorname{bgram}(B_1,v_1),\operatorname{bgram}(B_2,v_2)\big),
$$

where the Kronecker entries are multiplied in `R`. Moreover,

$$
\det\big(\operatorname{bgram}(B_1\otimes B_2,(v_1\otimes v_2))\big)
=
\det(\operatorname{bgram}(B_1,v_1))^{\operatorname{card}(\iota_2)}
\cdot
\det(\operatorname{bgram}(B_2,v_2))^{\operatorname{card}(\iota_1)}.
$$

## D10. `Formalism.E.DualIndexZ`

`Formalism.E.DualIndexZ` is the proposition asserting the following. For every `V`, `ι` in `Type`, with `V` an additive commutative group and a `ℚ`-module, `ι` finite with decidable equality, for every `ℚ`-bilinear form `B` on `V` and every `ℚ`-basis `b` of `V` indexed by `ι`, if `B` is nondegenerate, then the following two assertions hold.

Let

$$
A=\operatorname{span}_{\mathbb{Z}}\{b_i : i\in\iota\}
$$

be the `ℤ`-span of the basis vectors, and let

$$
D=\{x\in V : B(x,a)\in\mathbb{Z}\text{ for all }a\in A\}
$$

be the `B`-dual `ℤ`-submodule of `A`. First,

$$
A\subseteq D
\iff
\forall i,j,\ \exists n\in\mathbb{Z},\ B(b_i,b_j)=n.
$$

That is, `A` is contained in its dual exactly when every Gram entry `B(b_i,b_j)` is an integer.

Second, assuming `A ⊆ D`, the relative index of the additive subgroup `A` inside the additive subgroup `D`, regarded as a natural number and then cast to `ℚ`, satisfies

$$
[A:D]_{\mathrm{rel}}
=
\left|\det(B(b_i,b_j))_{i,j}\right|,
$$

and moreover

$$
D=A
\iff
\left|\det(B(b_i,b_j))_{i,j}\right|=1.
$$

## D11. `Formalism.E.CovolGram`

`Formalism.E.CovolGram` is the proposition asserting the following. For every `E`, `ι` in `Type`, with `E` a real normed additive commutative group, a real inner product space, finite-dimensional over `ℝ`, equipped with a measurable space and Borel structure, and with `ι` finite with decidable equality, for every `ℝ`-basis `b` of `E` indexed by `ι`, one has

$$
\operatorname{covolume}\!\left(
\operatorname{span}_{\mathbb{Z}}\{b_i : i\in\iota\}
\right)
=
\sqrt{\det\big(\operatorname{Gram}_{\mathbb{R}}(b)\big)}.
$$

Here the Gram matrix has entries the real inner products of the basis vectors, and the covolume is that of the `ℤ`-lattice spanned by the basis inside `E`.
