---
module: "src/Formalism/PeriodIntegrals/OrbitalBoundsConclusion/IndexUBound.lean"
declarations: ["product_lowerBound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c65129b2fd5bd1f74c69373dd388beb27e7a88970fbdfb5ff71e1396f8da79a2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module has no ambient variables, no namespace, and no notation. It contains a single closed theorem, `product_lowerBound`. Its proof uses classical logic, but the theorem itself is not marked noncomputable. The quantified type `ι` in its statement is Lean’s ordinary `Type` (that is, `Type 0`), not an arbitrary universe.

## D1. `product_lowerBound`

The theorem has type `PI.IndexUBound.IndexUBound`. Explicitly, it states the following.

For every type `ι` in `Type`, every finite set `S : Finset ι`, every function `g : ι → ℕ`, every natural number `r`, and every real number `y`, suppose:

1. for every `v ∈ S`, one has `2 ≤ g v` as a natural-number inequality;
2. one has
   

$$
\sum_{v\in S}\frac{1}{(g v:\mathbb R)-1}\le y.
$$

Then

$$
(1-y)\prod_{v\in S}(g v:\mathbb R)^{\,r(r-1)/2}
\le
\prod_{v\in S}\prod_{i\in \operatorname{Ico}(1,r)}
\left((g v:\mathbb R)^i-1\right),
$$

where `r(r-1)/2` is the natural-number expression `r * (r - 1) / 2`, and `Ico(1,r)` is the finite set of natural numbers `i` with `1 ≤ i < r`.

Proof description:

The proof begins by classical reasoning and introduces `ι`, `S`, `g`, `r`, `y`, and the two hypotheses. It converts the natural inequality `2 ≤ g v` into the real inequality `2 ≤ (g v : ℝ)` for every `v ∈ S`; in particular, `(g v : ℝ)` is positive.

For each `v ∈ S`, it applies `PI.UnitaryGroupMassFormula.IndexUBound.prod_factor` to the nonzero real number `(g v : ℝ)` and the natural number `r`. This gives

$$
\prod_{i\in \operatorname{Ico}(1,r)}\left((g v)^i-1\right)
=
(g v)^{r(r-1)/2}
\prod_{i\in \operatorname{Ico}(1,r)}
\left(1-((g v)^{-1})^i\right).
$$

The product on the right-hand side of the goal is rewritten using this identity for each `v`, and `Finset.prod_mul_distrib` splits the resulting product. Writing

$$
A=\prod_{v\in S}(g v)^{r(r-1)/2},
\qquad
Q_v=\prod_{i\in \operatorname{Ico}(1,r)}
\left(1-((g v)^{-1})^i\right),
\qquad
Q=\prod_{v\in S}Q_v,
$$

the goal becomes

$$
(1-y)A\le A Q.
$$

Next the proof applies
`PI.UnitaryGroupMassFormula.IndexUBound.one_sub_sum_le_prod`
with `S`, with `P v = Q_v`, and with
`b v = 1 / ((g v : ℝ) - 1)`. The required hypotheses are verified as follows:

- `0 ≤ Q_v` and `Q_v ≤ 1` follow from the first two conjuncts of
  `PI.UnitaryGroupMassFormula.IndexUBound.inner_bounds` applied to `(g v : ℝ)`,
  using the real inequality `2 ≤ (g v : ℝ)`.
- `0 ≤ b v` follows because `(g v : ℝ) - 1` is positive.
- `1 - b v ≤ Q_v` is exactly the third conjunct of
  `PI.UnitaryGroupMassFormula.IndexUBound.inner_bounds`.

Thus

$$
1-\sum_{v\in S}\frac{1}{(g v:\mathbb R)-1}
\le
Q.
$$

Together with the hypothesis

$$
\sum_{v\in S}\frac{1}{(g v:\mathbb R)-1}\le y,
$$

this gives

$$
1-y\le Q.
$$

Finally, the proof shows

$$
A=\prod_{v\in S}(g v)^{r(r-1)/2}\ge 0
$$

because each factor is nonnegative. Multiplying `1 - y ≤ Q` by the nonnegative number `A` using `mul_le_mul_of_nonneg_right` gives

$$
(1-y)A\le QA.
$$

After identifying `QA` with `AQ`, a final linear-arithmetic step closes the goal

$$
(1-y)A\le AQ.
$$

This proves `PI.IndexUBound.IndexUBound`.
