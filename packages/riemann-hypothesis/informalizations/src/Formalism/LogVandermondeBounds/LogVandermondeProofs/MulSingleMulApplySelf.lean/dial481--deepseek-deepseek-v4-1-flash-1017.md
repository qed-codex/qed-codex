---
module: "src/Formalism/LogVandermondeBounds/LogVandermondeProofs/MulSingleMulApplySelf.lean"
declarations: ["Formalism.LogVandermondeBounds.product_first_zeroth_parts.eps", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.bas", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.inj_core", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.restr", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.exists_equiv", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.finrankFiberSumZero"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c96971b63a9a63e2a3fc4c35376cc2f234e8d88252a2460c689b53d0d2b9a358", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 4, "verified": 6, "wrong": 2}
---

# Setting

All types in this module lie in `Type` (the lowest universe), not in arbitrary universes. The module is in the namespace `Formalism.LogVandermondeBounds.product_first_zeroth_parts` and opens `Finset`. None of the definitions are marked noncomputable.

There are two ambient sections.

- **Core section.** Variables `{ι H K : Type}` with assumptions `[Fintype ι]`, `[DecidableEq ι]`, `[Group H]`, `[Fintype H]`, `[DecidableEq H]`, `[Field K]`. These are implicit unless a declaration explicitly uses them.
- **Main section.** Variables `{ι H X K : Type}` with assumptions `[Fintype ι]`, `[DecidableEq ι]`, `[Group H]`, `[Fintype H]`, `[DecidableEq H]`, `[Fintype X]`, `[MulAction (ι → H) X]`, `[Field K]`. The group `(ι → H)` acts on `X` by the given action.

We write `δ_{v,c}` for the function `ι → H` which equals `c` at `v` and `1` elsewhere (the Lean notation is `Pi.mulSingle v c`). Multiplication of functions `ι → H` is pointwise.

The module uses the reference-material definitions `ramSub` and `FinrankFiberSumZero`; they are cited but not redefined here.

---

## D1. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.eps`

For a group `H` with decidable equality, a field `K`, and explicit elements `a h : H`, define `eps(a,h) : K` by

$$
\operatorname{eps}(a,h)=
  \begin{cases}
    1, & h=a,\\
    -1, & h=1 \text{ and } h\neq a,\\
    0, & \text{otherwise}.
  \end{cases}
$$

The assumptions actually used are `[Group H]`, `[DecidableEq H]`, and `[Field K]`; no finiteness of `H` is needed.

---

## D2. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.bas`

For an index type `ι` with `[Fintype ι]`, a group `H` with decidable equality, a field `K`, an explicit function

$$
a : \iota \to \{c:H \mid c\neq 1\},
$$

and an explicit function `h : ι → H`, define

$$
\operatorname{bas}(a,h)
  = \prod_{w:\iota} \operatorname{eps}\bigl((a(w):H),\, h(w)\bigr)
  \in K.
$$

The assumptions used are `[Fintype ι]`, `[Group H]`, `[DecidableEq H]`, and `[Field K]`. No finiteness of `H` is needed.

---

## D3. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.mulSingle_mul_apply_ne`

For an index type `ι` with decidable equality, a group `H`, explicit `v w : ι`, `c : H`, `h : ι → H`, and an explicit hypothesis `hw : w ≠ v`, we have

$$
\bigl(\delta_{v,c} * h\bigr)(w) = h(w).
$$

Here multiplication is pointwise. The proof is pointwise: at `w ≠ v`, the `mulSingle` factor is `1`, so `1 * h(w) = h(w)`. It uses the pointwise multiplication formula, the value of `mulSingle` away from `v`, and the identity law. The assumptions needed are only `[DecidableEq ι]` and `[Group H]`; no finiteness or field structure is used.

---

## D4. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.mulSingle_mul_apply_self`

For an index type `ι` with decidable equality, a group `H`, explicit `v : ι`, `c : H`, and `h : ι → H`, we have

$$
\bigl(\delta_{v,c} * h\bigr)(v) = c * h(v).
$$

The proof is pointwise: at `v`, the `mulSingle` factor is `c`. The assumptions needed are only `[DecidableEq ι]` and `[Group H]`.

---

## D5. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.sum_eps`

For a finite group `H` with decidable equality, a field `K`, explicit `a t : H`, and an explicit hypothesis `ha : a ≠ 1`, one has

$$
\sum_{c:H} \operatorname{eps}(a, c * t) = 0
  \quad\text{in }K.
$$

The proof first rewrites

$$
\operatorname{eps}(a,h)
  = \mathbf 1_{h=a} - \mathbf 1_{h=1},
$$

where each indicator is the corresponding `1`/`0` value in `K`. It then reindexes the sum over `c` by the bijection `c ↦ c * t` (multiplication on the right by `t`). The sum of the two indicators is `1 - 1 = 0`; the hypothesis `a ≠ 1` is used to ensure that when `h = a`, the second indicator is `0`, so the displayed identity for `eps` holds. The assumptions used are `[Group H]`, `[Fintype H]`, `[DecidableEq H]`, and `[Field K]`.

---

## D6. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.sum_bas`

In the Core context, for an explicit function

$$
a : \iota \to \{c:H \mid c\neq 1\},
$$

an explicit `v : ι`, and an explicit `h : ι → H`, one has

$$
\sum_{c:H} \operatorname{bas}\bigl(a,\, \delta_{v,c} * h\bigr) = 0
  \quad\text{in }K.
$$

The proof expands `bas` as a product over `w : ι`. The factor at `w = v` is

$$
\operatorname{eps}\bigl((a(v):H),\, c * h(v)\bigr)
$$

by D4, while for `w ≠ v` the factor is independent of `c` and equals

$$
\operatorname{eps}\bigl((a(w):H),\, h(w)\bigr)
$$

by D3. Factoring out the constant product over `w ≠ v`, the sum over `c` becomes a constant times

$$
\sum_{c:H} \operatorname{eps}\bigl((a(v):H),\, c * h(v)\bigr),
$$

which is `0` by D5 because `(a(v):H) ≠ 1`. The assumptions used are the full Core context: `[Fintype ι]`, `[DecidableEq ι]`, `[Group H]`, `[Fintype H]`, `[DecidableEq H]`, and `[Field K]`.

---

## D7. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.bas_avoid`

In the Core context, for explicit functions

$$
a,b : \iota \to \{c:H \mid c\neq 1\},
$$

one has

$$
\operatorname{bas}\bigl(a,\, w \mapsto (b(w):H)\bigr)
  =
  \begin{cases}
    1, & a=b,\\
    0, & a\neq b,
  \end{cases}
$$

where the `if` is valued in `K`.

If `a = b`, then at every `w` the arguments of `eps` are equal to the same non-identity element, so the first branch `h = a` applies and gives `1`; the product is `1`. If `a ≠ b`, choose `w` with `a(w) ≠ b(w)`. Since `b(w) ≠ 1`, at this coordinate neither `h = a(w)` nor `h = 1` holds, so the corresponding `eps` factor is `0`; the product is `0`. The assumptions used are `[Fintype ι]`, `[DecidableEq ι]`, `[Group H]`, `[DecidableEq H]`, and `[Field K]`. No finiteness of `H` is needed.

---

## D8. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.inj_core`

In the Core context, let `ψ : (ι → H) → K`. Suppose:

1. For every `v : ι` and every `h : ι → H`,
   

$$
\sum_{c:H} \psi(\delta_{v,c} * h) = 0.
$$

2. For every `a : ι → {c:H \mid c\neq 1}`,
   

$$
\psi(w \mapsto (a(w):H)) = 0.
$$

Then for every `h : ι → H`,

$$
\psi(h) = 0.
$$

The proof is by strong induction on the number of coordinates `w` for which `h(w) = 1`. If there are no such coordinates, then `h` is of the form `w ↦ (a(w):H)` for a function `a` into the non-identity subtype, and hypothesis (2) gives `ψ(h) = 0`. Otherwise choose `v` with `h(v) = 1`. Apply hypothesis (1) at `v` and `h`. For `c ≠ 1`, the function `δ_{v,c} * h` has one fewer coordinate equal to `1` than `h` (the `v`-coordinate becomes `c`), so by the induction hypothesis `ψ(δ_{v,c} * h) = 0`. The sum therefore reduces to the term `c = 1`. But `δ_{v,1} * h = h`, so `ψ(h) = 0`. The proof uses D3 and D4 to compare coordinates. The assumptions used are the full Core context.

---

## D9. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.restr`

In the Main context, for an explicit type `Q : Type` and an explicit equivalence

$$
e : Q \times (\iota \to H) \simeq X,
$$

define a `K`-linear map

$$
\operatorname{restr}(Q,e) :
  \operatorname{ramSub} \iota H X K
  \longrightarrow
  \bigl(Q \times (\iota \to \{c:H \mid c\neq 1\}) \to K\bigr).
$$

For `φ` in the submodule `ramSub ι H X K` (viewed as a function `X → K`) and for a pair `(ω,a)` with `ω : Q` and `a : ι → {c:H \mid c\neq 1}`, its value is

$$
\operatorname{restr}(Q,e)(\varphi)(\omega,a)
  =
  \varphi\bigl(e(\omega, w \mapsto (a(w):H))\bigr).
$$

Addition and scalar multiplication are pointwise, so this is a linear map. The definition uses the assumptions required by `ramSub` (`[DecidableEq ι]`, `[Group H]`, `[Fintype H]`, `[MulAction (ι → H) X]`, `[Field K]`) together with the equivalence `e`; it does not use finiteness of `ι` or `X`, nor decidable equality on `H`.

---

## D10. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.finrank_core`

In the Main context, let `Q : Type` be a finite type, let

$$
e : Q \times (\iota \to H) \simeq X
$$

be an equivalence, and suppose

$$
\forall (m:\iota \to H)\;(\omega:Q)\;(g:\iota \to H),\qquad
  e(\omega, m*g) = m \bullet e(\omega,g),
$$

where `*` is pointwise multiplication in `ι → H` and `\bullet` is the action on `X`. Then

$$
\operatorname{finrank}_K(\operatorname{ramSub} \iota H X K)
  =
  \operatorname{card}(Q)\,
  (\operatorname{card}(H)-1)^{\operatorname{card}(\iota)}.
$$

Here `card` means `Fintype.card`, and subtraction is natural-number subtraction.

The proof uses the linear map `restr(Q,e)` from D9.

- **Injectivity.** If `restr(φ) = 0`, fix `ω : Q` and set `ψ(h) = φ(e(ω,h))`. The condition `φ ∈ ramSub` together with the equivariance of `e` gives the sum-zero hypothesis of D8. The assumption `restr(φ) = 0` gives the vanishing hypothesis on non-identity functions. D8 yields `ψ(g) = 0` for every `g`, so `φ(e(ω,g)) = 0` for all `ω,g`. Since `e` is surjective, `φ = 0`.
- **Surjectivity.** Given `f : Q \times (\iota \to \{c:H \mid c\neq 1\}) \to K`, define
  

$$
\varphi_0(x)
    =
    \sum_{a : \iota \to \{c:H \mid c\neq 1\}}
    f\bigl((e^{-1}(x))_1, a\bigr)\,
    \operatorname{bas}\bigl(a, (e^{-1}(x))_2\bigr).
$$

  Using the equivariance of `e`, the sum-zero condition for `φ₀` follows from D6: for each `v` and `x = e(ω,g)`, the sum over `c` of `φ₀(δ_{v,c} \bullet x)` becomes a sum over `a` of `f(ω,a)` times `∑_c bas(a, δ_{v,c} * g)`, which is `0`. The identity `restr(φ₀) = f` follows from D7:
  

$$
\operatorname{restr}(\varphi_0)(\omega,a')
    =
    \sum_{a} f(\omega,a)\operatorname{bas}(a, a')
    =
    f(\omega,a').
$$

Thus `restr(Q,e)` is a bijective linear map, hence a linear equivalence. Its codomain is the full function space on

$$
Q \times (\iota \to \{c:H \mid c\neq 1\}),
$$

whose finrank is the cardinality of that domain. Therefore

$$
\operatorname{finrank}_K(\operatorname{ramSub} \iota H X K)
  =
  \operatorname{card}(Q)\cdot
  \operatorname{card}\bigl(\iota \to \{c:H \mid c\neq 1\}\bigr)
  =
  \operatorname{card}(Q)\cdot
  \bigl(\operatorname{card}(H)-1\bigr)^{\operatorname{card}(\iota)}.
$$

The proof uses D9, D8, D6, D7, and the fact that the non-identity subtype of `H` has cardinality `card(H)-1`.

---

## D11. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.exists_equiv`

Let `ι`, `H`, `X` be types in `Type` with assumptions

$$
[\text{Fintype }\iota],\ [\text{DecidableEq }\iota],\ [\text{Group }H],\
  [\text{Fintype }H],\ [\text{Fintype }X],\ [\text{MulAction }(\iota \to H)\ X].
$$

Assume the action is free:

$$
\forall (g:\iota \to H)\;(x:X),\qquad g \bullet x = x \implies g = 1.
$$

Then there exists a type `Q : Type`, a finite type structure on `Q`, and an equivalence

$$
e : Q \times (\iota \to H) \simeq X
$$

such that

$$
\forall (m:\iota \to H)\;(\omega:Q)\;(g:\iota \to H),\qquad
  e(\omega, m*g) = m \bullet e(\omega,g).
$$

The proof constructs `Q` as the quotient of `X` by the orbit equivalence relation of the action of `ι → H`. Using choice, choose a representative `rep(ω) ∈ X` for each orbit `ω`. Define

$$
f : Q \times (\iota \to H) \to X,\qquad
  f(\omega,g) = g \bullet \operatorname{rep}(\omega).
$$

Show `f` is bijective. For injectivity, if `g • rep(ω) = g' • rep(ω')`, then `ω = ω'` because the points lie in the same orbit. Then `(g'^{-1} * g) • rep(ω) = rep(ω)`, so freeness gives `g'^{-1} * g = 1`, hence `g = g'`. For surjectivity, every `x` lies in the orbit of its quotient representative, so `x = g • rep([x])` for some `g`; then `x = f([x], g^{-1})`. Finally, the equivariance condition is exactly associativity of the action:

$$
f(\omega, m*g) = (m*g) \bullet \operatorname{rep}(\omega)
  = m \bullet (g \bullet \operatorname{rep}(\omega))
  = m \bullet f(\omega,g).
$$

The proof uses the orbit quotient, choice of representatives, and freeness; no decidable equality on `H` is required.

---

## D12. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.finrankFiberSumZero`

The theorem `finrankFiberSumZero` proves the proposition `FinrankFiberSumZero` from the reference material. Unfolded, it states:

For all types `ι H X K : Type` with assumptions

$$
[\text{Fintype }\iota],\ [\text{DecidableEq }\iota],\ [\text{Group }H],\
  [\text{Fintype }H],\ [\text{Fintype }X],\ [\text{MulAction }(\iota \to H)\ X],\
  [\text{Field }K],
$$

if the action is free,

$$
\forall (g:\iota \to H)\;(x:X),\quad g \bullet x = x \implies g = 1,
$$

then

$$
\operatorname{finrank}_K(\operatorname{ramSub} \iota H X K)\,
  (\operatorname{card}(H))^{\operatorname{card}(\iota)}
  =
  \operatorname{card}(X)\,
  (\operatorname{card}(H)-1)^{\operatorname{card}(\iota)}.
$$

Here `card` is `Fintype.card` and subtraction is natural-number subtraction.

The proof begins with classical choice, which supplies decidable equality on `H` for the auxiliary arguments (the statement itself does not assume it). Apply D11 to the free action to obtain a finite type `Q`, an equivalence

$$
e : Q \times (\iota \to H) \simeq X,
$$

and the equivariance condition. Apply D10 to get

$$
\operatorname{finrank}_K(\operatorname{ramSub} \iota H X K)
  =
  \operatorname{card}(Q)\,
  (\operatorname{card}(H)-1)^{\operatorname{card}(\iota)}.
$$

The equivalence `e` gives

$$
\operatorname{card}(X)
  =
  \operatorname{card}(Q \times (\iota \to H))
  =
  \operatorname{card}(Q)\,
  (\operatorname{card}(H))^{\operatorname{card}(\iota)}.
$$

Substituting these two identities into the desired equality reduces it to an identity of natural numbers, proved by commutativity and distributivity (`ring`). The proof uses D11, D10, the cardinality of a product and a function type, and classical choice.
