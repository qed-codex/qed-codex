---
module: "src/Formalism/LogVandermondeBounds/FinrankFiberSumZero.lean"
declarations: ["Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.opU", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.opD", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.diaP", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.diaV", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.nmP", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.nmV", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.trV", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.trP", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.AdjointReformulated", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.DualCompositionReformulated", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.CompositionWithDual", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.EquivarianceReformulated", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.UnitsSumZero", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.ramSub", "Formalism.LogVandermondeBounds.product_first_zeroth_parts.FinrankFiberSumZero"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5ae6d85025f55c02c6d64c98082fbf1580ff2470318f899db43846e67e2f9b87", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 0, "verified": 16, "wrong": 0}
---

# Setting

This module is in the namespace `Formalism.LogVandermondeBounds.product_first_zeroth_parts` and uses the `Finset` notation convention. The first group of definitions is made in a section with universe-polymorphic types `k` and `R`, a field structure and finite/decidable-equality assumptions on `k`, a natural number `r`, and a commutative-ring structure on `R`. Individual declarations use only the parts of that context that their definitions require.

The notation `Fin r` denotes the standard finite type with `r` elements, `kˣ` denotes the group of units of the field `k`, and finite sums are over `Finset.univ`. The symbol `•` denotes pointwise scalar multiplication of functions by an element of `k` in `diaP` and `diaV`, and the given group action in `ramSub` and `FinrankFiberSumZero`. The expression `Pi.mulSingle v c` denotes the element of the product group `ι → H` which is `c` in coordinate `v` and the identity in every other coordinate.

No declaration is marked noncomputable.

In the closed propositions from D10 onward, the quantified types are ordinary `Type`, not universe-polymorphic `Type*`. In D15 and D16 all of `ι`, `H`, `X`, and `K` are ordinary `Type`.

---

## D1. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.pair`

Implicitly over a field `k` and a natural number `r`, and explicitly for two vectors `f, x : Fin r → k`, the definition returns

$$
\mathrm{pair}(f,x)=\sum_{i:\mathrm{Fin}\,r} f_i x_i.
$$

The field `k` is universe-polymorphic. The explicit arguments are `f` and `x`. This definition does not use finiteness of `k`, decidable equality on `k`, or the ring `R`.

---

## D2. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.opU`

Implicitly over a finite field `k` with decidable equality, a natural number `r`, and a commutative ring `R`. The explicit arguments are a function `ψ : (Fin r → k) → R` and a vector `f : Fin r → k`. The definition is

$$
\mathrm{opU}(\psi,f)
=
\sum_{\substack{x:\mathrm{Fin}\,r\to k\\ \mathrm{pair}(f,x)=1}} \psi(x).
$$

Thus one sums `ψ` over all vectors `x` whose pairing with `f` equals `1`. The assumptions on `k` make the filtered finite sum available, and the commutative-ring structure on `R` supplies addition of the summands.

---

## D3. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.opD`

With the same implicit finite-field and commutative-ring context as `opU`, the explicit arguments are a function `φ : (Fin r → k) → R` and a vector `x : Fin r → k`. The definition is

$$
\mathrm{opD}(\phi,x)
=
\sum_{\substack{f:\mathrm{Fin}\,r\to k\\ \mathrm{pair}(f,x)=1}} \phi(f).
$$

Thus one sums `φ` over all vectors `f` whose pairing with `x` equals `1`.

---

## D4. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.diaP`

Implicitly over a field `k`, a natural number `r`, and a type `R` used as codomain. The surrounding section has a commutative-ring assumption on `R`, but this definition itself uses no operations on `R`. The explicit arguments are a unit `c : kˣ`, a function `φ : (Fin r → k) → R`, and a vector `f : Fin r → k`. The definition is

$$
\mathrm{diaP}(c,\phi,f)
=
\phi(c \bullet f),
$$

where `c` is coerced to an element of `k`, and `c • f` is the pointwise scalar multiple of the vector `f` by `c`.

---

## D5. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.diaV`

Implicitly over a field `k`, a natural number `r`, and a type `R` used as codomain. The explicit arguments are a unit `c : kˣ`, a function `ψ : (Fin r → k) → R`, and a vector `x : Fin r → k`. The definition is

$$
\mathrm{diaV}(c,\psi,x)
=
\psi(c^{-1} \bullet x),
$$

where `c⁻¹` is the inverse unit, coerced to an element of `k`, and the action on `x` is pointwise scalar multiplication.

---

## D6. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.nmP`

Implicitly over a finite field `k` with decidable equality, a natural number `r`, and a commutative ring `R`. The explicit arguments are `φ : (Fin r → k) → R` and `f : Fin r → k`. The definition is

$$
\mathrm{nmP}(\phi,f)
=
\sum_{c:k^\times} \mathrm{diaP}(c,\phi,f)
=
\sum_{c:k^\times} \phi(c \bullet f).
$$

Thus it sums over all units of `k` the values of `φ` on the scalar multiples of `f`.

---

## D7. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.nmV`

Implicitly over a finite field `k` with decidable equality, a natural number `r`, and a commutative ring `R`. The explicit arguments are `ψ : (Fin r → k) → R` and `x : Fin r → k`. The definition is

$$
\mathrm{nmV}(\psi,x)
=
\sum_{c:k^\times} \mathrm{diaV}(c,\psi,x)
=
\sum_{c:k^\times} \psi(c^{-1} \bullet x).
$$

---

## D8. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.trV`

Implicitly over a finite field `k` with decidable equality, a natural number `r`, and a commutative ring `R`. The explicit argument is `ψ : (Fin r → k) → R`. The definition is

$$
\mathrm{trV}(\psi)
=
\sum_{\substack{x:\mathrm{Fin}\,r\to k\\ x\ne 0}} \psi(x).
$$

Thus it is the sum of `ψ` over all nonzero vectors in `Fin r → k`.

---

## D9. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.trP`

Implicitly over a finite field `k` with decidable equality, a natural number `r`, and a commutative ring `R`. The explicit argument is `φ : (Fin r → k) → R`. The definition is

$$
\mathrm{trP}(\phi)
=
\sum_{\substack{f:\mathrm{Fin}\,r\to k\\ f\ne 0}} \phi(f).
$$

Thus it is the sum of `φ` over all nonzero vectors in `Fin r → k`.

---

## D10. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.AdjointReformulated`

This is the closed proposition stating the following. For every ordinary type `k` with a field structure, finiteness, and decidable equality; for every natural number `r`; and for every ordinary type `R` with a commutative-ring structure; for all functions

$$
\psi,\phi : (\mathrm{Fin}\,r\to k)\to R,
$$

one has

$$
\sum_{f:\mathrm{Fin}\,r\to k} \mathrm{opU}(\psi,f)\,\phi(f)
=
\sum_{x:\mathrm{Fin}\,r\to k} \psi(x)\,\mathrm{opD}(\phi,x).
$$

Both sums are finite sums in `R`. This declaration defines a proposition; it contains no proof.

---

## D11. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.DualCompositionReformulated`

This is the closed proposition stating the following. For every ordinary finite field `k` with decidable equality, every natural number `r`, and every ordinary commutative ring `R`, if `2 ≤ r`, then for every `ψ : (Fin r → k) → R` and every nonzero `x : Fin r → k`, the following equality holds in `R`:

$$
\mathrm{opD}(\mathrm{opU}(\psi),x)
=
|k|^{\,r-1}\psi(x)
-
|k|^{\,r-2}\mathrm{nmV}(\psi,x)
+
|k|^{\,r-2}\mathrm{trV}(\psi).
$$

Here `|k|` is the cardinality of `k`, regarded as an element of `R`, and the exponents are natural-number exponents. The expression `opD(opU ψ)` means that `opD` is applied to the function `f ↦ opU(ψ,f)`. This declaration defines a proposition; it contains no proof.

---

## D12. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.CompositionWithDual`

This is the closed proposition stating the following. For every ordinary finite field `k` with decidable equality, every natural number `r`, and every ordinary commutative ring `R`, if `2 ≤ r`, then for every `φ : (Fin r → k) → R` and every nonzero `f : Fin r → k`, the following equality holds in `R`:

$$
\mathrm{opU}(\mathrm{opD}(\phi),f)
=
|k|^{\,r-1}\phi(f)
-
|k|^{\,r-2}\mathrm{nmP}(\phi,f)
+
|k|^{\,r-2}\mathrm{trP}(\phi).
$$

Here `|k|` is the cardinality of `k`, regarded as an element of `R`. This declaration defines a proposition; it contains no proof.

---

## D13. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.EquivarianceReformulated`

This is the closed proposition stating the following. For every ordinary finite field `k` with decidable equality, every natural number `r`, every ordinary commutative ring `R`, and every unit `c : kˣ`, both of the following hold:

1. For every `ψ : (Fin r → k) → R`,
   

$$
\mathrm{opU}(\mathrm{diaV}(c,\psi))
   =
   \mathrm{diaP}(c,\mathrm{opU}(\psi)).
$$

   Both sides are functions `(Fin r → k) → R`.

2. For every `φ : (Fin r → k) → R`,
   

$$
\mathrm{opD}(\mathrm{diaP}(c,\phi))
   =
   \mathrm{diaV}(c,\mathrm{opD}(\phi)).
$$

   Both sides are functions `(Fin r → k) → R`.

The declaration is a proposition, not a theorem with a proof.

---

## D14. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.UnitsSumZero`

This is the closed proposition with the following content. For every ordinary finite field `k` with decidable equality, every natural number `r`, and every ordinary commutative ring `R`, both of the following statements hold.

First, for every `ψ : (Fin r → k) → R`, if

$$
\mathrm{nmV}(\psi,y)=0
\qquad\text{for every } y\ne 0,
$$

then:

- $\mathrm{nmP}(\mathrm{opU}(\psi),f)=0$ for every `f : Fin r → k`;
- $\mathrm{trV}(\psi)=0$;
- if `2 ≤ r`, then for every nonzero `x : Fin r → k`,
  

$$
\mathrm{opD}(\mathrm{opU}(\psi),x)
  =
  |k|^{\,r-1}\psi(x).
$$

Second, for every `φ : (Fin r → k) → R`, if

$$
\mathrm{nmP}(\phi,f)=0
\qquad\text{for every } f\ne 0,
$$

then:

- $\mathrm{nmV}(\mathrm{opD}(\phi),x)=0$ for every `x : Fin r → k`;
- $\mathrm{trP}(\phi)=0$;
- if `2 ≤ r`, then for every nonzero `f : Fin r → k`,
  

$$
\mathrm{opU}(\mathrm{opD}(\phi),f)
  =
  |k|^{\,r-1}\phi(f).
$$

In both displayed formulas, `|k|` is the cardinality of `k`, regarded as an element of `R`. The declaration defines a proposition; it contains no proof.

---

## D15. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.ramSub`

This defines a `K`-submodule of the function space `X → K`. The parameters are ordinary types `ι`, `H`, `X`, and `K`, with assumptions, in order:

- `DecidableEq ι`;
- `Group H`;
- `Fintype H`;
- `MulAction (ι → H) X`;
- `Field K`.

The carrier consists of all functions `φ : X → K` such that for every coordinate `v : ι` and every point `x : X`,

$$
\sum_{c:H} \phi\bigl((\mathrm{Pi.mulSingle}\,v\,c)\bullet x\bigr)=0,
$$

where `Pi.mulSingle v c` is the element of `ι → H` equal to `c` at coordinate `v` and equal to the identity elsewhere, and `•` is the given action of `ι → H` on `X`. The sum is over the finite group `H` and takes values in the field `K`.

The submodule structure has the following fields, in order:

- `carrier`: the set of functions `φ` satisfying the displayed vanishing condition for all `v` and `x`.
- `add_mem'`: if two functions `a` and `b` satisfy the condition, then their pointwise sum `a + b` also satisfies it. The proof uses additivity of finite sums: for each `v,x`, the sum of `a+b` is the sum of the two separate sums, both of which are zero.
- `zero_mem'`: the zero function satisfies the condition, since each sum of zeros is zero.
- `smul_mem'`: if `s : K` and `a` satisfies the condition, then the pointwise scalar multiple `s • a` satisfies it. The proof factors `s` out of the finite sum and uses that the original sum is zero.

Thus `ramSub ι H X K` is the subspace of functions on `X` whose sums over the `H`-translates in each coordinate direction vanish.

---

## D16. `Formalism.LogVandermondeBounds.product_first_zeroth_parts.FinrankFiberSumZero`

This is the closed proposition stating the following. For ordinary types `ι`, `H`, `X`, and `K`, with assumptions in order:

- `Fintype ι`;
- `DecidableEq ι`;
- `Group H`;
- `Fintype H`;
- `Fintype X`;
- `MulAction (ι → H) X`;
- `Field K`,

assume that the action of `ι → H` on `X` is free in the sense that for every `g : ι → H` and every `x : X`,

$$
g\bullet x=x \quad\Longrightarrow\quad g=1.
$$

Then

$$
\dim_K(\mathrm{ramSub}\,\iota\,H\,X\,K)\cdot |H|^{|\iota|}
=
|X|\cdot (|H|-1)^{|\iota|}.
$$

Here the left-hand dimension is the `Module.finrank` over `K` of the submodule `ramSub ι H X K`, the cardinalities are natural numbers, and `|H|-1` is natural-number subtraction. The declaration defines a proposition; it contains no proof.
