---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/LinSubstIsHomogeneous.lean"
declarations: ["Formalism.UG.P.linSubst_isHomogeneous", "Formalism.UG.P.nabla_subspace_stable", "Formalism.UG.P.prod_X_pow_fun", "Formalism.UG.P.weyl_gen_eq", "Formalism.UG.P.polyAct_weyl_gen", "Formalism.UG.P.weyl_module_stable"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9b3ba291f7991387f58c25f49651ab20a25ae2db873441b5d8d324164ef7922e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 1, "verified": 6, "wrong": 2}
---

# Setting

The module is in a noncomputable section, opens the `MvPolynomial` namespace, and works in the namespace `Formalism.UG.P`.

Throughout, `O` is a type in `Type` with a commutative-ring structure, and `n` is a type in `Type` with a finite-type structure and decidable equality. Thus the ambient assumptions are: `O : Type`, `[CommRing O]`, `n : Type`, `[Fintype n]`, `[DecidableEq n]`. All polynomial rings below are `MvPolynomial n O` or polynomial rings over it. I write `C` for the constant-polynomial map of the relevant polynomial ring; context indicates whether its source is `O` or `MvPolynomial n O`. I write `X_j` for the coordinate variable, `monomial α c` for the monomial with exponent vector `α` and coefficient `c`, and `coeff α` for coefficient extraction at `α`.

For a finite type `n`, I write `piAntidiag(univ,K)` for `Finset.piAntidiag Finset.univ K`, the finite set of functions `β : n → ℕ` whose sum over all of `n` is `K`. The notation `Nat.multinomial Finset.univ β` denotes the corresponding multinomial coefficient.

All declarations listed below are theorems. In sections where `O` and `n` appear, they are implicit ambient parameters with the assumptions above. Theorems whose statement is a named closed proposition, namely D2 and D9, do not take separate `O` or `n` arguments; the quantification over all `O` and `n` is part of the proposition.

---

## D1. `Formalism.UG.P.linSubst_isHomogeneous`

Let `M : Matrix n n O`, let `k : ℕ`, and let `P : MvPolynomial n O`. If `P` is homogeneous of degree `k`, then `linSubst O n M P` is homogeneous of degree `k`.

The explicit parameters are `M` and the hypothesis `hP : P.IsHomogeneous k`; `k` and `P` are implicit.

Proof: apply the general homogeneity theorem for `aeval` to `hP`, using the substitution

$$
f_i=\sum_j C(M_{ij})X_j .
$$

Each `f_i` is a sum of terms `C(M_{ij})X_j`, each homogeneous of degree `1`, hence each `f_i` is homogeneous of degree `1`. With multiplier `1`, the substituted polynomial remains homogeneous of degree `k`. Finally unfold `linSubst`, whose defining substitution is exactly this `aeval`.

---

## D2. `Formalism.UG.P.nabla_subspace_stable`

This theorem asserts the closed proposition `Formalism.UG.NablaStable`. Explicitly, it says:

For every commutative ring `O`, every finite type `n` with decidable equality, every `k : ℕ`, every `g : GL n O`, and every `P : MvPolynomial n O`,

$$
P \in \operatorname{nabla} O n k
\quad\Longrightarrow\quad
\operatorname{polyAct} O n g\,P \in \operatorname{nabla} O n k .
$$

Proof: unfold the reference definition of `nabla` and membership in it to the condition that `P` is homogeneous of degree `k`. Since `polyAct O n g` is `linSubst O n` with the matrix of `g⁻¹`, D1 gives that the image is again homogeneous of degree `k`, hence lies in `nabla O n k`.

---

## D3. `Formalism.UG.P.pow_sum_expand`

Let `a b : n → MvPolynomial n O` and `K : ℕ`. All three parameters are explicit. The theorem is the following equality in `MvPolynomial n (MvPolynomial n O)`:

$$
\left(\sum_{j:n} C(a_j)\cdot \operatorname{map}_C(b_j)\right)^K
=
\sum_{\beta\in \operatorname{piAntidiag}(\operatorname{univ},K)}
C\!\left(
\left(\operatorname{Nat.multinomial}(\operatorname{univ},\beta):\operatorname{MvPolynomial} n O\right)
\cdot \prod_{j:n} a_j^{\beta_j}
\right)
\cdot
\operatorname{map}_C\!\left(\prod_{j:n} b_j^{\beta_j}\right).
$$

Here the first `C` is the constant map from `MvPolynomial n O` into `MvPolynomial n (MvPolynomial n O)`, while the `C` inside `map_C` is the constant map from `O` into `MvPolynomial n O`.

Proof: first use the multinomial expansion
`Finset.sum_pow_eq_sum_piAntidiag` for the `K`-th power of a finite sum. For each exponent function `β` in `piAntidiag(univ,K)`, distribute the power over the product, use multiplicativity of `map` and preservation of products, powers, multiplication and natural-number casts by `map`, and finally rearrange the resulting expression by commutativity/ring identities.

---

## D4. `Formalism.UG.P.coeff_pow_sum_expand`

Let `a b : n → MvPolynomial n O`, `K : ℕ`, and `α : n →₀ ℕ`. All four parameters are explicit. The theorem states the following equality in `MvPolynomial n O`:

$$
\operatorname{coeff}_\alpha
\left(
\left(\sum_{j:n} C(a_j)\cdot \operatorname{map}_C(b_j)\right)^K
\right)
=
\sum_{\beta\in \operatorname{piAntidiag}(\operatorname{univ},K)}
\left(\operatorname{Nat.multinomial}(\operatorname{univ},\beta):\operatorname{MvPolynomial} n O\right)
\cdot
\left(\prod_{j:n} a_j^{\beta_j}\right)
\cdot
C\!\left(
\operatorname{coeff}_\alpha\!\left(\prod_{j:n} b_j^{\beta_j}\right)
\right).
$$

The coefficient on the left is taken in the outer polynomial ring with coefficients `MvPolynomial n O`, so the result is a polynomial in `MvPolynomial n O`. The final `C` on the right maps the coefficient in `O` into `MvPolynomial n O`.

Proof: rewrite the power using D3, then use that coefficient extraction is additive over finite sums. For each fixed `β`, use `coeff_C_mul` to pull out the outer constant factor and `coeff_map` to identify the coefficient of the mapped factor with the constant embedding of the coefficient of the original factor.

---

## D5. `Formalism.UG.P.prod_X_pow_fun`

Let `β : n → ℕ`. The parameter `β` is explicit. The theorem states:

$$
\left(\prod_{j:n} X_j^{\beta_j} : \operatorname{MvPolynomial} n O\right)
=
\operatorname{monomial}\!\left(\operatorname{Finsupp.equivFunOnFinite.symm}(\beta)\right)(1).
$$

Here `Finsupp.equivFunOnFinite.symm β` is the finitely supported exponent vector corresponding to the function `β`, possible because `n` is finite.

Proof: rewrite `monomial` using `monomial_eq`, simplify the coefficient `1`, use `Finsupp.prod_fintype` to convert the product over the support into a product over all of `n`, and then the two products agree by definition.

---

## D6. `Formalism.UG.P.weyl_gen_eq`

Let `α : n →₀ ℕ`, `K : ℕ`, and suppose `α.degree = K`. All three parameters are explicit. The theorem states the equality

$$
\operatorname{monomial}_\alpha((\alpha.\operatorname{multinomial}:O))
=
\operatorname{coeff}_\alpha
\left(
\left(
\sum_{j:n} C(X_j)\cdot \operatorname{map}_C(X_j)
\right)^K
\right),
$$

where the sum is taken in `MvPolynomial n (MvPolynomial n O)`, and the coefficient on the right is a polynomial in `MvPolynomial n O`. On the left, `α.multinomial` is the multinomial coefficient of the finitely supported exponent vector `α`, cast into `O`.

Proof: apply D4 with `a_j = X_j` and `b_j = X_j`. The resulting sum is over `β ∈ piAntidiag(univ,K)`. Use `Finset.sum_eq_single` with the function underlying `α`: the hypothesis `α.degree = K` shows that this function belongs to `piAntidiag(univ,K)`. For `β = α`, D5 rewrites the product of `X_j^{α_j}` as the monomial at `α`, and `coeff_monomial` with the equality condition gives coefficient `1`. The multinomial coefficient `Nat.multinomial univ α` is identified with `α.multinomial` using `Finsupp.multinomial_of_support_subset`, and `C_mul_monomial` converts the constant multinomial factor into the coefficient of the monomial. For `β ≠ α`, D5 and `coeff_monomial` show that the coefficient of `α` in the product is zero, so the summand vanishes. The remaining “not in the set” case of `sum_eq_single` is impossible by the degree hypothesis.

---

## D7. `Formalism.UG.P.map_polyAct_pow`

Let `g : GL n O` and `K : ℕ`. Both parameters are explicit. Put

$$
M = ((g^{-1} : GL n O) : \operatorname{Matrix} n n O).
$$

The theorem states the following equality in `MvPolynomial n (MvPolynomial n O)`:

$$
\operatorname{map}_{(\operatorname{polyAct} O n g)}
\left(
\left(
\sum_{j:n} C(X_j)\cdot \operatorname{map}_C(X_j)
\right)^K
\right)
=
\left(
\sum_{i:n} C(X_i)\cdot
\operatorname{map}_C\!\left(
\sum_{j:n} C(M_{j i})\, X_j
\right)
\right)^K.
$$

Here `map_{polyAct O n g}` means coefficient extension by the underlying ring hom of the algebra homomorphism `polyAct O n g`; it leaves the outer variables unchanged. The entries in the inner sum are `M_{j i}`, i.e. the `(j,i)`-entry of the inverse matrix of `g`.

Proof: first use `map_pow`, so it suffices to prove the equality of the base sums before taking the `K`-th power. Apply `map` to the finite sum and product, use `map_C` and `map_X`, and unfold `polyAct`, `linSubst`, and `aeval_X`. This replaces `polyAct O n g (X_j)` by the linear form with coefficients from the inverse matrix. After distributing sums and products, use commutativity of finite sums (`Finset.sum_comm`) and ring commutativity to match the two double sums; the right-hand side has the entries indexed as `M_{j i}`. Finally raise the resulting equality to the `K`-th power.

---

## D8. `Formalism.UG.P.polyAct_weyl_gen`

Let `g : GL n O`, `K : ℕ`, `α : n →₀ ℕ`, and suppose `α.degree = K`. All four parameters are explicit. The theorem states:

$$
\operatorname{polyAct} O n g
\left(
\operatorname{monomial}_\alpha((\alpha.\operatorname{multinomial}:O))
\right)
\in
\operatorname{weylSub} O n K .
$$

Proof: by D6, the monomial on the left equals the coefficient of `α` in

$$
\left(\sum_{j:n} C(X_j)\cdot \operatorname{map}_C(X_j)\right)^K .
$$

Using `coeff_map`, `polyAct` applied to this coefficient is the coefficient of `α` after applying the coefficient map induced by `polyAct O n g` to the whole power. Rewrite this using D7. Then apply D4 to the resulting sum to expand its `α`-coefficient as a sum over `β ∈ piAntidiag(univ,K)`.

For each `β`, let

$$
\delta=\operatorname{Finsupp.equivFunOnFinite.symm}(\beta)
$$

be the corresponding exponent vector. Since `β ∈ piAntidiag(univ,K)`, the degree of `δ` is `K`. Also `Nat.multinomial univ β = δ.multinomial`. Let

$$
c=\operatorname{coeff}_\alpha\!\left(\prod_{i:n} b_i^{\beta_i}\right)\in O,
$$

where `b_i` is the inner linear form appearing in D7. The `β`-summand has the form

$$
(\delta.\operatorname{multinomial}:\operatorname{MvPolynomial} n O)
\cdot \operatorname{monomial}_\delta(1)\cdot C(c).
$$

Using `smul_eq_C_mul`, `map_natCast`, and `C_mul_monomial`, this is rewritten as

$$
c\bullet \operatorname{monomial}_\delta((\delta.\operatorname{multinomial}:O)).
$$

Because `δ.degree = K`, the monomial `monomial δ (δ.multinomial : O)` is one of the spanning generators of `weylSub O n K`. Hence each summand lies in `weylSub O n K`, and the whole sum does too.

---

## D9. `Formalism.UG.P.weyl_module_stable`

This theorem asserts the closed proposition `Formalism.UG.WeylStable`. Explicitly, it says:

For every commutative ring `O`, every finite type `n` with decidable equality, every `k : ℕ`, every `g : GL n O`, and every `P : MvPolynomial n O`,

$$
P \in \operatorname{weylSub} O n k
\quad\Longrightarrow\quad
\operatorname{polyAct} O n g\,P \in \operatorname{weylSub} O n k .
$$

Proof: it suffices to show that `weylSub O n k` is contained in the preimage, under the linear map underlying `polyAct O n g`, of `weylSub O n k`. Since `weylSub O n k` is generated by the span of monomials `monomial α (α.multinomial : O)` with `α.degree = k`, use `Submodule.span_le` and check only these generators. For each such generator, D8 gives that its image under `polyAct O n g` lies in `weylSub O n k`. Therefore the preimage contains the whole submodule, and applying this containment to the hypothesis `P ∈ weylSub O n k` yields the desired conclusion.
