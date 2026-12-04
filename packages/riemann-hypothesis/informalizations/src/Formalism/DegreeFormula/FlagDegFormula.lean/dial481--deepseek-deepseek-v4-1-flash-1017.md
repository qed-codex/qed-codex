---
module: "src/Formalism/DegreeFormula/FlagDegFormula.lean"
declarations: ["Formalism.DegreeFormula.dimFl", "Formalism.DegreeFormula.linRoot", "Formalism.DegreeFormula.weylProd"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2a06ceaed0c968f53e8ef4bd0a3573815c3baaa35875ac4268d138cd68261d11", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 10, "verified": 3, "wrong": 0}
---

# Setting

The module is in a noncomputable section and works in the namespace `Formalism.DegreeFormula`. It opens `MvPolynomial`, so `C`, `X`, `rename`, `coeff`, `esymm`, and `IsHomogeneous` refer to the corresponding multivariate-polynomial operations.

All type parameters appearing in the declarations are types in Lean’s `Type` (the zero universe), not arbitrary universe-polymorphic types. Throughout, `ι` and `κ` denote such types, `Fin N` is the type of natural numbers less than `N`, and polynomials have real coefficients. For a finite index type `ι`, polynomials in `MvPolynomial (ι × Fin N) ℝ` are polynomials over `ℝ` whose variables are indexed by pairs `(τ,i)` with `τ : ι` and `i : Fin N`. I write `X_{(τ,i)}` for the variable indexed by `(τ,i)`, and `C(r)` for the constant polynomial with value `r`.

The assumptions `Fintype ι`, `DecidableEq ι`, and their analogues for `κ` are instance arguments. The sign of a permutation is its integer sign, cast to `ℝ` when used in real formulas. Natural subtraction is truncated subtraction, and natural division is division in `ℕ`.

## D1. `Formalism.DegreeFormula.dimFl`

Defines a natural number. Explicit parameters: a type `ι : Type` and a natural number `N : ℕ`. Implicit assumption: `Fintype ι`. The value is

$$
\operatorname{card}(\iota)\cdot \frac{N(N-1)}2,
$$

where the subtraction and division are those of `ℕ`.

## D2. `Formalism.DegreeFormula.permExp`

Defines a finitely supported exponent vector. Implicit parameters: a type `ι : Type` and a natural number `N : ℕ`; implicit assumption: `Fintype ι`. Explicit parameter: a function

$$
\sigma : \iota \to \operatorname{Equiv.Perm}(\operatorname{Fin} N),
$$

assigning to each `τ : ι` a permutation of `Fin N`.

The result is the finitely supported function

$$
\iota\times \operatorname{Fin}N \to \mathbb{N}
$$

which sends `(τ,i)` to

$$
N-1-\bigl(\sigma(\tau)(i)\bigr),
$$

where the value of the permutation is regarded as a natural number. Since the domain is finite, this function is automatically finitely supported; the definition uses the canonical equivalence between functions on a finite type and finitely supported functions.

## D3. `Formalism.DegreeFormula.degFl`

Defines a real number from a finite type, a natural number, and a polynomial. Explicit parameters: a type `ι : Type`, a natural number `N : ℕ`, and a polynomial

$$
P : \operatorname{MvPolynomial}(\iota\times \operatorname{Fin}N)\,\mathbb{R}.
$$

Implicit assumptions: `Fintype ι` and `DecidableEq ι`.

Let $d=\operatorname{dimFl}(\iota,N)$. Then

$$
\operatorname{degFl}(\iota,N,P)
=
(-1)^d
\sum_{\sigma : \iota \to \operatorname{Perm}(\operatorname{Fin}N)}
\left(\prod_{\tau : \iota} \operatorname{sign}(\sigma(\tau))\right)
\cdot \operatorname{coeff}\bigl(P,\operatorname{permExp}(\sigma)\bigr).
$$

Here each permutation sign is regarded as a real number, and $\operatorname{coeff}(P,\operatorname{permExp}(\sigma))$ is the real coefficient of the monomial whose exponent vector is `permExp σ`. The sum is finite because `ι` and `Fin N` are finite.

## D4. `Formalism.DegreeFormula.linRoot`

Defines a polynomial. Implicit parameters: a type `ι : Type` and a natural number `N : ℕ`; implicit assumption: `Fintype ι`. Explicit parameter:

$$
\lambda : \iota \to \operatorname{Fin}N \to \mathbb{R}.
$$

The result is the polynomial

$$
-\sum_{(τ,i) : \iota\times \operatorname{Fin}N}
C(\lambda(τ,i))\, X_{(τ,i)}.
$$

Equivalently, it is the linear form

$$
-\sum_{τ : \iota}\sum_{i : \operatorname{Fin}N}
\lambda(τ,i) X_{(τ,i)}.
$$

No `DecidableEq ι` assumption is required.

## D5. `Formalism.DegreeFormula.flagDeg`

Defines a real number. Explicit parameters: a type `ι : Type`, a natural number `N : ℕ`, and a function

$$
\lambda : \iota \to \operatorname{Fin}N \to \mathbb{R}.
$$

Implicit assumptions: `Fintype ι` and `DecidableEq ι`.

It is defined by

$$
\operatorname{flagDeg}(\iota,N,\lambda)
=
\operatorname{degFl}\bigl(\iota,N,(\operatorname{linRoot}\lambda)^{\operatorname{dimFl}(\iota,N)}\bigr).
$$

The exponent is the natural number `dimFl ι N`.

## D6. `Formalism.DegreeFormula.weylProd`

Defines a real number. Implicit parameters: a type `ι : Type` and a natural number `N : ℕ`; implicit assumption: `Fintype ι`. Explicit parameter:

$$
\lambda : \iota \to \operatorname{Fin}N \to \mathbb{R}.
$$

The value is the finite product over `τ : ι`, `i : Fin N`, and `k : Fin N` of the factor

$$
\begin{cases}
\dfrac{\lambda(τ,i)-\lambda(τ,k)}{(k:\mathbb{R})-(i:\mathbb{R})}, & \text{if } i<k,\\[1ex]
1, & \text{otherwise}.
\end{cases}
$$

The product is taken first over `τ`, then over `i`, then over `k`.

## D7. `Formalism.DegreeFormula.FlagDegFormula`

Defines a proposition, with no explicit parameters. It states that for every type `ι : Type` with `Fintype ι` and `DecidableEq ι`, every natural number `N`, and every function

$$
\lambda : \iota \to \operatorname{Fin}N \to \mathbb{R},
$$

one has

$$
\operatorname{flagDeg}(\iota,N,\lambda)
=
(\operatorname{dimFl}(\iota,N))! \cdot \operatorname{weylProd}(\lambda),
$$

where the factorial is cast to a real number. This declaration defines the proposition; it does not assert or prove it in this module.

## D8. `Formalism.DegreeFormula.DegFlAnti`

Defines a proposition, with no explicit parameters. It states that for every type `ι : Type` with `Fintype ι` and `DecidableEq ι`, every natural number `N`, every `τ : ι`, every `a b : Fin N`, and every polynomial

$$
P : \operatorname{MvPolynomial}(\iota\times \operatorname{Fin}N)\,\mathbb{R},
$$

if $a\ne b$, then

$$
\operatorname{degFl}\left(\iota,N,\operatorname{rename}(\varphi,P)\right)
=
-\operatorname{degFl}(\iota,N,P),
$$

where $\varphi : \iota\times \operatorname{Fin}N \to \iota\times \operatorname{Fin}N$ is defined by

$$
\varphi(x)=
\begin{cases}
(x_1,\operatorname{swap}(a,b)(x_2)), & \text{if } x_1=τ,\\
x, & \text{otherwise}.
\end{cases}
$$

Thus $\operatorname{rename}(\varphi,P)$ is obtained from `P` by swapping the two variables indexed by `a` and `b` in the block `τ`, and fixing all other variables.

## D9. `Formalism.DegreeFormula.DegFlPowerSum`

Defines a proposition, with no explicit parameters. It states that for every type `ι : Type` with `Fintype ι` and `DecidableEq ι`, every natural number `N`, every `τ : ι`, every natural number `k`, and every polynomial

$$
P : \operatorname{MvPolynomial}(\iota\times \operatorname{Fin}N)\,\mathbb{R},
$$

if $1\le k$, then

$$
\operatorname{degFl}\left(\iota,N,
\left(\sum_{i:\operatorname{Fin}N} X_{(τ,i)}^{\,k}\right)\cdot P
\right)=0.
$$

Here the sum is the power sum of the `k`-th powers of the variables in the block `τ`.

## D10. `Formalism.DegreeFormula.DegFlPoint`

Defines a proposition, with no explicit parameters. It states that for every type `ι : Type` with `Fintype ι` and `DecidableEq ι`, and every natural number `N`,

$$
\operatorname{degFl}\left(\iota,N,
\prod_{x:\iota\times \operatorname{Fin}N}
(-X_x)^{\,N-1-(x_2:\mathbb{N})}
\right)=1.
$$

The product is over all variables indexed by pairs in `ι × Fin N`, and the exponent uses the second coordinate cast to `ℕ`.

## D11. `Formalism.DegreeFormula.DegFlMul`

Defines a proposition, with no explicit parameters. It states that for every type `ι : Type` with `Fintype ι` and `DecidableEq ι`, every type `κ : Type` with `Fintype κ` and `DecidableEq κ`, every natural number `N`, every polynomial

$$
P : \operatorname{MvPolynomial}(\iota\times \operatorname{Fin}N)\,\mathbb{R},
$$

and every polynomial

$$
Q : \operatorname{MvPolynomial}(\kappa\times \operatorname{Fin}N)\,\mathbb{R},
$$

one has

$$
\operatorname{degFl}\left(\iota\oplus\kappa,N,
\operatorname{rename}(f,P)\cdot \operatorname{rename}(g,Q)
\right)
=
\operatorname{degFl}(\iota,N,P)\cdot \operatorname{degFl}(\kappa,N,Q),
$$

where

$$
f(\tau,i)=(\operatorname{inl}\tau,i)
$$

for $(\tau,i):\iota\times \operatorname{Fin}N$, and

$$
g(\upsilon,i)=(\operatorname{inr}\upsilon,i)
$$

for $(\upsilon,i):\kappa\times \operatorname{Fin}N$. Thus the two polynomials are placed into the two disjoint blocks of variables determined by the sum type `ι ⊕ κ`.

## D12. `Formalism.DegreeFormula.DegFlEsymm`

Defines a proposition, with no explicit parameters. It states that for every type `ι : Type` with `Fintype ι` and `DecidableEq ι`, every natural number `N`, every `τ : ι`, every natural number `k`, and every polynomial

$$
P : \operatorname{MvPolynomial}(\iota\times \operatorname{Fin}N)\,\mathbb{R},
$$

if $1\le k$, then

$$
\operatorname{degFl}\left(\iota,N,
\operatorname{rename}(i\mapsto(τ,i),\, \operatorname{esymm}(\operatorname{Fin}N,\mathbb{R},k))\cdot P
\right)=0.
$$

Here $\operatorname{esymm}(\operatorname{Fin}N,\mathbb{R},k)$ is the elementary symmetric polynomial of degree `k` in the `N` variables indexed by `Fin N`, and the renaming sends the variable indexed by `i` to the variable indexed by `(τ,i)`.

## D13. `Formalism.DegreeFormula.DegFlHomog`

Defines a proposition, with no explicit parameters. It states that for every type `ι : Type` with `Fintype ι` and `DecidableEq ι`, every natural number `N`, every natural number `d`, and every polynomial

$$
P : \operatorname{MvPolynomial}(\iota\times \operatorname{Fin}N)\,\mathbb{R},
$$

if `P` is homogeneous of degree `d` and $d\ne \operatorname{dimFl}(\iota,N)$, then

$$
\operatorname{degFl}(\iota,N,P)=0.
$$
