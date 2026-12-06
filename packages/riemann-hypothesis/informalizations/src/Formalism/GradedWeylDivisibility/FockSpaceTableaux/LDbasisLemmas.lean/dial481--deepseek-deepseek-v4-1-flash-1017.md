---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LDbasisLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.ldbasis_sum_single_perm", "Formalism.GradedWeylDivisibility.ldbasis_initMinor_rowHom", "Formalism.GradedWeylDivisibility.ldbasis_bidet_rowHom", "Formalism.GradedWeylDivisibility.ldbasis_rowWt_bidetExp"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0b9de91431ef851f7f187e49f28046d6a8db5d3992125177b4f9779f7081cce5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 4, "wrong": 1}
---

# Setting

The module is in the namespace `Formalism.GradedWeylDivisibility`. It opens the `MvPolynomial` namespace and the scoped notation for `MonomialOrder`. There are no section-wide variables or assumptions; all parameters and hypotheses are local to the individual theorems. The module contains no definitions, structures, classes, or instances, only the five theorems below. All type parameters written as universe-polymorphic types are not restricted to `Type 0`.

Notation used below: `Fin k` is the finite set of natural numbers less than `k`. For an index set `A`, `Pi.single a 1` is the function `A → ℕ` which is `1` at `a` and `0` elsewhere. `MvPolynomial σ R` is the multivariate polynomial ring with variables indexed by `σ` and coefficients in the commutative ring `R`.

## D1. `Formalism.GradedWeylDivisibility.ldbasis_linearIndependent`

Let `σ`, `R`, and `ι` be arbitrary types, with `R` a commutative ring. Let `o` be a monomial order on `σ`, and let `v : ι → MvPolynomial σ R` be a family of polynomials. Assume:

1. the map sending `i` to the leading exponent `o.degree (v i)` is injective;
2. for every `i`, the leading coefficient of `v i` with respect to `o` is `1`.

Then the family `v` is linearly independent over `R`.

In the declaration, `σ`, `R`, and `ι` are implicit type parameters, the commutative-ring instance for `R` is implicit, and `o`, `v`, the injectivity hypothesis, and the leading-coefficient hypothesis are explicit arguments.

Proof: the proof uses the standard finite-relation criterion for linear independence, `linearIndependent_iff'`. Suppose a finite linear combination of the `v i` is zero, and suppose some coefficient `g i` is nonzero. The proof considers the finite nonempty set of indices with nonzero coefficient and chooses an index `j` maximizing `o.toSyn (o.degree (v j))` among them, using `Finset.exists_max_image`. It then applies the coefficient functional at the exponent `o.degree (v j)` to the zero relation. After expanding the coefficient of a sum and isolating the `j`-term with `Finset.sum_eq_single`, all terms with index `k ≠ j` vanish: if `g k = 0` they vanish immediately; otherwise maximality gives `o.toSyn (o.degree (v k)) ≤ o.toSyn (o.degree (v j))`, and injectivity of the degree map plus `k ≠ j` makes the inequality strict, so `o.coeff_eq_zero_of_lt` gives zero coefficient. The remaining `j`-term is `g j` times the coefficient of `v j` at its own leading exponent, which is `1` by the leading-coefficient hypothesis. Hence `g j = 0`, contradicting the choice of `j`.

## D2. `Formalism.GradedWeylDivisibility.ldbasis_sum_single_perm`

Let `r` and `s` be natural numbers, let `I : Fin s → Fin r`, and let `σ` be a permutation of `Fin s`. Then, as functions `Fin r → ℕ`,

$$
\sum_{q \in \mathrm{Fin}\,s} \mathrm{Pi.single}(I(\sigma q),1)
=
\sum_{p \in \mathrm{Fin}\,s} \mathrm{Pi.single}(I(p),1).
$$

In other words, summing the standard basis vectors indexed by `I` over the permuted index `σ q` gives the same result as summing over all `p`.

In the declaration, `r` and `s` are implicit natural-number parameters, while `I` and `σ` are explicit.

Proof: the proof is exactly the finite-sum reindexing identity `Equiv.sum_comp`. Since `σ` is a bijection of `Fin s`, summing a function of `σ q` over all `q` is the same as summing that function of `p` over all `p`. Here the summed function is `p ↦ Pi.single (I p) 1`.

## D3. `Formalism.GradedWeylDivisibility.ldbasis_initMinor_rowHom`

Let `R` be a commutative ring, let `r`, `n`, and `s` be natural numbers, let `I : Fin s → Fin r`, and let `hs : s ≤ n`. Consider the polynomial `initMinor R I hs`, using the reference definition of `initMinor`. Then this polynomial is weighted homogeneous with respect to the row-weight map `rowW r n`, with weight

$$
\mu = \sum_{p \in \mathrm{Fin}\,s} \mathrm{Pi.single}(I(p),1)
$$

in the additive monoid of functions `Fin r → ℕ`.

In the declaration, `R` is an explicit type parameter, the commutative-ring instance for `R` is implicit, `r`, `n`, and `s` are implicit natural-number parameters, and `I` and `hs` are explicit.

Proof: the proof unfolds `initMinor` and expands the determinant using `Matrix.det_apply` as a sum over permutations `σ` of `Fin s`. For a fixed permutation `σ`, the corresponding determinant term is the sign of `σ` times the product

$$
\prod_{i \in \mathrm{Fin}\,s} X_{(I(\sigma i),\, i)}
$$

where the second index `i` is coerced from `Fin s` into `Fin n` using `hs`. The proof first shows that this product is weighted homogeneous with weight the sum of the row-basis vectors indexed by `I(σ i)`. It rewrites this sum using D2, `ldbasis_sum_single_perm`, to the sum over `p` of `Pi.single (I p) 1`. Each individual variable `X` is weighted homogeneous of row-weight equal to its row basis vector, using `isWeightedHomogeneous_X`, and the product of weighted homogeneous polynomials is weighted homogeneous with the sum of their weights, using `IsWeightedHomogeneous.prod`. Finally, multiplying by the sign of the permutation does not change the support of the polynomial, so the sign-scaled product is still weighted homogeneous with the same weight. The determinant is the sum of these terms, and `IsWeightedHomogeneous.sum` gives the result.

## D4. `Formalism.GradedWeylDivisibility.ldbasis_bidet_rowHom`

Let `R` be a commutative ring, let `r`, `n`, and `K` be natural numbers, let `sz : Fin K → ℕ`, let `hsz : ∀ k, sz k ≤ n`, and let

$$
I : \prod_{k \in \mathrm{Fin}\,K} \mathrm{Fin}(sz k) \to \mathrm{Fin}\,r
$$

be given as a family of maps `I k : Fin (sz k) → Fin r`. Consider the bideterminant polynomial `bideterminant R sz hsz I`, using the reference definition. Then it is weighted homogeneous with respect to the row-weight map `rowW r n`, with weight

$$
\sum_{k \in \mathrm{Fin}\,K}\ \sum_{p \in \mathrm{Fin}(sz k)}
\mathrm{Pi.single}(I(k,p),1)
$$

in the additive monoid of functions `Fin r → ℕ`.

In the declaration, `R` is an explicit type parameter, the commutative-ring instance for `R` is implicit, `r`, `n`, and `K` are implicit natural-number parameters, and `sz`, `hsz`, and `I` are explicit.

Proof: the proof unfolds `bideterminant` as the product over `k` of `initMinor R (I k) (hsz k)`. By D3, each factor `initMinor R (I k) (hsz k)` is weighted homogeneous with weight

$$
\sum_{p \in \mathrm{Fin}(sz k)} \mathrm{Pi.single}(I(k,p),1).
$$

The product of weighted homogeneous polynomials is weighted homogeneous with the sum of the weights, by `IsWeightedHomogeneous.prod`. Summing these weights over all `k` gives the stated weight.

## D5. `Formalism.GradedWeylDivisibility.ldbasis_rowWt_bidetExp`

Let `r`, `n`, and `K` be natural numbers, let `sz : Fin K → ℕ`, let `hsz : ∀ k, sz k ≤ n`, and let `I k : Fin (sz k) → Fin r` for each `k`. Consider the exponent vector `bidetExp sz hsz I`, using the reference definition. Then its row-weight function `rowWt (bidetExp sz hsz I)` is the function `Fin r → ℕ` given by

$$
a \mapsto
\sum_{k \in \mathrm{Fin}\,K}\ \sum_{p \in \mathrm{Fin}(sz k)}
\mathrm{Pi.single}(I(k,p),1)(a),
$$

equivalently,

$$
\mathrm{rowWt}(\mathrm{bidetExp}\, sz\, hsz\, I)
=
\sum_{k \in \mathrm{Fin}\,K}\ \sum_{p \in \mathrm{Fin}(sz k)}
\mathrm{Pi.single}(I(k,p),1).
$$

In the declaration, `r`, `n`, and `K` are implicit natural-number parameters, while `sz`, `hsz`, and `I` are explicit. No commutative-ring parameter is involved.

Proof: the proof begins with function extensionality, fixing a row index `a`. It unfolds `rowWt`, `rowDeg`, and `bidetExp`, so the left-hand side becomes a sum over columns `s` of sums over `k` and `p` of indicators of whether the pair `(a,s)` equals the pair `(I k p, castLE (hsz k) p)`. The proof uses `Finsupp.finset_sum_apply`, `Finset.sum_apply`, `Finsupp.single_apply`, and `Pi.single_apply` to convert the finite-support sums and single-function values into these indicators. It then swaps the sums using `Finset.sum_comm`, first moving the sum over columns past the sum over `k`, and then past the sum over `p`. For each fixed pair `(k,p)`, the proof splits into two cases: if `I k p = a`, then summing the column indicator over `s` gives `1`, and the corresponding right-hand side `Pi.single (I k p) 1` evaluated at `a` is also `1`; if `I k p ≠ a`, both sides are `0`. The product equality is handled using `Prod.ext_iff`. Summing over all `k` and `p` yields the claimed equality of functions.
