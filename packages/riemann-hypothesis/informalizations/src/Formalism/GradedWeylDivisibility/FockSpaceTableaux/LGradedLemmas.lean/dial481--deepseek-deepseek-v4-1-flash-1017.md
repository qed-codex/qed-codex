---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LGradedLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.lgraded_wa", "Formalism.GradedWeylDivisibility.lgraded_rowGen_X", "Formalism.GradedWeylDivisibility.lgraded_rowGen_C", "Formalism.GradedWeylDivisibility.lgraded_rowGen_monomial", "Formalism.GradedWeylDivisibility.lgraded_euler_monomial", "Formalism.GradedWeylDivisibility.lgraded_coeff_euler", "Formalism.GradedWeylDivisibility.lgraded_weight_rowW", "Formalism.GradedWeylDivisibility.lgraded_sep", "Formalism.GradedWeylDivisibility.lgraded_multi"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8d15607d219af044bb4fc86ad02b245be09db81ce01def55a6938af087eb3500", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 0, "verified": 9, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.GradedWeylDivisibility`, opens `MvPolynomial`, and is a `noncomputable section`. All declarations below are in that namespace. No new notation is introduced beyond opening `MvPolynomial`.

Throughout, `r` and `n` are natural numbers; row indices are elements of `Fin r`, column indices are elements of `Fin n`, and exponent vectors for multivariate monomials are finitely supported functions `Fin r × Fin n →₀ ℕ`. The multivariate polynomial ring in the main theorems has coefficient ring `ℚ`, and the outer polynomial ring is a one-variable polynomial ring over that multivariate polynomial ring. For an exponent vector `m` and weight function `w`, `Finsupp.weight w m` denotes the weighted total degree, namely the sum of `m(v) * w(v)` over the support of `m`. The operation `weightedHomogeneousComponent w t f` denotes the homogeneous component of `f` of weight `t` with respect to `w`.

All types appearing are concrete small types in `Type`; there are no universe-polymorphic ambient types in this module. We use the reference declarations such as `rowGen`, `rowDiv`, `rowW`, and `RowDivClosed` without restating their definitions.

---

## D1. `Formalism.GradedWeylDivisibility.lgraded_wa`

For natural numbers `r` and `n` (implicit) and an explicit row index `a : Fin r`, this defines a weight function

$$
\operatorname{lgraded\_wa}(a) : \operatorname{Fin} r \times \operatorname{Fin} n \to \mathbb N
$$

by

$$
\operatorname{lgraded\_wa}(a)(v) =
  \begin{cases}
    1, & \text{if the first coordinate of } v \text{ is } a,\\
    0, & \text{otherwise.}
  \end{cases}
$$

Thus it assigns weight `1` to every variable in row `a`, and weight `0` to every variable in all other rows.

---

## D2. `Formalism.GradedWeylDivisibility.lgraded_rowGen_X`

For natural numbers `r,n` (implicit), an explicit `a : Fin r`, and an explicit variable index `v : Fin r × Fin n`, let `X v` denote the corresponding variable of the multivariate polynomial ring. Then

$$
\operatorname{rowGen}_{\mathbb Q}(a,a)(X_v)
  =
  \operatorname{Polynomial.C}(X_v)\,(1+\operatorname{Polynomial.X})^{\operatorname{lgraded\_wa}(a)(v)} .
$$

Here the outer polynomial variable is `Polynomial.X`, and `Polynomial.C(X_v)` is the constant outer polynomial equal to the multivariate variable `X_v`.

Proof: write `v = (b,j)`. Unfold `rowGen` on a variable and use `lgraded_wa`. If `b = a`, then both summands in the `rowGen` formula are the same constant outer polynomial multiplied by the outer variable, so the result is `C(X_v) * (1 + Polynomial.X)`, and the exponent is `1`. If `b ≠ a`, the extra summand vanishes and the exponent is `0`, so the result is just `C(X_v)`.

---

## D3. `Formalism.GradedWeylDivisibility.lgraded_rowGen_C`

For natural numbers `r,n` (implicit), an explicit `a : Fin r`, and an explicit rational number `c : ℚ`,

$$
\operatorname{rowGen}_{\mathbb Q}(a,a)\bigl(C_{\mathrm{Mv}}(c)\bigr)
  =
  \operatorname{Polynomial.C}\bigl(C_{\mathrm{Mv}}(c)\bigr),
$$

where `C_Mv` is the constant polynomial of the multivariate polynomial ring and `Polynomial.C` is the constant map into the outer polynomial ring.

Proof: use the compatibility of `rowGen` with constants, the description of the algebra map into the outer polynomial ring, and the equality between the constant maps of the two polynomial rings.

---

## D4. `Formalism.GradedWeylDivisibility.lgraded_rowGen_monomial`

For natural numbers `r,n` (implicit), an explicit `a : Fin r`, an explicit exponent vector `m : Fin r × Fin n →₀ ℕ`, and an explicit coefficient `c : ℚ`, let `monomial m c` denote the monomial with exponent vector `m` and coefficient `c`. Then

$$
\operatorname{rowGen}_{\mathbb Q}(a,a)(\operatorname{monomial} m c)
  =
  \operatorname{Polynomial.C}(\operatorname{monomial} m c)
  \,(1+\operatorname{Polynomial.X})^{\operatorname{Finsupp.weight}(\operatorname{lgraded\_wa}(a),m)}.
$$

Equivalently, the exponent is the total exponent of the monomial in row `a`.

Proof: induct on the finitely supported exponent vector `m`. The zero exponent case follows from D3. For the step where one adds a single exponent vector `single v k`, use multiplicativity of `rowGen`, the induction hypothesis, and D2 for the single variable `v`. The weighted degree of `single v k` is `k * lgraded_wa(a)(v)`. Combining the resulting powers of `(1+Polynomial.X)` and using the additivity of `Finsupp.weight` gives the stated formula.

---

## D5. `Formalism.GradedWeylDivisibility.lgraded_euler_monomial`

For natural numbers `r,n` (implicit), an explicit `a : Fin r`, an explicit exponent vector `m : Fin r × Fin n →₀ ℕ`, and an explicit coefficient `c : ℚ`,

$$
\operatorname{rowDiv}_{\mathbb Q}(a,a,1)(\operatorname{monomial} m c)
  =
  \bigl(\operatorname{Finsupp.weight}(\operatorname{lgraded\_wa}(a),m) : \mathbb Q\bigr)
  \bullet
  \operatorname{monomial} m c .
$$

Here the natural number weight is cast to `ℚ` and acts by scalar multiplication on the multivariate polynomial ring.

Proof: by definition, `rowDiv` is the coefficient of the first power of the outer polynomial variable in `rowGen`. Apply D4 to the monomial. The coefficient of `Polynomial.X` in `(1+Polynomial.X)^d` is `d`. Multiplying by the constant outer polynomial `Polynomial.C(monomial m c)` and extracting the coefficient of `Polynomial.X` gives the scalar factor `d`, where `d` is the weighted degree of `m`. Finally convert the rational scalar multiplication to ordinary multiplication.

---

## D6. `Formalism.GradedWeylDivisibility.lgraded_coeff_euler`

For natural numbers `r,n` (implicit), an explicit `a : Fin r`, an explicit polynomial

$$
f : \operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n,\mathbb Q),
$$

and an explicit exponent vector `m : Fin r × Fin n →₀ ℕ`,

$$
\operatorname{coeff}_m\bigl(\operatorname{rowDiv}_{\mathbb Q}(a,a,1)(f)\bigr)
  =
  \bigl(\operatorname{Finsupp.weight}(\operatorname{lgraded\_wa}(a),m) : \mathbb Q\bigr)
  \cdot
  \operatorname{coeff}_m(f).
$$

Proof: induct on `f` using the monomial-and-addition induction principle for multivariate polynomials. The monomial case follows from D5 together with the coefficient formula for monomials. In the addition case, use linearity of `rowDiv`, additivity of coefficient extraction, the two induction hypotheses, and distributivity of multiplication over addition.

---

## D7. `Formalism.GradedWeylDivisibility.lgraded_weight_rowW`

For natural numbers `r,n` (implicit), an explicit exponent vector `m : Fin r × Fin n →₀ ℕ`, and an explicit row index `a : Fin r`,

$$
\operatorname{Finsupp.weight}(\operatorname{rowW} r n, m)(a)
  =
  \operatorname{Finsupp.weight}(\operatorname{lgraded\_wa}(a), m).
$$

Thus the `a`-coordinate of the row-weight vector of `m` equals the total exponent of `m` in row `a`.

Proof: expand both weighted sums over the support of `m`. For each variable `v : Fin r × Fin n`, the value of `rowW r n v` at coordinate `a` is `1` exactly when the row of `v` is `a`, and `0` otherwise. This is precisely the value of `lgraded_wa(a)` at `v`. Summing these pointwise equalities over the support of `m` gives the result.

---

## D8. `Formalism.GradedWeylDivisibility.lgraded_sep`

Let `r,n` be natural numbers (implicit). Let

$$
M \le \operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n,\mathbb Q)
$$

be a `ℚ`-submodule, and assume `hM : RowDivClosed M`. Fix an explicit row index `a : Fin r` and an explicit finite set `V : Finset ℕ`.

For every `f ∈ M`, if every exponent vector `m` appearing in the support of `f` satisfies

$$
\operatorname{Finsupp.weight}(\operatorname{lgraded\_wa}(a),m) \in V,
$$

then for every natural number `t`, the weighted homogeneous component

$$
\operatorname{weightedHomogeneousComponent}(\operatorname{lgraded\_wa}(a), t, f)
$$

belongs to `M`.

Proof: first establish an auxiliary statement by induction on a finite set `T ⊆ ℕ`: for every `g ∈ M` there exists `h ∈ M` such that for every exponent vector `m`,

$$
\operatorname{coeff}_m(h)
  =
  \left(\prod_{s\in T}
    \bigl(\operatorname{Finsupp.weight}(\operatorname{lgraded\_wa}(a),m) - s\bigr)
  \right)
  \operatorname{coeff}_m(g).
$$

The empty `T` case is `h = g`. In the insert case for `s`, take the previously constructed `h₀` and set

$$
h = \operatorname{rowDiv}_{\mathbb Q}(a,a,1)(h_0) - s \cdot h_0 .
$$

Closure of `M` under `rowDiv` and scalar operations gives `h ∈ M`. Its coefficient formula follows from D6: extracting the coefficient of `h` gives the factor `weight(m) - s` times the previous product.

Now apply this auxiliary statement to `g = f` and `T = V.erase t`, obtaining some `h ∈ M`. One proves coefficientwise that

$$
\operatorname{weightedHomogeneousComponent}(\operatorname{lgraded\_wa}(a),t,f)
  =
  \left(\prod_{s\in V.erase t} (t-s)\right)^{-1} \cdot h .
$$

If an exponent `m` is not in the support of `f`, both sides have zero coefficient. If `m` is in the support of `f` and its weight equals `t`, the inverse product cancels the product factor and the coefficient agrees with that of `f`. If its weight is different from `t`, then that weight lies in `V.erase t`, so the product has a zero factor and both sides have coefficient zero. Since `M` is closed under scalar multiplication, the displayed homogeneous component belongs to `M`.

---

## D9. `Formalism.GradedWeylDivisibility.lgraded_multi`

Let `r,n` be natural numbers (implicit). Let

$$
M \le \operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n,\mathbb Q)
$$

be a `ℚ`-submodule with `hM : RowDivClosed M`. Fix an explicit function `μ : Fin r → ℕ` and an explicit finite set `A : Finset (Fin r)`.

For every `f ∈ M`, there exists `h ∈ M` such that for every exponent vector `m : Fin r × Fin n →₀ ℕ`,

$$
\operatorname{coeff}_m(h)
  =
  \begin{cases}
    \operatorname{coeff}_m(f), &
    \text{if } \operatorname{Finsupp.weight}(\operatorname{lgraded\_wa}(a),m)=\mu(a)
    \text{ for every } a\in A,\\
    0, & \text{otherwise.}
  \end{cases}
$$

Proof: induct on the finite set `A`. If `A = ∅`, take `h = f`; the condition is vacuous, so the coefficient formula holds for all `m`.

For the insert step, write `A = insert b A₀` with `b ∉ A₀`. Apply the induction hypothesis to `f`, obtaining `h ∈ M` whose coefficients agree with those of `f` exactly on monomials satisfying the weight conditions for all `a ∈ A₀`, and are zero elsewhere. Define

$$
h' = \operatorname{weightedHomogeneousComponent}
       (\operatorname{lgraded\_wa}(b), \mu(b), h).
$$

By D8, applied with `b`, to the polynomial `h`, and to the finite set of weights occurring in the support of `h`, one gets `h' ∈ M`. For any exponent vector `m`, the coefficient of `h'` is the coefficient of `h` when the `b`-weight of `m` equals `μ(b)`, and is zero otherwise. Combining this with the induction hypothesis shows that the coefficient of `h'` equals the coefficient of `f` exactly when both the `b`-weight condition and all the `A₀`-weight conditions hold, and is zero otherwise. Since `b ∉ A₀`, this is precisely the required condition for all elements of `insert b A₀`. Thus `h'` is the desired element of `M`.
