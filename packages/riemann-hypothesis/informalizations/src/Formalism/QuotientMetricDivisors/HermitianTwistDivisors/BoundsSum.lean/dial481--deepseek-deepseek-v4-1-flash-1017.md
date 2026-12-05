---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/BoundsSum.lean"
declarations: ["Formalism.DivisionValues.divisor_bounds_sum"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "21ff15be6b2c4cb0605c2fa16933c5e440e356d5089a7ec6b23f5c589fa07559", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is placed in the namespace `Formalism.DivisionValues` and opens `Finset`. It is inside a `noncomputable section`; there are no new definitions in the module, only one theorem. The theorem has no explicit parameters of its own: its type is the previously defined proposition `Formalism.DivisionValues.BoundsSum`. Thus all quantification is internal to that proposition.

In the expanded statement below, the types `Pl` and `J` are required to lie in `Type` (the default universe, not an arbitrary universe). The type `J` carries a `Fintype` instance, so sums over `J` are finite. The set `S` is a `Finset Pl`, so sums over $w\in S$ are finite. The natural number $D$ is positive, and wherever it appears in arithmetic it is identified with its real cast.

# D1. `Formalism.DivisionValues.divisor_bounds_sum`

The theorem `Formalism.DivisionValues.divisor_bounds_sum` is a closed proof of the proposition `Formalism.DivisionValues.BoundsSum`. Unfolding `BoundsSum`, it asserts the following.

For every type $Pl$, every finite type $J$, every finite set $S\subseteq Pl$, and every natural number $D$ with $0<D$, for all real parameters

$$
lcvR,\ \mathrm{log\kappa},\ LG,\ E3 \in \mathbb R,
$$

for all functions

$$
lcvM,\ L,\ E1,\ E2 : J \to \mathbb R,
\qquad
l,\ ell,\ vG,\ g : Pl \to \mathbb R,
$$

and for all functions

$$
I,\ Ic,\ jT,\ F,\ err,\ Jx,\ \eta : Pl \to J \to \mathbb R,
$$

if the following hypotheses hold, in this order:

1. $0 \le l_w$ for every $w : Pl$.
2. 

$$
lcvR \le D\,\mathrm{log\kappa}
     + \sum_{j} lcvM_j
     + \sum_{w\in S} l_w \Bigl(vG_w + \sum_j (I_{wj}+Ic_{wj}+jT_{wj})\Bigr).
$$

3. $vG_w \le D\,g_w$ for every $w\in S$.
4. 

$$
\sum_{w\in S} l_w g_w \le LG.
$$

5. $lcvM_j / D \le L_j$ for every $j$.
6. For every $w\in S$,
   

$$
\sum_j (I_{wj}+Ic_{wj})
   \le
   \Bigl(\sum_j (2F_{wj}+err_{wj}) + \frac{2}{\ell_w^2}\Bigr) D.
$$

7. For every $w\in S$ and every $j$,
   

$$
jT_{wj} \le Jx_{wj}D + \eta_{wj}.
$$

8. For every $j$,
   

$$
\sum_{w\in S} l_w (err_{wj}+Jx_{wj}) \le E1_j.
$$

9. For every $j$,
   

$$
\sum_{w\in S} \frac{l_w \eta_{wj}}{D} \le E2_j.
$$

10. 

$$
\sum_{w\in S} l_w \frac{2}{\ell_w^2} \le E3.
$$

Then the conclusion is

$$
\frac{lcvR}{D}
\le
\mathrm{log\kappa}
+ \sum_j L_j
+ 2 \sum_j \sum_{w\in S} l_w F_{wj}
+ LG
+ \sum_j (E1_j+E2_j)
+ E3.
$$

The proof uses no earlier declarations from this module beyond the definition of `BoundsSum`; it is an elementary combination of finite-sum and order lemmas. After introducing all variables and hypotheses, it first converts $0<D$ to positivity of the real cast of $D$.

It then establishes the following auxiliary inequalities.

- From hypothesis 5, using `div_le_iff₀` with positive $D$, one gets $lcvM_j \le D L_j$ for each $j$; summing gives
  

$$
\sum_j lcvM_j \le D \sum_j L_j.
$$

- From hypothesis 3 and the nonnegativity of each $l_w$ from hypothesis 1, multiplying by $l_w$ and summing over $w\in S$, then using hypothesis 4, gives
  

$$
\sum_{w\in S} l_w vG_w \le D\,LG.
$$

- The large sum in hypothesis 2 is split, using distributivity of finite sums, into
  

$$
\sum_{w\in S} l_w vG_w
  + \sum_{w\in S} l_w \sum_j (I_{wj}+Ic_{wj})
  + \sum_{w\in S} l_w \sum_j jT_{wj}.
$$

- Hypothesis 6 is multiplied by $l_w\ge 0$ and summed over $w\in S$. After rewriting $\sum_j(2F_{wj}+err_{wj})$ as $2\sum_j F_{wj}+\sum_j err_{wj}$, this bounds the middle sum by
  

$$
D\cdot 2\sum_{w\in S} l_w \sum_j F_{wj}
  + D\sum_{w\in S} l_w \sum_j err_{wj}
  + D\sum_{w\in S} l_w \frac{2}{\ell_w^2}.
$$

- Hypothesis 7 is summed over $j$, multiplied by $l_w\ge 0$, and summed over $w\in S$, giving
  

$$
\sum_{w\in S} l_w \sum_j jT_{wj}
  \le
  D\sum_{w\in S} l_w \sum_j Jx_{wj}
  + \sum_{w\in S} l_w \sum_j \eta_{wj}.
$$

- Hypothesis 8 is applied after interchanging the sums over $S$ and $J$, yielding
  

$$
\sum_{w\in S} l_w \sum_j err_{wj}
  + \sum_{w\in S} l_w \sum_j Jx_{wj}
  \le
  \sum_j E1_j.
$$

  Multiplying this by $D\ge 0$ gives the corresponding $D$-multiplied bound.
- Hypothesis 9 is rewritten using `Finset.sum_div` as
  

$$
\frac{\sum_{w\in S} l_w \eta_{wj}}{D} \le E2_j,
$$

  then `div_le_iff₀` and summation over $j$ give
  

$$
\sum_{w\in S} l_w \sum_j \eta_{wj}
  \le
  D \sum_j E2_j.
$$

- Hypothesis 10 is multiplied by $D\ge 0$, giving
  

$$
D\sum_{w\in S} l_w \frac{2}{\ell_w^2} \le D\,E3.
$$

- The equality $\sum_j(E1_j+E2_j)=\sum_j E1_j+\sum_j E2_j$ is used, and the sums over $S$ and $J$ involving $F$ are interchanged:
  

$$
\sum_j \sum_{w\in S} l_w F_{wj}
  =
  \sum_{w\in S} l_w \sum_j F_{wj}.
$$

Finally, all these bounds are combined with hypothesis 2 by linear arithmetic. This gives

$$
lcvR \le D\Bigl(
\mathrm{log\kappa}
+ \sum_j L_j
+ 2\sum_j\sum_{w\in S} l_w F_{wj}
+ LG
+ \sum_j(E1_j+E2_j)
+ E3
\Bigr).
$$

Since the real cast of $D$ is positive, dividing by $D$ yields exactly the stated conclusion. The proof uses standard finite-sum lemmas such as `Finset.sum_le_sum`, `Finset.mul_sum`, `Finset.sum_add_distrib`, `Finset.sum_comm`, and `Finset.sum_div`, together with `div_le_iff₀`, `mul_le_mul_of_nonneg_left`, `linarith`, and `nlinarith`.
