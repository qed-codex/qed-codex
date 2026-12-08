---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicMackeyProofs/AbsorbLocalConditions.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.errGood_nonneg", "Formalism.EigenvalueLevelCeiling.onSum_of", "Formalism.EigenvalueLevelCeiling.absorb_local_conditions"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2ab364eae4389a6c12725edec8edcbb564d8e160e6a552472ac1aa846d594505", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.EigenvalueLevelCeiling`. It opens the namespaces `Module`, `NumberField`, `IsDedekindDomain`, and `Formalism.DivisionValues`. There are no ambient variables, section hypotheses, universe parameters, or local notation declarations. The only numeric types appearing in the declarations are the standard types `ℕ` and `ℝ`; no declaration requires a type living in an arbitrary universe. The module introduces no new definitions, structures, or classes; it contains only the three theorem declarations below. The theorems themselves are not marked noncomputable. All names such as `errGood`, `PlaceSum`, `RamBasic`, `ErrSumGood`, `OnSum`, and `AbsorbOn` are understood as in the reference material.

---

## D1. `Formalism.EigenvalueLevelCeiling.errGood_nonneg`

This theorem has the following explicit parameters, in order:

- real numbers `Y`, `X2`, `A1`, `A2`, `kw`, `T`;
- functions `th : ℕ → ℝ` and `add : ℕ → ℝ`;
- hypotheses
  - `hA1 : 0 ≤ A1`,
  - `hA2 : 0 ≤ A2`,
  - `hkw : 0 ≤ kw`,
  - `hT : 0 ≤ T`,
  - `hth : ∀ p : ℕ, 0 ≤ th p`,
  - `hadd : ∀ p : ℕ, 0 ≤ add p`;
- a natural number `p : ℕ`.

The conclusion is

$$
0 \le \operatorname{errGood}(Y,X2,A1,A2,kw,T,th,add,p).
$$

The proof first records that the natural cast `(p : ℝ)` is nonnegative. It then proves nonnegativity of the four summands

$$
\frac{A1}{(p:\mathbb R)},\qquad
kw\cdot th(p),\qquad
T\cdot add(p),\qquad
\frac{A2}{(p:\mathbb R)^2},
$$

using respectively `hA1`, `hkw` together with `hth p`, `hT` together with `hadd p`, and `hA2` together with nonnegativity of a square. It unfolds the definition of `errGood` and splits on the condition `(p : ℝ) ≤ Y`. In the branch where the condition holds, the expression is a sum of nonnegative terms plus `2`, and the inner conditional contribution is either `0` or `A2 / (p : ℝ)^2`, hence nonnegative. In the branch where the condition fails, the value is `0`. In both branches linear arithmetic gives the result.

---

## D2. `Formalism.EigenvalueLevelCeiling.onSum_of`

This theorem has three explicit hypotheses, in this order:

- `hP : PlaceSum`;
- `hR : RamBasic`;
- `hE : ErrSumGood`.

The conclusion is

$$
\operatorname{OnSum}.
$$

The proof unfolds `OnSum` and fixes a number field `K`, a finite set `S` of height-one spectra of the ring of integers of `K`, a finite set `Bad` of natural numbers, a function `eb : ℕ → ℝ` with `∀ p, 0 ≤ eb p`, and the remaining parameters and hypotheses appearing in `OnSum`, including `Y`, `X2`, `A1`, `A2`, `kw`, `T`, `Cth`, `Cadd`, the functions `th` and `add`, the hypothesis `PrimeSums Y X2 T Cth Cadd th add`, a function `errl`, and the pointwise comparison of `errl w` with either `eb (plc w)` or `errGood ... (plc w)` according as `plc w ∈ Bad`.

The proof defines an auxiliary function

$$
X(p)=
\begin{cases}
eb(p), & p\in Bad,\\
\operatorname{errGood}(Y,X2,A1,A2,kw,T,th,add,p), & p\notin Bad.
\end{cases}
$$

It shows `X p ≥ 0` for every `p`: in the bad case by the nonnegativity hypothesis on `eb`, and in the good case by D1, `errGood_nonneg`.

It also records that `lw w ≥ 0` for every height-one spectrum `w`, because `lw w` is a logarithm of a natural cast divided by a nonnegative natural cast, and that `(ramw w : ℝ) ≥ 0`, using the second conjunct of `RamBasic`, which gives `1 ≤ ramw w`.

From the pointwise hypothesis on `errl`, together with the nonnegativity of `lw w` and `ramw w`, the proof obtains

$$
\sum_{w\in S} lw(w)\cdot (ramw(w)\cdot errl(w))
\le
\sum_{w\in S} lw(w)\cdot (ramw(w)\cdot X(plc(w))).
$$

It then applies `hP : PlaceSum` to `K`, `S`, `X`, and the nonnegativity of `X`, obtaining

$$
\sum_{w\in S} lw(w)\cdot (ramw(w)\cdot X(plc(w)))
\le
\sum_{p\in S.\mathrm{image}(plc)} \log(p)\cdot X(p).
$$

The image sum is split by membership in `Bad`:

$$
\sum_{p\in S.\mathrm{image}(plc)} \log(p)X(p)
=
\sum_{\substack{p\in S.\mathrm{image}(plc)\\p\in Bad}} \log(p)X(p)
+
\sum_{\substack{p\in S.\mathrm{image}(plc)\\p\notin Bad}} \log(p)X(p).
$$

On the bad part, `X(p)=eb(p)`, and the filtered image is a subset of `Bad`; since `log p ≥ 0` and `eb p ≥ 0`, this part is at most

$$
\sum_{p\in Bad} \log(p)\,eb(p).
$$

On the nonbad part, `X(p)=errGood(...)`. Every `p` in this filtered image is prime, because `p = plc(w)` for some `w` and the first conjunct of `RamBasic` states that `plc(w)` is prime. Therefore the hypothesis `hE : ErrSumGood` applies to the finite set

$$
(S.\mathrm{image}(plc))\cap \{p:p\notin Bad\},
$$

giving

$$
\sum_{\substack{p\in S.\mathrm{image}(plc)\\p\notin Bad}} \log(p)\,\operatorname{errGood}(\dots,p)
\le
2\left(A1\log Y+kw\,Cth+Cadd+\frac{2.04A2}{X2}+1.02Y\right).
$$

Combining these inequalities by linear arithmetic yields the conclusion of `OnSum`.

---

## D3. `Formalism.EigenvalueLevelCeiling.absorb_local_conditions`

This theorem has no explicit hypotheses and no explicit parameters. Its conclusion is

$$
\operatorname{AbsorbOn}.
$$

The proof unfolds `AbsorbOn` and then works entirely with elementary real inequalities. The context after unfolding consists of the variables and hypotheses of `AbsorbOn`; in particular it fixes real numbers `C`, `Cb`, `L`, `xe`, `f`, `m`, `b`, `k`, `ws`, `Se`, `Y`, `X2`, `bad` and the inequalities stated in `AbsorbOn`.

From the hypotheses one derives that `C`, `f`, `m`, `L` are nonnegative, that `k > 0`, that `X2 > 0`, that `xe ≥ 1`, and that `log k ≥ 0`. The proof sets, in effect,

$$
Q=f\cdot m\cdot b\cdot L\cdot xe,
$$

and records `Q ≥ 0`.

The main auxiliary inequalities established are:

- From `log k ≤ L` and `ws ≤ 2fb`,
  

$$
\log k\cdot m\cdot ws \le 2fmbL.
$$

- From `k\cdot Se\cdot L \le m\cdot b`,
  

$$
f\cdot(k\cdot Se\cdot L)\le f\cdot(m\cdot b).
$$

- From `log Y ≤ 2L` and the previous bounds,
  

$$
(\log k\cdot m\cdot ws+f\cdot k\cdot Se)\cdot \log Y \le 6Q.
$$

  Hence, multiplying by the nonnegative `C`,
  

$$
C\bigl((\log k\cdot m\cdot ws+f\cdot k\cdot Se)\log Y\bigr)\le 6CQ.
$$

- Also `ws ≤ 2Q`, so
  

$$
C^2 ws \le 2C^2Q.
$$

- The inequalities `m b ≤ Q` and `C ≥ 1` give
  

$$
C(m b)\le C Q,\qquad C ws \le 2C Q.
$$

- Since `k > 0`,
  

$$
C k\,ws\,\frac{C}{k}=C^2 ws.
$$

- Since `k ≤ X2` and `X2 > 0`,
  

$$
\frac{2.04\,(C k\,ws)}{X2}\le 2.04\,(C ws)\le 4.08\,C Q.
$$

- From `bad ≤ Cb(fmbL)` and `xe ≥ 1`,
  

$$
bad\le Cb\,Q.
$$

- From `Y ≤ m b`, `m b ≤ Q`, and `12 f m b ≤ 12 Q`, one also gets
  

$$
12 f m b\le 12Q,\qquad 1.02Y\le 1.02Q.
$$

Substituting these bounds into the left-hand side of the target inequality gives an upper bound whose `C`-coefficient is below `25C`, with the remaining constant slack absorbed using `C ≥ 1`. More explicitly, the term

$$
2C\bigl((\log k\cdot m\cdot ws+f\cdot k\cdot Se)\log Y\bigr)
$$

is at most `12C Q`; the term

$$
2C k\,ws\,\frac{C}{k}
$$

is at most `4C^2 Q`; the terms involving `C(mb)` and the `2.04` quotient contribute at most `2C Q` and `8.16C Q`; the `bad` term is at most `Cb Q`; and the remaining `12 f m b` and `2\cdot 1.02Y` terms are absorbed by the slack in the coefficient `25C` and the constant `12`. Therefore the left-hand side is at most

$$
(4C^2+25C+Cb+12)\,Q,
$$

which is exactly the right-hand side of the desired inequality since

$$
Q=xe\cdot(f\cdot m\cdot b\cdot L).
$$

The proof finishes by linear arithmetic. No earlier theorem from this module is used in this proof.
