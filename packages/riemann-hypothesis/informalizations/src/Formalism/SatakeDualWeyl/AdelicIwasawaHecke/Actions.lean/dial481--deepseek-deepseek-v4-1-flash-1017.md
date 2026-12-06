---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Actions.lean"
declarations: ["Formalism.UG.P.standard_action_mul_holds", "Formalism.UG.P.tensor_action_mul_holds", "Formalism.UG.P.linSubst_comp", "Formalism.UG.P.linSubst_one", "Formalism.UG.P.polynomial_action_mul_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "78352ad6f609fffe868844c052525d7af343decc4b1ca753971de8c0d1dbe2e5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 5, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.UG.P` and opens `Matrix` and `MvPolynomial`. It declares no ambient variables, no notation, no definitions, no structures, no classes, and no instances. All five declarations are theorems. None is marked noncomputable.

The theorem-level statements D1, D2, and D5 have no explicit parameters; each concludes one of the propositions listed in the reference material. The theorems D3 and D4 have explicit parameters `O` and `n`, both ordinary types in `Type` (universe 0). In D3 the matrices `M` and `N` are also explicit. The commutative-ring assumption on `O`, the finite-type assumption on `n`, and the decidable-equality assumption on `n` are implicit. All types appearing in these declarations are ordinary types in `Type`.

## D1. `Formalism.UG.P.standard_action_mul_holds`

This theorem has no hypotheses. Its conclusion is exactly the proposition `Formalism.UG.StdActMul` from the reference material.

The proof introduces the data quantified in that proposition: a commutative ring `O`, a finite type `n` with decidable equality, and two elements `g` and `h` of the general linear group of `n` over `O`. It proves the two required conjuncts in order.

For the first conjunct, it unfolds the standard action, rewrites the underlying matrix of the product of the two group elements, and applies the fact that multiplication by a product matrix is the composition of the two multiplication-by-matrix linear maps.

For the second conjunct, it unfolds the standard action, rewrites the underlying matrix of the identity group element, and applies the fact that multiplication by the identity matrix is the identity linear map. No earlier theorem from this module is used.

## D2. `Formalism.UG.P.tensor_action_mul_holds`

This theorem has no hypotheses. Its conclusion is exactly the proposition `Formalism.UG.TensActMul` from the reference material.

The proof introduces a commutative ring `O`, a finite type `n` with decidable equality, a natural number `k`, and elements `g` and `h` of the general linear group of `n` over `O`. It proves the two required conjuncts.

For the first conjunct, it unfolds the tensor action and uses the reverse direction of the compatibility of tensor-power mapping with composition. It then reduces, by congruence and function extensionality over the index set with `k` elements, to the pointwise equality of the standard actions for `g` and `h`. That pointwise equality is the first conjunct of D1, `Formalism.UG.P.standard_action_mul_holds`.

For the second conjunct, it unfolds the tensor action and uses the second conjunct of D1 with both group elements equal to the identity, so that every standard-action factor is the identity linear map. It then applies the fact that mapping the identity on every tensor factor gives the identity map on the tensor power. Thus D2 uses D1 twice.

## D3. `Formalism.UG.P.linSubst_comp`

Let `O` be an ordinary type in `Type` equipped with a commutative ring structure, let `n` be an ordinary type in `Type` equipped with a finite-type structure and decidable equality, and let `M` and `N` be matrices indexed by `n` with entries in `O`. The parameters `O`, `n`, `M`, and `N` are explicit; the three typeclass assumptions are implicit.

Write $L_{O,n}(A)$ for `Formalism.UG.linSubst O n A`. The theorem states the equality of algebra endomorphisms of the polynomial algebra in the variables indexed by `n`:

$$
L_{O,n}(M)\circ L_{O,n}(N)=L_{O,n}(N M).
$$

Here composition is algebra-homomorphism composition, so $L_{O,n}(N)$ is applied first and $L_{O,n}(M)$ second. The matrix product on the right is $N M$, not $M N$.

The proof uses algebra-homomorphism extensionality, so it suffices to check the equality on each polynomial variable $X_i$. By definition, $L_{O,n}(A)$ sends $X_i$ to

$$
\sum_j C(A_{i j})X_j,
$$

where $C$ denotes the constant polynomial. Therefore the left-hand side sends $X_i$ first to $\sum_j C(N_{i j})X_j$, and then to

$$
\sum_j C(N_{i j})\left(\sum_k C(M_{j k})X_k\right)
=
\sum_j\sum_k C(N_{i j}M_{j k})X_k .
$$

The right-hand side sends $X_i$ to

$$
\sum_k C((N M)_{i k})X_k
=
\sum_k C\!\left(\sum_j N_{i j}M_{j k}\right)X_k .
$$

The proof expands both sides using the definition of `Formalism.UG.linSubst`, the evaluation of an algebra homomorphism on variables, compatibility with sums and products, evaluation on constants, and the matrix-product formula. It then rewrites with distributivity of finite sums, associativity, multiplication of constant polynomials, interchanges the two finite sums, and finishes by pulling out the remaining scalar factor. No earlier theorem from this module is used.

## D4. `Formalism.UG.P.linSubst_one`

Let `O` be an ordinary type in `Type` with a commutative ring structure, and let `n` be an ordinary type in `Type` with a finite-type structure and decidable equality. The parameters `O` and `n` are explicit; the three typeclass assumptions are implicit.

With $L_{O,n}(A)$ again denoting `Formalism.UG.linSubst O n A`, and with $I_n$ the identity matrix indexed by `n`, the theorem states

$$
L_{O,n}(I_n)=\operatorname{id}_{O[X_i]_{i\in n}}.
$$

The proof applies algebra-homomorphism extensionality, reducing the claim to each variable $X_i$. By definition, $L_{O,n}(I_n)$ sends $X_i$ to

$$
\sum_j C((I_n)_{i j})X_j .
$$

The identity-matrix entries are $1$ when $j=i$ and $0$ otherwise, so all summands except the $i$-th vanish, and the remaining summand is $X_i$. Hence the algebra homomorphism is the identity. No earlier theorem from this module is used.

## D5. `Formalism.UG.P.polynomial_action_mul_holds`

This theorem has no hypotheses. Its conclusion is exactly the proposition `Formalism.UG.PolyActMul` from the reference material.

The proof introduces a commutative ring `O`, a finite type `n` with decidable equality, and elements `g` and `h` of the general linear group of `n` over `O`. It proves the two required conjuncts.

For the first conjunct, it unfolds the polynomial action. The left-hand side is substitution by the inverse of the product $g h$, while the right-hand side is the composition of substitution by $g^{-1}$ and substitution by $h^{-1}$. The proof applies D3, `Formalism.UG.P.linSubst_comp`, with $M=g^{-1}$ and $N=h^{-1}$, rewriting the composition as substitution by $h^{-1}g^{-1}$. It then uses the identity $(g h)^{-1}=h^{-1}g^{-1}$ for group elements, together with compatibility with the underlying matrix of a product, so both sides agree.

For the second conjunct, it unfolds the polynomial action, rewrites the inverse of the identity group element as the identity and its underlying matrix as the identity matrix, and then applies D4, `Formalism.UG.P.linSubst_one`, to conclude that the resulting algebra homomorphism is the identity. Thus D5 uses D3 for the first conjunct and D4 for the second.
