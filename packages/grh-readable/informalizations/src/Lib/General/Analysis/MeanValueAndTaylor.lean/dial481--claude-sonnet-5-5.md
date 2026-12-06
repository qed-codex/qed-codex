---
module: "src/Lib/General/Analysis/MeanValueAndTaylor.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b875b91416a184b8d315b4bfe786f1d07585a6be69b546815d587c927e83f5ad", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 0, "verified": 13, "wrong": 5}
---

# Setting

All declarations lie in the namespace `New`, either through a `New.` prefix on the name or an enclosing `namespace New`. Nothing is marked `noncomputable`, and every declaration is a theorem. No declaration requires a type to lie in `Type` specifically. The module is split into five sections.

**CircleMean.** The scopes `MeasureTheory`, `Real` and `AddCircle` are open.
- `UnitAddCircle` is the additive circle $\mathbb R/\mathbb Z$. Integrals over it use its canonical volume measure, which is the Haar probability measure.
- `T.uncurry` means `Function.uncurry T`.

**TaylorSeries.** The scopes `PowerSeries`, `Finset`, `Nat`, `AnalyticAt` and `Complex` are open.
- The lemma `Differentiable.analyticAt` is tagged `fun_prop`.
- `n !` is the factorial.
- `taylorAtZero f` is the formal power series $\sum_n \frac{f^{(n)}(0)}{n!}z^n$ with coefficients `iteratedDeriv n f 0 / n!`. It is defined in the reference material.

**PowerExpBound.** The scope `Real` is open.

**SmoothMatrices.** The scopes `Matrix`, `ContDiff`, `Norms.Elementwise` and `NormedSpace` are open.
- Matrices carry the elementwise (sup) norm.
- In this scope `ω` denotes analytic regularity, and `∞` denotes $C^\infty$ regularity.
- Variables, all universe-polymorphic `Type*`: $X, l, m, o$.
- $N$ is a regularity index of type `ℕ∞ω`, so it ranges over $\mathbb N\cup\{\infty,\omega\}$.
- $X$ is a normed additive commutative group with a real normed-space structure.
- $l$ and $m$ are finite types (`Fintype`).

## D1. `New.integral_eq_of_circle_mean`

**Statement.** Let $G$ be a type with a measurable space structure and an s-finite measure $\mu$. Let $f,g:G\to\mathbb C$ and $T:\text{UnitAddCircle}\to G\to G$.

Hypotheses, in order:
1. `hT_meas`: the uncurried map $(\theta,x)\mapsto T\,\theta\,x$ is measurable.
2. `hT`: for every $\theta$, $T\theta$ is measure preserving from $\mu$ to $\mu$.
3. `hf`: $f$ is $\mu$-integrable.
4. `h_mean`: for every $x$, $\int_{\theta} f(T\theta\,x)\,d\theta = g(x)$.

Conclusion: $\int f\,d\mu=\int g\,d\mu$.

**Proof.** A calculation in three steps.
1. $\int f\,d\mu$ equals the integral over the circle of the constant $\int f\,d\mu$. This holds because the circle has measure 1.
2. This equals $\int_x\int_\theta f(T\theta\,x)\,d\theta\,d\mu$. It follows from `New.integral_integral_skew_product`, read right to left. That lemma is applied with the measure-preserving property of each $T\theta$ (giving `map_eq`), the integrability of $(\theta,x)\mapsto f(x)$ on the product (from `hf` via `comp_snd`), and `hT_meas`.
3. Rewriting with `h_mean` gives $\int g\,d\mu$.

## D2. `New.integral_comp_toCircle_eq_apply_zero`

**Statement.** Let $f:\mathbb C\to\mathbb C$ be differentiable on the closed unit ball: `hf : DifferentiableOn ℂ f (closedBall 0 1)`. Then
$$\int_{\theta\in\text{UnitAddCircle}} f(\theta.\mathrm{toCircle})\,d\theta=f(0),$$
where `toCircle` is viewed in $\mathbb C$.

**Proof.** A calculation in three steps.
1. The circle integral equals $\int_0^1 f(\mathrm{Circle.exp}(2\pi t))\,dt$. This uses `AddCircle.intervalIntegral_preimage` with period 1 and base point 0, together with the definition of `toCircle`.
2. The substitution $t\mapsto 2\pi t$ (`intervalIntegral.integral_comp_mul_left`, using $2\pi\ne0$) turns this into `circleAverage f 0 1`. The definitions of `circleAverage` and `circleMap` are unfolded.
3. The mean value property gives $f(0)$. The input is `hf.diffContOnCl_ball`, with the radius condition $|1|=1$ handled by `abs_one`, and then `.circleAverage`.

## D3. `New.le_of_halving`

**Statement.** Let $X$ be a type in `Sort*`, possibly empty. Let $f:X\to\mathbb R$ and $c,B\in\mathbb R$.

Hypotheses, in order:
- `hB`: $f(x)\le B$ for all $x$.
- `hc`: $0\le c$.
- `h_halve`: for every $M\ge0$ with $f\le M$ everywhere, every $x$ satisfies $f(x)\le M/2$ or $f(x)\le c$.
- Then $x:X$.

Conclusion: $f(x)\le c$.

**Proof.** Let $s=\sup f$. This is bounded above by $B$, and $f(y)\le s$ for every $y$.
1. Apply `h_halve` with $M=|s|$. This is valid because $f\le s\le|s|$ and $|s|\ge 0$. It gives $f(y)\le\max(|s|/2,c)$ for every $y$.
2. By `Real.iSup_le`, using $c\ge0$ for the degenerate case, $s\le\max(|s|/2,c)$.
3. A case analysis (`grind`) yields $s\le c$. If the maximum is $|s|/2$ then $s\le|s|/2$ forces $s\le0\le c$.
4. Hence $f(x)\le s\le c$.

## D4. `New.coeff_taylorAtZero` (simp)

For $f:\mathbb C\to\mathbb C$ (implicit) and $n\in\mathbb N$ (explicit), the $n$-th coefficient of `taylorAtZero f` is $f^{(n)}(0)/n!$, where $f^{(n)}$ is `iteratedDeriv n f`. Proof: `coeff_mk`, which gives the coefficient of a series built with `PowerSeries.mk`.

## D5. `New.constantCoeff_taylorAtZero` (simp)

For $f:\mathbb C\to\mathbb C$ (implicit), the constant coefficient of `taylorAtZero f` is $f(0)$. Proof: unfold the definition and simplify (the zeroth derivative is $f$ and $0!=1$).

## D6. `New.taylorAtZero_const` (simp)

For $c\in\mathbb C$ (explicit), the Taylor series of the constant function $z\mapsto c$ is the constant series $C\,c$. Proof: compare coefficients, splitting into $n=0$ and $n+1$. Simplification with `iteratedDeriv_const` handles both cases.

## D7. `New.taylorAtZero_comp_mul` (simp)

For $a\in\mathbb C$ and $f:\mathbb C\to\mathbb C$ (both explicit),
$$\text{taylorAtZero}(z\mapsto f(az))=\text{rescale}\,a\,(\text{taylorAtZero}\,f).$$

**Proof.**
1. First show by induction on $n$ that $\text{iteratedDeriv}\,n\,(z\mapsto f(az))=z\mapsto a^n\,f^{(n)}(az)$. The zero case is trivial. The step uses `iteratedDeriv_succ`, the induction hypothesis, `deriv_comp_mul_left`, and $a^{n+1}=a^n a$ with associativity.
2. Compare coefficients. The $n$-th coefficient of the left side is $a^n f^{(n)}(0)/n!$, which is the $n$-th coefficient of the rescaled series.

## D8. `New.eq_of_taylorAtZero_eq`

**Statement.** Let $f,g:\mathbb C\to\mathbb C$ be differentiable on all of $\mathbb C$ (`hf_diff`, `hg_diff`), with `taylorAtZero f = taylorAtZero g` (`h_eq`). Then $f=g$.

**Proof.** Fix $z$. By `taylorSeries_eq_of_entire'` at centre 0, applied to $f$ and to $g$, each of $f(z)$ and $g(z)$ equals its Taylor series at 0 evaluated at $z$. Rewrite both sides this way. Rewrite the coefficients $\frac1{n!}f^{(n)}(0)$ as the coefficients of `taylorAtZero` (via `coeff_taylorAtZero`, using `inv_mul_eq_div`). The equality `h_eq` then closes the goal.

## D9. `New.taylorAtZero_add` (simp)

**Statement.** If $f,g:\mathbb C\to\mathbb C$ are analytic at 0, then
$$\text{taylorAtZero}(z\mapsto f(z)+g(z))=\text{taylorAtZero}\,f+\text{taylorAtZero}\,g.$$

**Proof.** Compare the $n$-th coefficients. Use `iteratedDeriv_fun_add`, which requires $C^n$ regularity at 0, obtained from analyticity via `hf.contDiffAt` and `hg.contDiffAt`. Then apply `add_div`.

## D10. `New.taylorAtZero_mul` (simp)

**Statement.** If $f,g$ are analytic at 0, then
$$\text{taylorAtZero}(z\mapsto f(z)g(z))=\text{taylorAtZero}\,f\cdot\text{taylorAtZero}\,g.$$

**Proof.** Compare the $n$-th coefficients.
1. The right side is a sum over the antidiagonal (`coeff_mul`). Convert it to a sum over `range (n+1)`.
2. The left side is expanded by the Leibniz rule `iteratedDeriv_fun_mul`, whose hypotheses come from `contDiffAt`, and then divided termwise (`sum_div`).
3. For each $i\le n$, `cast_choose` rewrites the binomial coefficient as a quotient of factorials. Then field arithmetic, using that factorials are nonzero, closes the termwise equality.

## D11. `New.taylorAtZero_eval` (simp)

**Statement.** Let $f:\mathbb C\to\mathbb C$ be analytic at 0 and $P$ a polynomial over $\mathbb C$. Then
$$\text{taylorAtZero}(z\mapsto P.\text{eval}(f(z)))=\text{aeval}(\text{taylorAtZero}\,f)\,P,$$
where the right side is $P$ evaluated in the power series ring at the series `taylorAtZero f`.

**Proof.** Induction on $P$ with `Polynomial.recOnHorner`.
- Case $P=0$: simplify.
- Case $P\mapsto P+C\,c$ (the `MC` case): simplify with the induction hypothesis. The analyticity side conditions are discharged by `fun_prop`, and `taylorAtZero_add` and `taylorAtZero_const` are used.
- Case $P\mapsto P\cdot X$ (the `MX` case): simplify with the induction hypothesis and `fun_prop`, using `taylorAtZero_mul`.

## D12. `New.taylorAtZero_pow` (simp)

**Statement.** If $f$ is analytic at 0 and $n\in\mathbb N$, then $\text{taylorAtZero}(z\mapsto f(z)^n)=(\text{taylorAtZero}\,f)^n$.

**Proof.** Apply `New.taylorAtZero_eval` with $P=X^n$ and simplify.

## D13. `New.pow_le_exp_log_factorial_add`

**Statement.** For $l\in\mathbb N$, $x\in\text{NNReal}$ and $v\in\mathbb R$:
$$x^l\le\exp\big(\log(l!)+l\,v+x/e^v\big).$$
Here $x$ is cast to $\mathbb R$ in the exponentiation and in the quotient.

**Proof.** A calculation in three steps.
1. The identity $x^l=l!\,(e^v)^l\cdot\frac{(x/e^v)^l}{l!}$ holds by field simplification and `div_pow`.
2. Bound the last factor by $\exp(x/e^v)$ using `pow_div_factorial_le_exp`. This needs $x/e^v\ge0$, which comes from positivity, and is applied via `gcongr`.
3. Rewrite $l!\,(e^v)^l\exp(x/e^v)$ as $\exp(\log l!+lv+x/e^v)$ using `exp_add`, `exp_log` (since $l!>0$) and `exp_nat_mul`.

## D14. `New.exists_contDiff_eventuallyEq`

**Statement.** Take $X$ as in the Setting with the additional assumption `FiniteDimensional ℝ X`. Let $Y$ be a normed real vector space. Let $f:X\to Y$ and $x\in X$ with `hf : ContDiffAt ℝ ω f x`, that is, $f$ is real-analytic-regular at $x$. Then there is $g:X\to Y$ such that $g$ is $C^\infty$ on all of $X$ and $g$ equals $f$ on a neighbourhood of $x$.

**Proof.**
1. The set $\{y: f \text{ is } C^\omega \text{ at } y\}$ is a neighbourhood of $x$, since `hf.eventually` applies with the regularity condition $\omega\ne\infty$ discharged by simplification.
2. By `SmoothBumpFunction.nhds_basis_tsupport` (with the model with corners the identity on $X$), pick a smooth bump function $b$ centred at $x$ whose topological support lies in that set.
3. Define $g(y)=b(y)\cdot f(y)$. It agrees with $f$ near $x$ because $b=1$ there (`b.eventuallyEq_one`).
4. For smoothness, use `contMDiff_of_tsupport`, which reduces to points $y$ of the support of $g$. By `tsupport_smul_subset_left`, such $y$ lie in the support of $b$, so $f$ is $C^\omega$ at $y$. The bump function is smooth (`b.contMDiffAt`), and $f$ is $C^\infty$ at $y$ by weakening regularity (`of_le le_top`). The scalar product of these is smooth (`contMDiffAt.smul`). Then pass from `ContMDiff` to `ContDiff`.

## D15. `New.contDiff_conj` (fun_prop)

With $N:\mathbb N\infty\omega$ implicit from the variables, complex conjugation $\mathbb C\to\mathbb C$ is $C^N$ as a map of real vector spaces: `ContDiff ℝ N (starRingEnd ℂ)`. Proof: conjugation is the continuous linear equivalence `Complex.conjCLE`, and continuous linear maps are $C^N$ (`.contDiff`).

## D16. `New.contDiff_matrix_mul` (fun_prop)

**Statement.** Let $o$ be a further finite type (the `Fintype o` instance is a hypothesis). The multiplication map
$$\text{Matrix}\ l\ m\ \mathbb C\times\text{Matrix}\ m\ o\ \mathbb C\to\text{Matrix}\ l\ o\ \mathbb C,\quad (A,B)\mapsto AB$$
is $C^N$ over $\mathbb R$.

**Proof.** Use `contDiff_pi'` twice to reduce to each entry $(i,j)$. Rewrite the entry via `Matrix.mul_apply` as a finite sum $\sum_k A_{ik}B_{kj}$. Conclude with `fun_prop`.

## D17. `New.contDiff_conjTranspose` (fun_prop)

**Statement.** The conjugate transpose $\text{Matrix}\ l\ m\ \mathbb C\to\text{Matrix}\ m\ l\ \mathbb C$ is $C^N$ over $\mathbb R$.

**Proof.** Use `contDiff_pi'` twice to reduce to entries. The $(i,j)$ entry is the complex conjugate of the $(j,i)$ entry (`conjTranspose_apply`, with the star rewritten as `starRingEnd`). Conclude with `fun_prop`, using `New.contDiff_conj` and the smoothness of coordinate projections.

## D18. `New.contDiff_matrix_exp` (fun_prop)

**Statement.** Let $m$ be a finite type with decidable equality. The matrix exponential `NormedSpace.exp` on $\text{Matrix}\ m\ m\ \mathbb C$, taken as a $\mathbb C$-algebra, is $C^N$ over $\mathbb R$.

**Proof.** Within the scope `Norms.Operator`, matrices carry the operator norm.
1. Let $e$ be the identity map, as a real continuous linear equivalence between $m\to m\to\mathbb C$ and $\text{Matrix}\ m\ m\ \mathbb C$ (`.refl`).
2. The exponential is analytic on the whole algebra (`exp_analytic A` at each $A$). So `AnalyticOnNhd.contDiff` gives that it is $C^N$ for the operator-norm structure.
3. Compose: $e^{-1}\circ\exp\circ e$ is $C^N$, since $e$ and $e^{-1}$ are continuous linear. This composite is the exponential, so the goal for the elementwise-norm matrix space follows.
