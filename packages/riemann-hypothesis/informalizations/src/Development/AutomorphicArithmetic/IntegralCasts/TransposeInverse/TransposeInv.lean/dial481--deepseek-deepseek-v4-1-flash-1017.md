---
module: "src/Development/AutomorphicArithmetic/IntegralCasts/TransposeInverse/TransposeInv.lean"
declarations: ["Reformulated.TransposeInverseTheory.transposeInvFun"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "577e250922e188b2920d45388a31f17fe101682910f71dcf144e60024c8f63a0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 10, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `Reformulated.TransposeInverseTheory` and opens the `Matrix` namespace.

Throughout, `n` is a type in any universe with a `Fintype` instance and a `DecidableEq` instance. Also `R` is a type in any universe with a `CommRing R` instance. Neither `n` nor `R` is required to lie in `Type` rather than a higher universe.

The notation `GL n R` denotes the general linear group: the group of units of the matrix ring of `n` by `n` matrices over `R`. If `g : GL n R`, then `(g : Matrix n n R)` denotes its underlying matrix. Matrix transpose is written with superscript `T`, and group inverse is written `g⁻¹`.

No declaration in this module is marked noncomputable.

---

## D1. `Reformulated.TransposeInverseTheory.transposeInvFun`

For the ambient `n` and `R`, this defines a function

$$
\operatorname{transposeInvFun} : GL_n(R) \to GL_n(R).
$$

It takes an explicit argument `g : GL n R` and returns the unit of the matrix ring whose fields are as follows, in order:

1. `val`, the underlying matrix, is
   

$$
\bigl((g^{-1} : GL_n(R)) : \operatorname{Matrix}_{n,n}(R)\bigr)^T,
$$

   the transpose of the underlying matrix of the group inverse of `g`.

2. `inv`, the inverse matrix stored in the unit, is
   

$$
\bigl((g : GL_n(R)) : \operatorname{Matrix}_{n,n}(R)\bigr)^T,
$$

   the transpose of the underlying matrix of `g`.

3. `val_inv` is the proof that
   

$$
\operatorname{val}\cdot \operatorname{inv}=1.
$$

   It is proved by using the anti-multiplicativity of matrix transpose and the unit inverse laws: the product is the transpose of $g\cdot g^{-1}=1$.

4. `inv_val` is the proof that
   

$$
\operatorname{inv}\cdot \operatorname{val}=1.
$$

   It is proved similarly, using $g^{-1}\cdot g=1$.

Thus `transposeInvFun g` is the general linear group element represented by the transpose of the inverse matrix of `g`.

---

## D2. `Reformulated.TransposeInverseTheory.transposeInvFun_involutive`

The theorem states that the function `transposeInvFun : GL n R → GL n R` is involutive:

$$
\forall g : GL_n(R),\quad
\operatorname{transposeInvFun}(\operatorname{transposeInvFun}(g)) = g.
$$

The proof introduces an arbitrary `g`, uses extensionality for units to reduce the equality of general linear group elements to equality of their underlying matrices, and then uses the fact that transposing a matrix twice gives the original matrix. The stored inverse field from D1 supplies the necessary inverse of the transposed inverse matrix.

---

## D3. `Reformulated.TransposeInverseTheory.transposeInv`

This defines a multiplicative equivalence of groups

$$
\operatorname{transposeInv} : GL_n(R) \simeq^* GL_n(R).
$$

Its components are:

1. The forward map `toFun` is `transposeInvFun`.

2. The inverse map `invFun` is also `transposeInvFun`.

3. The left inverse proof is `transposeInvFun_involutive`.

4. The right inverse proof is `transposeInvFun_involutive`.

5. The multiplicativity proof states that for all `g h : GL n R`,
   

$$
\operatorname{transposeInvFun}(g h)
   =
   \operatorname{transposeInvFun}(g)\operatorname{transposeInvFun}(h).
$$

   The proof reduces to equality of underlying matrices and computes:
   

$$
((g h)^{-1})^T = (h^{-1}g^{-1})^T
   = (g^{-1})^T(h^{-1})^T.
$$

   It uses the reversal of inverses in a group, the compatibility of the underlying matrix with multiplication of units, and the anti-multiplicativity of matrix transpose.

---

## D4. `Reformulated.TransposeInverseTheory.coe_transposeInv`

This is a `[simp]` theorem. For every `g : GL n R`, the underlying matrix of `transposeInv g` is

$$
\bigl((\operatorname{transposeInv} g) : \operatorname{Matrix}_{n,n}(R)\bigr)
=
\bigl((g^{-1} : GL_n(R)) : \operatorname{Matrix}_{n,n}(R)\bigr)^T.
$$

The proof is by definitional equality: the forward map of `transposeInv` is `transposeInvFun`, whose underlying matrix is exactly the right-hand side.

---

## D5. `Reformulated.TransposeInverseTheory.coe_transposeInv_inv`

For every `g : GL n R`, the underlying matrix of the inverse of `transposeInv g` is

$$
\bigl(((\operatorname{transposeInv} g)^{-1} : GL_n(R)) : \operatorname{Matrix}_{n,n}(R)\bigr)
=
\bigl((g : GL_n(R)) : \operatorname{Matrix}_{n,n}(R)\bigr)^T.
$$

The proof is by definitional equality: the inverse matrix field of `transposeInvFun g` is precisely the transpose of the underlying matrix of `g`.

---

## D6. `Reformulated.TransposeInverseTheory.transposeInv_apply`

For every `g : GL n R` and every pair of indices `i j : n`, the entry of `transposeInv g` at row `i` and column `j` is

$$
(\operatorname{transposeInv} g)_{ij}
=
(g^{-1})_{ji}.
$$

Equivalently, it is the entry of the inverse of `g` at row `j` and column `i`. The proof is by definitional equality from the definition of matrix transpose.

---

## D7. `Reformulated.TransposeInverseTheory.transposeInv_transposeInv`

This is a `[simp]` theorem. For every `g : GL n R`,

$$
\operatorname{transposeInv}(\operatorname{transposeInv}(g)) = g.
$$

The proof is exactly the involutivity theorem D2 applied to `g`.

---

## D8. `Reformulated.TransposeInverseTheory.transposeInv_symm`

This is a `[simp]` theorem. It states that the inverse multiplicative equivalence of `transposeInv` is equal to `transposeInv` itself:

$$
(\operatorname{transposeInv})^{-1} = \operatorname{transposeInv},
$$

where the inverse is taken in the group of multiplicative equivalences of `GL n R`. The proof is by definitional equality, since the forward and inverse maps of `transposeInv` are both `transposeInvFun`.

---

## D9. `Reformulated.TransposeInverseTheory.det_transposeInv`

Let

$$
\det : GL_n(R) \to R^\times
$$

be the determinant homomorphism from the general linear group to the units of `R`. For every `g : GL n R`,

$$
\det(\operatorname{transposeInv} g)
=
(\det g)^{-1},
$$

with the inverse on the right taken in the unit group $R^\times$.

The proof rewrites the right-hand side using the fact that the determinant homomorphism sends inverses to inverses, so $(\det g)^{-1}=\det(g^{-1})$. It then applies extensionality for units to compare the underlying elements of `R`. The underlying determinant of `transposeInv g` is the determinant of the transpose of the underlying matrix of $g^{-1}$. Using D4 and the invariance of determinant under transpose, this equals the determinant of $g^{-1}$.

---

## D10. `Reformulated.TransposeInverseTheory.map_transposeInv`

Let `S` be a type in any universe with a commutative ring structure, and let

$$
f : R \to^+ S
$$

be a ring homomorphism. Let

$$
\operatorname{GeneralLinearGroup.map} f : GL_n(R) \to GL_n(S)
$$

be the induced map on general linear groups obtained by applying `f` entrywise to matrices. Then for every `g : GL n R`,

$$
\operatorname{GeneralLinearGroup.map} f(\operatorname{transposeInv} g)
=
\operatorname{transposeInv}(\operatorname{GeneralLinearGroup.map} f\, g).
$$

Here the `transposeInv` on the left is over `R`, and the `transposeInv` on the right is over `S`.

The proof applies extensionality for units and then uses definitional equality of the underlying matrices: applying a ring homomorphism entrywise commutes with taking inverses in the unit group and with matrix transpose.

---

## D11. `Reformulated.TransposeInverseTheory.continuous_transposeInv`

Assume `R` carries a topological space structure. Then the function

$$
\operatorname{transposeInv} : GL_n(R) \to GL_n(R)
$$

is continuous, where `GL n R` has the topology inherited from its matrix representation.

The proof uses the criterion for continuity of a map into a group of units: such a map is continuous if both its underlying matrix map and its underlying inverse-matrix map are continuous. For `transposeInv`, the underlying matrix map is the transpose of the inverse matrix, and the underlying inverse-matrix map is the transpose of the original matrix. The inverse and value coercions on units are continuous, and matrix transpose is continuous because `n` is finite. Composing these gives both required continuity conditions.
