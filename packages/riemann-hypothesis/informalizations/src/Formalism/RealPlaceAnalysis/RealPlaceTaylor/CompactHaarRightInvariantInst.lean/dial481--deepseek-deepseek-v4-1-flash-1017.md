---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/CompactHaarRightInvariantInst.lean"
declarations: ["Formalism.REAL.continuous_exp_real_smul", "Formalism.REAL.toM_injective'", "Formalism.REAL.group_exponential_facts", "Formalism.REAL.compact_haar_probability", "Formalism.REAL.compact_haar_probability_inst", "Formalism.REAL.compact_haar_unique_left", "Formalism.REAL.compact_haar_right_invariant", "Formalism.REAL.compact_haar_right_invariant_inst", "Formalism.REAL.compact_haar_holds", "Formalism.REAL.compact_integration_by_parts"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b78943ff23c391603c2006ec162cc936aca58f4faa1eb1e660215ebb378852f3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 0, "verified": 10, "wrong": 0}
---

# Setting

The module works in the namespace `Formalism.REAL`, with `Matrix`, `MeasureTheory`, and `MeasureTheory.Measure` opened. It is a `noncomputable section`; all listed declarations are noncomputable. There are no global ambient variables or assumptions.

For D1 only, there is a local section `P0KLinfty` in which the local instances `Matrix.linftyOpNormedRing` and `Matrix.linftyOpNormedAlgebra` are active on square complex matrices. These local instances are not active after D1.

All names not defined in this module, such as `UJ`, `KG`, `toM`, `expG`, `expK`, `muK`, `inG`, `inK`, `Kset`, `ExpGFacts`, `KHaar`, and `KByParts`, have the meanings given in the reference material.

In D10, the type `E` is a type in `Type`, not a universe-polymorphic `Type u`.

---

## D1. `Formalism.REAL.continuous_exp_real_smul`

For every natural number $n$ and every complex $n\times n$ matrix $X$, the function

$$
t\mapsto \exp((t:\mathbb C)\cdot X)
$$

from $\mathbb R$ to the complex $n\times n$ matrices is continuous. Here $\exp$ is the normed-space exponential and the scalar action is complex scalar multiplication of matrices. The parameter $n$ is implicit and $X$ is explicit. The statement is made under the local matrix operator-norm instances mentioned in the Setting.

Proof: it composes the continuity of the normed-space exponential, `NormedSpace.exp_continuous`, with the continuity of the map $t\mapsto (t:\mathbb C)\cdot X$. The latter is discharged by `fun_prop`.

---

## D2. `Formalism.REAL.toM_injective'`

Let $n$ be a natural number, let $\varepsilon:\operatorname{Fin} n\to \mathrm{Bool}$, and let $g,h\in \operatorname{UJ}\varepsilon$. If

$$
\operatorname{toM} g=\operatorname{toM} h,
$$

then $g=h$. Thus the map $\operatorname{toM}$ from $\operatorname{UJ}\varepsilon$ to complex $n\times n$ matrices is injective. The parameters $n,\varepsilon,g,h$ are implicit, while the equality hypothesis is explicit.

Proof: equality of underlying matrices first gives equality of the underlying units by `Units.ext`; then `Subtype.ext` gives equality of the subtype elements $g,h$.

---

## D3. `Formalism.REAL.group_exponential_facts`

The proposition `Formalism.REAL.ExpGFacts` holds. In expanded form, for every $n$, every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, every complex $n\times n$ matrix $X$, and every assumption $\operatorname{inG}\varepsilon X$, the following four statements hold:

1. $\operatorname{expG}\varepsilon X(0)=1$.
2. For all real $s,t$,
   

$$
\operatorname{expG}\varepsilon X(s+t)
   =
   \operatorname{expG}\varepsilon X(s)\operatorname{expG}\varepsilon X(t).
$$

3. The function $t\mapsto \operatorname{expG}\varepsilon X(t)$ from $\mathbb R$ to $\operatorname{UJ}\varepsilon$ is continuous.
4. If $\operatorname{inK}\varepsilon X$, then for every real $t$,
   

$$
\bigl(\operatorname{expK}\varepsilon X(t):\operatorname{KG}\varepsilon\bigr)
   =
   \operatorname{expG}\varepsilon X(t)
$$

   as elements of $\operatorname{UJ}\varepsilon$, and the function
   $t\mapsto \operatorname{expK}\varepsilon X(t)$ from $\mathbb R$ to
   $\operatorname{KG}\varepsilon$ is continuous.

Proof: fix $n,\varepsilon,X$ with $h_X:\operatorname{inG}\varepsilon X$. First use `Formalism.REAL.toM_expG` to get, for every real $t$,

$$
\operatorname{toM}(\operatorname{expG}\varepsilon X(t))
=
\exp((t:\mathbb C)\cdot X).
$$

This identifies the underlying matrix of $\operatorname{expG}\varepsilon X(t)$.

To prove continuity of $t\mapsto \operatorname{expG}\varepsilon X(t)$, view it as a continuous map into the units of matrices using `Units.continuous_iff`. The forward component is continuous by the displayed identity and D1. The inverse component is also continuous: for each $t$, the inverse unit is the unit corresponding to $\exp((-t:\mathbb C)\cdot X)$, because the two scalar multiples of $X$ commute and their exponents multiply to $1$. This uses `Matrix.exp_add_of_commute`, `add_smul`, and `Units.inv_eq_of_mul_eq_one_right`; continuity follows from D1 composed with negation. Finally the continuity into the subgroup $\operatorname{UJ}\varepsilon$ follows from `continuous_induced_rng`.

The value at zero is proved by applying D2 to both sides after rewriting with `Formalism.REAL.toM_expG`; the matrix exponential at zero is the identity. Additivity is also proved by applying D2, then rewriting with `Formalism.REAL.toM_expG` and using `Matrix.exp_add_of_commute` for commuting scalar multiples of the same $X$, together with `add_smul`. The continuity statement is the one just established.

For the last conjunct, assume $\operatorname{inK}\varepsilon X$. Unfolding `expK` with this hypothesis gives, for every $t$, the equality

$$
\bigl(\operatorname{expK}\varepsilon X(t):\operatorname{KG}\varepsilon\bigr)
=
\operatorname{expG}\varepsilon X(t)
$$

inside $\operatorname{UJ}\varepsilon$. The continuity of $t\mapsto \operatorname{expK}\varepsilon X(t)$ follows from this equality and `continuous_induced_rng`, using the already proved continuity of $t\mapsto \operatorname{expG}\varepsilon X(t)$.

---

## D4. `Formalism.REAL.compact_haar_probability`

For every natural number $n$ and every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, the measure `Formalism.REAL.muK ε` on $\operatorname{KG}\varepsilon$ is a probability measure:

$$
\operatorname{IsProbabilityMeasure}(\mu_K(\varepsilon)).
$$

Both $n$ and $\varepsilon$ are explicit.

Proof: unfold `muK` as the Haar measure associated with the top positive compact subset. Apply `MeasureTheory.Measure.haarMeasure_self` for this top positive compact and rewrite `TopologicalSpace.PositiveCompacts.coe_top`, which is the whole space. This gives total measure $1$, hence the probability-measure property.

---

## D5. `Formalism.REAL.compact_haar_probability_inst`

For every $n$ and $\varepsilon$, this is the typeclass instance asserting that `Formalism.REAL.muK ε` is a probability measure. It has the same statement as D4. The proof is immediate from D4.

---

## D6. `Formalism.REAL.compact_haar_unique_left`

Let $n$ be a natural number, $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, and let $\nu$ be a measure on $\operatorname{KG}\varepsilon$. Assume $\nu$ is invariant under left multiplication and is a probability measure. Then

$$
\nu=\operatorname{muK}\varepsilon.
$$

The parameters $n,\varepsilon$ are implicit; the measure $\nu$ is explicit; the assumptions `IsMulLeftInvariant ν` and `IsProbabilityMeasure ν` are instance arguments.

Proof: first put second-countable topologies on the ambient matrix space, its opposite, its units, $\operatorname{UJ}\varepsilon$, and $\operatorname{KG}\varepsilon$, using induced and subtype topologies. Then apply the uniqueness theorem for Haar measure, `MeasureTheory.Measure.haarMeasure_unique`, to $\nu$ and the top positive compact subset of $\operatorname{KG}\varepsilon$. Rewriting the top positive compact as the whole space and using that $\nu$ has total mass $1$ identifies $\nu$ with the normalized Haar measure `muK ε`.

---

## D7. `Formalism.REAL.compact_haar_right_invariant`

For every $n$, every $\varepsilon$, and every $k\in \operatorname{KG}\varepsilon$, the pushforward of `Formalism.REAL.muK ε` under right multiplication

$$
x\mapsto xk
$$

is again `Formalism.REAL.muK ε`:

$$
(x\mapsto xk)_*\mu_K(\varepsilon)=\mu_K(\varepsilon).
$$

The parameters $n,\varepsilon,k$ are explicit.

Proof: let $\nu$ be the pushforward of `muK ε` under $x\mapsto xk$. The map is measurable, and $\nu$ is a probability measure because `muK ε` is. Show that $\nu$ is left-invariant: for $g\in \operatorname{KG}\varepsilon$, pushing $\nu$ forward under $x\mapsto gx$ gives the same as first multiplying by $g$ and then by $k$, which by associativity is the same as first multiplying by $g$ and then taking the pushforward under right multiplication by $k$. Using left invariance of `muK ε`, this equals $\nu$. Therefore $\nu$ is a left-invariant probability measure, so D6 gives $\nu=\operatorname{muK}\varepsilon$.

---

## D8. `Formalism.REAL.compact_haar_right_invariant_inst`

For every $n$ and $\varepsilon$, this is the instance asserting that `Formalism.REAL.muK ε` is invariant under right multiplication. It has the same content as D7, formulated as `IsMulRightInvariant (muK ε)`. The proof constructs the instance by applying D7 to each $k\in\operatorname{KG}\varepsilon$.

---

## D9. `Formalism.REAL.compact_haar_holds`

The proposition `Formalism.REAL.KHaar` holds. In expanded form, for every $n$ and every $\varepsilon$:

1. `Formalism.REAL.muK ε` is a probability measure.
2. For every $k\in\operatorname{KG}\varepsilon$, the pushforward of `muK ε` under left multiplication $x\mapsto kx$ equals `muK ε`.
3. For every $k\in\operatorname{KG}\varepsilon$, the pushforward of `muK ε` under right multiplication $x\mapsto xk$ equals `muK ε`.
4. The pushforward of `muK ε` under inversion $x\mapsto x^{-1}$ equals `muK ε`.

Proof: fix $n,\varepsilon$. The left-invariance of `muK ε` is available from its definition as a Haar measure. The first conjunct is D4. The second conjunct is the defining left-invariance, using `map_mul_left_eq_self`. The third conjunct is D7.

For the fourth conjunct, let $\nu$ be the pushforward of `muK ε` under inversion. It is a probability measure because inversion is measurable. Show that $\nu$ is left-invariant: for $g\in\operatorname{KG}\varepsilon$, pushing $\nu$ forward under $x\mapsto gx$ composes with inversion to give $x\mapsto gx^{-1}$, which equals the inversion composed with right multiplication by $g^{-1}$. Using the right-invariance from D7, this pushforward is again $\nu$. Thus $\nu$ is a left-invariant probability measure, so D6 gives $\nu=\operatorname{muK}\varepsilon$.

---

## D10. `Formalism.REAL.compact_integration_by_parts`

The proposition `Formalism.REAL.KByParts` holds. In expanded form, for every $n$, every $\varepsilon:\operatorname{Fin} n\to\mathrm{Bool}$, every type $E$ in `Type` equipped with a normed additive commutative group structure, a real normed-space structure, and completeness, every pair of continuous functions

$$
F,D:\operatorname{KG}\varepsilon\to E,
$$

and every complex $n\times n$ matrix $Z$, if

$$
\operatorname{inK}\varepsilon Z,
$$

and if for every $k\in\operatorname{KG}\varepsilon$ the function

$$
t\mapsto F\bigl(k\cdot \operatorname{expK}\varepsilon Z(t)\bigr)
$$

has derivative $D(k)$ at $0$, then

$$
\int k,\; D(k)\,d(\operatorname{muK}\varepsilon)=0.
$$

Here the integral is the Bochner integral in the complete normed real vector space $E$.

Proof: introduce $n,\varepsilon,E,F,D,Z$, the assumption $h_Z:\operatorname{inK}\varepsilon Z$, the continuity of $F,D$, and the derivative hypothesis. Use D8 and D5 to know that `muK ε` is right-invariant and is a probability measure. Establish the same chain of second-countable topologies on matrices, units, $\operatorname{UJ}\varepsilon$, and $\operatorname{KG}\varepsilon$ as in D6, so that the integration and differentiation theorems apply.

Apply D3 to $Z$ and to the implication $\operatorname{inK}\varepsilon Z\Rightarrow \operatorname{inG}\varepsilon Z$. This gives the value at zero, additivity, continuity of `expG`, and, since $\operatorname{inK}\varepsilon Z$, the identification of `expK ε Z t` with `expG ε Z t` and continuity of `t\mapsto \operatorname{expK}\varepsilon Z(t)`. From these facts derive:

- $\operatorname{expK}\varepsilon Z(0)=1$;
- $\operatorname{expK}\varepsilon Z(s+t)=\operatorname{expK}\varepsilon Z(s)\operatorname{expK}\varepsilon Z(t)$;
- for every $k$ and $t$, the derivative at $t$ of
  

$$
s\mapsto F\bigl(k\cdot \operatorname{expK}\varepsilon Z(s)\bigr)
$$

  is $D\bigl(k\cdot \operatorname{expK}\varepsilon Z(t)\bigr)$. This is obtained by applying the given derivative hypothesis at $k\cdot \operatorname{expK}\varepsilon Z(t)$ and using the additivity to shift the parameter.

Because $\operatorname{KG}\varepsilon$ is compact and $F,D$ are continuous, their norms are bounded on $\operatorname{KG}\varepsilon$; choose constants $C$ and $C_F$ bounding $\|D\|$ and $\|F\|$, respectively. For each $t$, the map $k\mapsto k\cdot \operatorname{expK}\varepsilon Z(t)$ is continuous.

Now apply the dominated-derivative theorem for integrals, `hasDerivAt_integral_of_dominated_loc_of_deriv_le`, at the parameter $0$, with integrand

$$
F\bigl(k\cdot \operatorname{expK}\varepsilon Z(t)\bigr)
$$

and derivative

$$
D\bigl(k\cdot \operatorname{expK}\varepsilon Z(t)\bigr),
$$

using the uniform bound $C$ and the integrability bound $C_F$. This shows that the derivative at $0$ of

$$
t\mapsto \int F\bigl(k\cdot \operatorname{expK}\varepsilon Z(t)\bigr)\,d(\operatorname{muK}\varepsilon)
$$

is

$$
\int D\bigl(k\cdot \operatorname{expK}\varepsilon Z(0)\bigr)\,d(\operatorname{muK}\varepsilon).
$$

On the other hand, right-invariance of `muK ε` implies that the function

$$
t\mapsto \int F\bigl(k\cdot \operatorname{expK}\varepsilon Z(t)\bigr)\,d(\operatorname{muK}\varepsilon)
$$

is constant and equal to $\int F(k)\,d(\operatorname{muK}\varepsilon)$. Hence its derivative at $0$ is also $0$, by `hasDerivAt_const`. By uniqueness of the derivative,

$$
\int D\bigl(k\cdot \operatorname{expK}\varepsilon Z(0)\bigr)\,d(\operatorname{muK}\varepsilon)=0.
$$

Finally, $\operatorname{expK}\varepsilon Z(0)=1$, so this simplifies to

$$
\int D(k)\,d(\operatorname{muK}\varepsilon)=0.
$$
