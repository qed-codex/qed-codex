---
module: "src/Formalism/ZetaNonvanishingGeneralWeights.lean"
declarations: ["Formalism.spreadWeightedAverage", "Formalism.ZetaNonvanishingGeneralWeights", "Formalism.ZetaNonvanishingSpreadWeights"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "91db661021ee209c5fc6d88bda3a5f373204eefadbc820f60807819d4d9bd1a3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is contained in `namespace Formalism`. It begins with `open Complex Set` and a `noncomputable section`, so all three declarations are noncomputable in the Lean sense. There are no ambient variables or hypotheses declared once for all declarations; each declaration introduces its own parameters or quantifiers.

All numerical objects are the standard concrete types: natural numbers `ℕ`, real numbers `ℝ`, and complex numbers `ℂ`. Finite index sets are written `Fin m`, the type of natural numbers less than `m`; an element `j : Fin m` has an underlying zero-based natural value, also denoted `j` when coerced to `ℕ`. Function types such as `Fin m → ℝ` and `ℝ → ℝ` are ordinary function types. No universe-polymorphic parameters occur.

In formulas below, `∑_{j : Fin m}` denotes a finite sum over `Fin m`, `|·|` denotes real absolute value, `s.re` denotes the real part of a complex number `s`, and real powers such as `x^{a}` are Lean’s real exponentiation. The declarations use the reference names `Formalism.wavg`, `Formalism.Gz`, and `riemannZeta`.

## D1. `Formalism.spreadWeightedAverage`

For explicit parameters `m : ℕ`, `x : ℝ`, and `f : ℝ → ℝ`, the definition produces a real number
`Formalism.spreadWeightedAverage m x f : ℝ`.

It is defined by specializing `Formalism.wavg` as follows. Let
`xs : Fin m → ℝ` be the function

$$
xs(j)=\frac{x}{1+\frac{(j:\mathbb N)+1}{m}},
$$

where `(j : ℕ)` is the underlying natural number of `j : Fin m`, and let
`ω : Fin m → ℝ` be the constant weight function

$$
\omega(j)=\frac1m.
$$

Then

$$
\texttt{Formalism.spreadWeightedAverage}\ m\ x\ f
  =
  \texttt{Formalism.wavg}\ xs\ \omega\ x\ f.
$$

All three parameters `m`, `x`, and `f` are explicit. There are no assumptions. In particular, no positivity assumption is imposed on `m` or `x`; Lean’s real division is total, so the definition also makes sense when `m = 0`, in which case the finite index type `Fin m` is empty.

## D2. `Formalism.ZetaNonvanishingGeneralWeights`

`Formalism.ZetaNonvanishingGeneralWeights` is a closed proposition, with no explicit parameters. It states the following.

For every real number `s₀` satisfying `s₀ = 1` or `s₀ = -1`, and for every real number `θ` satisfying

$$
0 \le \theta \quad\text{and}\quad \theta < 1,
$$

if the following hypothesis holds:

> For every real `ε` with `0 < ε`, there exist real numbers `C` and `x₀` such that for every real `x` with `x₀ ≤ x`, there exist a natural number `m` and functions `xs, ω : Fin m → ℝ` satisfying
> 1. `0 ≤ ω(j)` for every `j : Fin m`;
> 2. $\sum_{j : Fin m} \omega(j) = 1$;
> 3. for every `j : Fin m`, $\frac{x}{2} \le xs(j)$ and $xs(j) \le x$;
> 4. for every `j : Fin m`,
>    

$$
>      \left|\frac{xs(j)}{x}-1\right| \le x^{\theta-1+\varepsilon};
>
$$

> 5. 

$$
>      s₀ \cdot \texttt{Formalism.wavg}\ xs\ \omega\ x\ \texttt{Formalism.Gz}
>      \le C \cdot x^{\theta+\varepsilon},
>
$$

>    where `Formalism.wavg` is evaluated with function argument `Formalism.Gz`;

then for every complex number `s` satisfying

$$
\theta < s.re,
$$

one has

$$
\texttt{riemannZeta}(s) \ne 0.
$$

This declaration is a definition of a proposition, not a theorem; no proof is supplied.

## D3. `Formalism.ZetaNonvanishingSpreadWeights`

`Formalism.ZetaNonvanishingSpreadWeights` is a closed proposition, with no explicit parameters. It states the following.

For every real number `s₀` satisfying `s₀ = 1` or `s₀ = -1`, and for every real number `θ` satisfying

$$
0 \le \theta \quad\text{and}\quad \theta < 1,
$$

if the following hypothesis holds:

> For every real `ε` with `0 < ε`, there exist real numbers `C` and `x₀` such that for every real `x` with `x₀ ≤ x`, there exists a natural number `m` satisfying
> 1. `0 < m`;
> 2. $x^{1-\theta-\varepsilon} \le m$, where `m` is regarded as a real number in this inequality;
> 3. 

$$
>      s₀ \cdot \texttt{Formalism.spreadWeightedAverage}\ m\ x\ \texttt{Formalism.Gz}
>      \le C \cdot x^{\theta+\varepsilon},
>
$$

>    where `Formalism.spreadWeightedAverage` is evaluated with function argument `Formalism.Gz`;

then for every complex number `s` satisfying

$$
\theta < s.re,
$$

one has

$$
\texttt{riemannZeta}(s) \ne 0.
$$

This declaration is a definition of a proposition, not a theorem; no proof is supplied.
