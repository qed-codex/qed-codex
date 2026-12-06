---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LFockqLemmas.lean"
declarations: ["Formalism.GradedWeylDivisibility.lfockq_eq_sum", "Formalism.GradedWeylDivisibility.lfockq_symm", "Formalism.GradedWeylDivisibility.lfockq_self_pos", "Formalism.GradedWeylDivisibility.lfockq_add_left", "Formalism.GradedWeylDivisibility.lfockq_smul_left"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "efd7172b7e9dc79d8c88d3cec3885ededacda38c445174206c7384f0b07dbdbd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 5, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.GradedWeylDivisibility` and opens `MvPolynomial`. It is contained in a `noncomputable section`; there are no new definitions, structures, or classes in this module, only five lemmas. The lemmas are universe-polymorphic in one implicit type parameter `σ : Type*`, which is arbitrary and has no further assumptions. There is no requirement that `σ` be finite or lie in a specific universe such as `Type 0`.

All polynomials are multivariate polynomials over the rational numbers: `MvPolynomial σ ℚ`. Exponent vectors are finitely supported functions `σ →₀ ℕ`. For a polynomial `f`, `f.support` denotes its finite set of exponent vectors with nonzero coefficient, and `f.coeff m` denotes the coefficient of the exponent vector `m`. For `m : σ →₀ ℕ`, `m.support` is the finite set of variables on which `m` is nonzero, and `(m k).factorial` is the factorial of the natural number `m k`. The function `Formalism.GradedWeylDivisibility.fockQ` is the reference declaration `fockQ`; its defining formula is used in the proofs.

## D1. `Formalism.GradedWeylDivisibility.lfockq_eq_sum`

Let `σ` be arbitrary. For every `f g : MvPolynomial σ ℚ`, every finite set
`s : Finset (σ →₀ ℕ)`, and every inclusion
`h : f.support ⊆ s`, we have

$$
\operatorname{fockQ}(f,g)
=
\sum_{m\in s}
  f.\mathrm{coeff}(m)\,
  g.\mathrm{coeff}(m)\,
  \left(\prod_{k\in m.\mathrm{support}} (m(k))!\right),
$$

where the product of factorials is first formed in `ℕ` and then cast to `ℚ`.

Proof: unfold the definition of `fockQ`, whose sum is over `f.support`. Since `f.support ⊆ s`, use the finite-sum subset lemma to compare the sum over `f.support` with the sum over `s`. For any `m ∈ s` not in `f.support`, the coefficient `f.coeff m` is zero: otherwise `MvPolynomial.mem_support_iff` would put `m` into `f.support`. Hence the extra summands over `s \ f.support` vanish, and the two finite sums agree.

## D2. `Formalism.GradedWeylDivisibility.lfockq_symm`

Let `σ` be arbitrary. For every `f g : MvPolynomial σ ℚ`,

$$
\operatorname{fockQ}(f,g)=\operatorname{fockQ}(g,f).
$$

Proof: use classical logic. Apply D1 twice with the common finite set
`s = f.support ∪ g.support`: once to `f,g` using `f.support ⊆ s`, and once to `g,f` using `g.support ⊆ s`. Both sides become finite sums over the same index set `s`. For each `m ∈ s`, the corresponding summands are

$$
f.\mathrm{coeff}(m)\,g.\mathrm{coeff}(m)\,
  \left(\prod_{k\in m.\mathrm{support}} (m(k))!\right)
$$

and

$$
g.\mathrm{coeff}(m)\,f.\mathrm{coeff}(m)\,
  \left(\prod_{k\in m.\mathrm{support}} (m(k))!\right),
$$

which are equal by commutativity of multiplication in `ℚ`. Finite sum congruence finishes the proof.

## D3. `Formalism.GradedWeylDivisibility.lfockq_self_pos`

Let `σ` be arbitrary. For every `f : MvPolynomial σ ℚ`, if `f ≠ 0`, then

$$
0<\operatorname{fockQ}(f,f).
$$

Proof: unfold `fockQ`. Since `f ≠ 0`, its support is nonempty; equivalently, `f.support = ∅` would imply `f = 0`. For each `m ∈ f.support`, the coefficient `f.coeff m` is nonzero by `MvPolynomial.mem_support_iff`. The factorial weight

$$
\left(\prod_{k\in m.\mathrm{support}} (m(k))!\right)
$$

is positive as a natural number, because each factorial is positive, and its cast to `ℚ` is therefore positive. Hence each summand

$$
(f.\mathrm{coeff}(m))^2\,
\left(\prod_{k\in m.\mathrm{support}} (m(k))!\right)
$$

is positive in `ℚ`: the square of a nonzero rational is positive, and the factorial weight is positive. A finite sum of positive summands over a nonempty finite set is positive, so `0 < fockQ f f`.

## D4. `Formalism.GradedWeylDivisibility.lfockq_add_left`

Let `σ` be arbitrary. For every `f f' g : MvPolynomial σ ℚ`,

$$
\operatorname{fockQ}(f+f',g)
=
\operatorname{fockQ}(f,g)+\operatorname{fockQ}(f',g).
$$

Proof: use classical logic. Let `s = f.support ∪ f'.support`. The support of `f+f'` is contained in `s` by `MvPolynomial.support_add`. Apply D1 to `f+f', g` with this `s`; apply D1 to `f,g` with `s` using `f.support ⊆ s`; and apply D1 to `f',g` with `s` using `f'.support ⊆ s`. In the resulting finite sums, use `MvPolynomial.coeff_add` to rewrite the coefficient of `f+f'` at `m` as the sum of the coefficients of `f` and `f'` at `m`. For each `m`, the summand becomes the sum of the two corresponding summands, after rearranging by commutativity and distributivity in `ℚ`. Then use distributivity of finite sums, equivalently `Finset.sum_add_distrib` in the reverse direction, to identify the sum of the two sums with the sum for `f+f'`.

## D5. `Formalism.GradedWeylDivisibility.lfockq_smul_left`

Let `σ` be arbitrary. For every rational scalar `c : ℚ` and every `f g : MvPolynomial σ ℚ`,

$$
\operatorname{fockQ}(c \bullet f,g)=c\,\operatorname{fockQ}(f,g),
$$

where `c • f` is scalar multiplication of a multivariate polynomial by a rational number.

Proof: use D1 with the finite set `s = f.support`. First apply D1 to `c • f, g` with `s = f.support`; the required inclusion `(c • f).support ⊆ f.support` is supplied by `MvPolynomial.support_smul`. Second apply D1 to `f,g` with the same `s` and the trivial inclusion `f.support ⊆ f.support`. In the sum for `c • f`, use `MvPolynomial.coeff_smul` so that the coefficient of `c • f` at `m` is `c * f.coeff m`. Thus each summand is

$$
(c\, f.\mathrm{coeff}(m))\,g.\mathrm{coeff}(m)\,
\left(\prod_{k\in m.\mathrm{support}} (m(k))!\right),
$$

which equals

$$
c\left(
f.\mathrm{coeff}(m)\,g.\mathrm{coeff}(m)\,
\left(\prod_{k\in m.\mathrm{support}} (m(k))!\right)
\right)
$$

by associativity and commutativity in `ℚ`. Pulling the common factor `c` out of the finite sum gives the stated equality.
