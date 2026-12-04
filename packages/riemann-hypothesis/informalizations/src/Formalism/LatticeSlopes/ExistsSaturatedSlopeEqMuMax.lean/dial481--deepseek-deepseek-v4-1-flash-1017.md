---
module: "src/Formalism/LatticeSlopes/ExistsSaturatedSlopeEqMuMax.lean"
declarations: ["Formalism.F.covolEqGram", "Formalism.F.covolPos", "Formalism.F.covolBasic", "Formalism.F.covolEqCovolume", "Formalism.F.gramDetLe", "Formalism.F.slopesBdd", "Formalism.F.slopeLeMuMax", "Formalism.F.muMaxMono", "Formalism.F.degQuot", "Formalism.F.covolAntiSameRank", "Formalism.F.saturProps", "Formalism.F.shortVector", "Formalism.F.finiteSaturated", "Formalism.F.muMaxLeMin", "Formalism.F.orthSum", "Formalism.F.muMax_mono", "Formalism.F.covol_pos", "Formalism.F.deg_eq_deg_add_deg_quot"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b2cb368c0f19bb074c9ab5382f348690a28793996cc20cd57c17088c44f8cb06", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 0, "verified": 18, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.F`. It contains only theorem declarations: no definitions, structures, classes, or instances. No declaration is marked noncomputable. All quantified types are universe-polymorphic; none is forced to lie in the particular universe `Type`.

The imported notions used are as in the reference material: `covol`, `rk`, `deg`, `slope`, `slopes`, `muMax`, `IsSaturated`, `quot`, `satur`, and the named propositions `CovolEqGram`, `CovolPos`, `CovolBasic`, `CovolEqCovolume`, `GramDetLe`, `SlopesBdd`, `SlopeLeMuMax`, `MuMaxMono`, `DegQuot`, `CovolAntiSameRank`, `SaturProps`, `ShortVector`, `FiniteSaturated`, `MuMaxLeMin`, `OrthSum`. Here $\bot$ denotes the zero submodule, $\sqcup$ the supremum of submodules, $\le$ submodule inclusion, $\|\cdot\|$ the norm, and $\langle\cdot,\cdot\rangle$ the real inner product.

The first fifteen theorems are closed assertions of the corresponding imported propositions. The final section introduces variables $E,F$ with normed additive commutative group, real inner product space, and finite-dimensional real vector space structures. The theorems D16–D18 mention only $E$; the unused $F$-assumptions are not part of their final statements.

---

## D1. `Formalism.F.covolEqGram`

The theorem asserts `Formalism.F.CovolEqGram`. Explicitly: for every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, for every $\mathbb Z$-submodule $L\le E$ whose underlying subtype is discrete, for every finite type $\iota$ with decidable equality, and for every $\mathbb Z$-basis $b$ of $L$, one has

$$
\operatorname{covol}(L)
=
\sqrt{\det\bigl(\langle b_i,b_j\rangle\bigr)_{i,j\in\iota}},
$$

where $b_i\in E$ is the element underlying the basis vector $b(i)$.

Proof: this is exactly the imported theorem `Formalism.F.covol_eq_gram`.

---

## D2. `Formalism.F.covolPos`

The theorem asserts `Formalism.F.CovolPos`. Explicitly: for every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, and for every $\mathbb Z$-submodule $L\le E$, if the underlying subtype of $L$ is discrete, then

$$
0<\operatorname{covol}(L).
$$

Proof: this is exactly the imported theorem `Formalism.F.covol_pos'`.

---

## D3. `Formalism.F.covolBasic`

The theorem asserts `Formalism.F.CovolBasic`. Explicitly: for every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`,

$$
\operatorname{covol}(\bot)=1,
$$

and for every $v\in E$ with $v\ne 0$,

$$
\operatorname{covol}(\mathbb Z v)=\|v\|,
$$

where $\mathbb Z v$ is the $\mathbb Z$-span of the singleton $\{v\}$.

Proof: this is exactly the imported theorem `Formalism.F.covol_basic_properties`.

---

## D4. `Formalism.F.covolEqCovolume`

The theorem asserts `Formalism.F.CovolEqCovolume`. Explicitly: for every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, `FiniteDimensional ℝ E`, `MeasurableSpace E`, and `BorelSpace E`, for every $\mathbb Z$-submodule $L\le E$ whose underlying subtype is discrete and which satisfies `IsZLattice ℝ L`, one has

$$
\operatorname{covol}(L)=\operatorname{ZLattice.covolume}(L).
$$

Proof: this is exactly the imported theorem `Formalism.F.covol_eq_covolume'`.

---

## D5. `Formalism.F.gramDetLe`

The theorem asserts `Formalism.F.GramDetLe`. Explicitly: for every types $E,F$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, `NormedAddCommGroup F`, and `InnerProductSpace ℝ F`, for every finite type $\iota$ with decidable equality, for every $v:\iota\to E$, $w:\iota\to F$, and real number $C$, if for every coefficient function $c:\iota\to\mathbb R$,

$$
\left\|\sum_{i\in\iota} c_i w_i\right\|
\le
C\left\|\sum_{i\in\iota} c_i v_i\right\|,
$$

then

$$
\det\bigl(\langle w_i,w_j\rangle\bigr)_{i,j\in\iota}
\le
C^{2\,\#\iota}\,
\det\bigl(\langle v_i,v_j\rangle\bigr)_{i,j\in\iota}.
$$

Proof: this is exactly the imported theorem `Formalism.F.gram_det_le`.

---

## D6. `Formalism.F.slopesBdd`

The theorem asserts `Formalism.F.SlopesBdd`. Explicitly: for every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, and for every $\mathbb Z$-submodule $L\le E$, if the underlying subtype of $L$ is discrete, then the set

$$
\operatorname{slopes}(L)
=
\{t\in\mathbb R \mid \exists N\le L,\ N\ne\bot,\ \operatorname{slope}(N)=t\}
$$

is bounded above.

Proof: apply the imported theorem `Formalism.F.slopesBdd_of` to D5 `gramDetLe`.

---

## D7. `Formalism.F.slopeLeMuMax`

The theorem asserts `Formalism.F.SlopeLeMuMax`. Explicitly: for every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, for every $\mathbb Z$-submodules $L,N\le E$, if the underlying subtype of $L$ is discrete, $N\le L$, and $N\ne\bot$, then

$$
\operatorname{slope}(N)\le \operatorname{muMax}(L).
$$

Proof: apply the imported theorem `Formalism.F.slopeLeMuMax_of` to D6 `slopesBdd`.

---

## D8. `Formalism.F.muMaxMono`

The theorem asserts `Formalism.F.MuMaxMono`. Explicitly: for every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, for every $\mathbb Z$-submodules $L,N\le E$, if the underlying subtype of $L$ is discrete, $N\le L$, and $N\ne\bot$, then

$$
\operatorname{muMax}(N)\le \operatorname{muMax}(L).
$$

Proof: apply the imported theorem `Formalism.F.muMaxMono_of` to D6 `slopesBdd`.

---

## D9. `Formalism.F.degQuot`

The theorem asserts `Formalism.F.DegQuot`. Explicitly: for every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, for every $\mathbb Z$-submodules $L,N\le E$, if the underlying subtype of $L$ is discrete and $N$ is saturated in $L$, then

$$
\operatorname{DiscreteTopology}(\operatorname{quot} L N),
$$

$$
\operatorname{rk} L=\operatorname{rk} N+\operatorname{rk}(\operatorname{quot} L N),
$$

and

$$
\operatorname{deg} L=\operatorname{deg} N+\operatorname{deg}(\operatorname{quot} L N).
$$

Here `IsSaturated L N` means $N\le L$ and every $x\in L$ lying in the real span of $N$ already lies in $N$; `quot L N` is the image of $L$ under the orthogonal projection onto the orthogonal complement of the real span of $N$.

Proof: this is exactly the imported theorem `Formalism.F.degree_quotient`.

---

## D10. `Formalism.F.covolAntiSameRank`

The theorem asserts `Formalism.F.CovolAntiSameRank`. Explicitly: for every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, for every $\mathbb Z$-submodules $N,N'\le E$, if the underlying subtype of $N'$ is discrete, $N\le N'$, and $\operatorname{rk} N=\operatorname{rk} N'$, then

$$
\operatorname{covol}(N')\le \operatorname{covol}(N).
$$

Proof: this is exactly the imported theorem `Formalism.F.covol_anti_same_rank`.

---

## D11. `Formalism.F.saturProps`

The theorem asserts `Formalism.F.SaturProps`. Explicitly: for every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, for every $\mathbb Z$-submodules $L,N\le E$, if the underlying subtype of $L$ is discrete and $N\le L$, then

$$
\operatorname{IsSaturated}\bigl(L,\operatorname{satur} L N\bigr),
$$

$$
N\le \operatorname{satur} L N,
$$

and

$$
\operatorname{rk}(\operatorname{satur} L N)=\operatorname{rk} N.
$$

Here $\operatorname{satur} L N=L\cap \operatorname{span}_{\mathbb R}(N)$, regarded as a $\mathbb Z$-submodule of $E$.

Proof: this is exactly the imported theorem `Formalism.F.saturation_properties`.

---

## D12. `Formalism.F.shortVector`

The theorem asserts `Formalism.F.ShortVector`. Explicitly: for every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, for every $\mathbb Z$-submodule $L\le E$, if the underlying subtype of $L$ is discrete and $L\ne\bot$, then there exists $v\in L$ such that $v\ne 0$ and

$$
\|v\|
\le
\sqrt{\operatorname{rk} L}\,
\operatorname{covol}(L)^{1/\operatorname{rk} L},
$$

where $\operatorname{rk} L$ is coerced to a real number in the square root and exponent.

Proof: apply the imported theorem `Formalism.F.shortVector_of` to D4 `covolEqCovolume`.

---

## D13. `Formalism.F.finiteSaturated`

The theorem asserts `Formalism.F.FiniteSaturated`. Explicitly: for every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, for every $\mathbb Z$-submodule $L\le E$, if the underlying subtype of $L$ is discrete, then for every real number $X$,

$$
\{N\le E \mid \operatorname{IsSaturated} L N \text{ and } \operatorname{covol}(N)\le X\}
$$

is finite.

Proof: apply the imported theorem `Formalism.F.finiteSaturated_of` to D12 `shortVector`.

---

## D14. `Formalism.F.muMaxLeMin`

The theorem asserts `Formalism.F.MuMaxLeMin`. Explicitly: for every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, for every $\mathbb Z$-submodule $L\le E$, if the underlying subtype of $L$ is discrete and $L\ne\bot$, then for every real $r>0$, if every nonzero $x\in L$ satisfies $r\le \|x\|$, then

$$
\operatorname{muMax}(L)
\le
-\log r+\frac{\log(\operatorname{rk} L)}{2},
$$

where $\operatorname{rk} L$ is coerced to a real number.

Proof: apply the imported theorem `Formalism.F.muMaxLeMin_of` to D2 `covolPos` and D12 `shortVector`.

---

## D15. `Formalism.F.orthSum`

The theorem asserts `Formalism.F.OrthSum`. Explicitly: for every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, for every $\mathbb Z$-submodules $L_1,L_2\le E$, if the underlying subtypes of $L_1$ and $L_2$ are discrete and every $x\in L_1$ is orthogonal to every $y\in L_2$, then

$$
\operatorname{DiscreteTopology}(L_1\sqcup L_2),
$$

$$
\operatorname{deg}(L_1\sqcup L_2)
=
\operatorname{deg} L_1+\operatorname{deg} L_2,
$$

and, if $L_1\ne\bot$ and $L_2\ne\bot$, then

$$
\operatorname{muMax}(L_1\sqcup L_2)
=
\max\bigl(\operatorname{muMax} L_1,\operatorname{muMax} L_2\bigr).
$$

Proof: this is exactly the imported theorem `Formalism.F.orthogonal_sum_slope`.

---

## D16. `Formalism.F.muMax_mono`

For every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, for every $\mathbb Z$-submodules $L,N\le E$, if the underlying subtype of $L$ is discrete, $N\le L$, and $N\ne\bot$, then

$$
\operatorname{muMax}(N)\le \operatorname{muMax}(L).
$$

Proof: this is the specialized form of D8 `muMaxMono`, applied to $E,L,N$, the given discreteness instance for $L$, the inclusion $N\le L$, and the nonzero hypothesis $N\ne\bot$.

---

## D17. `Formalism.F.covol_pos`

For every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, and for every $\mathbb Z$-submodule $L\le E$, if the underlying subtype of $L$ is discrete, then

$$
0<\operatorname{covol}(L).
$$

Proof: this is the specialized form of D2 `covolPos`, applied to $E,L$ and the given discreteness instance for $L$.

---

## D18. `Formalism.F.deg_eq_deg_add_deg_quot`

For every type $E$ with `NormedAddCommGroup E`, `InnerProductSpace ℝ E`, and `FiniteDimensional ℝ E`, for every $\mathbb Z$-submodules $L,N\le E$, if the underlying subtype of $L$ is discrete and $N$ is saturated in $L$, then

$$
\operatorname{deg} L=\operatorname{deg} N+\operatorname{deg}(\operatorname{quot} L N).
$$

Proof: apply D9 `degQuot` to $E,L,N$, the given discreteness instance for $L$, and the saturation hypothesis, then extract the third conjunct of its conclusion.
