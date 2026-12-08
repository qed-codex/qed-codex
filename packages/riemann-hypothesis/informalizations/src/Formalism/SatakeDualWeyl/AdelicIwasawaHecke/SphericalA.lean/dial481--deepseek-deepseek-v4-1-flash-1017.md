---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/SphericalA.lean"
declarations: ["Formalism.UG.P.spherical_ordV_mul", "Formalism.UG.P.spherical_ordV_unit", "Formalism.UG.P.spherical_qV_ne_zero"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2ecec971b564e5601f0928f596685631c3545a06eec3153b193b87aaffc4b9d0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 0, "verified": 3, "wrong": 7}
---

# Setting

The module lies in the namespace `Formalism.UG.P` and opens the namespaces `NumberField`, `IsDedekindDomain`, and `Formalism.UG`.

There are two ambient contexts.

1. In the first five declarations, `L` is a field whose type lies in `Type` (Lean’s universe `Type 0`), and `n` is a natural number. Both are implicit parameters. Matrices are indexed by `Fin n` and have entries in `L`; `GL (Fin n) L` denotes the group of invertible `Fin n` by `Fin n` matrices over `L`. An element of this group is silently coerced to its matrix. The predicate `Matrix.BlockTriangular id` on a matrix `M` means that `M i j = 0` whenever `j < i`; equivalently, it is the usual upper-triangular condition with respect to the natural order on `Fin n`. The first theorem records this equivalence.

2. In the remaining declarations, `F` is a field with a `NumberField` structure, and its type lies in `Type` (universe `0`). Also `v` is a height-one spectrum of the ring of integers `𝓞 F` of `F`. Both `F` and `v` are explicit parameters. The adic completion is written `v.adicCompletion F`. The subring `Ov F v` of integral elements is used, as are `qV F v : ℕ`, `ordV F v : v.adicCompletion F → ℤ`, `chiDelta F v`, and the subgroup `GLint (Fin n) (Ov F v)` of `GL (Fin n) (v.adicCompletion F)`. These are the reference declarations, not redefined here. In the last two theorems, `n` is an implicit natural-number parameter.

All declarations in this module are theorems. There are no new definitions, structures, classes, or instances, and no noncomputable declarations.

---

## D1. `Formalism.UG.P.spherical_upper_iff`

Let `L` be a field in `Type`, let `n` be a natural number, and let `b` be an element of `GL (Fin n) L`, with matrix `M` obtained by coercing `b`. The theorem states the equivalence

$$
\bigl(\forall i,j:\operatorname{Fin} n,\ j<i \Rightarrow M_{ij}=0\bigr)
\iff
\operatorname{BlockTriangular}(\operatorname{id}, M).
$$

The left-hand side is the explicit upper-triangular condition. The right-hand side is the Mathlib block-triangular predicate for the identity map on `Fin n`.

Proof: the proof is a direct two-directional equivalence. The forward implication applies the explicit vanishing condition to the indices supplied by the block-triangular predicate. The reverse implication applies the block-triangular hypothesis to the inequality `j < i`. No earlier declaration of this module is used.

---

## D2. `Formalism.UG.P.spherical_diag_mul`

Let `L` be a field in `Type`, let `n` be a natural number, and let `A` and `B` be `Fin n` by `Fin n` matrices over `L`. Assume that `A` and `B` are both block triangular for `id`, i.e. upper triangular in the sense that all entries below the diagonal vanish. Then for every `i : Fin n`,

$$
(A B)_{ii} = A_{ii} B_{ii}.
$$

Thus the diagonal entry of the product is the product of the corresponding diagonal entries.

Proof: expand `(A B)_{ii}` as the finite sum $\sum_j A_{ij} B_{ji}$. The proof isolates the term with `j = i`. If `j ≠ i`, then either `j < i` or `i < j`. In the first case, upper triangularity of `A` gives `A_{ij} = 0`; in the second case, upper triangularity of `B` gives `B_{ji} = 0`. Hence every off-diagonal term vanishes, leaving only the diagonal term. No earlier declaration of this module is used.

---

## D3. `Formalism.UG.P.spherical_upper_inv`

Let `L` be a field in `Type`, let `n` be a natural number, and let `b` be an element of `GL (Fin n) L`. Assume that the matrix of `b` is block triangular for `id`. Then the matrix of the group inverse `b⁻¹` is also block triangular for `id`:

$$
\operatorname{BlockTriangular}(\operatorname{id}, M) \Longrightarrow
\operatorname{BlockTriangular}(\operatorname{id}, M^{-1}),
$$

where `M` is the matrix of `b` and `M^{-1}` is the matrix of the group inverse.

Proof: the unit `b` gives an invertible matrix. The proof rewrites the matrix of the inverse unit as the inverse matrix and applies the standard fact that the inverse of an upper-triangular matrix is upper triangular. No earlier declaration of this module is used.

---

## D4. `Formalism.UG.P.spherical_upper_mul`

Let `L` be a field in `Type`, let `n` be a natural number, and let `b` and `c` be elements of `GL (Fin n) L`. Assume that the matrices of `b` and `c` are block triangular for `id`. Then the matrix of the group product `b * c` is block triangular for `id`.

Equivalently, upper-triangular invertible matrices over `L` are closed under multiplication.

Proof: the coercion of the product in `GL` to matrices is the matrix product. The proof rewrites this coercion and applies closure of block-triangular matrices under multiplication. No earlier declaration of this module is used.

---

## D5. `Formalism.UG.P.spherical_diag_ne_zero`

Let `L` be a field in `Type`, let `n` be a natural number, and let `b` be an element of `GL (Fin n) L`. Assume that the matrix of `b` is block triangular for `id`. Then for every `i : Fin n`,

$$
M_{ii} \ne 0,
$$

where `M` is the matrix of `b`.

Proof: since `b` is a unit in the matrix ring, its determinant is nonzero. For an upper-triangular matrix, the determinant equals the product of the diagonal entries. Therefore the product of the diagonal entries is nonzero. Since `L` is a field, a finite product is nonzero exactly when every factor is nonzero, so each diagonal entry `M_{ii}` is nonzero. No earlier declaration of this module is used.

---

## D6. `Formalism.UG.P.spherical_ordV_mul`

Let `F` be a number field, let `v` be a height-one spectrum of `𝓞 F`, and let `x` and `y` be nonzero elements of the adic completion `v.adicCompletion F`. Then

$$
\operatorname{ordV}_{F,v}(xy)
=
\operatorname{ordV}_{F,v}(x)+\operatorname{ordV}_{F,v}(y).
$$

Thus `ordV` is additive on nonzero products.

Proof: unfold the definition of `ordV`. The assumptions `x ≠ 0` and `y ≠ 0` imply that the valuation values of `x` and `y` are nonzero; the product is also nonzero. In the nonzero case, the unzero part of the valuation of `xy` equals the product of the unzero parts of the valuations of `x` and `y`, because the valuation is multiplicative. Passing from multiplicative notation to additive notation gives additivity of the exponent, and a final algebraic simplification gives the stated equality. No earlier declaration of this module is used.

---

## D7. `Formalism.UG.P.spherical_ordV_unit`

Let `F` be a number field, let `v` be a height-one spectrum of `𝓞 F`, and let `x` and `y` be elements of the adic completion `v.adicCompletion F`. Assume:

1. `x` belongs to `Ov F v`;
2. `y` belongs to `Ov F v`;
3. `y * x = 1`.

Then

$$
\operatorname{ordV}_{F,v}(x)=0.
$$

Proof: membership of `x` and `y` in `Ov F v` gives the valuation inequalities $v(x)\le 1$ and $v(y)\le 1$. From `y * x = 1`, multiplicativity of the valuation gives $v(y)v(x)=1$. Hence

$$
1 = v(y)v(x) \le 1\cdot v(x)=v(x),
$$

so together with $v(x)\le 1$ one obtains $v(x)=1$. Since $v(x)\ne 0$, the definition of `ordV` applies in the nonzero branch. The unzero part of `1` is `1`, whose additive order is `0`, so `ordV F v x = 0`. No earlier declaration of this module is used.

---

## D8. `Formalism.UG.P.spherical_qV_ne_zero`

Let `F` be a number field and let `v` be a height-one spectrum of `𝓞 F`. Then the natural number `qV F v`, regarded as a complex number, is nonzero:

$$
(qV F v : \mathbb{C}) \ne 0.
$$

Proof: `qV F v` is the absolute norm of the nonzero prime ideal `v.asIdeal`. Since `v` is a height-one spectrum, its ideal is not the bottom ideal. The absolute norm of a nonzero ideal is nonzero, so `qV F v` is a nonzero natural number. Casting a nonzero natural number to `ℂ` gives a nonzero complex number. No earlier declaration of this module is used.

---

## D9. `Formalism.UG.P.spherical_chiDelta_mul`

Let `F` be a number field, let `v` be a height-one spectrum of `𝓞 F`, and let `n` be a natural number (implicit). Let `α : Fin n → ℂ` be a function with $\alpha_i \ne 0$ for every `i`. Let `b` and `c` be elements of `GL (Fin n) (v.adicCompletion F)`. Assume that the matrices of `b` and `c` are block triangular for `id`. Then

$$
\operatorname{chiDelta}_{F,v}(\alpha, b c)
=
\operatorname{chiDelta}_{F,v}(\alpha, b)\,
\operatorname{chiDelta}_{F,v}(\alpha, c).
$$

Thus `chiDelta` is multiplicative in the upper-triangular variable when all `α_i` are nonzero.

Proof: unfold `chiDelta`. The product defining `chiDelta` for `b c` is compared pointwise with the product of the two `chiDelta` values. For each index `i`:

1. The `i`-th diagonal entry of the matrix of `b c` is the product of the `i`-th diagonal entries of `b` and `c`, by D2, `spherical_diag_mul`.
2. Those diagonal entries are nonzero by D5, `spherical_diag_ne_zero`, so D6, `spherical_ordV_mul`, applies and gives
   

$$
\operatorname{ordV}((bc)_{ii})
   =
   \operatorname{ordV}(b_{ii})+\operatorname{ordV}(c_{ii}).
$$

3. Since $\alpha_i \ne 0$, the power of $\alpha_i$ splits over the sum of the two integer orders.
4. The factor involving `qV F v` splits using D8, `spherical_qV_ne_zero`, which supplies the nonzero base needed for addition of complex powers. The two exponents add exactly to the exponent coming from the sum of the two orders; a final algebraic rearrangement combines the factors.

After these pointwise identifications, the finite product over `i` of the product of the two factors is rewritten as the product of the two finite products. Thus the desired multiplicativity follows. This proof uses D2, D5, D6, and D8.

---

## D10. `Formalism.UG.P.spherical_chiDelta_int`

Let `F` be a number field, let `v` be a height-one spectrum of `𝓞 F`, and let `n` be a natural number (implicit). Let `α : Fin n → ℂ` be arbitrary. Let `b` be an element of `GL (Fin n) (v.adicCompletion F)`. Assume:

1. the matrix of `b` is block triangular for `id`;
2. `b` belongs to the subgroup `GLint (Fin n) (Ov F v)`.

Then

$$
\operatorname{chiDelta}_{F,v}(\alpha, b)=1.
$$

In particular, no nonvanishing assumption on the values of `α` is needed.

Proof: membership `b ∈ GLint (Fin n) (Ov F v)` means that `b` lies in the image of the coefficient-extension map from `GL (Fin n) (Ov F v)` to `GL (Fin n) (v.adicCompletion F)`. Choose such an integral matrix `k` with `b` equal to the image of `k`.

Unfold `chiDelta`. It suffices to show that every factor in the product over `i : Fin n` equals `1`. Fix `i`.

By D3, `spherical_upper_inv`, the inverse of `b` is also upper triangular. Applying D2, `spherical_diag_mul`, to the upper-triangular matrices of `b⁻¹` and `b` shows that

$$
(b^{-1})_{ii}\, b_{ii} = (b^{-1}b)_{ii} = 1.
$$

Both `b_{ii}` and `(b^{-1})_{ii}` belong to `Ov F v`: the first because `b` is the image of the integral matrix `k`, and the second because `b⁻¹` is the image of `k⁻¹`. Therefore D7, `spherical_ordV_unit`, applied to $x=b_{ii}$ and $y=(b^{-1})_{ii}$ with $y x = 1$, gives

$$
\operatorname{ordV}_{F,v}(b_{ii})=0.
$$

Consequently the factor $\alpha_i^{\operatorname{ordV}(b_{ii})}$ is $\alpha_i^0=1$, and the factor involving `qV F v` has exponent $0$, hence is also `1`. Multiplying these factors over all `i` gives `chiDelta = 1`. This proof uses D3, D2, and D7, together with the description of `GLint` as the image of the integral general linear group.
