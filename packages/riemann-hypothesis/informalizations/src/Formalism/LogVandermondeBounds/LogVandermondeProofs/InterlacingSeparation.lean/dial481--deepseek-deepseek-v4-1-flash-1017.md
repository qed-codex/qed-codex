---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/InterlacingSeparation.lean"
declarations: ["Formalism.LogVandermondeBounds.flipTwoThree.term_le_B0", "Formalism.LogVandermondeBounds.flipTwoThree.loss_bound_nonneg", "Formalism.LogVandermondeBounds.flipTwoThree.len_nonneg", "Formalism.LogVandermondeBounds.flipTwoThree.mem_Iset_of", "Formalism.LogVandermondeBounds.flipTwoThree.Iset_disj", "Formalism.LogVandermondeBounds.flipTwoThree.sep_self_ne_zero", "Formalism.LogVandermondeBounds.flipTwoThree.card_erase_Iset", "Formalism.LogVandermondeBounds.flipTwoThree.factor_bound", "Formalism.LogVandermondeBounds.flipTwoThree.sep_self_abs", "Formalism.LogVandermondeBounds.flipTwoThree.sep_other_zero", "Formalism.LogVandermondeBounds.flipTwoThree.interlacing_separation"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6561854a6027a41cc44c1b7860b4a7a93a1887313cb4064caa20718e18b9d11e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 0, "verified": 11, "wrong": 0}
---

# Setting

All declarations live in the namespace `Formalism.LogVandermondeBounds.flipTwoThree`, and the module opens `Finset`. There are no global variables or section hypotheses: each theorem quantifies its own natural number `n`, its functions, and its other parameters. All types involved are ordinary types in `Type` (universe 0): `ℕ`, `ℤ`, `Fin n`, and function types between them.

In the statements below, for `i : Fin n`, the notation `i.castSucc` denotes the embedding of `i` into `Fin (n+1)` with the same value, while `i.succ` denotes the embedding with value increased by one. Also `(i : ℤ)` denotes the integer coercion of the underlying natural number. In expressions involving `lam : Fin (n+1) → ℤ`, the symbols `0` and `Fin.last n` refer to the first and last elements of `Fin (n+1)`.

The module introduces no definitions, structures, classes, or instances; it contains eleven theorem/lemma declarations. The reference definitions `Interlace`, `B0`, `len`, `Iset`, `ev`, `sep`, and `InterlacingSeparation` are used as named objects.

---

## D1. `Formalism.LogVandermondeBounds.flipTwoThree.term_le_B0`

Let `n : ℕ`, `lam : Fin (n+1) → ℤ`, `nu : Fin n → ℤ`, let `h : Interlace lam nu`, and let `i : Fin n`. Then

$$
\nu_i-\lambda_{i.\mathrm{succ}}\le B_0(\lambda,\nu).
$$

Here the left side is the single summand of `B0 lam nu` indexed by `i`.

Proof: one unfolds `B0` as the sum over all `k : Fin n` of `nu k - lam k.succ`. From `h.2 k` one gets `lam k.succ ≤ nu k`, so every summand is nonnegative. The lemma `Finset.single_le_sum` then bounds the full sum below by the single summand indexed by `i`. The final inequality is closed by linear arithmetic.

---

## D2. `Formalism.LogVandermondeBounds.flipTwoThree.loss_bound_nonneg`

Let `n : ℕ`, `lam : Fin (n+1) → ℤ`, `nu : Fin n → ℤ`, and let `h : Interlace lam nu`. Then

$$
0\le B_0(\lambda,\nu).
$$

Proof: unfold `B0` as a finite sum. For each `k : Fin n`, the interlacing hypothesis `h.2 k` gives `lam k.succ ≤ nu k`, hence `0 ≤ nu k - lam k.succ`. The result follows from `Finset.sum_nonneg`.

---

## D3. `Formalism.LogVandermondeBounds.flipTwoThree.len_nonneg`

Let `n : ℕ`, `lam : Fin (n+1) → ℤ`, `nu : Fin n → ℤ`, let `h : Interlace lam nu`, and let `i : Fin n`. Then

$$
0\le \operatorname{len}(\lambda,i).
$$

Equivalently,

$$
0\le \lambda_{i.\mathrm{castSucc}}-\lambda_{i.\mathrm{succ}}.
$$

Proof: the hypothesis `h.2 i` gives

$$
\lambda_{i.\mathrm{succ}}\le \nu_i\le \lambda_{i.\mathrm{castSucc}}.
$$

Thus `lam i.succ ≤ lam i.castSucc`, which is exactly the nonnegativity of `len lam i`. The proof uses linear arithmetic.

---

## D4. `Formalism.LogVandermondeBounds.flipTwoThree.mem_Iset_of`

Let `n : ℕ`, `lam : Fin (n+1) → ℤ`, `nu' : Fin n → ℤ`, `b : ℤ`, let `h' : Interlace lam nu'`, let `hb : B0 lam nu' = b`, and let `i : Fin n`. Then

$$
\nu'_i\in \operatorname{Iset}(\lambda,b,i).
$$

Proof: by D1 applied to `h'` and `i`,

$$
\nu'_i-\lambda_{i.\mathrm{succ}}\le B_0(\lambda,\nu')=b.
$$

Also `h'.2 i` gives `lam i.succ ≤ nu' i` and `nu' i ≤ lam i.castSucc`, hence

$$
\nu'_i-\lambda_{i.\mathrm{succ}}\le \lambda_{i.\mathrm{castSucc}}-\lambda_{i.\mathrm{succ}}
=\operatorname{len}(\lambda,i).
$$

Therefore

$$
\nu'_i-\lambda_{i.\mathrm{succ}}\le \min(\operatorname{len}(\lambda,i),b).
$$

Combining this with the lower bound `lam i.succ ≤ nu' i` gives membership in the integer interval

$$
[\lambda_{i.\mathrm{succ}},\,\lambda_{i.\mathrm{succ}}+\min(\operatorname{len}(\lambda,i),b)],
$$

which is precisely `Iset lam b i`. The proof uses D1 and linear arithmetic.

---

## D5. `Formalism.LogVandermondeBounds.flipTwoThree.Iset_disj`

Let `n : ℕ`, `lam : Fin (n+1) → ℤ`, let `ha : Antitone lam`, let `b : ℤ`, let `i j : Fin n`, and assume `hij : i ≠ j`. Then the two shifted finite sets

$$
(\operatorname{Iset}(\lambda,b,i))\text{ shifted by }-(i:\mathbb Z)
$$

and

$$
(\operatorname{Iset}(\lambda,b,j))\text{ shifted by }-(j:\mathbb Z)
$$

are disjoint. More explicitly,

$$
\operatorname{Disjoint}\left(
(\operatorname{Iset}(\lambda,b,i)).\mathrm{image}(y\mapsto y-(i:\mathbb Z)),
(\operatorname{Iset}(\lambda,b,j)).\mathrm{image}(y\mapsto y-(j:\mathbb Z))
\right).
$$

Proof: suppose an integer `x` belonged to both shifted images. Then there are `y ∈ Iset lam b i` and `z ∈ Iset lam b j` with

$$
x=y-(i:\mathbb Z)=z-(j:\mathbb Z).
$$

From membership in the corresponding `Iset`, one has

$$
y\le \lambda_{i.\mathrm{succ}}+\min(\operatorname{len}(\lambda,i),b)
\le \lambda_{i.\mathrm{castSucc}},
$$

and similarly for `z`. The proof splits into the two possible orderings of the underlying natural values of `i` and `j`. If `i<j`, antitonicity of `lam` gives

$$
\lambda_{j.\mathrm{castSucc}}\le \lambda_{i.\mathrm{succ}},
$$

and the integer index inequality `(i:ℤ)<(j:ℤ)` together with the interval bounds contradicts `x=y-i=z-j`. The case `j<i` is symmetric. The proof uses `Finset.disjoint_left`, the bound `min ≤ len`, antitonicity of `lam`, and integer linear arithmetic.

---

## D6. `Formalism.LogVandermondeBounds.flipTwoThree.sep_self_ne_zero`

Let `n : ℕ`, `lam : Fin (n+1) → ℤ`, `nu : Fin n → ℤ`, and let `h : Interlace lam nu`. Then

$$
\operatorname{sep}(\lambda,\nu,\nu)\ne 0.
$$

Proof: unfold `sep` as the product over all `i : Fin n` and all `y` in

$$
(\operatorname{Iset}(\lambda,B_0(\lambda,\nu),i))\setminus\{\nu_i\}
$$

of `ev nu (y - i)`. It suffices to show every factor is nonzero. Fix such `i` and `y`; then `y ∈ Iset lam (B0 lam nu) i` and `y ≠ nu i`. Suppose some factor in the product defining `ev nu (y-i)` vanished, say for index `j`. If `j=i`, then the vanishing equation gives `y=nu i`, contradicting the erase condition. If `j≠i`, then

$$
y-(i:\mathbb Z)=\nu_j-(j:\mathbb Z).
$$

The left side lies in the shifted image of `Iset lam (B0 lam nu) i`. The right side lies in the shifted image of `Iset lam (B0 lam nu) j`, because D4 shows `nu j ∈ Iset lam (B0 lam nu) j`. This contradicts D5 applied to `h.1` and `i≠j`. Hence all factors are nonzero. The proof uses D4, D5, and the product-nonzero criterion.

---

## D7. `Formalism.LogVandermondeBounds.flipTwoThree.card_erase_Iset`

Let `n : ℕ`, `lam : Fin (n+1) → ℤ`, `nu : Fin n → ℤ`, let `h : Interlace lam nu`, and let `i : Fin n`. Then

$$
\left|(\operatorname{Iset}(\lambda,B_0(\lambda,\nu),i))\setminus\{\nu_i\}\right|
=
\left(\min(\operatorname{len}(\lambda,i),B_0(\lambda,\nu))\right).\mathrm{toNat}.
$$

Proof: D4 shows `nu i ∈ Iset lam (B0 lam nu) i`, so erasing `nu i` decreases the cardinality by one. The set `Iset lam (B0 lam nu) i` is the integer interval

$$
[\lambda_{i.\mathrm{succ}},\,\lambda_{i.\mathrm{succ}}+m],
\quad
m=\min(\operatorname{len}(\lambda,i),B_0(\lambda,\nu)).
$$

The integer `m` is nonnegative: `len lam i` is nonnegative by D3, and `B0 lam nu` is nonnegative by D2. The cardinality of an integer interval from `a` to `a+m` is `m.toNat`. The proof uses D4, D3, D2, the formula for the cardinality of an integer interval, and linear arithmetic.

---

## D8. `Formalism.LogVandermondeBounds.flipTwoThree.factor_bound`

Let `n : ℕ`, `lam : Fin (n+1) → ℤ`, `nu : Fin n → ℤ`, let `h : Interlace lam nu`, let `i j : Fin n`, let `y : ℤ`, and assume

$$
y\in \operatorname{Iset}(\lambda,B_0(\lambda,\nu),i).
$$

Then

$$
\left|\nu_j-(j:\mathbb Z)-\bigl(y-(i:\mathbb Z)\bigr)\right|
\le
\lambda_0-\lambda_{\mathrm{last}(n)}+n+1.
$$

Proof: from `y ∈ Iset lam (B0 lam nu) i`, one gets

$$
\lambda_{i.\mathrm{succ}}\le y
\le \lambda_{i.\mathrm{succ}}+\min(\operatorname{len}(\lambda,i),B_0(\lambda,\nu))
\le \lambda_{i.\mathrm{castSucc}}.
$$

From `h.2 j`, one gets

$$
\lambda_{j.\mathrm{succ}}\le \nu_j\le \lambda_{j.\mathrm{castSucc}}.
$$

Antitonicity of `lam` gives

$$
\lambda_{\mathrm{last}(n)}\le \lambda_{j.\mathrm{succ}},
\qquad
\lambda_{j.\mathrm{castSucc}}\le \lambda_0,
$$

and similarly the interval for `y` lies between the last and first values of `lam`. Since `i` and `j` have natural values between `0` and `n-1`, the integer expression

$$
\nu_j-j-(y-i)
$$

is bounded above and below by `lam 0 - lam (Fin.last n) + n + 1` in absolute value. The proof rewrites the absolute-value inequality as two linear inequalities and closes them by `omega`.

---

## D9. `Formalism.LogVandermondeBounds.flipTwoThree.sep_self_abs`

Let `n : ℕ`, `lam : Fin (n+1) → ℤ`, `nu : Fin n → ℤ`, and let `h : Interlace lam nu`. Then

$$
|\operatorname{sep}(\lambda,\nu,\nu)|
\le
\left(\lambda_0-\lambda_{\mathrm{last}(n)}+n+1\right)^{
n\cdot \sum_{i:Fin\,n}
\left(\min(\operatorname{len}(\lambda,i),B_0(\lambda,\nu))\right).\mathrm{toNat}
}.
$$

Proof: set

$$
W=\lambda_0-\lambda_{\mathrm{last}(n)}+n+1.
$$

For each `i : Fin n`, let

$$
m_i=\left(\min(\operatorname{len}(\lambda,i),B_0(\lambda,\nu))\right).\mathrm{toNat}.
$$

By D7, the erased set in the inner product for `i` has cardinality `m_i`. For each `y` in that erased set, the factor

$$
\operatorname{ev}(\nu,y-i)=\prod_{j:Fin\,n}\bigl(\nu_j-j-(y-i)\bigr)
$$

is a product of `n` factors, each bounded in absolute value by `W` by D8. Hence

$$
|\operatorname{ev}(\nu,y-i)|\le W^n.
$$

Taking the product over the `m_i` values of `y` gives the bound

$$
W^{n\cdot m_i}
$$

for the absolute value of the inner product indexed by `i`. Taking the product over all `i` and combining the exponents gives

$$
|\operatorname{sep}(\lambda,\nu,\nu)|
\le
\prod_{i:Fin\,n} W^{n\cdot m_i}
=
W^{n\cdot \sum_i m_i}.
$$

The proof uses D7 for the cardinalities, D8 for the individual factor bound, and standard product and power identities.

---

## D10. `Formalism.LogVandermondeBounds.flipTwoThree.sep_other_zero`

Let `n : ℕ`, `lam : Fin (n+1) → ℤ`, `nu nu' : Fin n → ℤ`, let `h' : Interlace lam nu'`, assume

$$
B_0(\lambda,\nu')=B_0(\lambda,\nu),
$$

and assume `nu' ≠ nu`. Then

$$
\operatorname{sep}(\lambda,\nu,\nu')=0.
$$

Proof: since `nu' ≠ nu`, there is some `i : Fin n` with `nu' i ≠ nu i`. In the product defining `sep lam nu nu'`, look at the factor indexed by this `i`. Inside that factor, take the term indexed by `y=nu' i`. D4 applied to `h'` and the equality of `B0` values gives

$$
\nu'_i\in \operatorname{Iset}(\lambda,B_0(\lambda,\nu),i).
$$

The choice `nu' i ≠ nu i` shows this `y` lies in the erased set

$$
(\operatorname{Iset}(\lambda,B_0(\lambda,\nu),i))\setminus\{\nu_i\}.
$$

Now `ev nu' (nu' i - i)` is a product over all `j : Fin n`; the factor with `j=i` is

$$
\nu'_i-i-(\nu'_i-i)=0.
$$

Thus the inner product is zero, and consequently the whole product `sep lam nu nu'` is zero. The proof uses D4 and the product-zero criterion.

---

## D11. `Formalism.LogVandermondeBounds.flipTwoThree.interlacing_separation`

The theorem asserts the proposition `InterlacingSeparation`. Unfolding the reference definition, it says:

For every `n : ℕ`, every `lam : Fin (n+1) → ℤ`, and every `nu : Fin n → ℤ`, if

$$
\operatorname{Interlace}(\lambda,\nu),
$$

then the following five assertions hold, in order:

1. For every `nu' : Fin n → ℤ`, if `Interlace lam nu'` and `B0 lam nu' = B0 lam nu`, then for every `i : Fin n`,
   

$$
\nu'_i\in \operatorname{Iset}(\lambda,B_0(\lambda,\nu),i).
$$

2. For every `i j : Fin n`, if `i ≠ j`, then
   

$$
\operatorname{Disjoint}\left(
   (\operatorname{Iset}(\lambda,B_0(\lambda,\nu),i)).\mathrm{image}(y\mapsto y-(i:\mathbb Z)),
   (\operatorname{Iset}(\lambda,B_0(\lambda,\nu),j)).\mathrm{image}(y\mapsto y-(j:\mathbb Z))
   \right).
$$

3. 
   

$$
\operatorname{sep}(\lambda,\nu,\nu)\ne 0.
$$

4. 
   

$$
|\operatorname{sep}(\lambda,\nu,\nu)|
   \le
   \left(\lambda_0-\lambda_{\mathrm{last}(n)}+n+1\right)^{
   n\cdot \sum_{i:Fin\,n}
   \left(\min(\operatorname{len}(\lambda,i),B_0(\lambda,\nu))\right).\mathrm{toNat}
   }.
$$

5. For every `nu' : Fin n → ℤ`, if `Interlace lam nu'`, `B0 lam nu' = B0 lam nu`, and `nu' ≠ nu`, then
   

$$
\operatorname{sep}(\lambda,\nu,\nu')=0.
$$

Proof: introduce `n`, `lam`, `nu`, and the hypothesis `h : Interlace lam nu`. The proof supplies the five conjuncts in the stated order. The first conjunct is D4 with `b = B0 lam nu`. The second is D5 applied to `h.1`, with `b = B0 lam nu`. The third is D6 applied to `h`. The fourth is D9 applied to `h`. The fifth is D10. Thus the five earlier lemmas combine exactly into the proposition `InterlacingSeparation`.
