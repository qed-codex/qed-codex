---
module: "src/Formalism/PeriodIntegrals/IndexUBound.lean"
declarations: ["PI.IndexUBound.IndexUBound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "388fd3ce179eb15fdca1b2f0e642b08481c4953c0c2e092a6532d933b05f14ad", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `PI.IndexUBound`. It contains no ambient variables, assumptions, or local notation. The single declaration is an ordinary definition of a proposition; it is not marked noncomputable.

The type variable `ι` in the declaration is required to lie in `Type` in the sense of Lean’s lowest universe, `Type 0`, not in an arbitrary universe `Type u`. The other types used are `ℕ` for natural numbers and `ℝ` for real numbers. For `r : ℕ`, the notation `Finset.Ico 1 r` denotes the finite set of natural numbers `i` satisfying `1 ≤ i < r`. Finite sums and products are taken over the specified finite sets. The expression `(g v : ℝ)` denotes the coercion of the natural number `g v` to a real number.

## D1. `PI.IndexUBound.IndexUBound`

`PI.IndexUBound.IndexUBound` is a definition of a proposition with no explicit parameters. The proposition it defines is the following statement.

For every type `ι` in `Type`, every finite set `S` of elements of `ι`, every function `g : ι → ℕ`, every natural number `r`, and every real number `y`, if

1. for every `v ∈ S`, one has `2 ≤ g v`, and  
2. the real finite sum
   

$$
\sum_{v\in S} \frac{1}{(g v:\mathbb R)-1}
$$

   satisfies
   

$$
\sum_{v\in S} \frac{1}{(g v:\mathbb R)-1} \le y,
$$

then the real inequality

$$
(1-y)\cdot \prod_{v\in S} (g v:\mathbb R)^{\,r(r-1)/2}
\le
\prod_{v\in S}\ \prod_{i\in \operatorname{Ico}(1,r)}
\left((g v:\mathbb R)^i - 1\right)
$$

holds.

In the exponent `r(r-1)/2`, the subtraction and multiplication are natural-number operations, so `r - 1` is truncated subtraction; the exponent is the natural number `(r * (r - 1)) / 2`. The inner product on the right is over all natural numbers `i` with `1 ≤ i < r`. All arithmetic in the displayed inequality, including the sum, products, subtraction, division by `(g v:\mathbb R)-1`, and powers, is real arithmetic except that the exponent and the index `i` are natural numbers.

Since this declaration is a definition rather than a theorem or instance, there is no proof to describe.
