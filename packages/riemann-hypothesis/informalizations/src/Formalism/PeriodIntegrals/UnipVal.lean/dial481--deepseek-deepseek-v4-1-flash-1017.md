---
module: "src/Formalism/PeriodIntegrals/UnipVal.lean"
declarations: ["PI.UnipVal.plc"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "08ae5115e681915574fd8e75388f6a9482562badcd1749fb0432e089133f333c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 2, "verified": 1, "wrong": 1}
---

# Setting

The module is a noncomputable section in the namespace `PI.UnipVal`. It opens `NumberField` and `IsDedekindDomain`.

There is an ambient implicit variable `K : Type`; thus `K` lies in `Type`, not in an arbitrary universe. It is equipped with implicit typeclass assumptions `[Field K]` and `[NumberField K]`. The notation `𝓞 K` denotes the ring of integers of `K`. For a height-one spectrum `w` of `𝓞 K`, the expression `w.asIdeal` denotes its underlying ideal.

All four declarations below are noncomputable. The ambient `K` is used implicitly by D1–D3. D4 is a closed proposition that quantifies over `K` internally.

---

## D1. `PI.UnipVal.vw`

Let `K` be as in the Setting. For every

$$
w : \operatorname{HeightOneSpectrum}(\mathcal O_K)
$$

and every

$$
a : K,
$$

the definition assigns an integer

$$
\operatorname{vw}(w,a)
=
\operatorname{FractionalIdeal.count}_K
\bigl(
w,\,
\operatorname{FractionalIdeal.spanSingleton}
(\operatorname{nonZeroDivisors}(\mathcal O_K), a)
\bigr).
$$

Here `FractionalIdeal.spanSingleton` is applied to the submonoid `nonZeroDivisors (𝓞 K)` of nonzero-divisors of the ring of integers and to the element `a : K`. The return type is `ℤ`.

The parameters are: `K` implicit; `[Field K]` and `[NumberField K]` implicit typeclass arguments; `w` explicit; `a` explicit. There is no proof, since this is a definition.

---

## D2. `PI.UnipVal.plc`

Let `K` be as in the Setting. For every

$$
w : \operatorname{HeightOneSpectrum}(\mathcal O_K),
$$

the definition assigns a natural number

$$
\operatorname{plc}(w)
=
\operatorname{ringChar}\bigl(\mathcal O_K \big/ w.asIdeal\bigr).
$$

Thus `plc w` is the characteristic of the quotient ring of the ring of integers by the ideal underlying `w`. The return type is `ℕ`.

The parameters are: `K` implicit; `[Field K]` and `[NumberField K]` implicit; `w` explicit. There is no proof, since this is a definition.

---

## D3. `PI.UnipVal.ramw`

Let `K` be as in the Setting. For every

$$
w : \operatorname{HeightOneSpectrum}(\mathcal O_K),
$$

the definition assigns an integer

$$
\operatorname{ramw}(w)
=
\operatorname{vw}\bigl(w,\,(\operatorname{plc}(w) : K)\bigr).
$$

Here `plc w`, which is a natural number, is cast to `K`, and then `vw` from D1 is applied. The return type is `ℤ`.

The parameters are: `K` implicit; `[Field K]` and `[NumberField K]` implicit; `w` explicit. The definition uses D1 and D2. There is no proof, since this is a definition.

---

## D4. `PI.UnipVal.UnipVal`

`PI.UnipVal.UnipVal` is a closed proposition, with no parameters. It is the following statement.

For every type `K : Type`, every field structure on `K`, every number field structure on `K`, and every

$$
w : \operatorname{HeightOneSpectrum}(\mathcal O_K),
$$

both of the following hold.

First, for every natural number `n`, if `n ≠ 0`, then

$$
\operatorname{vw}\bigl(w,\,(n : K)\bigr)
=
\operatorname{ramw}(w)
\cdot
\bigl(\operatorname{padicValNat}(\operatorname{plc}(w), n) : \mathbb Z\bigr).
$$

The left side is an integer. On the right side, `ramw w` is an integer, and the natural number `padicValNat (plc w) n` is cast to `ℤ` before multiplication.

Second, for all natural numbers `g₁`, `g₂`, and `a`, if `g₁` is prime, `g₂` is prime, and `g₁ ≠ g₂`, then

$$
\left(
\operatorname{vw}\left(
w,\,
\left(\left(g_1^a g_2^a : \mathbb N\right) : K\right)
\right)
: \mathbb R
\right)
=
\bigl(\operatorname{ramw}(w) : \mathbb R\bigr)
\cdot
\begin{cases}
(a : \mathbb R), &
\text{if } \operatorname{plc}(w)=g_1
\text{ or } \operatorname{plc}(w)=g_2,\\[2mm]
0, &
\text{otherwise}.
\end{cases}
$$

The condition in the case split is the disjunction

$$
\operatorname{plc}(w)=g_1 \ \lor\ \operatorname{plc}(w)=g_2.
$$

The expression $g_1^a g_2^a$ is computed in `ℕ` before being cast to `K`. The value of `vw` is then cast to `ℝ`. The right side casts `ramw w` to `ℝ` and, in the first case, casts `a` to `ℝ`.

Inside the proposition, the quantifiers bind `K` explicitly, the field and number field structures are instance-implicit, and `w`, `n`, `g₁`, `g₂`, `a` are explicit. This declaration defines a proposition; it is not a theorem and has no proof.
