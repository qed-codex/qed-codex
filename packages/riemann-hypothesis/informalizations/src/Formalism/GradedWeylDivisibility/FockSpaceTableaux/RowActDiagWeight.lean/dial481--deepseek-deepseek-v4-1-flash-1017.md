---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/RowActDiagWeight.lean"
declarations: ["Formalism.GradedWeylDivisibility.row_action_diagonal_weight"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "08ba20d1db913d818872914cd988e5fced995383b70918db597bac4585af257a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.GradedWeylDivisibility`. It opens `MvPolynomial` and `Finset`, and it is contained in a `noncomputable section`.

There are no ambient variables or hypotheses declared once for all. The only declaration is a closed theorem proving the proposition `RowActDiagWeight`. In that proposition the ring variable `R` is quantified as an element of `Type`, i.e. universe level `0`, together with a `CommRing R` instance; it is not quantified over an arbitrary universe. The other parameters are natural numbers `k n`, a function `t : Fin k → R`, a weight `μ : Fin k → ℕ`, and a polynomial `f : MvPolynomial (Fin k × Fin n) R`.

## D1. `Formalism.GradedWeylDivisibility.row_action_diagonal_weight`

This theorem has no explicit parameters and its statement is exactly

`Formalism.GradedWeylDivisibility.RowActDiagWeight`.

Unfolding the referenced proposition, it says the following. For every commutative ring `R` whose carrier lies in `Type`, every pair of natural numbers `k n`, every `t : Fin k → R`, every `μ : Fin k → ℕ`, and every polynomial

$$
f \in R[X_{a,s}\mid a\in \mathrm{Fin}\,k,\ s\in \mathrm{Fin}\,n],
$$

if `f` is weighted homogeneous with respect to the row weight function `rowW k n` and weight `μ`, then

$$
\operatorname{rowAct}_R(\operatorname{diag}(t))(f)
=
\left(\prod_{a\in \mathrm{Fin}\,k} t_a^{\mu_a}\right)\cdot f,
$$

where the scalar multiplication is the usual `R`-module scalar action on the polynomial ring, and `rowAct R (n := n) (Matrix.diagonal t)` is the algebra endomorphism induced by the diagonal matrix with entries `t_a`. Here `rowW k n` assigns to the variable indexed by `(a,s)` the weight vector which is `1` in row `a` and `0` elsewhere.

The proof proceeds as follows.

First, it identifies the diagonal row action explicitly. For a variable indexed by `v = (a,s)`, the defining sum in `rowAct` over `b : Fin k` collapses to the single term `b = a`, because all off-diagonal entries of `Matrix.diagonal t` vanish. Thus

$$
\operatorname{rowAct}_R(\operatorname{diag}(t))(X_{(a,s)})
=
C(t_a)X_{(a,s)}.
$$

Equivalently, the diagonal row action is the algebra endomorphism sending each variable `X_v` to `C(t_{v.1}) X_v`.

Second, it proves a formula for the row weight of an arbitrary finitely supported exponent vector

$$
d : \mathrm{Fin}\,k \times \mathrm{Fin}\,n \to_{\mathrm{fin}} \mathbb{N}.
$$

For each `a : Fin k`, the weighted degree with respect to `rowW k n` satisfies

$$
\operatorname{weight}_{rowW\,k\,n}(d)(a)
=
\sum_{s\in \mathrm{Fin}\,n} d(a,s).
$$

This is obtained by expanding the definition of the finitely supported weight, using the definition of `rowW` as a single-coordinate function, rewriting the sum over the product `Fin k × Fin n`, and isolating the term with first coordinate `a`.

Third, the proof expands `f` as the sum of its monomial summands over its finitely supported support. It applies the algebra endomorphism `rowAct R (Matrix.diagonal t)` to this sum and uses additivity and scalar semilinearity. For each monomial appearing in the support, the weighted-homogeneity hypothesis gives

$$
\operatorname{weight}_{rowW\,k\,n}(d) = \mu.
$$

Using the previous weight formula, the product of the diagonal entries over the monomial equals

$$
\prod_{(a,s)\in \mathrm{Fin}\,k\times \mathrm{Fin}\,n} t_a^{d(a,s)}
=
\prod_{a\in \mathrm{Fin}\,k} t_a^{\sum_{s} d(a,s)}
=
\prod_{a\in \mathrm{Fin}\,k} t_a^{\mu_a}.
$$

Then the image of the monomial under the diagonal row action is the original monomial multiplied by this same scalar. Summing over all monomial summands gives

$$
\operatorname{rowAct}_R(\operatorname{diag}(t))(f)
=
\left(\prod_{a\in \mathrm{Fin}\,k} t_a^{\mu_a}\right)\cdot f.
$$

The proof uses the defining formula for `rowAct`, the diagonal matrix computation via `Matrix.diagonal_apply` and `Finset.sum_eq_single`, the finitely supported weight computations via `Finsupp.weight_apply`, `Finsupp.sum_fintype`, `Fintype.sum_prod_type`, `Pi.single_apply`, and again `Finset.sum_eq_single`. It then uses the monomial expansion `f.as_sum`, additivity of the algebra map, `Finset.smul_sum`, and termwise comparison. The monomial computation uses `aeval_monomial`, `monomial_eq`, `smul_eq_C_mul`, `map_finsuppProd`, `map_pow`, and the equality between scalar multiplication and multiplication by constants; the final algebraic identity is closed by `ring`.
