---
module: "src/Formalism/Statement.lean"
declarations: ["Formalism.LamF", "Formalism.gammaF", "Formalism.fact_prime_seven", "Formalism.quadraticCharFour", "Formalism.quadraticCharThree", "Formalism.quadraticCharacterMod7"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b24812d63b3f1c56f7aa9d26e57fc585af55b9ac79f644065766aa50adc2d7ff", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 4, "verified": 6, "wrong": 1}
---

# Setting

The module is contained in the namespace `Formalism` and in a `noncomputable` section. It opens `Complex`, `MeasureTheory`, `Set`, `Filter`, and `Topology`. Only inside the definition `Formalism.LamF` is `ArithmeticFunction` opened locally, so that `Λ` there denotes the von Mangoldt function.

There are no ambient section variables. Throughout, `N : ℕ`, `χ : DirichletCharacter ℂ N` is a complex-valued Dirichlet character modulo `N`, `n : ℕ`, `x : ℝ`, `σ, σ₀, ε, C : ℝ`, and `s : ℂ`. The assumption `[NeZero N]` means `N ≠ 0`. The types `ℕ`, `ℝ`, `ℂ`, and `DirichletCharacter ℂ N` are data types in `Type`; the propositions below are in `Prop`. The notation `DirichletCharacter.LFunction χ` denotes the complex L-function of `χ`, and `riemannZeta` denotes the Riemann zeta function. The definitions are noncomputable.

## D1. `Formalism.LamF`

`Formalism.LamF` is a definition with implicit parameter `N : ℕ`, explicit parameter `χ : DirichletCharacter ℂ N`, and explicit parameter `n : ℕ`. There is no `[NeZero N]` assumption. It returns a real number and is defined by

$$
\operatorname{LamF}(\chi,n)=\Lambda(n)\,(1+\operatorname{Re}(\chi(n))),
$$

where `Λ` is the von Mangoldt function from `ArithmeticFunction` and `χ(n)` is the complex value of the Dirichlet character at `n`.

## D2. `Formalism.S`

`Formalism.S` is a definition with implicit parameter `N : ℕ`, explicit parameter `χ : DirichletCharacter ℂ N`, and explicit parameter `x : ℝ`. There is no `[NeZero N]` assumption. It returns a real number and is defined by the finite sum

$$
S(\chi,x)=\sum_{n\in \operatorname{Icc}(1,\lfloor x\rfloor_{\mathbb N})}
\operatorname{LamF}(\chi,n)\left(\frac{x}{n}-1\right),
$$

where $\lfloor x\rfloor_{\mathbb N}$ is the natural-number floor of `x`, and `Icc(1,⌊x⌋₊)` is the set of natural numbers from `1` to that floor inclusive. If the floor is less than `1`, the sum is empty. Division by `n` is real division after coercing `n` to `ℝ`.

## D3. `Formalism.gammaF`

`Formalism.gammaF` is a definition with implicit parameter `N : ℕ`, an implicit instance assumption `[NeZero N]`, and explicit parameter `χ : DirichletCharacter ℂ N`. It returns a real number and is defined by

$$
\gamma_F(\chi)
=
\gamma
+
\operatorname{Re}\!\left(
\frac{L'_{\chi}(1)}{L_{\chi}(1)}
\right),
$$

where $\gamma$ is `Real.eulerMascheroniConstant`, $L_{\chi}$ is `DirichletCharacter.LFunction χ`, and the derivative is the complex derivative at the complex number `1`. The quotient is a complex number, and its real part is taken before adding $\gamma$.

## D4. `Formalism.G`

`Formalism.G` is a definition with implicit parameter `N : ℕ`, an implicit instance assumption `[NeZero N]`, explicit parameter `χ : DirichletCharacter ℂ N`, and explicit parameter `x : ℝ`. It returns a real number and is defined by

$$
G(\chi,x)=S(\chi,x)-x\log x+(1+\gamma_F(\chi))x,
$$

where $\log$ is `Real.log`. No positivity assumption on `x` is included.

## D5. `Formalism.fact_prime_seven`

`Formalism.fact_prime_seven` is an instance of the proposition

$$
\operatorname{Fact}(\operatorname{Nat.Prime}(7)).
$$

It has no parameters. Its proof is by numerical normalization (`norm_num`), which directly verifies that `7` is prime. It uses no earlier declarations from this module.

## D6. `Formalism.quadraticCharFour`

`Formalism.quadraticCharFour` is a definition with no parameters. It has type `DirichletCharacter ℂ 4`. It is defined as the result of applying the `ringHomComp` operation to `ZMod.χ₄` and the canonical ring homomorphism from `ℤ` to `ℂ`, namely `Int.castRingHom ℂ`. Thus it is the complex-valued Dirichlet character modulo `4` obtained by composing the character `ZMod.χ₄` with integer cast into `ℂ`.

## D7. `Formalism.quadraticCharThree`

`Formalism.quadraticCharThree` is a definition with no parameters. It has type `DirichletCharacter ℂ 3`. It is defined as the result of applying `ringHomComp` to `quadraticChar (ZMod 3)` and `Int.castRingHom ℂ`. Thus it is the complex-valued Dirichlet character modulo `3` obtained by composing the quadratic character of the finite field `ZMod 3` with the canonical ring homomorphism from `ℤ` to `ℂ`.

## D8. `Formalism.quadraticCharacterMod7`

`Formalism.quadraticCharacterMod7` is a definition with no parameters. It has type `DirichletCharacter ℂ 7`. It is defined as the result of applying `ringHomComp` to `quadraticChar (ZMod 7)` and `Int.castRingHom ℂ`. Thus it is the complex-valued Dirichlet character modulo `7` obtained by composing the quadratic character of the finite field `ZMod 7` with the canonical ring homomorphism from `ℤ` to `ℂ`.

## D9. `Formalism.LandauStep`

`Formalism.LandauStep` is a definition of a proposition, with no top-level parameters. It is the proposition stating the following.

For every natural number `N` with `N ≠ 0`, for every complex-valued Dirichlet character `χ` modulo `N`, if `χ` is not the trivial character and if

$$
\operatorname{Im}(\chi(n))=0
$$

for every natural number `n`, then for every real number `σ₀`, if

$$
0<\sigma_0<1,
$$

and if

$$
L_\chi(\sigma)\neq 0
$$

for every real number `σ` with `σ₀ < σ < 1` (where `σ` is regarded as a complex number in the L-function), and if there exists a real number `C` such that

$$
-Cx^{\sigma_0}\le G(\chi,x)
$$

for every real `x` with `1 ≤ x`, then for every complex number `s`, if

$$
\sigma_0<\operatorname{Re}(s),
$$

then both

$$
\zeta(s)\neq 0
\quad\text{and}\quad
L_\chi(s)\neq 0.
$$

Here `ζ` is `riemannZeta`. This declaration is only the definition of the proposition; no proof is supplied.

## D10. `Formalism.LandauStepEps`

`Formalism.LandauStepEps` is a definition of a proposition, with no top-level parameters. It is the proposition stating the following.

For every natural number `N` with `N ≠ 0`, for every complex-valued Dirichlet character `χ` modulo `N`, if `χ` is not the trivial character and if

$$
\operatorname{Im}(\chi(n))=0
$$

for every natural number `n`, then for every real number `σ₀`, if

$$
0\le \sigma_0<1,
$$

and if

$$
L_\chi(\sigma)\neq 0
$$

for every real number `σ` with `σ₀ < σ < 1` (again regarding `σ` as a complex number), and if for every real `ε` with `0 < ε` there exists a real number `C` such that

$$
-Cx^{\sigma_0+\varepsilon}\le G(\chi,x)
$$

for every real `x` with `1 ≤ x`, then for every complex number `s`, if

$$
\sigma_0<\operatorname{Re}(s),
$$

then both

$$
\zeta(s)\neq 0
\quad\text{and}\quad
L_\chi(s)\neq 0.
$$

This declaration is only the definition of the proposition; no proof is supplied.

## D11. `Formalism.RHofG`

`Formalism.RHofG` is a definition with implicit parameter `N : ℕ`, implicit instance assumption `[NeZero N]`, and explicit parameter `χ : DirichletCharacter ℂ N`. It returns a proposition. For a fixed `χ`, `RHofG(χ)` is the implication

if for every real `ε > 0` there exists a real number `C` such that

$$
-Cx^{1/2+\varepsilon}\le G(\chi,x)
$$

for every real `x` with `1 ≤ x`, then

$$
\operatorname{RiemannHypothesis}
$$

holds and, for every complex number `s` with

$$
\frac12<\operatorname{Re}(s),
$$

one has

$$
L_\chi(s)\neq 0.
$$

Here `RiemannHypothesis` is the Riemann hypothesis proposition from the ambient library. This declaration is only the definition of the proposition; no proof is supplied.
