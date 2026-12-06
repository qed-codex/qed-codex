---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/NablaLBasis.lean"
declarations: ["Formalism.GradedWeylDivisibility.nablaLBasis_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b9f516b7d2e202753cf36201721244a1421d4715b9cc653389ef5f3124a4d42a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.GradedWeylDivisibility`, opens `MvPolynomial`, and is placed in a `noncomputable section`. The module has no ambient variables or parameters before the theorem. The single declaration is a theorem whose only explicit hypothesis is a proof of the proposition `Formalism.GradedWeylDivisibility.RowActMul`; its conclusion is the proposition `Formalism.GradedWeylDivisibility.NablaLBasis`.

All types quantified inside `RowActMul` and `NablaLBasis` are in `Type` (universe level 0), not in an arbitrary universe. In particular, the rings `R`, fields `K`, and index type `ι` occurring in the statement of `NablaLBasis` are in `Type`. The theorem itself has no universe parameters.

## D1. `Formalism.GradedWeylDivisibility.nablaLBasis_of`

The theorem states that `RowActMul` implies `NablaLBasis`. Equivalently, assuming the row action is contravariantly multiplicative as stated in `RowActMul`, one obtains the basis-transformation statement `NablaLBasis`.

Unpacking the conclusion using the definition of `NablaLBasis`, the theorem says: for every commutative ring `R` which is a domain, every field `K` with an `R`-algebra structure, and every injective coefficient map from `R` to `K`; for all natural numbers `k` and `n`, every weight vector `ν : Fin n → ℕ`, every index type `ι`, every family `b : ι → MvPolynomial (Fin k × Fin n) R`, and every weight function `μ : ι → (Fin k → ℕ)`, if `b` is a weight basis for `dualWeyl R k n ν` in the sense of `IsWeightBasis R k n ν b μ`, then for every matrix `g` over `K` with unit determinant, the family

$$
i \mapsto \operatorname{rowAct}_K(g^{-1})\bigl(\operatorname{map}_{R\to K}(b_i)\bigr)
$$

is linearly independent over `R`, and its `R`-span is `nablaL R K k n ν g`.

The proof proceeds as follows.

1. First, the identity matrix acts as the identity. For every polynomial `x` over `K` in the variables `Fin k × Fin n`, the proof shows

$$
\operatorname{rowAct}_K(1)(x)=x.
$$

   To see this, it is enough to check equality of algebra homomorphisms on the polynomial variables, using `MvPolynomial.algHom_ext`. On the variable corresponding to `(a,t)`, the row action of the identity matrix is the sum over `c : Fin k` of the coefficient `1_{a c}` times the variable `(c,t)`. By `Matrix.one_apply` and `Finset.sum_eq_single`, this sum reduces to the variable `(a,t)`. Hence the row action by the identity matrix is the identity algebra homomorphism.

2. Using the hypothesis `RowActMul`, the proof obtains that row action by a matrix and by its inverse are mutually inverse operations on polynomials, provided the determinant is a unit. More precisely, for every matrix `A` over `K` with unit determinant and every polynomial `x`, one has

$$
\operatorname{rowAct}_K(A)\bigl(\operatorname{rowAct}_K(A^{-1})(x)\bigr)=x
$$

and

$$
\operatorname{rowAct}_K(A^{-1})\bigl(\operatorname{rowAct}_K(A)(x)\bigr)=x.
$$

   This follows by applying `RowActMul` twice: to the pair `(A, A^{-1})` and to the pair `(A^{-1}, A)`. The relevant compositions are

$$
\operatorname{rowAct}_K(A)\circ \operatorname{rowAct}_K(A^{-1})
= \operatorname{rowAct}_K(A^{-1}A),
$$

and

$$
\operatorname{rowAct}_K(A^{-1})\circ \operatorname{rowAct}_K(A)
= \operatorname{rowAct}_K(AA^{-1}).
$$

   Since the determinant is a unit, `Matrix.nonsing_inv_mul` and `Matrix.mul_nonsing_inv` give `A^{-1}A = 1` and `AA^{-1}=1`. Step 1 then identifies the resulting row action by the identity matrix with the identity map.

3. The coefficient extension map

$$
\operatorname{map}_{R\to K} :
MvPolynomial (Fin k × Fin n) R \to
MvPolynomial (Fin k × Fin n) K
$$

is injective. This uses the assumption that the algebra map `R → K` is injective and the result `MvPolynomial.map_injective`.

4. The proof defines an `R`-linear map

$$
L : MvPolynomial (Fin k × Fin n) R
\to MvPolynomial (Fin k × Fin n) K
$$

by first extending coefficients from `R` to `K` and then applying the row action of `g^{-1}`. Thus, for every polynomial `p` over `R`,

$$
L(p)=\operatorname{rowAct}_K(g^{-1})\bigl(\operatorname{map}_{R\to K}(p)\bigr).
$$

   The proof shows that `L` is injective. If `L(p)=L(q)`, then applying `rowAct_K(g)` to both sides and using the inverse identities from step 2 gives

$$
\operatorname{map}_{R\to K}(p)=\operatorname{map}_{R\to K}(q).
$$

   Since the coefficient extension map is injective by step 3, it follows that `p=q`.

5. The linear independence assertion is obtained from the linear independence part of `IsWeightBasis`. If the original family `b` is linearly independent over `R`, and `L` is an injective `R`-linear map, then the image family `i ↦ L(b_i)` is also linearly independent over `R`. By the definition of `L`, this image family is exactly

$$
i \mapsto \operatorname{rowAct}_K(g^{-1})
\bigl(\operatorname{map}_{R\to K}(b_i)\bigr).
$$

6. For the span assertion, the proof computes the range of the transformed family:

$$
\operatorname{range}\Bigl(i \mapsto
\operatorname{rowAct}_K(g^{-1})(\operatorname{map}_{R\to K}(b_i))\Bigr)
=
L\bigl(\operatorname{range}(b)\bigr).
$$

   Therefore, by the behavior of spans under a linear map,

$$
\operatorname{span}_R\Bigl(\operatorname{range}\bigl(i \mapsto
\operatorname{rowAct}_K(g^{-1})(\operatorname{map}_{R\to K}(b_i))\bigr)\Bigr)
=
L\bigl(\operatorname{span}_R(\operatorname{range}(b))\bigr).
$$

   The second component of `IsWeightBasis` gives

$$
\operatorname{span}_R(\operatorname{range}(b)) =
\operatorname{dualWeyl} R k n ν.
$$

   Hence the desired span is `L(dualWeyl R k n ν)`.

7. Finally, the proof identifies `L(dualWeyl R k n ν)` with `nablaL R K k n ν g`. By definition, a polynomial `F` over `K` belongs to `nablaL R K k n ν g` exactly when

$$
\operatorname{rowAct}_K(g)(F)
$$

lies in the coefficient extension to `K` of `dualWeyl R k n ν`; equivalently, there exists some `p` in `dualWeyl R k n ν` such that

$$
\operatorname{rowAct}_K(g)(F)=\operatorname{map}_{R\to K}(p).
$$

   If `F = L(p)` for some `p` in `dualWeyl R k n ν`, then the inverse identity from step 2 gives

$$
\operatorname{rowAct}_K(g)(F)
=
\operatorname{rowAct}_K(g)\bigl(\operatorname{rowAct}_K(g^{-1})(\operatorname{map}_{R\to K}(p))\bigr)
=
\operatorname{map}_{R\to K}(p),
$$

so `F` belongs to `nablaL R K k n ν g`. Conversely, if

$$
\operatorname{rowAct}_K(g)(F)=\operatorname{map}_{R\to K}(p),
$$

then applying `rowAct_K(g^{-1})` and using the inverse identity again gives

$$
F
=
\operatorname{rowAct}_K(g^{-1})(\operatorname{map}_{R\to K}(p))
=
L(p),
$$

so `F` lies in the image under `L` of `dualWeyl R k n ν`.

Combining the linear independence result from step 5 with the span equality from steps 6–7 gives exactly the two required conclusions of `NablaLBasis`. The proof uses only the linear independence and span parts of `IsWeightBasis`; the weighted-homogeneity part is not used.
