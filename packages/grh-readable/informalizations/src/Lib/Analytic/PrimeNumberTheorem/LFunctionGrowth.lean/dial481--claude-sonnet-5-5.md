---
module: "src/Lib/Analytic/PrimeNumberTheorem/LFunctionGrowth.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d46ead690218f2d1abc63a568fad15c20573bd1dbb0c601e9a6c8e8d86030801", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 6, "verified": 10, "wrong": 2}
---

# Setting

- The whole module lies in a `noncomputable section`, inside `namespace New`.
- Open namespaces: `Complex`, `Real`, `Set`, `Filter`, `Topology`, `MeasureTheory`, `Metric`, `Asymptotics`, `DirichletCharacter`, `HadamardThreeLines`. The scope `Classical` is open, so all propositions are decidable classically.
- The first block, "Transform", has the variables $r:\mathbb R\to\mathbb C$, $C:\mathbb R$, $s:\mathbb C$, all implicit. Every result in it uses these. Where the statement needs $r$, $C$ or $s$, they are implicit arguments. Powers $t^{w}$ with $t$ real and $w$ complex mean the complex power of the coercion $(t:\mathbb C)$. Powers with real exponent are real powers.
- After that block the variables are: $N:\mathbb N$ implicit, with an instance `NeZero N`; $\chi$ a Dirichlet character $\mathrm{DirichletCharacter}\ \mathbb C\ N$, explicit; $s:\mathbb C$ implicit; $l:\mathbb R$ implicit.
- Only `norm_LSeries_char_le` omits the `NeZero N` instance. In each result only the variables that occur in it are included.
- No type is required to lie in a specific universe; all types are $\mathbb N,\mathbb R,\mathbb C,\mathrm{ZMod}\,N$.
- The reference declarations `New.entireL` and `New.analyticAt_entireL` are used below. `entireL` is the entire function equal to $L(s,\chi)$, or to the continuation of $(s-1)L(s,\chi)$ when $\chi$ is principal.

## D1. `New.norm_mul_cpow_neg_add_one_le`

Hypotheses: `h_bound` : for all real $t>1$, $\|r(t)\|\le C$; and $t$ real (implicit) with `ht` : $1<t$.

Conclusion: $\|r(t)\,t^{-(s+1)}\|\le C\,t^{-(\mathrm{Re}\,s+1)}$, where the right side is a real power.

Proof: Rewrite the norm of the product as a product of norms. For $t>0$ the norm of $t^{w}$ is $t^{\mathrm{Re}\,w}$, and $\mathrm{Re}(-(s+1))=-(\mathrm{Re}\,s+1)$. Then multiply the bound $\|r(t)\|\le C$ by the nonnegative real $t^{-(\mathrm{Re}\,s+1)}$.

## D2. `New.integrableOn_mul_cpow_of_bounded`

Hypotheses: `hr` : $r$ measurable; `h_bound` : $\|r(t)\|\le C$ for all $t>1$; `hs` : $0<\mathrm{Re}\,s$.

Conclusion: $t\mapsto r(t)\,t^{-(s+1)}$ is integrable on $(1,\infty)$ with respect to Lebesgue measure.

Proof: $-(\mathrm{Re}\,s+1)<-1$, so $t\mapsto t^{-(\mathrm{Re}\,s+1)}$ is integrable on $(1,\infty)$ (`integrableOn_Ioi_rpow_of_lt`). Multiply it by the constant $C$. Then use the domination criterion `Integrable.mono'`. Measurability of the integrand is automatic. The pointwise a.e. bound on $(1,\infty)$ is D1.

## D3. `New.norm_integral_mul_cpow_le`

Hypotheses: `h_bound` as above; `hs` : $0<\mathrm{Re}\,s$.

Conclusion: $\bigl\|\int_{(1,\infty)} r(t)\,t^{-(s+1)}\,dt\bigr\|\le C/\mathrm{Re}\,s$.

Proof: Use `norm_integral_le_of_norm_le` with integrable dominating function $C\,t^{-(\mathrm{Re}\,s+1)}$, using D1 for the pointwise bound. Then compute $\int_1^\infty C t^{-(\sigma+1)}dt=C/\sigma$ with $\sigma=\mathrm{Re}\,s$, via `integral_Ioi_rpow_of_lt` and algebra.

## D4. `New.differentiableAt_integral_mul_cpow`

Hypotheses: `hr` : $r$ measurable; `h_bound` ($\|r(t)\|\le C$ for $t>1$); `hs` : $0<\mathrm{Re}\,s$.

Conclusion: the function $z\mapsto\int_{(1,\infty)} r(t)\,t^{-(z+1)}\,dt$ is complex differentiable at $s$.

Proof:
- Let $f$ be $r$ times the indicator of $(1,\infty)$.
- For every $z$ the integral equals the Mellin transform of $f$ at $-z$. This comes from unfolding the Mellin transform and moving the indicator into the set integral.
- $\|f(t)\|\le|C|$ everywhere, so $f$ is locally integrable, being a measurable function bounded by a constant.
- $f=O(t^{-0})$ at $+\infty$.
- $f=O(t^{-(-\mathrm{Re}\,s-1)})$ as $t\to0^+$, because $f$ vanishes for $t<1$.
- Apply `mellin_differentiableAt_of_isBigO_rpow` at the point $-s$. Its hypotheses hold since $(-s).\mathrm{re}<0$ and the two $O$-bounds above are available.
- Compose with $z\mapsto -z$.

## D5. `New.charMean`

Definition, with $N$, `NeZero N`, $\chi$ (explicit): $\mathrm{charMean}\ \chi=\dfrac{1}{N}\sum_{a\in\mathbb Z/N}\chi(a)\in\mathbb C$, the sum over all of `ZMod N` and the division by $N$ cast to $\mathbb C$.

## D6. `New.norm_charMean_le_one`

Statement: $\|\mathrm{charMean}\ \chi\|\le 1$.

Proof: Each $\|\chi(a)\|\le1$ (`norm_le_one`), so $\|\sum_a\chi(a)\|\le N$ by the triangle inequality over the $N$ elements. Then unfold `charMean` and divide by $N$.

## D7. `New.charMean_eq_zero`

Hypothesis: `hχ` : $\chi\ne1$ (not the trivial character). Conclusion: $\mathrm{charMean}\ \chi=0$.

Proof: The sum of a nontrivial multiplicative character is zero (`MulChar.sum_eq_zero_of_ne_one`), so $0/N=0$.

## D8. `New.sum_range_char_add`

For $M:\mathbb N$ (explicit): $\sum_{n\in\{0,\dots,N-1\}}\chi\bigl((M+n:\mathbb N)\bigr)=N\cdot\mathrm{charMean}\ \chi$.

Proof:
- Unfold `charMean` and cancel $N$, which is nonzero in $\mathbb C$.
- Reindex the sum over `ZMod N` by the translation $a\mapsto M+a$ (`Equiv.sum_comp` with `Equiv.addLeft`).
- The map $n\mapsto(n:\mathrm{ZMod}\,N)$ is a bijection from `range N` to `ZMod N`, with inverse `ZMod.val`. It is shown via `Finset.sum_nbij'`, using `ZMod.val_natCast_of_lt`, `ZMod.natCast_zmod_val` and `ZMod.val_lt`.

## D9. `New.norm_sum_char_sub_le`

Hypotheses: $x:\mathbb R$ implicit, `hx` : $0\le x$.

Conclusion: $\Bigl\|\sum_{n\in[1,\lfloor x\rfloor]}\chi(n)-\mathrm{charMean}\ \chi\cdot x\Bigr\|\le 2N$.

Proof:
- Define $S(M)=\sum_{n<M}\bigl(\chi(1+n)-\mathrm{charMean}\ \chi\bigr)$.
- $S$ is $N$-periodic. Use `Finset.sum_range_add`, then D8, so the block of $N$ terms sums to $N\,\mathrm{charMean}\ \chi-N\,\mathrm{charMean}\ \chi=0$.
- $\|S(M)\|\le 2M$, since each term has norm at most $\|\chi\|+\|\mathrm{charMean}\|\le 2$ (using D6).
- The expression equals $S(\lfloor x\rfloor)-\mathrm{charMean}\ \chi\,(x-\lfloor x\rfloor)$, by reindexing `Icc 1 ⌊x⌋` as a range.
- By periodicity $S(\lfloor x\rfloor)=S(\lfloor x\rfloor\bmod N)$.
- The norm is therefore at most $2(\lfloor x\rfloor\bmod N)+1\cdot1$. Here $|x-\lfloor x\rfloor|\le1$ and $\|\mathrm{charMean}\|\le1$ are used.
- Since $(\lfloor x\rfloor\bmod N)+1\le N$, this is at most $2N$.

## D10. `New.norm_LSeries_char_le`

This is stated without the `NeZero N` instance. Hypotheses: $A:\mathbb R$ implicit, `hA` : $0<A$, `hs` : $1+1/A\le\mathrm{Re}\,s$.

Conclusion: $\|\mathrm{LSeries}(n\mapsto\chi(n))\,s\|\le 1+A$.

Proof:
- $\mathrm{Re}\,s>1$, so $\sum 1/n^{\sigma}$ with $\sigma=\mathrm{Re}\,s$ is summable.
- Each term of the L-series has norm at most $1/n^{\sigma}$. It is $0$ at $n=0$, and for $n\ge1$ one uses $\|\chi(n)\|\le1$. Hence the norm of the L-series is at most $\sum_{n\ge0}1/n^\sigma$.
- The $n=0$ term is $0$ (the real power $0^\sigma$ vanishes), so this sum equals $\sum_{n\ge0}1/(n+1)^\sigma$.
- That sum is at most $1+1/(\sigma-1)$. This follows from `ZetaAsymptotics.zeta_limit_aux1` together with nonnegativity of $\sigma\cdot\mathrm{termTSum}(\sigma)$.
- Since $\sigma-1\ge 1/A$, we get $1/(\sigma-1)\le A$.

## D11. `New.regularL`

Definition, with $N$, `NeZero N`, $\chi$ explicit and $s:\mathbb C$ explicit: $\mathrm{regularL}\ \chi\ s=\dfrac{\mathrm{entireL}\ \chi\ s}{d}$, where $d=s$ if $\chi=1$ and $d=1$ otherwise.

## D12. `New.differentiableAt_regularL`

Hypothesis: `hs` : $0<\mathrm{Re}\,s$. Conclusion: `regularL χ` is complex differentiable at $s$.

Proof: The denominator ($z$ or the constant $1$) is differentiable, and it is nonzero at $s$ because $\mathrm{Re}\,s>0$ forces $s\ne0$. `entireL χ` is analytic at $s$ (`analyticAt_entireL`), hence differentiable. Quotient rule.

## D13. `New.regularL_eq`

Hypothesis: `hs` : $1<\mathrm{Re}\,s$.

Conclusion: $\mathrm{regularL}\ \chi\ s=\dfrac{\mathrm{LSeries}(n\mapsto\chi(n))\,s}{s}\cdot\bigl(s-\delta\bigr)$, where $\delta=1$ if $\chi=1$ and $\delta=0$ otherwise.

Proof: $s\ne0$. Unfold `regularL` and `entireL`, and replace the L-function by the L-series for $\mathrm{Re}\,s>1$ (`LFunction_eq_LSeries`). Split on $\chi=1$.
- If $\chi=1$: `LFunctionTrivChar₁` at $s\ne1$ is $(s-1)L(s)$, since the updated value at $1$ does not apply. Then ring.
- Otherwise the identity is a field computation.

## D14. `New.norm_sub_ite_le`

Hypotheses: a proposition $p$ with a `Decidable` instance (implicit), and `hs` : $1/2\le\mathrm{Re}\,s$.

Conclusion: $\|s-(\text{if }p\text{ then }1\text{ else }0)\|\le\|s\|$.

Proof: Compare squares of the norms. If $p$ holds, $|s-1|^2=|s|^2-2\mathrm{Re}\,s+1\le|s|^2$ since $\mathrm{Re}\,s\ge1/2$. If $p$ fails, there is equality.

## D15. `New.norm_regularL_le_linear`

Hypothesis: `hs` : $1/2\le\mathrm{Re}\,s$. Conclusion: $\|\mathrm{regularL}\ \chi\ s\|\le 1+4N\|s\|$.

Proof: Put $\kappa=\mathrm{charMean}\ \chi$, $\delta=\mathbf 1_{\chi=1}$, $r(t)=\sum_{n\in[1,\lfloor t\rfloor]}\chi(n)-\kappa t$, and $\Phi(z)=\int_{(1,\infty)}r(t)\,t^{-(z+1)}dt$.
- $r$ is measurable (a function of $\lfloor t\rfloor$ minus a continuous function). By D9, $\|r(t)\|\le 2N$ for $t>1$.
- **Series identity.** For $\mathrm{Re}\,z>1$: $\mathrm{LSeries}(\chi)\,z=z\bigl(\Phi(z)+\kappa/(z-1)\bigr)$.
  - Partial summation (`LSeries_eq_mul_integral'`) applies since $\sum_{n\le M}\|\chi(n)\|\le M$.
  - The term $\kappa/(z-1)$ equals $\int_{(1,\infty)}\kappa t^{-z}dt$.
  - Combine the two integrals using D2 and `integrableOn_Ioi_cpow_of_lt`, then compare integrands pointwise.
- **Far-right formula.** For $\mathrm{Re}\,z>1$: $\mathrm{regularL}\ \chi\ z=\kappa+\Phi(z)(z-\delta)$. Use D13 and the series identity, then split on $\chi=1$; for $\chi\ne1$ use D7, so $\kappa=0$.
- **Identity theorem.** Both sides are analytic on the half-plane $\{\mathrm{Re}\,z>0\}$. For the left side this is D12. For the right side it follows from D4 and D9. They agree on a neighbourhood of $2$, so by the identity theorem on the preconnected half-plane (`eqOn_of_preconnected_of_eventuallyEq`) they agree everywhere there.
- **Estimate.** At $s$ with $\mathrm{Re}\,s\ge1/2>0$, $\|\mathrm{regularL}\ \chi\ s\|\le\|\kappa\|+\|\Phi(s)\|\,\|s-\delta\|$. Here $\|\kappa\|\le1$ (D6), $\|\Phi(s)\|\le 2N/\mathrm{Re}\,s$ (D3), and $\|s-\delta\|\le\|s\|$ (D14). Finally $\mathrm{Re}\,s\ge1/2$ gives $2N/\mathrm{Re}\,s\le4N$.

## D16. `New.norm_LSeries_le_mul_norm_regularL`

Hypotheses: `hs` : $1<\mathrm{Re}\,s$; `hl` : $1\le l$; `h_far` : $\chi=1\to 1/l\le\|s-1\|$.

Conclusion: $\|\mathrm{LSeries}(\chi)\,s\|\le 2l\,\|\mathrm{regularL}\ \chi\ s\|$.

Proof:
- $\|s\|\ge\mathrm{Re}\,s>1$.
- Claim: $\|s\|\le 2l\,\|s-\delta\|$.
  - If $\chi=1$: from `h_far`, $1\le\|s-1\|\,l$. Combine with $\|s\|\le\|s-1\|+1$ by nonlinear arithmetic.
  - If $\chi\ne1$: $\delta=0$ and $1\le 2l$.
- Then $\|L\|=\frac{\|L\|}{\|s\|}\|s\|\le\frac{\|L\|}{\|s\|}\,2l\|s-\delta\|$. By D13 this equals $2l\,\|\mathrm{regularL}\ \chi\ s\|$.

## D17. `New.norm_regularL_le_sq`

Hypotheses: `hl` : $10^{10}\le l$; `hN` : $N\le e^{l}$ (real); `h_re` : $1-1/l\le\mathrm{Re}\,s$; `h_norm` : $\|s\|\le 3e^{l}$.

Conclusion: $\|\mathrm{regularL}\ \chi\ s\|\le l^2$.

Proof: Let $a=\mathrm{Re}\,s+2/l-1/3$ and $g(z)=\mathrm{regularL}\ \chi\ z/(z-(s-2))$. Note $1/l\le1/6$ and $l+1\le e^l$.
- For $\mathrm{Re}\,z\ge a$: $\|z-(s-2)\|\ge\mathrm{Re}(z-s+2)\ge1$. Also $\|z\|\le4e^l\|z-(s-2)\|$.
- **Bound on the half-plane $\mathrm{Re}\,z\ge a$.** $\|g(z)\|\le e^{3l}$. Use D15 (valid since $\mathrm{Re}\,z\ge1/2$): $\|\mathrm{regularL}\ \chi\ z\|\le1+4N\|z\|\le\|z-(s-2)\|+4e^l\cdot4e^l\|z-(s-2)\|=(1+16e^{2l})\|z-(s-2)\|$, and $1+16e^{2l}\le e^{3l}$.
- **Right edge.** For $\mathrm{Re}\,z=a+1/3$: $\|g(z)\|\le\|\mathrm{regularL}\ \chi\ z\|\le\|\mathrm{LSeries}(\chi)\,z\|\le1+l$. The first step uses denominator norm at least $1$. The second uses D13 and D14. The third is D10 with $A=l$, since $\mathrm{Re}\,z\ge1+1/l$.
- $g$ is differentiable on the closed strip $a\le\mathrm{Re}\,z\le a+1/3$ (D12, nonvanishing denominator), hence `DiffContOnCl` on the open strip, and bounded there.
- **Three-lines.** $s$ lies in the strip with weight $(\mathrm{Re}\,s-a)/(1/3)=1-6/l$. The Hadamard three-lines theorem (`norm_le_interp_of_mem_verticalClosedStrip'`) gives $\|g(s)\|\le(e^{3l})^{6/l}(1+l)^{1-6/l}$.
- **Simplify.** $(e^{3l})^{6/l}=e^{18}\le3^{18}$, and $(1+l)^{1-6/l}\le1+l$.
- Since $s-(s-2)=2$, $\|\mathrm{regularL}\ \chi\ s\|=2\|g(s)\|\le2\cdot3^{18}(1+l)\le l^2$ for $l\ge10^{10}$.

## D18. `New.norm_deriv_regularL_le`

Hypotheses: `hl` : $10^{10}\le l$; `hN` : $N\le e^{l}$; `h_re` : $1-\frac{1}{l}/2\le\mathrm{Re}\,s$; `h_norm` : $\|s\|\le2e^{l}$.

Conclusion: $\|\mathrm{deriv}(\mathrm{regularL}\ \chi)\,s\|\le 2l^3$.

Proof: Let $\rho=1/l/2$.
- Every $z$ in the closed ball $\bar B(s,\rho)$ satisfies $\mathrm{Re}\,z\ge1-1/l$ and $\|z\|\le3e^l$. This uses $|\mathrm{Re}(z-s)|\le\rho$ and $\|z\|\le\|s\|+\rho$ with $l+1\le e^l$.
- So `regularL χ` is differentiable on the closed ball, since $\mathrm{Re}\,z>0$ (D12). This gives `DiffContOnCl` on the open ball.
- On the sphere $\|z-s\|=\rho$, D17 gives $\|\mathrm{regularL}\ \chi\ z\|\le l^2$.
- The Cauchy estimate `norm_deriv_le_of_forall_mem_sphere_norm_le` gives $\|\mathrm{deriv}\,s\|\le l^2/\rho=l^2\cdot2l=2l^3$.
