---
module: "src/Lib/Analytic/PrimeNumberTheorem/ZeroFreeRegion.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c6f1d205051ad31fee806ac01fd18429e3cca2a92d7dd712d899a1fbfbcd4dca", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 1, "verified": 5, "wrong": 0}
---

# Setting

- The module opens the namespaces `Complex`, `Real`, `Filter`, `Topology` and `Metric`, and lives in the namespace `New`.
- There is a section variable $N:\mathbb N$ with an instance `NeZero N`. It is implicit in every declaration below.
- In every declaration, $\chi$ is an explicit argument of type `DirichletCharacter ℂ N`.
- `rexp` means `Real.exp`. $l$, $r$ and $\eta$ are real numbers and $s$, $z$ are complex numbers.
- The cast of $N$ to $\mathbb R$ is written $N$.
- Nothing is marked noncomputable, and no universe constraints arise (everything is in `ℝ`, `ℂ`, `ℕ`).
- All six declarations are theorems (stated as `lemma`, except D6, which is a `theorem`).
- The module uses these facts from the reference material:
  - `regularL χ s` is $L(s,\chi)$ if $\chi\ne1$, and $\mathrm{entireL}\,\chi\,s/s$ if $\chi=1$.
  - `entireL` is analytic and nonzero on $\operatorname{Re}\ge1$.
  - $\operatorname{LSeries}(\chi)$ denotes $\sum\chi(n)n^{-s}$.
- It also uses the Mathlib inequality `DirichletCharacter.norm_LSeries_product_ge_one`. For $x>0$ and real $y$, it states
  $$1\le\|L(1+x,\mathbf 1)\|^3\,\|L(1+x+iy,\chi)\|^4\,\|L(1+x+2iy,\chi^2)\|.$$

## D1. `New.eventually_le_norm_regularL`

**Statement.** For $\chi$, for all $r$ in a neighbourhood of $0$ in $\mathbb R$ (eventually as $r\to0$), the following holds: for every $s\in\mathbb C$ with $\|s-1\|\le r$, we have $r\le\|\mathrm{regularL}\,\chi\,s\|$.

**Proof.**
1. $\|\mathrm{regularL}\,\chi\,1\|>0$. Unfolding the definition, `regularL χ 1` is `entireL χ 1` divided by $1$ (either branch), and `entireL_ne_zero` applies at $s=1$.
2. By `differentiableAt_regularL` at $s=1$ (using $0<\operatorname{Re}1$), `regularL χ` is continuous at $1$.
3. Hence, with $c=\|\mathrm{regularL}\,\chi\,1\|/2<c\cdot2$, eventually in $s\to1$ we have $c\le\|\mathrm{regularL}\,\chi\,s\|$.
4. Two facts hold eventually in $r\to0$:
   - $r\le c$, since $c>0$;
   - the closed ball of radius $r$ about $1$ lies inside the neighbourhood of step 3.
5. Combining these two facts gives the claim.

## D2. `New.pow_three_le_mul_norm_regularL_pow`

**Statement.** Let $s\in\mathbb C$ and $l\in\mathbb R$ be implicit, and let $\eta\in\mathbb R$ be implicit. Assume, in order:
- $10^{10}\le l$;
- $N\le e^l$;
- $0<\eta$;
- $\eta\le1$;
- `h_far`: $\chi^2=1\Rightarrow 1/l\le\|s-1\|$;
- $1+\eta\le\operatorname{Re}s$;
- $\|s\|\le\tfrac32e^l$.

Then
$$\eta^3\le256\,l^7\,\|\mathrm{regularL}\,\chi\,s\|^4.$$

**Proof.**
1. Note $l\ge1$.
2. Put $s_2=s+(\operatorname{Im}s)\,i=\operatorname{Re}s+2i\operatorname{Im}s$. Then $\operatorname{Re}s_2=\operatorname{Re}s$.
3. Norm bound: $\|s_2\|\le\|s\|+|\operatorname{Im}s|\le 2\|s\|\le3e^l$.
4. Distance bound: $\|s_2-1\|^2=\|s-1\|^2+3(\operatorname{Im}s)^2$, so $\|s-1\|\le\|s_2-1\|$.
5. Apply the Mathlib product inequality with $x=\operatorname{Re}s-1>0$ and $y=\operatorname{Im}s$. Rewrite $1+x=\operatorname{Re}s$, $1+x+iy=s$, $1+x+2iy=s_2$. This gives
$$1\le\|L(\operatorname{Re}s,\mathbf1)\|^3\|L(s,\chi)\|^4\|L(s_2,\chi^2)\|.$$
6. Trivial character: `norm_LSeries_char_le` with $A=1/\eta$ gives $\|L(\operatorname{Re}s,\mathbf1)\|\le1+1/\eta$. Since $\eta\le1$, we have $1\le1/\eta$, so this is $\le2/\eta$.
7. Character $\chi$: `norm_LSeries_le_mul_norm_regularL` with $l\ge1$ gives $\|L(s,\chi)\|\le2l\|\mathrm{regularL}\,\chi\,s\|$. Its hypothesis `h_far` comes from the given `h_far`, because $\chi=1$ implies $\chi^2=1$.
8. Character $\chi^2$ at $s_2$:
   - The far hypothesis holds by step 4.
   - $\operatorname{Re}s_2\ge1-1/l$.
   - `norm_LSeries_le_mul_norm_regularL` for $\chi^2$ and then `norm_regularL_le_sq` for $\chi^2$ (using $\|s_2\|\le3e^l$) give $\|L(s_2,\chi^2)\|\le2l\cdot l^2$.
9. Combine: $\eta^3\le\eta^3\,(2/\eta)^3(2l\|f\|)^4(2l^3)$, where $f=\mathrm{regularL}\,\chi$. This equals $256\,l^7\|f\|^4$, since $8\cdot16\cdot2=256$ and $l^4\cdot l^3=l^7$.

## D3. `New.div_pow_le_norm_regularL`

**Statement.** Let $s$, $l$ be implicit. Assume, in order:
- $10^{10}\le l$;
- $N\le e^l$;
- `h_near`: $\chi^2=1\Rightarrow\forall z,\ \|z-1\|\le1/l\Rightarrow1/l\le\|\mathrm{regularL}\,\chi\,z\|$;
- $1+1/l^{25}\le\operatorname{Re}s$;
- $\|s\|\le\tfrac32e^l$.

Then $12/l^{22}\le\|\mathrm{regularL}\,\chi\,s\|$.

**Proof.** Split on whether ($\chi^2=1\Rightarrow1/l\le\|s-1\|$) holds.

*Case it holds.*
1. Take $\eta=1/l^{25}\le1$.
2. Since $l^6\ge256\cdot12^4$, we get
$$256\,l^7(12/l^{22})^4=256\cdot12^4/l^{81}\le l^6/l^{81}=(1/l^{25})^3.$$
3. D2 gives $(1/l^{25})^3\le256\,l^7\|f\|^4$.
4. Hence $256\,l^7(12/l^{22})^4\le256\,l^7\|f\|^4$.
5. Cancel the positive factor $256\,l^7$ and take fourth roots (monotonicity of $x\mapsto x^4$ on nonnegatives).

*Case it fails.* Then $\chi^2=1$ and $\|s-1\|<1/l$.
1. $12/l^{22}\le l/l^2=1/l$.
2. $1/l\le\|f\,s\|$ by `h_near` applied to $z=s$.

## D4. `New.norm_logDeriv_regularL_le`

**Statement.** Let $s$, $l$ be implicit. Assume, in order:
- $10^{10}\le l$;
- $N\le e^l$;
- `h_near` as in D3;
- $1-1/l^{25}\le\operatorname{Re}s$;
- $\|s\|\le e^l$.

Then $\mathrm{regularL}\,\chi\,s\ne0$ and $\|\mathrm{logDeriv}(\mathrm{regularL}\,\chi)\,s\|\le l^{25}$.

**Proof.** Write $f=\mathrm{regularL}\,\chi$ and $\eta=1/l^{25}$.
1. Since $l\ge6$ and $e^l\ge l+1$, we get $\eta\le1/l^2\le(1/l)/6$.
2. On the closed ball $B$ of radius $2\eta$ about $s$, every $z$ satisfies $\operatorname{Re}z\ge1-3\eta\ge1-\tfrac1l/2$ and $\|z\|\le e^l+2\eta\le2e^l$.
3. Hence `norm_deriv_regularL_le` gives $\|f'(z)\|\le2l^3$ on $B$.
4. Let $v=s+2\eta$ (a real shift), so $\|v-s\|=2\eta$ and $\operatorname{Re}v=\operatorname{Re}s+2\eta$. The ball is convex and $f$ is differentiable at each of its points, by `differentiableAt_regularL`, since $\operatorname{Re}z>0$ there. The mean value inequality (`Convex.norm_image_sub_le_of_norm_deriv_le`) gives
$$\|f(v)-f(s)\|\le2l^3\cdot2\eta=4/l^{22}.$$
5. $v$ satisfies $\operatorname{Re}v\ge1+\eta$ and $\|v\|\le\|s\|+2\eta\le\tfrac32e^l$. So D3 gives $\|f(v)\|\ge12/l^{22}$.
6. Therefore $\|f(s)\|\ge12/l^{22}-4/l^{22}=8/l^{22}>0$, so $f(s)\ne0$.
7. Since $\mathrm{logDeriv}\,f\,s=f'(s)/f(s)$, we have
$$\|\mathrm{logDeriv}\,f\,s\|\le2l^3/(8/l^{22})=l^{25}/4\le l^{25}.$$

## D5. `New.norm_logDeriv_entireL_le`

**Statement.** The hypotheses are identical to D4. The conclusion is $\mathrm{entireL}\,\chi\,s\ne0$ and $\|\mathrm{logDeriv}(\mathrm{entireL}\,\chi)\,s\|\le2\,l^{25}$.

**Proof.**
1. $l^{25}\ge2$.
2. D4 gives $f(s)\ne0$ and $\|\mathrm{logDeriv}\,f\,s\|\le l^{25}$.
3. Let $u(z)=z$ if $\chi=1$, and $u(z)=1$ otherwise. Then $f=\mathrm{entireL}\,\chi/u$ pointwise.
4. From $f(s)\ne0$ we get $\mathrm{entireL}\,\chi\,s\ne0$ and $u(s)\ne0$. The function $u$ is differentiable.
5. `logDeriv_div`, together with analyticity of `entireL` (`analyticAt_entireL`), gives
$$\mathrm{logDeriv}(\mathrm{entireL}\,\chi)\,s=\mathrm{logDeriv}\,f\,s+\mathrm{logDeriv}\,u\,s.$$
6. $\|\mathrm{logDeriv}\,u\,s\|\le2$:
   - If $\chi\ne1$, then $u$ is constant and the log-derivative is $0$.
   - If $\chi=1$, it is $1/s$. Here $\|s\|\ge\operatorname{Re}s\ge1-1/l^{25}\ge1/2$, so $\|1/s\|\le2$.
7. Triangle inequality: the bound is $\le l^{25}+2\le2l^{25}$.

## D6. `New.eventually_norm_logDeriv_entireL_le`

**Statement.** For $\chi$, eventually as $l\to+\infty$ in $\mathbb R$: for all $s\in\mathbb C$ with $1-1/l^{25}\le\operatorname{Re}s$ and $\|s\|\le e^l$, we have $\mathrm{entireL}\,\chi\,s\ne0$ and $\|\mathrm{logDeriv}(\mathrm{entireL}\,\chi)\,s\|\le2\,l^{25}$.

**Proof.**
1. $1/l\to0$ as $l\to\infty$.
2. So, by pulling back D1's eventual statement along $l\mapsto1/l$, eventually
$$\forall s,\ \|s-1\|\le1/l\Rightarrow1/l\le\|\mathrm{regularL}\,\chi\,s\|.$$
3. Eventually $l\ge10^{10}$ and eventually $l\ge N$.
4. For such $l$, $N\le l\le l+1\le e^l$.
5. The $h_{\mathrm{near}}$ hypothesis of D5 is supplied by step 2, ignoring the premise $\chi^2=1$. Apply D5.
