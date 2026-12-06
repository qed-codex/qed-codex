---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockSubAdj.lean"
declarations: ["Formalism.GradedWeylDivisibility.LFocks_subAdj", "Formalism.GradedWeylDivisibility.fischerInnerSubstitutionAdjoint"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f6b2fb52d10a37c266bc306d79ec8166f0c1dd7336951624386416ce44a6f82b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is placed in the namespace `Formalism.GradedWeylDivisibility` and inside a noncomputable section. It opens the namespaces `MvPolynomial` and `Formalism.REAL`. There are no ambient variables or hypotheses declared outside the two theorems.

Throughout, polynomials are multivariate polynomials over the complex numbers `ℂ`. The symbol `fockF` denotes the Fischer inner product from the reference material, and `sub U` denotes the substitution endomorphism from the reference material. For a matrix `U`, the expression `U.conjTranspose` is the conjugate transpose of `U`.

The first theorem is universe-polymorphic in the index type `σ`. The second theorem asserts the proposition `FockSubAdj`, whose definition quantifies over `σ` in `Type` at universe level 0, not over an arbitrary universe.

## D1. `Formalism.GradedWeylDivisibility.LFocks_subAdj`

Let `σ` be a type in an arbitrary universe, equipped with a finite-type instance and a decidable-equality instance. Let `U` be a complex matrix indexed by `σ × σ`. Let `f` and `g` be multivariate polynomials over `ℂ` in the variables `σ`. Then

$$
\operatorname{fockF}\bigl((\operatorname{sub} U)(f),\,g\bigr)
=
\operatorname{fockF}\bigl(f,\,(\operatorname{sub} (U^{\dagger}))(g)\bigr),
$$

where $U^{\dagger}$ is the conjugate transpose of $U$. More explicitly, the equality is

$$
\operatorname{fockF}\bigl((\operatorname{sub} U)(f),\,g\bigr)
=
\operatorname{fockF}\bigl(f,\,(\operatorname{sub} U^{\dagger})(g)\bigr).
$$

Proof. The proof is by induction on `f` using `MvPolynomial.induction_on`, with the second polynomial `g` generalized throughout.

- Constant case: `f = C a`. The lemma `LFocks_sub_C` rewrites `(sub U)(C a)` to `C a`. Then `LFocks_C_left` is applied to both sides, reducing the goal to an equality involving `a * star (constantCoeff g)` and the constant coefficient of `(sub U†) g`. Finally `LFocks_constantCoeff_sub` rewrites the constant coefficient of `(sub U†) g` to the constant coefficient of `g`.

- Addition case: `f = p + q`. The map `sub U` is additive, so `map_add` rewrites `(sub U)(p + q)` as `(sub U)p + (sub U)q`. Then `Formalism.REAL.fischerInner_add_left` is used twice: once to distribute `fockF` over the sum in the first argument on the left, and once to distribute `fockF` over the sum `p + q` in the first argument on the right. The two induction hypotheses for `p` and `q` then close the goal.

- Multiplication case: `f = p * X i`. First `map_mul` splits `(sub U)(p * X i)` into `(sub U)p * (sub U)(X i)`. The lemma `LFocks_sub_X` rewrites `(sub U)(X i)` as
  

$$
\sum_j C(U_{ij}) X_j.
$$

  On the right-hand side, `mul_comm` rewrites `p * X i` as `X i * p`, and `Formalism.REAL.fischerInner_X_mul_left` moves `X i` to the second argument as a partial derivative. Then `LFocks_pderiv_sub` rewrites the derivative of `(sub U†)g` as
  

$$
\sum_j C\bigl((U^{\dagger})_{ji}\bigr)\,(\operatorname{sub} U^{\dagger})(\partial_j g).
$$

  The lemma `Formalism.REAL.fischerInner_sum_right` distributes `fockF` over this sum on the right. On the left, `Finset.mul_sum` turns the product of `(sub U)p` with the sum into a sum, and `Formalism.REAL.fischerInner_sum_left` distributes `fockF` over that sum. It remains to prove equality termwise using `Finset.sum_congr rfl`.

  For a fixed index `j`, the left term is
  

$$
\operatorname{fockF}\bigl((\operatorname{sub} U)p * (C(U_{ij}) X_j),\,g\bigr),
$$

  and the right term is
  

$$
\operatorname{fockF}\bigl(p,\, C\bigl((U^{\dagger})_{ji}\bigr) * (\operatorname{sub} U^{\dagger})(\partial_j g)\bigr).
$$

  The lemma `LFocks_C_mul_right` pulls out the scalar `star ((U†)_{ji})` from the second argument on the right. The induction hypothesis for `p`, used in reverse with second polynomial `∂_j g`, replaces
  

$$
\operatorname{fockF}\bigl(p,\,(\operatorname{sub} U^{\dagger})(\partial_j g)\bigr)
$$

  by
  

$$
\operatorname{fockF}\bigl((\operatorname{sub} U)p,\,\partial_j g\bigr).
$$

  Then `Matrix.conjTranspose_apply` and `star_star` simplify `star ((U†)_{ji})` to `U_{ij}`. On the left, `mul_comm` commutes `(sub U)p` with `C(U_{ij}) X_j`, `mul_assoc` reassociates the product, `LFocks_C_mul_left` pulls out the scalar `C(U_{ij})`, and `Formalism.REAL.fischerInner_X_mul_left` converts
  

$$
\operatorname{fockF}(X_j * (\operatorname{sub} U)p,\,g)
$$

  into
  

$$
\operatorname{fockF}\bigl((\operatorname{sub} U)p,\,\partial_j g\bigr).
$$

  Both sides then agree.

## D2. `Formalism.GradedWeylDivisibility.fischerInnerSubstitutionAdjoint`

The theorem has no explicit parameters. Its type is the proposition `FockSubAdj`. Unfolded, this proposition states: for every type `σ` in `Type` at universe level 0, every finite-type and decidable-equality instance on `σ`, every complex matrix `U` indexed by `σ × σ`, and every pair of polynomials `f g` over `ℂ` in the variables `σ`, one has

$$
\operatorname{fockF}\bigl((\operatorname{sub} U)(f),\,g\bigr)
=
\operatorname{fockF}\bigl(f,\,(\operatorname{sub} U^{\dagger})(g)\bigr).
$$

Proof. The proof is the universal closure of D1. It introduces the arbitrary type `σ`, its finite-type and decidable-equality instances, the matrix `U`, and the polynomials `f` and `g`, and then applies `Formalism.GradedWeylDivisibility.LFocks_subAdj` to `U`, `f`, and `g`. No further lemmas are used.
