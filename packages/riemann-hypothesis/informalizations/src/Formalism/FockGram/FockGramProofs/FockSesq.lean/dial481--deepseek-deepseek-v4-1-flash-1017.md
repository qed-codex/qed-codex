---
module: "src/Formalism/FockGram/FockGramProofs/FockSesq.lean"
declarations: ["Formalism.E.fock_eq_sum_of_subset", "Formalism.E.fock_add_left", "Formalism.E.fock_smul_left", "Formalism.E.fock_add_right", "Formalism.E.fock_smul_right", "Formalism.E.existsSesqForm"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d1330a56a541362724c3121c6efec03ff9a41801ddae79fe6fa15931eee5c8e6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.E` and opens `Finset` and `MvPolynomial`. It introduces no new definitions, structures, classes, or instances; it contains only the six theorems below. The proofs use classical logic locally, but no declaration is marked noncomputable.

For D1–D5 there are ambient implicit universe-polymorphic type variables `R` and `τ`, with implicit typeclass assumptions `[CommRing R]` and `[StarRing R]`, in that order. All polynomial types are `MvPolynomial τ R`. The symbol `fock` is the referenced `Formalism.E.fock`, and `mfact` is the referenced `Formalism.A.mfact`. Finite sums are over finsets; `support` means polynomial support; `star` is the star operation on `R`.

D6 lies outside that section and proves the referenced proposition `Formalism.E.FockSesq`, which internally quantifies over types in `Type` (universe 0) with `CommRing` and `StarRing` instances.

---

## D1. `Formalism.E.fock_eq_sum_of_subset`

Let `R` and `τ` be implicit universe-polymorphic types, with implicit assumptions `[CommRing R]` and `[StarRing R]`. Let `f g : MvPolynomial τ R` be explicit, let `s : Finset (τ →₀ ℕ)` be explicit, and let `h : f.support ⊆ s` be explicit. Write $f_m$ and $g_m$ for the coefficients of $f$ and $g$ at the exponent vector $m$. Then

$$
\operatorname{fock}(f,g)
=
\sum_{m\in s} f_m \cdot \operatorname{star}(g_m) \cdot (\operatorname{mfact}(m):R).
$$

Proof: after unfolding `fock`, the sum is over `f.support`. The hypothesis `h` allows comparison with the larger finite sum over `s` using `Finset.sum_subset`. For any $m\in s$ outside `f.support`, the coefficient $f_m$ is zero, so the corresponding term vanishes. This proves the equality.

---

## D2. `Formalism.E.fock_add_left`

With the same implicit `R`, `τ`, `[CommRing R]`, and `[StarRing R]`, for explicit `f f' g : MvPolynomial τ R`,

$$
\operatorname{fock}(f+f',g)
=
\operatorname{fock}(f,g)+\operatorname{fock}(f',g).
$$

Proof: use D1 three times, all with the common finite set `f.support ∪ f'.support`. For `f+f'`, the required subset follows from `MvPolynomial.support_add`; for `f` and `f'`, it follows from the two inclusions into the union. Then rewrite the right-hand side using the reverse direction of `Finset.sum_add_distrib`, and prove the resulting sums equal by applying `Finset.sum_congr` and, at each $m$, using `MvPolynomial.coeff_add` and ring arithmetic.

---

## D3. `Formalism.E.fock_smul_left`

With the same implicit `R`, `τ`, `[CommRing R]`, and `[StarRing R]`, for explicit `c : R` and `f g : MvPolynomial τ R`,

$$
\operatorname{fock}(c \bullet f,g)
=
c \cdot \operatorname{fock}(f,g),
$$

where $c\bullet f$ is scalar multiplication of the polynomial by the coefficient $c$.

Proof: use D1 for `c • f` with finite set `f.support`, using `MvPolynomial.support_smul`, and use D1 for `f` with the same finite set and the reflexive subset. Then rewrite the right-hand side as a sum with the factor $c$ inside using `Finset.mul_sum`, and prove the sums equal by `Finset.sum_congr`, using `MvPolynomial.coeff_smul`, the identification of scalar multiplication with multiplication in `R`, and ring arithmetic.

---

## D4. `Formalism.E.fock_add_right`

With the same implicit `R`, `τ`, `[CommRing R]`, and `[StarRing R]`, for explicit `f g g' : MvPolynomial τ R`,

$$
\operatorname{fock}(f,g+g')
=
\operatorname{fock}(f,g)+\operatorname{fock}(f,g').
$$

Proof: unfold `fock`, rewrite using the reverse direction of `Finset.sum_add_distrib`, and prove the sums equal by `Finset.sum_congr`. At each exponent vector $m$, use `MvPolynomial.coeff_add`, `star_add`, and ring arithmetic.

---

## D5. `Formalism.E.fock_smul_right`

With the same implicit `R`, `τ`, `[CommRing R]`, and `[StarRing R]`, for explicit `c : R` and `f g : MvPolynomial τ R`,

$$
\operatorname{fock}(f,c \bullet g)
=
\operatorname{star}(c)\cdot \operatorname{fock}(f,g).
$$

Proof: unfold `fock`, rewrite the right-hand side as a sum with $\operatorname{star}(c)$ inside using `Finset.mul_sum`, and prove the sums equal by `Finset.sum_congr`. At each $m$, use `MvPolynomial.coeff_smul`, the identification of scalar multiplication with multiplication in `R`, the interaction of `star` with multiplication, and ring arithmetic (including commutativity of `R`).

---

## D6. `Formalism.E.existsSesqForm`

This theorem has no explicit parameters and proves

$$
\operatorname{FockSesq}.
$$

The referenced proposition `FockSesq` asserts the existence, for every type `R` and `τ` in `Type` with `[CommRing R]` and `[StarRing R]`, of a map

$$
B : MvPolynomial τ R \to_{R} \bigl(MvPolynomial τ R \to_{\star R} R\bigr)
$$

such that $B(f,g)=\operatorname{fock}(f,g)$ for all $f,g$. Here the outer map is linear in the first polynomial variable over `R`, and the inner map is star-linear/conjugate-linear in the second polynomial variable over `R`.

Proof: introduce arbitrary `R`, `τ`, `[CommRing R]`, and `[StarRing R]`. Construct the required map using `LinearMap.mk₂'ₛₗ` with first ring homomorphism the identity on `R` and second ring homomorphism the star endomorphism of `R`. The underlying binary function is `fock`. Its additivity and scalar-linearity in the first variable are supplied by D2 and D3, respectively. Its additivity and conjugate scalar-linearity in the second variable are supplied by D4 and D5, respectively. Finally, the required pointwise equality between this constructed map and `fock` holds by reflexivity.
