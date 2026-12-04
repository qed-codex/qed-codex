---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/BlockDimensionIdentities.lean"
declarations: ["Formalism.LogVandermondeBounds.StandardLattice.two_mul_card_lt_pairs", "Formalism.LogVandermondeBounds.StandardLattice.blockDimensionIdentities", "Formalism.LogVandermondeBounds.StandardLattice.prodFactorialShift", "Formalism.LogVandermondeBounds.StandardLattice.castAdd_lt_castAdd_iff'", "Formalism.LogVandermondeBounds.StandardLattice.castAdd_lt_natAdd'", "Formalism.LogVandermondeBounds.StandardLattice.not_natAdd_lt_castAdd'", "Formalism.LogVandermondeBounds.StandardLattice.natAdd_lt_natAdd_iff'", "Formalism.LogVandermondeBounds.StandardLattice.vandermondeAppendNeg", "Formalism.LogVandermondeBounds.StandardLattice.eulerProductBounds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3d5df208558ae5c310bc8631ca11977335a495a4d9746a77129df65f6b6bdc60", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 0, "verified": 9, "wrong": 0}
---

# Setting

All declarations live in the namespace `Formalism.LogVandermondeBounds.StandardLattice`, with `Finset` opened. There are no section variables, no ambient hypotheses, and no notation introduced beyond standard `Finset` notation. The module contains only lemmas/theorems; it contains no definitions, structures, classes, instances, or noncomputable declarations.

Natural numbers are `ℕ` and use truncated subtraction. `range n` denotes the finite set `{0, 1, …, n-1}`. `Ico a b` denotes the finite set of naturals `M` with `a ≤ M < b`. For a natural number `a`, `Fin a` is the type of naturals `< a`, ordered by value. `Fin.castAdd m` maps `Fin a` to `Fin (a+m)` by keeping the value unchanged; `Fin.natAdd a` maps `Fin m` to `Fin (a+m)` by adding `a` to the value. `Fin.append` concatenates two functions on `Fin a` and `Fin m` to a function on `Fin (a+m)`. In the target proposition of D8, the quantified commutative ring `R` lies in `Type`; the other quantified types are standard numeric types `ℕ`, `ℤ`, and `ℝ`.

## D1. `Formalism.LogVandermondeBounds.StandardLattice.two_mul_card_lt_pairs`

For every natural number `n`, let

$$
P_n=\{(i,j)\in \mathbb N^2 : i<n,\ j<n,\ i<j\}.
$$

Then

$$
2\,|P_n| = n(n-1),
$$

where the product and subtraction are in `ℕ` (so for `n=0` the right side is `0`).

Proof: The filtered cardinality is rewritten as a sum over `j<n` of the number of `i<n` with `i<j`. For each fixed `j`, that inner set is exactly `range j`, so its cardinality is `j`. Hence

$$
|P_n|=\sum_{j=0}^{n-1} j.
$$

The standard identity `2 * ∑_{j=0}^{n-1} j = n(n-1)` then gives the result, with commutativity of multiplication.

## D2. `Formalism.LogVandermondeBounds.StandardLattice.blockDimensionIdentities`

This theorem has no explicit arguments. Its type is exactly the proposition
`Formalism.LogVandermondeBounds.StandardLattice.BlockDimensionIdentities`
from the reference material. Thus it proves the five displayed identities there, under the quantified natural numbers `k`, `m`, `rS`, `r`, the assumptions `2 ≤ m`, `Even m`, `rS = m/2 - 1`, `r = k + 1 + 2*rS`, and with `blockOf` and `dimN` as defined in that reference proposition.

Proof: The proof unfolds `BlockDimensionIdentities` and introduces `k,m,rS,r` satisfying those hypotheses. From `Even m` and `2 ≤ m` together with `rS = m/2 - 1`, it first obtains `m = 2*rS + 2`. It then proves the block-equality criterion: for `i < j < r`, one has `blockOf i = blockOf j` exactly when

$$
rS \le i \quad\text{and}\quad j < rS + (k+1).
$$

Let `A` be the number of ordered pairs `(i,j)` with `i < j < r`. By D1 with `n=r`,

$$
2A = r(r-1).
$$

Let `B` be the number of pairs in the shifted interval

$$
rS \le i < j < rS + (k+1).
$$

An auxiliary private counting lemma, proved by the bijection `(i,j) ↦ (i-rS, j-rS)` and its inverse `(i,j) ↦ (i+rS, j+rS)`, shows that `B` equals the number of ordered pairs `(i,j)` with `i<j` in `range (k+1)`. By D1 with `n=k+1`,

$$
2B = (k+1)k.
$$

The total ordered pairs counted by `A` split into those with equal `blockOf` values and those with unequal `blockOf` values. By the block-equality criterion, the equal-block part has cardinality `B`; the unequal-block part is exactly `dimN`. Hence

$$
B+\dim N=A.
$$

Combining the three counting equations gives

$$
2\dim N + (k+1)k = r(r-1).
$$

Casting this to integers, using `1 ≤ r` and the relation `r = k+1+2*rS`, gives

$$
2(\dim N:\mathbb Z)
= r(r-1)-(k+1)k.
$$

The proof also casts `r = k+1+2*rS` and `m = 2*rS+2` to `ℤ`. The five conclusions of `BlockDimensionIdentities` are then verified in order: the first by substituting the expressions for `r` and `m`; the second by combining the integer equation for `2*dimN` with the relation for `r`; the third by the negative of that integer equation together with the relation for `r`; the fourth by ring algebra; and the fifth by substituting the relations for `r` and `m` and simplifying.

## D3. `Formalism.LogVandermondeBounds.StandardLattice.prodFactorialShift`

For all natural numbers `k` and `r` with `k ≤ r`,

$$
\left(\prod_{M=k+1}^{r} (M-1)!\right)
\left(\prod_{i=0}^{k-1} i!\right)
=
\prod_{i=0}^{r-1} i!.
$$

Equivalently, in `Finset` notation, the product over `M ∈ Ico (k+1) (r+1)` of `(M-1)!`, multiplied by the product over `i ∈ range k` of `i!`, equals the product over `i ∈ range r` of `i!`.

Proof: The proof is by induction on `r` while carrying the hypothesis `k ≤ r`, using natural-number induction from the base `r=k`. In the base case `r=k`, the interval `Ico (k+1) (k+1)` is empty, so both sides are the same product over `range k`. In the successor step, from `r` to `r+1`, it uses `Finset.prod_Ico_succ_top` to remove the top factor `(r+1-1)! = r!` from the interval product, and `Finset.prod_range_succ` to remove the top factor `r!` from the right-hand product. The induction hypothesis identifies the remaining interval product times the `range k` product with the `range r` product. After simplifying `Nat.add_sub_cancel` and multiplying by `r!`, ring algebra gives the desired equality for `r+1`.

## D4. `Formalism.LogVandermondeBounds.StandardLattice.castAdd_lt_castAdd_iff'`

For all natural numbers `a` and `m` and all `i,j : Fin a`,

$$
\operatorname{castAdd}_m(i) < \operatorname{castAdd}_m(j)
\iff
i < j.
$$

Here `<` on `Fin` is comparison of underlying natural values.

Proof: The proof rewrites `Fin` inequality to inequality of values using `Fin.lt_iff_val_lt_val`, and rewrites the values of `Fin.castAdd` using `Fin.coe_castAdd`. Both sides reduce to the same inequality `i.val < j.val`.

## D5. `Formalism.LogVandermondeBounds.StandardLattice.castAdd_lt_natAdd'`

For all natural numbers `a` and `m`, every `i : Fin a`, and every `j : Fin m`,

$$
\operatorname{castAdd}_m(i) < \operatorname{natAdd}_a(j).
$$

The left side has underlying value `i.val`, and the right side has underlying value `a + j.val`.

Proof: Since `i : Fin a`, one has `i.val < a`. Since `a ≤ a + j.val`, it follows that `i.val < a + j.val`. The proof rewrites to underlying values using `Fin.lt_iff_val_lt_val`, `Fin.coe_castAdd`, and `Fin.coe_natAdd`, then finishes with `omega`.

## D6. `Formalism.LogVandermondeBounds.StandardLattice.not_natAdd_lt_castAdd'`

For all natural numbers `a` and `m`, every `i : Fin m`, and every `j : Fin a`,

$$
\neg\bigl(\operatorname{natAdd}_a(i) < \operatorname{castAdd}_m(j)\bigr).
$$

The left side has underlying value `a + i.val`, while the right side has underlying value `j.val`.

Proof: Since `j : Fin a`, one has `j.val < a`. Therefore `a + i.val ≥ a > j.val`, so the strict inequality `a + i.val < j.val` is impossible. The proof rewrites to underlying values using `Fin.lt_iff_val_lt_val`, `Fin.coe_castAdd`, and `Fin.coe_natAdd`, then finishes with `omega`.

## D7. `Formalism.LogVandermondeBounds.StandardLattice.natAdd_lt_natAdd_iff'`

For all natural numbers `a` and `m` and all `i,j : Fin m`,

$$
\operatorname{natAdd}_a(i) < \operatorname{natAdd}_a(j)
\iff
i < j.
$$

The underlying values are `a + i.val` and `a + j.val`.

Proof: The proof rewrites to underlying values using `Fin.lt_iff_val_lt_val` and `Fin.coe_natAdd`. The inequality `a + i.val < a + j.val` is equivalent to `i.val < j.val`, and `omega` finishes.

## D8. `Formalism.LogVandermondeBounds.StandardLattice.vandermondeAppendNeg`

This theorem has no explicit arguments. Its type is exactly the proposition
`Formalism.LogVandermondeBounds.StandardLattice.VandermondeAppendNeg`
from the reference material.

Proof: The proof unfolds `VandermondeAppendNeg`, so it works over a commutative ring `R` in `Type`, natural numbers `a,m`, and functions `v : Fin a → R`, `b : Fin m → R`. It first rewrites each filtered product as a product over all indices with an `if i < j then … else 1` factor. Then it uses `Fin.prod_univ_add` to split the outer index set `Fin (a+m)` into the first `a` positions and the last `m` positions, and uses `Fin.prod_univ_add` again to split each inner product over the same decomposition. The four resulting blocks are handled by D4, D5, D6, and D7 respectively:

- first-first comparisons: D4 says `castAdd i < castAdd j` iff `i < j`;
- first-last comparisons: D5 says every first-position index is less than every last-position index;
- last-first comparisons: D6 says no last-position index is less than a first-position index;
- last-last comparisons: D7 says `natAdd i < natAdd j` iff `i < j`.

Thus the last-first block contributes only factors `1`, while the first-first and last-last blocks reduce to products over `i<j` in `Fin a` and `Fin m`. In the first-last block the factor is

$$
v_i-(-b_j)=v_i+b_j.
$$

In the last-last block the factor is

$$
(-b_i)-(-b_j)=b_j-b_i.
$$

After simplifying these signs and using distributivity and commutativity of the ring, the product is rearranged into the product of the `v_i-v_j` factors, the product of the `b_j-b_i` factors, and the product of the `v_i+b_j` factors appearing in `VandermondeAppendNeg`.

## D9. `Formalism.LogVandermondeBounds.StandardLattice.eulerProductBounds`

This theorem has no explicit arguments. Its type is exactly the proposition
`Formalism.LogVandermondeBounds.StandardLattice.EulerProductBounds`
from the reference material.

Proof: The proof unfolds `EulerProductBounds`, fixes a real number `q` with `3 ≤ q` and a natural number `n`, and sets `x = q^{-1}`. It records that `0 < x`, `x*q = 1`, `x ≤ 1/3`, and `x ≤ 1`.

It first proves the key inequality, for every natural `n`,

$$
1-2x+x^{n+1}
\le
(1-x)\prod_{i=0}^{n-1}\bigl(1-x^{i+1}\bigr).
$$

This is proved by induction on `n`. The base case `n=0` is immediate. In the successor step, it sets `y = x^{n+1}`, uses `0 ≤ y`, `y ≤ x`, and `0 ≤ 1-y`, multiplies the induction hypothesis by `0 ≤ 1-y`, and uses `y^2 ≤ y*x` together with the identity `x^{n+2} = y*x`. A final `nlinarith` step proves the successor inequality.

For the upper bound, each factor `1-x^{i+1}` lies in `[0,1]` because `0 < x ≤ 1`; hence the product over `i ∈ range n` is at most `1`, using `Finset.prod_le_one`.

For the lower bound, suppose for contradiction that the product is less than `1/2`. Since `1-x > 0`, multiplying by `1-x` gives

$$
(1-x)\prod_{i=0}^{n-1}\bigl(1-x^{i+1}\bigr)
<
(1-x)\frac12.
$$

But the key inequality gives

$$
1-2x+x^{n+1}
\le
(1-x)\prod_{i=0}^{n-1}\bigl(1-x^{i+1}\bigr),
$$

and `x^{n+1} > 0`, so the left side is strictly larger than `1-2x`. Since `x ≤ 1/3`, one has

$$
1-2x \ge \frac{1-x}{2}.
$$

Thus the product would be both at least `(1-x)/2` and less than `(1-x)/2`, a contradiction. Therefore the product is at least `1/2`, completing both bounds in `EulerProductBounds`.
