---
module: "src/Lib/General/Measure/IdempotentKernel.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ea3c99a46591b42a83f1ad043375193f336182d384df405c9fa5508163e339b0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 14, "verified": 2, "wrong": 2}
---

# Setting

- The module opens `MeasureTheory`, `ENNReal` (for the notation $\mathbb{R}_{\ge 0}^\infty$) and `ComplexConjugate` (for complex conjugation, written $\overline{\,\cdot\,}$). All declarations live in the namespace `New`, except D8 and D9, which are placed in `MeasureTheory.MeasurePreserving`.
- Ambient variables:
  - $Z, W, X$ are types in arbitrary universes. Nothing is required to lie in `Type`.
  - $Z$ and $W$ carry measurable space structures.
  - $\mu$ is a measure on $Z$ and $\nu$ is a measure on $W$ (both implicit).
  - $X$ is a normed additive commutative group.
  - $F : Z \to X$ is an implicit variable.
- From D8 onward, the assumptions "$\mu$ is s-finite" and "$\nu$ is s-finite" are added as ambient instance hypotheses. They are explicitly omitted for D13 only.
- Late in the module, $G$ is a type in an arbitrary universe, with a group structure, a topology and a `MeasureSpace` structure, so that $G$ has a canonical measure `volume`. The variable $e : G \to \mathbb{C}$ is implicit.
- Nothing is noncomputable, and no new notation is introduced.
- Several hypotheses ("$j$ is measurable", "$T$ uncurried is measurable", "$F$ is continuous") carry a default proof by the `fun_prop` tactic. They are ordinary hypotheses, and the default only fills in the proof automatically. The projection `IsBoundedMeasurable.stronglyMeasurable` is tagged for `fun_prop`.

## D1. `New.IsBoundedMeasurable` (structure)

The explicit parameter is a function $F : Z \to X$. The fields, in order:
1. `stronglyMeasurable`: $F$ is strongly measurable.
2. `bounded`: there exists a real $C$ with $\|F(y)\| \le C$ for every $y \in Z$.

## D2. `New.instFactNeENNRealOfNatTop_lib` (instance)

This is the instance of the fact $1 \ne \infty$ in $\mathbb{R}_{\ge0}^\infty$. It is proved from the standard lemma `one_ne_top`.

## D3. `New.IsBoundedMeasurable.of_continuous` (theorem)

Extra assumptions: $Z$ has a topology, is a Borel space, and is second countable. Hypotheses, in order:
- `h_bound`: there is a real $C$ with $\|F(y)\|\le C$ for all $y$;
- `h_cont`: $F$ is continuous (default proof by `fun_prop`).

Conclusion: `IsBoundedMeasurable F`.

Proof: a continuous function on a second-countable Borel space is strongly measurable (`Continuous.stronglyMeasurable`). Pair this with `h_bound` to fill in the two fields.

## D4. `New.IsBoundedMeasurable.comp` (theorem)

Hypotheses: `hF : IsBoundedMeasurable F`, an implicit map $j : W \to Z$, and `hj`, which says $j$ is measurable. Conclusion: $w \mapsto F(j(w))$ is `IsBoundedMeasurable`.

Proof:
- Strong measurability follows from `StronglyMeasurable.comp_measurable`, applied to the strong measurability of $F$ and to $j$.
- The bound is the same constant $C$ as for $F$, applied at the point $j(w)$.

## D5. `New.IsBoundedMeasurable.memLp_top` (theorem)

Hypothesis: `hF : IsBoundedMeasurable F`. Conclusion: $F \in L^\infty(\mu)$ (`MemLp F ∞ μ`).

Proof: obtain the bound $C$ from `hF`, then apply `memLp_top_of_bound`. This uses the a.e. strong measurability that follows from strong measurability, and the bound holding everywhere, hence almost everywhere.

## D6. `New.IsBoundedMeasurable.integrable_mul_comp` (theorem)

Here the function $F : Z\to\mathbb{C}$ is complex valued, locally replacing the ambient $F$. Hypotheses, in order:
- `hF : IsBoundedMeasurable F`;
- an implicit $c : W \to \mathbb{C}$;
- `hc`: $c$ is $\nu$-integrable;
- an explicit $j : W \to Z$;
- `hj`: $j$ is measurable (default `fun_prop`).

Conclusion: $a \mapsto c(a)\,F(j(a))$ is $\nu$-integrable.

Proof: apply `Integrable.mul_of_top_left` to `hc` and to the $L^\infty$ membership of $F\circ j$. That membership comes from D4 followed by D5.

## D7. `New.sq_lintegral_le` (theorem)

Hypotheses: implicit $f, g, h : Z \to \mathbb{R}_{\ge0}^\infty$; $f$ and $g$ are a.e. measurable with respect to $\mu$; and for all $x$, $h(x)^2 \le f(x)\,g(x)$.

Conclusion: $\left(\int^- h\,d\mu\right)^2 \le \int^- f\,d\mu \cdot \int^- g\,d\mu$.

Proof:
1. For $a,b,c \in [0,\infty]$, $a^2 \le bc$ iff $a \le b^{1/2} c^{1/2}$. This uses `mul_rpow_of_nonneg` and `le_rpow_inv_iff`.
2. Rewrite the goal with this equivalence.
3. Apply the pointwise equivalence to the hypothesis. Then $h(x)\le f(x)^{1/2}g(x)^{1/2}$ for all $x$, so $\int^- h \le \int^- f^{1/2}g^{1/2}$ by monotonicity of the lower integral.
4. Apply the Hölder-type inequality `lintegral_mul_norm_pow_le` with both exponents $1/2$, which are nonnegative and sum to $1$. This gives $\int^- f^{1/2}g^{1/2} \le (\int^- f)^{1/2}(\int^- g)^{1/2}$.

## D8. `MeasureTheory.MeasurePreserving.integral_integral_comp` (theorem)

Assumptions: $\mu$ and $\nu$ are s-finite. $Y$ is a type with a measurable space structure. $X$ is a real normed space. Implicit data: a measure $\rho$ on $Y$, a map $T : W\times Z \to Y$, and $f : Y \to X$. Hypotheses:
- `hT`: $T$ is measure preserving from $\nu\otimes\mu$ to $\rho$;
- `hf`: $f$ is $\rho$-integrable.

Conclusion:
$$\int_W \int_Z f(T(k,g))\,d\mu(g)\,d\nu(k) = \int_Y f\,d\rho.$$

Proof:
- The iterated integral equals $\int f\circ T\, d(\nu\otimes\mu)$ by `integral_prod`. The integrability of $f\circ T$ needed there comes from `hT.integrable_comp_of_integrable hf`.
- That integral equals $\int f\,d\rho$ by the change-of-variables property `hasLaw.integral_comp` of measure-preserving maps, using the a.e. strong measurability of $f$ from `hf`.

## D9. `MeasureTheory.MeasurePreserving.fubini` (theorem)

The assumptions and hypotheses are the same as in D8. The conclusion is a conjunction:
- $f\circ T$ is integrable for $\nu\otimes\mu$;
- the iterated integral $\int_W\int_Z f(T(k,g))\,d\mu\,d\nu$ equals $\int f\,d\rho$.

Proof: pair `hT.integrable_comp_of_integrable hf` with D8.

## D10. `New.integrable_integral_skew_product` (theorem)

Assumptions: $\mu,\nu$ s-finite; $X$ a real normed space. Implicit $T : W \to Z \to Z$. Hypotheses, in order:
- `hT_map`: for each $k$, the pushforward of $\mu$ under $T_k$ equals $\mu$;
- an implicit $f : W\times Z \to X$;
- `hf`: $f$ is $(\nu\otimes\mu)$-integrable;
- `hT`: the uncurried map $(k,g)\mapsto T_k g$ is measurable (default `fun_prop`).

Conclusion: $g \mapsto \int_W f(k, T_k g)\,d\nu(k)$ is $\mu$-integrable.

Proof:
- The skew-product map $\Phi(k,g) = (k, T_k g)$ preserves $\nu\otimes\mu$. This follows from the skew-product lemma `MeasurePreserving.skew_product`, applied to the identity on $(W,\nu)$, `hT`, and `hT_map` (which holds for every $k$, so almost everywhere).
- Hence $f\circ\Phi$ is integrable by `integrable_comp_of_integrable`.
- The partial integral over the first variable is then integrable, by `Integrable.integral_prod_right`.

## D11. `New.integral_integral_skew_product` (theorem)

The assumptions and hypotheses are the same as in D10. Conclusion:
$$\int_Z \int_W f(k,T_k g)\,d\nu(k)\,d\mu(g) = \int_W\int_Z f(k,g)\,d\mu(g)\,d\nu(k).$$

Proof: take $\Phi$ as in D10, preserving $\nu\otimes\mu$. Then chain three equalities.
1. Swap the order of integration by `integral_integral_swap`. The integrability needed is that of $f\circ\Phi$, with the variables swapped.
2. Apply D8 to $\Phi$ and $f$. This turns the swapped iterated integral into $\int f\,d(\nu\otimes\mu)$.
3. Apply `integral_prod` to write this as $\int_W\int_Z f(k,g)\,d\mu\,d\nu$.

## D12. `New.integral_skew_product` (theorem)

The assumptions and hypotheses are the same as in D10. The conclusion is the conjunction of D10 (integrability of $g\mapsto\int_W f(k,T_kg)\,d\nu$) and D11 (the displayed equality of iterated integrals). The proof pairs the two lemmas.

## D13. `New.integrable_mul_smul_comp_mul` (theorem)

The s-finiteness assumptions are omitted here. Assumptions: $Z$ is a group with `MeasurableMul₂` (multiplication is jointly measurable), and $X$ is a complex normed space. Hypotheses, in order:
- an explicit $j : W \to Z$;
- implicit $k : W\to\mathbb{C}$ and $\alpha : Z\to\mathbb{C}$;
- `hk`: $k$ is $\nu$-integrable;
- `hα`: $\alpha$ is $\mu$-integrable;
- `hF : IsBoundedMeasurable F`;
- `hj`: $j$ is measurable (default `fun_prop`).

Conclusion: the function $(w,z)\mapsto \big(k(w)\alpha(z)\big)\cdot F\big(j(w)z\big)$ (scalar multiplication in $X$) is integrable with respect to $\nu\otimes\mu$.

Proof:
- The map $(w,z)\mapsto j(w)z$ is measurable, by `fun_prop`.
- `Integrable.mul_prod` applied to `hk` and `hα` shows that $(w,z)\mapsto k(w)\alpha(z)$ is integrable.
- `Integrable.smul_of_top_left` combines this with the $L^\infty$ membership of $F\circ(\text{that map})$, which comes from D4 and D5.

## D14. `New.integral_smul_integral_swap` (theorem)

Assumptions: $\mu,\nu$ s-finite; $Z$ a group with `MeasurableMul₂`; $X$ a complex normed space and complete. Hypotheses are as in D13, in the same order: explicit $j$, implicit $k,\alpha$, then `hk`, `hα`, `hF`, `hj`.

Conclusion:
$$\int_W k(x)\cdot\int_Z \alpha(g)\cdot F(j(x)g)\,d\mu(g)\,d\nu(x) = \int_Z \alpha(g)\cdot\int_W k(x)\cdot F(j(x)g)\,d\nu(x)\,d\mu(g).$$

Proof:
- Swap the order in $\int_W\int_Z (k(x)\alpha(g))\cdot F(j(x)g)$ with `integral_integral_swap`. The integrability is supplied by D13.
- Then simplify. Pull the scalars out of the inner integrals (`integral_smul`), combine scalars with `smul_smul`, and use commutativity of multiplication in $\mathbb{C}$.

## D15. `New.integral_smul_integral_eq_integral_conv_smul` (theorem)

Assumptions are those of D14, plus `MeasurableInv Z` (inversion is measurable) and that $\mu$ is left-invariant. Hypotheses are the same as in D14.

Conclusion:
$$\int_W k(x)\cdot\int_Z \alpha(g)\cdot F(j(x)g)\,d\mu\,d\nu = \int_Z \Big(\int_W k(x)\,\alpha\big(j(x)^{-1}g\big)\,d\nu(x)\Big)\cdot F(g)\,d\mu(g).$$

Proof:
- Apply D11 with $T_x(g) = j(x)^{-1}g$. Each $T_x$ preserves $\mu$ by left invariance (`map_mul_left_eq_self`). The function is $f(x,g) = (k(x)\alpha(g))\cdot F(j(x)g)$, integrable by D13.
- This gives
$$\int_Z\int_W \big(k(x)\alpha(j(x)^{-1}g)\big)\cdot F\big(j(x)(j(x)^{-1}g)\big)\,d\nu\,d\mu = \int_W\int_Z \big(k(x)\alpha(g)\big)\cdot F(j(x)g)\,d\mu\,d\nu.$$
- Use the symmetric form of this equation and simplify. Since $j(x)(j(x)^{-1}g) = g$, the argument of $F$ becomes $g$. Pull scalars out of the integrals (`integral_smul`, `integral_smul_const`) and combine them with `smul_smul`.

## D16. `New.integral_conv` (theorem)

The assumptions and hypotheses are the same as in D15. The conclusion is a conjunction of two equalities with the same left-hand side $\int_W k(x)\cdot\int_Z\alpha(g)\cdot F(j(x)g)\,d\mu\,d\nu$.
- The first has right-hand side $\int_Z\alpha(g)\cdot\int_W k(x)\cdot F(j(x)g)\,d\nu\,d\mu$ (the equality of D14).
- The second has right-hand side $\int_Z\big(\int_W k(x)\alpha(j(x)^{-1}g)\,d\nu(x)\big)\cdot F(g)\,d\mu(g)$ (the equality of D15).

The proof pairs D14 and D15.

## D17. `New.IsIdempotentKernel` (structure)

The explicit parameter is $e : G \to \mathbb{C}$, with $G$ as in the Setting. Integrals and integrability refer to the canonical measure `volume` on $G$. The fields, in order:
1. `continuous`: $e$ is continuous.
2. `integrable`: $e$ is integrable.
3. `apply_inv`: for every $g\in G$, $e(g^{-1}) = \overline{e(g)}$.
4. `apply_one_ne_zero`: $e(1)\neq 0$.
5. `convolution_eq`: for all $x,y\in G$,
$$\int_G e(z)\,e\big((zx)^{-1}y\big)\,dz = \frac{e(x^{-1})}{e(1)}\,e(y).$$

## D18. `New.IsIdempotentKernel.convolution_self` (theorem)

Hypotheses: `h : IsIdempotentKernel e` and $y\in G$. Conclusion:
$$\int_G e(z)\,e(z^{-1}y)\,dz = e(y).$$

Proof: specialize the `convolution_eq` field of `h` to $x = 1$. Then $(z\cdot 1)^{-1} = z^{-1}$, and the right-hand side becomes $\frac{e(1^{-1})}{e(1)}e(y) = \frac{e(1)}{e(1)}e(y)$. This equals $e(y)$ because $e(1)\ne0$ (the field `apply_one_ne_zero`). A simplification step closes the goal.
