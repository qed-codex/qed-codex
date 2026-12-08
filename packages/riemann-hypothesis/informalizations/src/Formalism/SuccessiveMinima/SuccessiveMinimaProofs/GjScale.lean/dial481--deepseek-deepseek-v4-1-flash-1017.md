---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/GjScale.lean"
declarations: ["Formalism.FN.GjScaling.Zv", "Formalism.FN.GjScaling.Qv", "Formalism.FN.GjScaling.tm", "Formalism.FN.GjScaling.tm_mono", "Formalism.FN.GjScaling.tm_empty", "Formalism.FN.GjScaling.mem_span_basisFun_iff", "Formalism.FN.GjScaling.fundamentalDomain_eq", "Formalism.FN.GjScaling.tm_add_singleton", "Formalism.FN.GjScaling.lintegral_scale", "Formalism.FN.GjScaling.emb", "Formalism.FN.GjScaling.fib", "Formalism.FN.GjScaling.continuous_emb_left", "Formalism.FN.GjScaling.measurableSet_boxJ", "Formalism.FN.GjScaling.fib_set_eq", "Formalism.FN.GjScaling.Gj_eq", "Formalism.FN.GjScaling.card_compl", "Formalism.FN.partialBoxVolumeScaling"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1c4df3e3b206baa55fa80c93ea7aa8dbed5fc6c4c85aca30976ef723b4595e80", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 19, "undecided": 2, "verified": 17, "wrong": 0}
---

# Setting

The module is a noncomputable section. It works in the namespace `Formalism.FN`, with declarations D1–D18 inside the nested namespace `Formalism.FN.GjScaling`; D19 is in the outer namespace `Formalism.FN`. It opens `MeasureTheory`, `Module`, `Metric`, and `Set`, and uses scoped pointwise set notation and extended nonnegative real notation. The measure `volume` is the canonical volume measure on finite-dimensional real vector spaces, and integrals written with `∫⁻` are extended nonnegative Lebesgue integrals.

The type variables used below are universe-polymorphic: `ι : Type*` and `κ : Type*` may lie in any universe; no declaration forces them to lie specifically in `Type`. The natural numbers `n,j` are ordinary natural-number parameters. A finite-type variable `ι` with `[Fintype ι]` is in scope for the block D4–D11; it is part of those statements where `tm` or the standard basis of `ι → ℝ` is used. D6 and D7 only use the type `ι`, not the finiteness assumption.

## D1. `Formalism.FN.GjScaling.Zv`

For an explicit type parameter `ι : Type*`, `Zv ι` is the subset of `ι → ℝ` consisting of all functions `k` such that every coordinate `k i` is an integer. Thus

$$
Zv(\iota)=\{k:\iota\to\mathbb R\mid \forall i,\ \exists m\in\mathbb Z,\ k(i)=m\}.
$$

No finiteness or other assumption on `ι` is required.

## D2. `Formalism.FN.GjScaling.Qv`

For an explicit type parameter `ι : Type*`, `Qv ι` is the half-open unit cube in `ι → ℝ`:

$$
Qv(\iota)=\{u:\iota\to\mathbb R\mid \forall i,\ 0\le u(i)<1\}.
$$

No finiteness assumption is required.

## D3. `Formalism.FN.GjScaling.tm`

Let `ι : Type*` be an implicit type parameter with an implicit finite-type assumption `[Fintype ι]`. For an explicit set `B : Set (ι → ℝ)`, define

$$
tm(B)=\operatorname{volume}\bigl(Qv(\iota)\cap (B+Zv(\iota))\bigr),
$$

where `+` is pointwise set addition. The value lies in `ℝ≥0∞`. This is the volume of the part of the unit cube that meets the `Zv`-translate of `B`.

## D4. `Formalism.FN.GjScaling.tm_mono`

Let `ι` be a finite type. For implicit sets `B,B' : Set (ι → ℝ)`, if `B ⊆ B'`, then

$$
tm(B)\le tm(B').
$$

Proof: since `B ⊆ B'`, also `B+Zv ι ⊆ B'+Zv ι`; intersecting both sides with `Qv ι` preserves inclusion, and `volume` is monotone for sets. The proof unfolds `tm` and applies measure monotonicity.

## D5. `Formalism.FN.GjScaling.tm_empty`

Let `ι` be a finite type. Then

$$
tm(\varnothing)=0.
$$

Proof: `∅ + Zv ι = ∅`, so the intersection with `Qv ι` is empty, and the volume of the empty set is zero.

## D6. `Formalism.FN.GjScaling.Zv_add`

For any type `ι`, for implicit `a,b : ι → ℝ`, if `a ∈ Zv ι` and `b ∈ Zv ι`, then

$$
a+b\in Zv ι.
$$

Proof: coordinatewise, choose integers `m` and `m'` with `a i = m` and `b i = m'`; then `(a+b) i = m+m'`, an integer.

## D7. `Formalism.FN.GjScaling.Zv_neg`

For any type `ι`, for implicit `a : ι → ℝ`, if `a ∈ Zv ι`, then

$$
-a\in Zv ι.
$$

Proof: coordinatewise, if `a i = m` for an integer `m`, then `(-a) i = -m`, an integer.

## D8. `Formalism.FN.GjScaling.mem_span_basisFun_iff`

Let `ι` be a finite type and let `x : ι → ℝ` be explicit. Then

$$
x\in \operatorname{span}_{\mathbb Z}\bigl(\operatorname{range}(\mathrm{Pi.basisFun}\ \mathbb R\ \iota)\bigr)
\iff x\in Zv ι.
$$

Here the range of `Pi.basisFun ℝ ι` is the set of standard coordinate basis vectors of `ι → ℝ`. Thus the integer span of the standard basis consists exactly of the integer-valued functions.

Proof: use the basis criterion for membership in the span with integer coefficients. The representation of a vector in the standard basis has its coordinates as coefficients. Saying that all coefficients are integers is exactly saying that every coordinate is an integer. The two directions are checked coordinatewise.

## D9. `Formalism.FN.GjScaling.fundamentalDomain_eq`

Let `ι` be a finite type. Then

$$
\operatorname{ZSpan.fundamentalDomain}(\mathrm{Pi.basisFun}\ \mathbb R\ \iota)=Qv(\iota).
$$

That is, the fundamental domain for the standard integer lattice is the half-open unit cube. Proof: take an arbitrary `x : ι → ℝ` and unfold membership in the fundamental domain. In the standard basis, the coordinate representation of `x` is just `x` itself, so membership means precisely that every coordinate lies in `[0,1)`, which is the defining condition of `Qv ι`.

## D10. `Formalism.FN.GjScaling.tm_add_singleton`

Let `ι` be a finite type. For an implicit set `B : Set (ι → ℝ)` and an explicit vector `c : ι → ℝ`, if `B` is open, then

$$
tm(B+\{c\})=tm(B).
$$

Thus translating by a single vector does not change `tm`.

Proof outline: let `L` be the integer span of the standard basis. By D9, `Qv ι` is a fundamental domain for `L` with respect to `volume`. Its translate `c + Qv ι` is also a fundamental domain. The set

$$
W=B+\{c\}+Zv(\iota)
$$

is measurable because `B` is open. Using D8, every element of `L` is in `Zv ι`. A private coordinate-shift lemma in the module shows that for `z ∈ Zv ι` and any set `T`,

$$
z+x\in T+Zv(\iota)\iff x\in T+Zv(\iota).
$$

Hence `W` is invariant under translations by `L`. The lattice `L` is countable, for example by mapping each lattice vector to the floor of each of its coordinates. Volume is invariant under translations by `L`. Applying the fundamental-domain measure equality to `W` and to the translated fundamental domain `c+Qv ι` gives

$$
\operatorname{volume}(W\cap Qv(\iota))
=
\operatorname{volume}(W\cap (c+Qv(\iota))).
$$

Now

$$
W=B+\{c\}+Zv(\iota)=c+(B+Zv(\iota)),
$$

and intersecting with `c+Qv ι` and translating back by `-c` gives

$$
\operatorname{volume}((B+Zv(\iota))\cap Qv(\iota)),
$$

which is `tm B`. The left side is `tm(B+{c})`.

## D11. `Formalism.FN.GjScaling.lintegral_scale`

Let `κ : Type*` be an implicit finite type. Let `h : (κ → ℝ) → ℝ≥0∞` be explicit, let `s : ℝ` be an implicit real number, and let `hs : 0 < s` be explicit. Then

$$
\int^- y,\ h(y)
=
\operatorname{ofReal}\!\left(s^{\operatorname{card}(\kappa)}\right)
\cdot
\int^- y,\ h(s\cdot y),
$$

where the integrals are over `κ → ℝ` with the canonical volume measure.

Proof: use the scaling homeomorphism `x ↦ s • x`. First rewrite the integral of `h(s • y)` as an integral of `h` against the pushforward of volume under this scaling map. For Haar volume on `κ → ℝ`, the pushforward under scaling by `s` is multiplication by `(s^{\operatorname{card}\kappa})^{-1}`. Thus

$$
\int^- y,\ h(s\cdot y)
=
(s^{\operatorname{card}\kappa})^{-1}
\int^- y,\ h(y).
$$

Rearranging in `ℝ≥0∞` yields the stated equality.

## D12. `Formalism.FN.GjScaling.emb`

For explicit natural numbers `n,j`, an explicit function

$$
u:\{i:\mathrm{Fin}(n)\mid i<j\}\to\mathbb R
$$

and an explicit function

$$
y:\{i:\mathrm{Fin}(n)\mid \neg(i<j)\}\to\mathbb R,
$$

define

$$
emb(n,j,u,y):\mathrm{Fin}(n)\to\mathbb R
$$

by

$$
emb(n,j,u,y)(i)=
\begin{cases}
u(\langle i,h\rangle),& h:(i:\mathbb N)<j,\\
y(\langle i,h\rangle),& h:\neg((i:\mathbb N)<j).
\end{cases}
$$

Thus `emb` combines the low-index part `u` and the high-index part `y` into one total function on `Fin n`.

## D13. `Formalism.FN.GjScaling.fib`

For explicit `n,j : ℕ`, an explicit set `A : Set (Fin n → ℝ)`, and an explicit

$$
y:\{i:\mathrm{Fin}(n)\mid \neg(i<j)\}\to\mathbb R,
$$

define

$$
fib(n,j,A,y)
=
\{u:\{i:\mathrm{Fin}(n)\mid i<j\}\to\mathbb R
\mid emb(n,j,u,y)\in A\}.
$$

Thus `fib(n,j,A,y)` is the fiber of `A` over the high-index part `y` under the map `u ↦ emb(n,j,u,y)`.

## D14. `Formalism.FN.GjScaling.continuous_emb_left`

For explicit `n,j : ℕ` and an explicit

$$
y:\{i:\mathrm{Fin}(n)\mid \neg(i<j)\}\to\mathbb R,
$$

the function

$$
u\longmapsto emb(n,j,u,y)
$$

from `{i : Fin n // i<j} → ℝ` to `Fin n → ℝ` is continuous.

Proof: by the product topology, it suffices to check continuity of each coordinate. For coordinate `i`, if `i<j`, then the coordinate is the evaluation map `u ↦ u(i)`, which is continuous; if not, then the coordinate is the constant value `y(i)`, hence continuous.

## D15. `Formalism.FN.GjScaling.measurableSet_boxJ`

For explicit `n,j : ℕ`,

$$
\operatorname{MeasurableSet}(\mathrm{boxJ}(n,j)).
$$

Proof: using the defining formula for `boxJ`, rewrite it as the intersection over all `i : Fin n` and all proofs `i<j` of the preimage of `[0,1)` under the coordinate projection `u ↦ u(i)`. Each coordinate projection is measurable, each interval `[0,1)` is measurable, and arbitrary intersections of measurable sets are measurable.

## D16. `Formalism.FN.GjScaling.fib_set_eq`

For explicit `n,j : ℕ`, an explicit set `A : Set (Fin n → ℝ)`, and an explicit

$$
y:\{i:\mathrm{Fin}(n)\mid \neg(i<j)\}\to\mathbb R,
$$

the following two subsets of `{i : Fin n // i<j} → ℝ` are equal:

$$
\{u\mid emb(n,j,u,y)\in \mathrm{boxJ}(n,j)\cap(A+\mathrm{latJ}(n,j))\}
=
Qv(\{i:\mathrm{Fin}(n)\mid i<j\})
\cap
\bigl(fib(n,j,A,y)+Zv(\{i:\mathrm{Fin}(n)\mid i<j\})\bigr).
$$

Proof: take an element `u` of the low-index function space.

For the forward direction, assume `emb(n,j,u,y)` lies in `boxJ(n,j)` and can be written as `a+k` with `a∈A` and `k∈latJ(n,j)`. The box condition immediately gives the low coordinates of `u` in `[0,1)`. The vector `k` vanishes on all high coordinates `i≥j`. Restricting `a` and `k` to the low indices gives a decomposition of `u`. The restricted `a` lies in `fib(n,j,A,y)`, because on high coordinates the vanishing of `k` forces the merged function built from the restricted `a` and `y` to agree with `a`. The restricted `k` is integer-valued on low indices, so it lies in `Zv`.

For the backward direction, assume `u` lies in `Qv` and has a decomposition `u=v+w` with `v∈fib(n,j,A,y)` and `w∈Zv` on the low indices. Define `a=emb(n,j,v,y)`, which lies in `A`. Define `k=emb(n,j,w,0)`, which lies in `latJ(n,j)`: on low indices its coordinates are integers from `w`, and on high indices they are zero. Then coordinatewise

$$
emb(n,j,u,y)=a+k.
$$

The box condition only constrains the low coordinates, and those are given by `u∈Qv`. Hence the embedded function lies in `boxJ(n,j)∩(A+latJ(n,j))`.

## D17. `Formalism.FN.GjScaling.Gj_eq`

For explicit `n,j : ℕ`, an explicit set `A : Set (Fin n → ℝ)`, and an explicit hypothesis `hA : IsOpen A`, one has

$$
Gj(n,j,A)
=
\int^- y,\ tm\bigl(fib(n,j,A,y)\bigr),
$$

where `y` ranges over `{i : Fin n // ¬ i<j} → ℝ`.

Proof: let

$$
S=\mathrm{boxJ}(n,j)\cap(A+\mathrm{latJ}(n,j)).
$$

This set is measurable by D15 and the openness of `A`. Use the measure-preserving measurable equivalence that splits `Fin n → ℝ` into the product of the low-coordinate functions and the high-coordinate functions according to the predicate `i<j`. A private lemma in the module states that for a measure-preserving measurable equivalence `e : α ≃ᵐ β` and a set `S`, the measure of `S` equals the measure of `e.symm⁻¹(S)` in the target. Applying this to `S`, and then using the product-measure formula for measures of preimages, expresses the measure of `S` as the integral over the high-coordinate part `y` of the measure of the fiber

$$
\{u\mid emb(n,j,u,y)\in S\}.
$$

By D16, this fiber is

$$
Qv\cap(fib(n,j,A,y)+Zv),
$$

whose measure is exactly `tm(fib(n,j,A,y))`. Therefore `Gj(n,j,A)` is the integral of `tm(fib(n,j,A,y))` over `y`.

## D18. `Formalism.FN.GjScaling.card_compl`

For explicit `n,j : ℕ`, if `j≤n`, then

$$
\operatorname{card}\{i:\mathrm{Fin}(n)\mid \neg(i<j)\}=n-j.
$$

Proof: construct a bijection from the subtype `{i : Fin n // ¬ i<j}` to `Fin (n-j)` by sending `i` to `i-j`, and in the reverse direction sending `k : Fin (n-j)` to `k+j`. The assumption `j≤n` ensures the bounds are correct. The identities `(i-j)+j=i` and `(k+j)-j=k` are checked using the relevant inequalities.

## D19. `Formalism.FN.partialBoxVolumeScaling`

The theorem `Formalism.FN.partialBoxVolumeScaling` asserts the proposition

$$
Formalism.FN.GjScale.
$$

Its proof unpacks the definition of `GjScale`: take natural numbers `n,j`, a set `C : Set (Fin n → ℝ)`, real numbers `t,t'`, and the hypotheses `j≤n`, `C` open, `C` convex, `C` symmetric about zero, `C` bounded, `0<t`, and `t≤t'`. The proof does not use the symmetry or boundedness assumptions.

Set

$$
s=\frac{t'}{t}.
$$

Then `s>0` and `s≥1`. Put `D=t•C`. Since `t>0`, the set `D` is open, and since `C` is convex, `D` is convex. Also

$$
t'•C=s•D.
$$

Apply D11 to the high-coordinate subtype and to the function

$$
h(y)=tm\bigl(fib(n,j,s•D,y)\bigr).
$$

This gives

$$
\int^- y,\ tm(fib(n,j,s•D,y))
=
\operatorname{ofReal}\!\left(s^{\operatorname{card}}\right)
\int^- y,\ tm(fib(n,j,s•D,s•y)).
$$

By D18, the cardinality of the high-coordinate subtype is `n-j`.

Next rewrite both sides of the desired inequality using D17:

$$
Gj(n,j,D)=\int^- y,\ tm(fib(n,j,D,y)),
$$

and

$$
Gj(n,j,s•D)=\int^- y,\ tm(fib(n,j,s•D,y)).
$$

Thus the desired inequality becomes an inequality between the integrals of the two fiber-volume functions, multiplied by the nonnegative factor `ofReal(s^{n-j})`.

The proof uses the following private auxiliary fact. If `D` is open and convex, `s≥1`, and `y` is a high-coordinate function, then

$$
tm(fib(n,j,D,y))
\le
tm(fib(n,j,s•D,s•y)).
$$

To prove this auxiliary fact, if the fiber `fib(n,j,D,y)` is empty, use D5 to get zero on the left. Otherwise choose some `w` in that fiber. Since `D` is open, the fiber is open by D14. Use D10 to translate the fiber by `(s-1)•w` without changing its `tm`. Then apply D4, `tm_mono`, to show that the translated fiber is contained in `fib(n,j,s•D,s•y)`. For any `u` in the original fiber, one checks coordinatewise that

$$
emb(n,j,u+(s-1)•w,s•y)
=
s•\left(s^{-1}emb(n,j,u,y)+(1-s^{-1})emb(n,j,w,y)\right).
$$

The point inside the parentheses is a convex combination of two points of `D`, with coefficients `s^{-1}` and `1-s^{-1}`, both nonnegative and summing to `1` because `s≥1`. Hence the point lies in `D`, and its `s`-multiple lies in `s•D`.

Applying this auxiliary pointwise inequality under the integral and using monotonicity of the extended nonnegative integral gives

$$
\int^- y,\ tm(fib(n,j,D,y))
\le
\int^- y,\ tm(fib(n,j,s•D,s•y)).
$$

Multiplying by the nonnegative factor `ofReal(s^{n-j})` yields the required inequality. Finally, replacing `s•D` by `t'•C` gives exactly the conclusion of `GjScale`.
