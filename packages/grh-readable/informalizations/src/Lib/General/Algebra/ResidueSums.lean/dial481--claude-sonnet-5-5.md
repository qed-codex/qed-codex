---
module: "src/Lib/General/Algebra/ResidueSums.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ae53850f373ff5500c9187f5f0a40655bb0ddfd852a3c4738119c965c98035e6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 4, "wrong": 1}
---

# Setting

- The whole module sits inside a `noncomputable section`, with `Finset`, `Polynomial` and `Lagrange` opened. The declarations live in the namespace `New.DiscreteSeries`.
- First part (D1–D3). Variables: a type ι, which may lie in any universe (`Type*`), with `Fintype ι` and `DecidableEq ι`. There is an implicit node function x : ι → ℝ and an implicit polynomial F ∈ ℝ[X]. In D1, x and i are taken as explicit arguments instead.
- Notation: nodal univ x denotes the node polynomial ∏_{i∈univ}(X − x_i) (`Lagrange.nodal`). Its derivative is written (nodal univ x)′.
- Second part (D4, D5). Variables: M : ℕ and an implicit x : Fin M → ℝ.
- There is also a private helper lemma, `prod_erase_eq_prod_Ioi_mul_prod_Iio`, which is not among the declarations to be reproduced. For f : Fin M → ℝ and i : Fin M it says ∏_{j∈univ\{i}} f j = (∏_{j>i} f j)·(∏_{j<i} f j). It is proved by writing the complement of {i} as the disjoint union of `Ioi i` and `Iio i`.

## D1. `New.DiscreteSeries.eval_derivative_nodal`

Statement: for x : ι → ℝ and i : ι, both explicit,
(nodal univ x)′(x_i) = ∏_{j ∈ univ.erase i} (x_i − x_j).

Proof: rewrite with `Lagrange.eval_nodal_derivative_eval_node_eq`, applied to the membership of i in `univ`, and then with `Lagrange.eval_nodal`.

## D2. `New.DiscreteSeries.sum_eval_div_eval_derivative_nodal`

Statement: assume
- hx: x is injective,
- hF: F is monic,
- h_degree: natDegree F < |ι| (the cardinality of ι).

Then
∑_{i:ι} F(x_i) / (nodal univ x)′(x_i) = 1 if natDegree F + 1 = |ι|, and 0 otherwise.

Proof:
1. Rewrite each denominator with D1, so it becomes ∏_{j≠i}(x_i − x_j).
2. Apply `Lagrange.coeff_eq_sum` backwards. This uses injectivity on the nodes and degree F < |ι|, which follows from natDegree F < |ι|. The sum then equals the coefficient of F at index |ι| − 1. Here `card_univ` is used to identify the cardinality.
3. Split on whether natDegree F + 1 = |ι|.
   - If so, the index |ι| − 1 equals natDegree F, and the coefficient there is 1 because F is monic.
   - Otherwise the index exceeds natDegree F, so the coefficient is 0 by `coeff_eq_zero_of_natDegree_lt`.

## D3. `New.DiscreteSeries.sum_eval_div_sub_mul_eval_derivative_nodal`

Statement: assume
- hx: x is injective,
- c : ℝ (implicit),
- hc: for all i, c ≠ x_i,
- h_degree: natDegree F < |ι|.

Then
∑_{i} F(x_i) / ((x_i − c)·(nodal univ x)′(x_i)) = −( F(c) / (nodal univ x)(c) ).

Proof:
1. First establish F(c) = (nodal univ x)(c) · ∑_i w_i (c − x_i)⁻¹ F(x_i), where w_i is `nodalWeight univ x i`. This is the barycentric interpolation formula. It combines `Lagrange.eval_interpolate_not_at_node`, which uses hc, with `Lagrange.eq_interpolate`, which uses injectivity and the degree bound.
2. Substitute this into the right side and cancel the factor (nodal univ x)(c). It is nonzero by `Lagrange.eval_nodal_not_at_node`, which uses hc, so `mul_div_cancel_left₀` applies.
3. Move the negation inside the sum with `sum_neg_distrib`.
4. Prove equality termwise, using `Lagrange.nodalWeight_eq_eval_derivative_nodal` to replace w_i by the reciprocal of (nodal univ x)′(x_i). The remaining algebra is closed automatically with `grind`.

## D4. `New.DiscreteSeries.derivative_nodal_sign_of_strictAnti`

Statement: for x : Fin M → ℝ strictly antitone (hx) and i : Fin M,
0 < (−1)^{i} · (nodal univ x)′(x_i).

Proof:
1. Show (−1)^i · ∏_{j≠i}(x_i − x_j) = (∏_{j>i}(x_i − x_j)) · (∏_{j<i}(x_j − x_i)). To do this, split the product with the private helper. Use `Fin.card_Iio` to see that the number of j < i is i, and distribute the sign over those factors with `prod_neg`. Then use `neg_sub`.
2. Rewrite the goal with D1 and this identity.
3. Both products are positive, so their product is positive (`mul_pos`, `prod_pos`). For j > i, strict antitonicity gives x_j < x_i, so x_i − x_j > 0. For j < i it gives x_j > x_i, so x_j − x_i > 0.

## D5. `New.DiscreteSeries.derivative_nodal_sign_of_strictMono`

Statement: for x : Fin M → ℝ strictly monotone (hx) and i : Fin M,
0 < (−1)^{M−1−i} · (nodal univ x)′(x_i), where the exponent is natural-number subtraction.

Proof:
1. Show (−1)^{M−1−i} · ∏_{j≠i}(x_i − x_j) = (∏_{j>i}(x_j − x_i)) · (∏_{j<i}(x_i − x_j)). Split the product with the private helper. Use `Fin.card_Ioi` to see that the number of j > i is M − 1 − i. Reassociate, absorb the sign into the factors over j > i with `prod_neg`, and use `neg_sub`.
2. Rewrite with D1 and this identity.
3. Both products are positive. For j > i, strict monotonicity gives x_i < x_j. For j < i it gives x_j < x_i. So `mul_pos` and `prod_pos` give the result.
