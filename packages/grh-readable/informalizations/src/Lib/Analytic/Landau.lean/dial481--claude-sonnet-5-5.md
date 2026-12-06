---
module: "src/Lib/Analytic/Landau.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8d5fbba3fbee7c0bd8ef7d440c26232bf6183e36bcc70f80fc18fd9e84f7d7c6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 3, "wrong": 4}
---

# Setting

- The module lives in the namespace `New`. Many namespaces are open (arithmetic functions, Dirichlet characters, complex numbers, sets, filters, measure theory, metric, probability theory, `Nat`, topology, complex order, `Real`).
- Notation in force:
  - $\mathcal N(x)$ is the neighbourhood filter.
  - $\mathcal N^{\neq}(x)$ is the punctured neighbourhood filter.
  - $\mathcal N^{>}(a)$ is the right-sided neighbourhood filter.
  - $k!$ is the factorial.
  - $\operatorname{cexp}$ is the complex exponential.
  - The order on $\mathbb C$ is the complex partial order: $0\le c$ means $0\le \operatorname{Re}c$ and $\operatorname{Im}c=0$.
- Section variables: $N\in\mathbb N$, an explicit Dirichlet character $\chi$ modulo $N$, an explicit natural number $d$ with a `Fact` that $d$ is prime, an implicit $E:\mathbb R\to\mathbb R$, an instance `NeZero N`, and an implicit $s\in\mathbb C$. Only $E$ matters for the statements below. It is an implicit argument of D2, D3, and D7 (where it enters through `New.IsPolar E r`). The other variables occur in no statement.
- Everything is a theorem, so computability does not arise. The types involved are $\mathbb R$, $\mathbb C$, $\mathbb N$ and measures on $\mathbb R$. No universe issues arise.
- Mathlib notions used:
  - `integrableExpSet X μ` is the set of real $t$ for which $y\mapsto e^{tX(y)}$ is $\mu$-integrable.
  - `complexMGF X μ` is the function $s\mapsto\int e^{sX(y)}\,d\mu(y)$.
  - `mgf` is the real moment generating function.
  - $g^{(k)}$ denotes the iterated derivative.

## D1. `New.mem_integrableExpSet_of_summable_taylor`

**Statement.** Let $\mu$ be a measure on $\mathbb R$ and $X:\mathbb R\to\mathbb R$ measurable, with $X(y)\le0$ for all $y$. Let $z,\sigma\in\mathbb R$ with $z$ in the interior of `integrableExpSet X μ`. Let $g:\mathbb C\to\mathbb C$ agree with `complexMGF X μ` on a neighbourhood of $z$. Assume $\sigma\le z$ and that the complex series
$$\sum_{k\ge0}\frac{1}{k!}(\sigma-z)^k\,g^{(k)}(z)$$
is summable. Then $\sigma\in$ `integrableExpSet X μ`. The explicit hypotheses in order are: measurability of $X$, nonpositivity of $X$, the interior condition, the local equality of $g$, $\sigma\le z$, and summability.

**Proof.**
1. Put $t_k(y)=\dfrac{((\sigma-z)X(y))^k}{k!}\,e^{zX(y)}$.
   - Since $\sigma-z\le0$ and $X(y)\le0$, the product $(\sigma-z)X(y)$ is $\ge0$, so each $t_k(y)\ge0$.
   - By the exponential series, $\sum_k t_k(y)=e^{(\sigma-z)X(y)}e^{zX(y)}=e^{\sigma X(y)}$.
2. Let $\tau_k$ be the real part of the $k$-th Taylor term above. Then $\int^-\|t_k\|\,d\mu=\operatorname{ofReal}(\tau_k)$.
   - $t_k$ is a constant multiple of $X^ke^{zX}$. This is integrable because $z$ lies in the interior of the exponential set (`integrable_pow_mul_exp_of_mem_interior_integrableExpSet`).
   - The $k$-th derivative of $g$ at $z$ equals that of `complexMGF` there (local equality), and that equals $\int X^ke^{zX}\,d\mu$ (`iteratedDeriv_complexMGF`). Hence $\tau_k=\int t_k\,d\mu$.
   - Since $t_k\ge0$, the integral of the norm is this integral.
3. The function $y\mapsto e^{\sigma X(y)}$ is measurable. Its lower integral is bounded as follows.
   - It equals $\int^-\|\sum_kt_k\|$.
   - This is at most $\int^-\sum_k\|t_k\|$, by the triangle inequality for series.
   - By exchanging sum and integral (`lintegral_tsum`), this is $\sum_k\operatorname{ofReal}(\tau_k)$.
   - This is finite, because the real parts of a summable complex series are summable.

Hence the function is integrable.

## D2. `New.exists_mul_exp_le`

**Statement.** Let $E:\mathbb R\to\mathbb R$ and $C,\beta\in\mathbb R$ (all implicit). Assume:
- $|E(v)|\le Ce^{v}$ for all $v\ge0$;
- $\beta>0$;
- $E(v)\le e^{(\beta-1)v}$ for all sufficiently large $v$.

Then there is $K\in\mathbb R$ such that $E(v)e^{v}\le Ke^{\beta v}$ for all $v>0$.

**Proof.**
1. Choose $Y$ such that $E(v)\le e^{(\beta-1)v}$ for all $v\ge Y$. Take $K=\max(1,|C|e^{2Y})$.
2. If $v\ge Y$: $E(v)e^v\le e^{(\beta-1)v}e^v=e^{\beta v}\le Ke^{\beta v}$, since $K\ge1$.
3. If $v\le Y$:
   - $E(v)e^v\le|C|e^ve^v\le|C|e^{2Y}\le K$, using $E(v)\le|E(v)|\le Ce^v\le|C|e^v$ and $v\le Y$.
   - $K\le Ke^{\beta v}$, because $K\ge0$ and $e^{\beta v}\ge1$ (as $\beta v>0$).

## D3. `New.exists_measure_laplace_eq`

**Statement.** Let $E$ be measurable, and let $C,\beta$ be real (implicit). Assume:
- $|E(v)|\le Ce^v$ for $v\ge0$;
- $\beta>0$;
- $E(v)\le e^{(\beta-1)v}$ eventually as $v\to+\infty$.

Then there exist a measure $\mu$ on $\mathbb R$ and $K\in\mathbb R$ such that for every $s\in\mathbb C$ with $\operatorname{Re}s>\beta+2$ both of the following hold.
- $\operatorname{Re}s\in$ `integrableExpSet` of the function $v\mapsto-|v|$ with respect to $\mu$.
- With $X(v)=-|v|$,
$$\texttt{complexMGF}\ X\ \mu\ (s)=\frac{K}{s-\beta}-\int_{0}^{\infty}E(v)\,e^{(1-s)v}\,dv,$$
where $K,\beta$ are viewed as complex numbers.

**Proof.**
1. Get $K$ from D2.
2. Let $\delta(v)=Ke^{\beta v}-E(v)e^{v}$, which is $\ge0$ for $v>0$ by D2. Let $\mu$ be Lebesgue measure restricted to $(0,\infty)$ with density $\max(\delta,0)$ (as a nonnegative real).
3. Fix $s$ with $\operatorname{Re}s>\beta+2$. Then $\operatorname{Re}(\beta-s)<0$, so $v\mapsto Ke^{(\beta-s)v}$ is integrable on $(0,\infty)$ (`integrableOn_exp_mul_complex_Ioi`).
4. The function $v\mapsto E(v)e^{(1-s)v}$ is integrable on $(0,\infty)$ by `New.integrableOn_laplace_of_abs_le`.
5. For almost every $v>0$: $Ke^{(\beta-s)v}-E(v)e^{(1-s)v}=\delta^+(v)\cdot e^{s(-|v|)}$, using $|v|=v$ and splitting exponentials.
6. By the criterion for integrability against a measure with density (`integrable_withDensity_iff_integrable_smul`), $v\mapsto e^{s(-|v|)}$ is $\mu$-integrable. Taking norms gives integrability of $e^{\operatorname{Re}s\cdot(-|v|)}$, which is the first claim.
7. The complex MGF at $s$ equals $\int_{(0,\infty)}\delta^+(v)\,e^{s(-|v|)}\,dv$ (`integral_withDensity_eq_integral_smul`). By step 5 this equals $\int_{(0,\infty)}\bigl(Ke^{(\beta-s)v}-E(v)e^{(1-s)v}\bigr)dv$.
8. Split the integral. Using $\int_0^\infty e^{(\beta-s)v}dv=-1/(\beta-s)=1/(s-\beta)$ (`integral_exp_mul_complex_Ioi`), the result is the stated right side.

## D4. `New.eventuallyEq_of_eq_far_right`

**Statement.** Let $f,g:\mathbb C\to\mathbb C$ and $a,b\in\mathbb R$ (implicit). Assume $f$ and $g$ are meromorphic on the half-plane $\{\operatorname{Re}z>a\}$ and that $f(z)=g(z)$ whenever $\operatorname{Re}z>b$. Let $\rho$ (implicit) satisfy $\operatorname{Re}\rho>a$. Then $f=g$ on a punctured neighbourhood of $\rho$.

**Proof.**
1. Pick a real $s_0>\max(a,b)$.
2. The function $f-g$ vanishes on the open half-plane $\operatorname{Re}z>b$, a neighbourhood of $s_0$. Hence its meromorphic order at $s_0$ is $\top$.
3. The half-plane $\operatorname{Re}z>a$ is convex, hence preconnected. Suppose the order of $f-g$ at $\rho$ were not $\top$. Then `meromorphicOrderAt_ne_top_of_isPreconnected`, applied to the meromorphic function $f-g$, would force the order at $s_0$ to be not $\top$. This is a contradiction, so the order at $\rho$ is $\top$.
4. Order $\top$ means $f-g$ vanishes eventually on the punctured neighbourhood of $\rho$. This gives the claim.

## D5. `New.exists_Ioi_subset_integrableExpSet_of_analyticAt`

**Statement.** Let $\mu$ be a measure on $\mathbb R$, $X$ measurable with $X\le0$ everywhere, and $a\in\mathbb R$. Assume $(a,\infty)\subseteq$ interior of `integrableExpSet X μ`. Let $g:\mathbb C\to\mathbb C$ be analytic at $a$. Assume that for real $x$ eventually along $x\to a^+$, $g$ agrees with `complexMGF X μ` on a neighbourhood of $x$. Then there is $b<a$ with $(b,\infty)\subseteq$ `integrableExpSet X μ`.

**Proof.**
1. Analyticity at $a$ gives $\varepsilon>0$ with $g$ analytic on the ball $B(a,\varepsilon)$.
2. Pick a real $z\in(a,a+\varepsilon/2)$ at which the local agreement holds. Put $b=z-\varepsilon/2<a$.
3. Let $\sigma>b$.
   - Suppose $\sigma\le a$. Then $|z-a|<\varepsilon/2$ and $|\sigma-z|<\varepsilon/2$.
     - The ball $B(z,\varepsilon/2)$ lies inside $B(a,\varepsilon)$, where $g$ is differentiable. So the Taylor series of $g$ at $z$ converges at $\sigma$ (`hasSum_taylorSeries_on_ball`), and in particular is summable.
     - Also $\sigma\le a<z$, and $z$ is in the interior of the set by hypothesis. D1 gives $\sigma\in$ `integrableExpSet`.
   - Suppose $\sigma>a$. Then $\sigma$ lies in the interior of the set by hypothesis, hence in the set.

## D6. `New.exists_Ioi_subset_integrableExpSet`

**Statement.** Let $\mu$ be a measure on $\mathbb R$, $X$ measurable with $X\le0$, and $a\in\mathbb R$. Assume $(a,\infty)\subseteq$ interior of `integrableExpSet X μ`. Let $\Psi:\mathbb C\to\mathbb C$ be meromorphic at $a$. Assume that for each real $x>a$, $\Psi$ agrees with `complexMGF X μ` on a punctured neighbourhood of $x$. Let $c\in\mathbb C$ with $\operatorname{Re}c\le0$, and assume $(z-a)\Psi(z)\to c$ as $z\to a$ in the punctured neighbourhood. Then there is $b<a$ with $(b,\infty)\subseteq$ `integrableExpSet X μ`.

**Proof.**
1. The inclusion $\mathbb R\to\mathbb C$ maps $\mathcal N^{>}(a)$ into $\mathcal N^{\neq}(a)$.
2. For real $x$ close to $a$ from the right, $\Psi$ is analytic at $x$, since a meromorphic function is analytic on a punctured neighbourhood. Also `complexMGF` is analytic at $x$, since $x$ is in the interior. They agree on a punctured neighbourhood of $x$, hence frequently. By the identity theorem they agree on a full neighbourhood of $x$.
3. Along real $x\to a^+$, $(x-a)\Psi(x)=(x-a)\,\mathrm{mgf}(x)\ge0$ (`mgf_nonneg`). So $c\ge0$ in the complex order. Together with $\operatorname{Re}c\le0$ this gives $c=0$.
4. Let $G(z)=(z-a)\Psi(z)$. It is meromorphic at $a$ and continuous there with value $0$. Hence it is analytic at $a$ (removable singularity).
5. The divided-difference function $\operatorname{dslope}G\,a$ is analytic at $a$ (given by the shifted power series). It equals $\Psi$ off $a$, so near each real $x>a$ it equals $\Psi$, and hence `complexMGF`.
6. Apply D5 with $g=\operatorname{dslope}G\,a$.

## D7. `New.IsPolar.landau`

**Statement.** Let $E:\mathbb R\to\mathbb R$ and $r:\mathbb C\to\mathbb C$ (implicit). Assume:
- `IsPolar E r`;
- $\beta\in\mathbb R$ with $\beta>0$;
- $\operatorname{Re}r(x)\ge0$ for all real $x>\beta$;
- $E(v)\le e^{(\beta-1)v}$ eventually as $v\to\infty$.

Let $\rho\in\mathbb C$ with $\operatorname{Re}\rho>\beta$. Then $r(\rho)=0$.

**Proof.**
1. Unpack `IsPolar`. This gives:
   - $E$ is measurable;
   - a constant $C$ and a meromorphic $\Phi$ with the growth bound $|E(v)|\le Ce^v$ for $v\ge0$;
   - $\Phi(s)=\int_0^\infty E(v)e^{(1-s)v}dv$ for $\operatorname{Re}s>2$;
   - $(z-\rho')\Phi(z)\to r(\rho')$ at every $\rho'$ with $\operatorname{Re}\rho'>0$.
2. D3 gives $\mu,K$ with the MGF identity for $\operatorname{Re}s>\beta+2$. Put $S=$ `integrableExpSet` of $-|\cdot|$ with respect to $\mu$ and $F=$ `complexMGF` of $-|\cdot|$ with respect to $\mu$. Define $\Psi(s)=K/(s-\beta)-\Phi(s)$.
3. Facts about $\Psi$:
   - $\Psi=F$ on $\operatorname{Re}s>\beta+2$ (from D3 and the formula for $\Phi$).
   - For $\operatorname{Re}\rho'>\beta$, $(z-\rho')\Psi(z)\to-r(\rho')$. The term $K/(s-\beta)$ is continuous at $\rho'$, so $(z-\rho')K/(z-\beta)\to0$ by `New.tendsto_sub_mul_of_continuousAt`. The $\Phi$ term uses the residue statement.
4. The complement $S^c$ is bounded above by $\beta+2$. Let $a$ be the least upper bound of $\{\beta\}\cup S^c$. Then $(a,\infty)\subseteq\operatorname{int}S$.
5. $F$ is analytic at every point with $\operatorname{Re}>a$ (`analyticAt_complexMGF`). $\Psi$ is meromorphic on all of $\mathbb C$. So D4 (with $b=\beta+2$) gives $\Psi=F$ on a punctured neighbourhood of every $\rho'$ with $\operatorname{Re}\rho'>a$.
6. Since $\beta\le a$ (as $\beta\in\{\beta\}\cup S^c$), there are two cases.
   - **Case $\beta=a$.**
     - Then $\operatorname{Re}\rho>a$. The limit of $(z-\rho)\Psi(z)$ at $\rho$ is $-r(\rho)$.
     - By step 5 it also equals the limit of $(z-\rho)F(z)$, which is $0$ by continuity of $F$ at $\rho$ and `New.tendsto_sub_mul_of_continuousAt`.
     - By uniqueness of limits, $-r(\rho)=0$, so $r(\rho)=0$.
   - **Case $\beta<a$.**
     - By the hypothesis on $r$, $\operatorname{Re}(-r(a))\le0$, and $(z-a)\Psi(z)\to-r(a)$ by step 3.
     - D6 (with $X=-|\cdot|$) gives $b<a$ with $(b,\infty)\subseteq S$.
     - By the least-upper-bound property there is $\sigma\in\{\beta\}\cup S^c$ with $\max(\beta,b)<\sigma\le a$.
     - Since $\sigma>\beta$, $\sigma\in S^c$. Since $\sigma>b$, $\sigma\in S$. This is a contradiction, so the case cannot occur and the goal follows.
