---
module: "src/Formalism/StatementU.lean"
declarations: ["Formalism.Gzbar", "Formalism.wavg", "Formalism.ZetaLandau", "Formalism.ZetaLandauBar", "Formalism.ZetaLandauEps", "Formalism.ZetaLandauBarEps", "Formalism.GzLipschitz", "Formalism.SampleAverageApprox"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6705a6acd9f42c44b68bbf56c64d7eabf98ec30b9aca123b4fbd20d41e19b052", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 1, "verified": 8, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism`. It is a `noncomputable` section, so all listed definitions are treated as noncomputable. There are no ambient variables, hypotheses, or section parameters; every declaration introduces its own parameters or quantifiers. The data types occurring are the usual `ℕ`, `ℝ`, `ℂ`, and finite index types `Fin m`, together with function types built from them; these are ordinary types in `Type`, not universe-polymorphic. The propositions among the declarations lie in `Prop`.

The declarations refer to the previously available function `Formalism.Gz` and to Mathlib’s `riemannZeta`. Standard notation used includes interval integrals, finite sums over `Fin m`, absolute value, real powers, and the real part of a complex number.

## D1. `Formalism.Gzbar`

`Formalism.Gzbar` is a function from `ℝ` to `ℝ`. It has one explicit parameter `x : ℝ`. For a real number `x`, its value is the interval integral from `1` to `2` of the function

$$
u \mapsto u \cdot \mathrm{Gz}\!\left(\frac{x}{u}\right)
$$

with respect to the real variable `u`. There are no additional assumptions. This is a definition, so there is no proof.

## D2. `Formalism.wavg`

`Formalism.wavg` has an implicit natural-number parameter `m : ℕ` and explicit parameters

$$
xs : \mathrm{Fin}\,m \to \mathbb{R},\qquad
\omega : \mathrm{Fin}\,m \to \mathbb{R},\qquad
x : \mathbb{R},\qquad
f : \mathbb{R} \to \mathbb{R}.
$$

It returns the real number

$$
\sum_{j \in \mathrm{Fin}\,m} \omega(j)\cdot \frac{x}{xs(j)} \cdot f(xs(j)).
$$

No assumptions are imposed on `m`, `xs`, `ω`, `x`, or `f`; in particular, the definition itself does not assume that any `xs(j)` is nonzero. This is a definition, so there is no proof.

## D3. `Formalism.ZetaLandau`

`Formalism.ZetaLandau` is a proposition with no parameters. It states:

For every real number `s₀` satisfying `s₀ = 1` or `s₀ = -1`, and for every real number `θ` with

$$
0 < \theta < 1,
$$

if there exist real numbers `C` and `x₀` such that for every real `x` with `x₀ ≤ x`,

$$
s_0 \cdot \mathrm{Gz}(x) \le C \cdot x^\theta,
$$

then for every complex number `s` with

$$
\theta < \operatorname{Re}(s),
$$

one has

$$
\mathrm{riemannZeta}(s) \ne 0.
$$

This is a definition of a proposition, so there is no proof.

## D4. `Formalism.ZetaLandauBar`

`Formalism.ZetaLandauBar` is a proposition with no parameters. It is exactly the same statement as `Formalism.ZetaLandau`, except that `Formalism.Gz` is replaced throughout by `Formalism.Gzbar`. Thus it states:

For every real `s₀` with `s₀ = 1` or `s₀ = -1`, and every real `θ` with

$$
0 < \theta < 1,
$$

if there exist real `C` and `x₀` such that for all real `x` with `x₀ ≤ x`,

$$
s_0 \cdot \mathrm{Gzbar}(x) \le C \cdot x^\theta,
$$

then for every complex `s` with `θ < Re(s)`,

$$
\mathrm{riemannZeta}(s) \ne 0.
$$

This is a definition of a proposition, so there is no proof.

## D5. `Formalism.ZetaLandauEps`

`Formalism.ZetaLandauEps` is a proposition with no parameters. It states:

For every real `s₀` with `s₀ = 1` or `s₀ = -1`, and every real `θ` with

$$
0 \le \theta < 1,
$$

if for every positive real `ε` there exist real `C` and `x₀` such that for every real `x` with `x₀ ≤ x`,

$$
s_0 \cdot \mathrm{Gz}(x) \le C \cdot x^{\theta+\varepsilon},
$$

then for every complex `s` with

$$
\theta < \operatorname{Re}(s),
$$

one has

$$
\mathrm{riemannZeta}(s) \ne 0.
$$

This is a definition of a proposition, so there is no proof.

## D6. `Formalism.ZetaLandauBarEps`

`Formalism.ZetaLandauBarEps` is a proposition with no parameters. It is exactly the same statement as `Formalism.ZetaLandauEps`, except that `Formalism.Gz` is replaced throughout by `Formalism.Gzbar`. Thus it states:

For every real `s₀` with `s₀ = 1` or `s₀ = -1`, and every real `θ` with

$$
0 \le \theta < 1,
$$

if for every positive real `ε` there exist real `C` and `x₀` such that for every real `x` with `x₀ ≤ x`,

$$
s_0 \cdot \mathrm{Gzbar}(x) \le C \cdot x^{\theta+\varepsilon},
$$

then for every complex `s` with `θ < Re(s)`,

$$
\mathrm{riemannZeta}(s) \ne 0.
$$

This is a definition of a proposition, so there is no proof.

## D7. `Formalism.GzLipschitz`

`Formalism.GzLipschitz` is a proposition with no parameters. It states that there exists a real number `K` such that for all real `t` and `t'`, if

$$
\frac12 \le t \quad\text{and}\quad \frac12 \le t',
$$

then both

$$
|\mathrm{Gz}(t)| \le K \cdot t
$$

and

$$
|\mathrm{Gz}(t) - \mathrm{Gz}(t')| \le K \cdot |t-t'|.
$$

No positivity assumption on `K` is included in the statement. This is a definition of a proposition, so there is no proof.

## D8. `Formalism.SampleAverageApprox`

`Formalism.SampleAverageApprox` is a proposition with no parameters. It states that there exists a real number `K` such that for every natural number `m`, every pair of functions

$$
xs : \mathrm{Fin}\,m \to \mathbb{R},\qquad
\omega : \mathrm{Fin}\,m \to \mathbb{R},
$$

and every real `x` and `η`, if

1. `1 ≤ x`,
2. `0 ≤ ω(j)` for every `j ∈ Fin m`,
3. $\sum_{j \in \mathrm{Fin}\,m} \omega(j) = 1$,
4. for every `j ∈ Fin m`, $\frac{x}{2} \le xs(j)$ and $xs(j) \le x$,
5. for every `j ∈ Fin m`, $\left|\frac{xs(j)}{x} - 1\right| \le \eta$,

then

$$
\left|\mathrm{wavg}(xs,\omega,x,\mathrm{Gz}) - \mathrm{Gz}(x)\right|
\le K \cdot \eta \cdot x.
$$

Here `wavg` is the function defined in D2, and `Gz` is the previously available function. This is a definition of a proposition, so there is no proof.

## D9. `Formalism.RiemannSumApprox`

`Formalism.RiemannSumApprox` is a proposition with no parameters. It states that there exists a real number `K` such that for every natural number `m` and every real `x`, if

$$
0 < m \quad\text{and}\quad 1 \le x,
$$

then

$$
\left|
\mathrm{wavg}(xs_m,\omega_m,x,\mathrm{Gz}) - \mathrm{Gzbar}(x)
\right|
\le \frac{K \cdot x}{m}.
$$

Here, for each `j ∈ Fin m`,

$$
xs_m(j) = \frac{x}{1 + \frac{j+1}{m}},
$$

where `j` is interpreted as its underlying natural number and all casts to real numbers are taken, and

$$
\omega_m(j) = \frac{1}{m}.
$$

The `m` appearing in the denominators and in the final expression $\frac{K \cdot x}{m}$ is the real coercion of the natural number `m`. The functions `wavg` and `Gzbar` are those defined in D2 and D1 respectively, and `Gz` is the previously available function. This is a definition of a proposition, so there is no proof.
