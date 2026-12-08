---
module: "src/Lib/Analytic/Primes.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9d9301fc050833fb872ee04a283711d8f50dce9aa5c1ffe59657be20f50dc663", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 3, "verified": 8, "wrong": 3}
---

# Setting

All declarations are in the namespace `New`. The module has two sections, `TotientBound` (D1, D2) and `AuxiliaryPrimes` (D3–D14). The latter contains an inner section `Circle` (D11, D12). There are no definitions in the module, only lemmas and theorems, so the noncomputable question does not arise. No universe-level constraints appear beyond ordinary `ℕ`, `ℤ`, `ℚ`, `ℝ`, `ℂ`, finite sets of naturals and `DirichletCharacter ℂ N`.

Notation in force:
- $\varphi$ is Euler's totient `Nat.totient`.
- $\#S$ is the cardinality of a finite set.
- $\Lambda$ is `vonMangoldt`.
- $\mathrm{term}\ a\ s\ n$ is the $n$-th term of an L-series: it is $0$ for $n=0$ and $a(n)/n^{s}$ otherwise.
- `residueClass (1 : ZMod q) n` is the real number $\Lambda(n)$ if $n\equiv1 \pmod q$ and $0$ otherwise. It is cast to $\mathbb C$ when used as a coefficient.
- `LSeriesHasSum f s a` means the series $\sum_n \mathrm{term}\ f\ s\ n$ has sum $a$.
- `entireL` and `regularL` are as in the reference material.

Section `Circle` has the implicit variables $a:\mathbb N\to\mathbb R$, $b:\mathbb N\to\mathbb C$, $F:\mathbb C\to\mathbb C$ and $X,U,C:\mathbb R$.

---

## D1. `New.div_add_card_le_prod_one_sub_inv`

For a finite set $S\subset\mathbb N$ and $a\in\mathbb N$ (both explicit), assume $a<p$ for every $p\in S$. Then, in $\mathbb Q$,
$$\frac{a}{a+\#S}\le\prod_{p\in S}\Bigl(1-\frac1p\Bigr).$$

Proof. Induction on $S$ by its minimum, generalizing $a$.
- Empty set: the left side is $a/a\le1$, and the right side is the empty product $1$.
- Insert a new minimum $b$ below all elements of $S$: we have $a+1\le b$, so $b>0$ and $b\notin S$. The left side is $a/(a+\#S+1)$. Cross-multiplying (by `nlinarith`) gives $a/(a+\#S+1)\le (b-1)/(b+\#S)$.
- Rewrite $(b-1)/(b+\#S)=(1-b^{-1})\cdot b/(b+\#S)$.
- The induction hypothesis with $a:=b$ gives $b/(b+\#S)\le\prod_{p\in S}(1-1/p)$.
- Multiply by the nonnegative factor $1-b^{-1}$.

## D2. `New.le_totient_mul_log`

For $n\in\mathbb N$ with $0<n$:
$$n\le\varphi(n)\,(2\log n+1)\quad\text{in }\mathbb R.$$

Proof. Let $j$ be the number of distinct prime factors of $n$.
1. The product of the prime factors divides $n$ and is at least $2^j$, so $2^j\le n$. Hence $j\log2\le\log n$.
2. Apply D1 with $S=$ the prime factors of $n$ and $a=1$ (all primes exceed $1$). This gives $1/(1+j)\le\prod_{p\mid n}(1-1/p)$.
3. Using $\varphi(n)=n\prod_{p\mid n}(1-1/p)$, this gives $n\le\varphi(n)(1+j)$ in $\mathbb Q$, then in $\mathbb R$ by casting.
4. Finally $1+j\le 2\log n+1$. This follows from $j\log 2\le\log n$ and $\log2>0.69$ (`log_two_gt_d9`), by `nlinarith`.

---

## D3. `New.factorsThrough_sq_of_sq_eq_one`

Let $M,k\in\mathbb N$ with `NeZero M`, $4\mid M$ and $2\le k$. Let $\chi$ be a Dirichlet character $\mathbb C$-valued modulo $M^k$ with $\chi^2=1$. Then $\chi$ factors through level $M^2$ (`χ.FactorsThrough (M^2)`).

Proof.
1. Use the criterion that $\chi$ factors through $M^2\mid M^k$ iff every unit $u$ of $\mathbb Z/M^k$ in the kernel of `unitsMap` (i.e. $u\equiv1$ mod $M^2$) has $\chi(u)=1$.
2. Write $M=4m$. Lifting to integers, $1-u=M^2t$ in $\mathbb Z/M^k$.
3. The element $Mmt$ is nilpotent in $\mathbb Z/M^k$, since its $k$-th power is divisible by $M^k$. Apply `existsUnique_nilpotent_sub_and_aeval_eq_zero` (a Hensel-type lemma) at $x=0$ to the polynomial $C(Mmt)+X^2+X$. This yields $c$ with $Mmt+c^2+c=0$.
4. Then $u=(1+2c)^2$, by a linear combination of the relations $1-u=M^2t$, $c^2+c+Mmt=0$ and $M=4m$.
5. Hence $\chi(u)=\chi^2(1+2c)=1$.

## D4. `New.exists_regularL_eq_of_sq_eq_one`

Same hypotheses as D3 ($M,k$, `NeZero M`, $4\mid M$, $2\le k$, $\chi$ modulo $M^k$, $\chi^2=1$). Conclusion: there is a Dirichlet character $\chi_0$ modulo $M^2$ with `regularL χ = regularL χ₀` as functions.

Proof.
1. By D3, $\chi$ is `changeLevel` of some $\chi_0$ modulo $M^2$. Then $\chi=1\iff\chi_0=1$.
2. $M^k$ and $M^2$ have the same prime factors.
3. By the change-of-level formula for L-functions, $L(z,\chi)=L(z,\chi_0)$ whenever $\chi_0\ne1$ or $z\ne1$. The Euler-factor correction product is empty or equal to $1$, because every prime factor divides the modulus.
4. Hence `entireL χ₀ z = entireL χ z` for all $z$. In the trivial-character case, one splits on $z=1$ and unfolds `LFunctionTrivChar₁` and `LFunctionTrivChar`.
5. `regularL` is `entireL` divided by $z$ if the character is trivial and by $1$ otherwise. Since the triviality conditions coincide, `regularL χ = regularL χ₀`.

---

## D5. `New.eventually_norm_logDeriv_entireL_le_near_one`

Let $A\in\mathbb N$ be explicit, $M\in\mathbb N$ with `NeZero M` implicit, and $4\mid M$. Then for all sufficiently large real $X$ (`atTop`), the following holds. For every $k$ with $1<k$, every Dirichlet character $\chi$ modulo $M^k$ and every $s\in\mathbb C$, if $(M:\mathbb R)^k\le X^A$ and $\|s-1\|\le X^{-1}$, then $\mathrm{entireL}\,\chi\,s\ne0$ and $\|\mathrm{logDeriv}(\mathrm{entireL}\,\chi)\,s\|\le X$.

Proof. Put $l=(A+1)\log X$. The following hold eventually in $X$:
- $l\ge10^{10}$.
- $2l^{25}\le X$. This uses that $2((A+1)\log X)^{25}=o(X)$.
- $X\ge2$.
- For each of the finitely many characters $\chi_0$ modulo $M^2$, the conclusion of `eventually_le_norm_regularL` holds at radius $r=1/l$. This works since $1/l\to0$.

Given such $X$, derive the following.
- $l^{25}\le X$, so $1/l^{25}\ge X^{-1}$.
- $e^l=X^A\cdot X$.
- $\mathrm{Re}\,s\ge1-X^{-1}\ge 1-1/l^{25}$.
- $\|s\|\le2\le e^l$.
- $M^k\le X^A\le e^l$, so the level bound holds.
- If $\chi^2=1$, D4 gives $\chi_0$ with `regularL χ = regularL χ₀`, so the near-one lower bound $1/l\le\|\mathrm{regularL}\,\chi\,z\|$ for $\|z-1\|\le1/l$ transfers.

Apply `New.norm_logDeriv_entireL_le`. It gives non-vanishing and $\|\mathrm{logDeriv}\|\le2l^{25}\le X$.

---

## D6. `New.norm_term_le_exp_mul`

Let $a:\mathbb N\to\mathbb C$ be explicit, $z\in\mathbb C$ implicit, $\sigma,E\in\mathbb R$ explicit, and $n\in\mathbb N$ implicit. Assume $\log n\cdot(\sigma-\mathrm{Re}\,z)\le E$. Then
$$\|\mathrm{term}\ a\ (1+z)\ n\|\le e^{E}\,\|\mathrm{term}\ a\ (1+\sigma)\ n\|,$$
where $\sigma$ is cast to $\mathbb C$.

Proof.
- If $n=0$, both terms vanish.
- Otherwise $\|n^{-(1+z)}\|=n^{-1-\mathrm{Re}\,z}$. This gives the identity $\|\mathrm{term}\ a\ (1+z)\ n\|=\exp(\log n\,(\sigma-\mathrm{Re}\,z))\,\|\mathrm{term}\ a\ (1+\sigma)\ n\|$.
- Monotonicity of $\exp$ and the hypothesis finish.

## D7. `New.summable_vonMangoldt_not_prime`

Let $b(m)=\Lambda(m)$ if $m$ is not prime and $b(m)=0$ if $m$ is prime, with values cast from $\mathbb R$ to $\mathbb C$. The statement is that $n\mapsto\|\mathrm{term}\ b\ (1+(-4^{-1}))\ n\|$ is summable. The exponent is $1-1/4=3/4$.

Proof.
1. The partial sums $\sum_{m\le n} b(m)=\psi(n)-\theta(n)$ are $O(n^{1/2})$. This comes from `isBigO_psi_sub_theta_sqrt`, together with `psi_sub_theta_eq_sum_not_prime`, rewritten via square roots as powers.
2. The coefficients are nonnegative.
3. Apply `LSeriesSummable_of_sum_norm_bigO_and_nonneg` with growth exponent $1/2<3/4$ to get summability of the L-series.
4. Take norms with `.norm`.

---

## D8. `New.hasSum_residueClass_one`

Let $q\in\mathbb N$ with `NeZero q` (explicit), and $z\in\mathbb C$ with $0<\mathrm{Re}\,z$. Then
$$\text{LSeriesHasSum}\ (n\mapsto \mathrm{residueClass}(1)\,n)\ (1+z)\ \Bigl(\frac{1-z\sum_{\chi}\mathrm{logDeriv}(\mathrm{entireL}\,\chi)(1+z)}{\varphi(q)\,z}\Bigr),$$
where the sum is over all Dirichlet characters modulo $q$, and the division is written as $(\cdot)/\varphi(q)/z$.

Proof.
1. $\mathrm{Re}(1+z)>1$.
2. Character orthogonality gives $\mathrm{residueClass}(1)(n)=\varphi(q)^{-1}\sum_\chi\chi(n)\Lambda(n)$ (via `residueClass_apply`).
3. By algebra (`field_simp`, $z\ne0$), the claimed value equals $\varphi(q)^{-1}\sum_\chi\bigl([\chi=1]/(1+z-1)-\mathrm{logDeriv}(\mathrm{entireL}\,\chi)(1+z)\bigr)$. Here exactly one character is trivial.
4. Rewrite the coefficient function and the value accordingly.
5. For each $\chi$, `New.LSeriesHasSum_mul_vonMangoldt` gives the L-series sum of $\chi\Lambda$. Combine them with `LSeriesHasSum.sum` and `.smul` by the constant $\varphi(q)^{-1}$.

## D9. `New.norm_one_sub_mul_sum_div_totient_le`

Let $q$ with `NeZero q`, $z\in\mathbb C$, and $c$ a function from Dirichlet characters modulo $q$ to $\mathbb C$, all implicit. Assume $\|z\,c(\chi)\|\le1$ for all $\chi$. Then
$$\Bigl\|\Bigl(1-z\sum_\chi c(\chi)\Bigr)/\varphi(q)\Bigr\|\le2.$$

Proof.
1. There are exactly $\varphi(q)$ characters (`card_eq_totient_of_hasEnoughRootsOfUnity`). So $\sum_\chi\|zc(\chi)\|\le\varphi(q)$.
2. Also $\varphi(q)\ge1$.
3. Clear the denominator: $\|1-z\sum c\|\le1+\sum\|zc(\chi)\|\le1+\varphi(q)\le2\varphi(q)$.

---

## D10. `New.exists_shift_le_re_exponent`

Let $U\in\mathbb R$ be explicit, $X>0$, and $z\in\mathbb C$ with $\|z\|=X^{-1}$. Then there is $t\in\mathbb R$ with $0\le t\le X^2$ and
$$2-(U+t)\,\mathrm{Re}\,z\le \mathrm{Re}\bigl(2-Uz-4^{-1}X(1+Xz)^2\bigr).$$

Proof. Take $t=\tfrac{X^2}{2}(1+X\,\mathrm{Re}\,z)$.
1. From $|\mathrm{Re}\,z|\le\|z\|=X^{-1}$ we get $-1\le X\,\mathrm{Re}\,z\le1$. So $t\ge0$ and $t\le X^2$.
2. From $\|z\|^2=X^{-2}$ we get $X^2(\mathrm{Im}\,z)^2=1-(X\,\mathrm{Re}\,z)^2$.
3. The real part on the right equals $2-U\,\mathrm{Re}\,z-\tfrac X4\bigl((1+X\,\mathrm{Re}\,z)^2-X^2(\mathrm{Im}\,z)^2\bigr)$.
4. Combining steps 2 and 3, the two sides are in fact equal (`linear_combination`).

---

## D11. `New.norm_le_of_term_le_majorant`

This is in section `Circle`, with variables $a,b,F,X,U,C$ as in the Setting. Hypotheses, in order:
- `ha`: $a(n)\ge0$ for all $n$.
- `h_series`: for all $z$ with $\mathrm{Re}\,z>0$, `LSeriesHasSum (a cast to ℂ) (1+z) (F z / z)`.
- `hF`: $\|F z\|\le2$ whenever $\|z\|\le X^{-1}$.
- `hC`: $\sum_n\|\mathrm{term}\ b\ (1+(-4^{-1}))\ n\|$ has sum $C$.
- `hCX`: $C\le X$.
- `hX`: $200\le X$.
- `hU`: $X^2\le U$.

Then, with $z,S\in\mathbb C$, $E\in\mathbb R$ and $s\subseteq\mathbb N$ implicit:
- `hS`: the family $n\mapsto\mathrm{term}\ a\ (1+z)\ n$ over $n\in s$ has sum $S$.
- `h_le`: for $n\in s$, $\|\mathrm{term}\ a\ (1+z)\ n\|\le e^E\bigl(\|\mathrm{term}\ a\ (1+U^{-1})\ n\|+\|\mathrm{term}\ b\ (1+(-4^{-1}))\ n\|\bigr)$.

Conclusion: $\|S\|\le e^E\cdot3U$.

Proof.
1. $X\le U$ (since $X\ge200$ and $X^2\le U$) and $U>0$.
2. By `h_series` at the real point $U^{-1}$, using nonnegativity of $a$, the real sequence $\|\mathrm{term}\ a\ (1+U^{-1})\ n\|$ has sum $F(U^{-1})/U^{-1}$. Its real part is $\le\|F(U^{-1})\|\,U\le2U$, since $U^{-1}\le X^{-1}$.
3. Convert `hS` to an indicator sum over $\mathbb N$. The indicator is bounded termwise by the majorant (`h_le`, and nonnegativity outside $s$).
4. The majorant has sum $e^E(\mathrm{Re}(F(U^{-1})U)+C)$. So $\|S\|\le e^E(2U+C)\le e^E\cdot3U$, using $C\le X\le U$.

## D12. `New.norm_sub_mul_sum_term_le`

This is in section `Circle`. The hypotheses `ha`, `h_series`, `hF`, `hC`, `hCX`, `hX`, `hU` are as in D11, followed by:
- `h_window`: for all $n$ with $\log n\in[U,U+X^2]$, $\|a(n)\|\le\|b(n)\|$.
- $z\in\mathbb C$ implicit with `hz`: $\|z\|=X^{-1}$.

Conclusion:
$$\Bigl\|F(z)-z\sum_{n<\lceil e^U\rceil}\mathrm{term}\ a\ (1+z)\ n\Bigr\|\le \exp\Bigl(\mathrm{Re}\bigl(2-Uz-4^{-1}X(1+Xz)^2\bigr)\Bigr)\cdot3U.$$

Proof. Let $E$ be the real part in the exponent and $P$ the finite sum. Note $\|z\|\le1/200$. By D10 choose $t\in[0,X^2]$ with $2-(U+t)\mathrm{Re}\,z\le E$. Also $tU^{-1}\le1$. By D6 with $\sigma=U^{-1}$, if $\log n(U^{-1}-\mathrm{Re}\,z)\le E$ then the term of $a$ at $n$ is bounded by the majorant of D11. Split on $\mathrm{Re}\,z\le U^{-1}$ or $\ge U^{-1}$.

**Case $\mathrm{Re}\,z\le U^{-1}$.**
1. $U\,\mathrm{Re}\,z\le1$ and $t\,\mathrm{Re}\,z\le1$, so $E\ge0$.
2. Apply D11 with $s=$ `range ⌈e^U⌉₊`. For $n<e^U$ we have $\log n\le U$, so $\log n(U^{-1}-\mathrm{Re}\,z)\le1-U\,\mathrm{Re}\,z\le E$. Thus $\|P\|\le e^E\cdot3U$.
3. Hence $\|F(z)-zP\|\le\|F(z)\|+\|z\|\|P\|\le2+\tfrac1{200}e^E\,3U\le e^E\,3U$. This uses $e^E\ge1$, $U\ge X^2\ge 40000$ and `nlinarith`.

**Case $\mathrm{Re}\,z\ge U^{-1}$.**
1. $\mathrm{Re}\,z>0$. By `h_series`, $F(z)/z-P$ is the sum over the complement of the range.
2. Apply D11 with $s=$ that complement. For $n\ge e^U$ we have $\log n\ge U$.
3. If $\log n\le U+X^2$: by `h_window`, $\|\mathrm{term}\ a\ (1+z)\ n\|\le\|\mathrm{term}\ b\ (1+z)\ n\|$ (via `norm_term_le`). By D6 with $\sigma=-4^{-1}$ (using $\log n(-4^{-1}-\mathrm{Re}\,z)\le U(-4^{-1}-\mathrm{Re}\,z)\le E$, which uses $t\,\mathrm{Re}\,z\le U/200$), this is $\le e^E\|\mathrm{term}\ b\ (1+(-4^{-1}))\ n\|$, hence within the majorant.
4. If $\log n>U+X^2$: $\log n(U^{-1}-\mathrm{Re}\,z)\le(U+t)(U^{-1}-\mathrm{Re}\,z)\le E$, using $1+tU^{-1}\le2$. D6 applies.
5. So $\|F(z)/z-P\|\le e^E\,3U$. Then $\|F(z)-zP\|=\|z\|\,\|F(z)/z-P\|\le e^E\,3U$ since $\|z\|\le1$.

---

## D13. `New.analyticOnNhd_sub_mul_sum_term`

Let $q$ with `NeZero q` (explicit), $N\in\mathbb N$ (explicit) and $r\in\mathbb R$ (implicit). Assume `h_ne`: for every $z$ with $\|z\|\le r$ and every character $\chi$ modulo $q$, $\mathrm{entireL}\,\chi\,(1+z)\ne0$. Then the function
$$z\mapsto\frac{1-z\sum_\chi\mathrm{logDeriv}(\mathrm{entireL}\,\chi)(1+z)}{\varphi(q)}-z\sum_{n<N}\mathrm{term}\ (\mathrm{residueClass}(1)\text{ cast to }\mathbb C)\ (1+z)\ n$$
is analytic on a neighbourhood of every point of the closed ball $\bar B(0,r)$ (`AnalyticOnNhd`).

Proof. Fix $z$ in the ball.
- Each $\mathrm{entireL}\,\chi$ is analytic (`New.analyticAt_entireL`) and nonzero at $1+z$, so its logarithmic derivative is analytic there.
- Each term $s\mapsto\mathrm{term}\ a\ s\ i$ is entire, since it is differentiable by `hasDerivAt_term`.
- Combine by `fun_prop`, discharging side conditions from the hypotheses.

---

## D14. `New.exists_prime_modEq_one_log_mem`

Let $M,A\in\mathbb N$ with `NeZero M` and $4\mid M$. Then for all sufficiently large real $W$ (`atTop`), the following holds. For every $k>1$ with $(M:\mathbb R)^k\le W^A$, and every $U\in[W,W^A]$, there is a prime $p$ with $p\equiv1\pmod{M^k}$ and $\log p\in[U,U+W]$.

Proof.
1. Set $b(n)=\Lambda(n)$ for non-primes, $0$ for primes. By D7 obtain $C$ with the norm series having sum $C$.
2. Change variables $W=X^2$: the filter at $W\to\infty$ is the comap by $\sqrt{\cdot}$ of the filter at $X\to\infty$. Choose $X$ large so that all of the following hold:
   - D5 holds with $A:=2A$.
   - $e^{X/4}/X^{4A}>3e^2$.
   - $X\ge200$.
   - $X\ge C$.
   - $X>0$.
3. Fix $k$, $U$ and set $q=M^k$. Then $q\le X^{2A}$ and $X^2\le U\le X^{2A}$.
4. Let $a(n)=\mathrm{residueClass}(1)(n)$ and $F(z)=(1-z\sum_\chi\mathrm{logDeriv}(\mathrm{entireL}\,\chi)(1+z))/\varphi(q)$.
5. D8 gives `h_series`. D5 gives, for $\|z\|\le X^{-1}$ and every $\chi$, $\mathrm{entireL}\,\chi\,(1+z)\ne0$ and $\|\mathrm{logDeriv}\|\le X$. Then D9 with $c(\chi)=\mathrm{logDeriv}(\mathrm{entireL}\,\chi)(1+z)$ gives $\|F(z)\|\le2$ for $\|z\|\le X^{-1}$.
6. Argue by contradiction: suppose no such prime exists.
7. Define $P(z)=\sum_{n<\lceil e^U\rceil}\mathrm{term}\ a\ (1+z)\ n$ and $G(z)=\bigl(F(z)-zP(z)\bigr)/\exp\bigl(2-Uz-4^{-1}X(1+Xz)^2\bigr)$.
8. **Bound on the circle.** For $\|z\|=X^{-1}$ we claim $\|G(z)\|\le3U$. Apply D12; its window hypothesis holds as follows, for $\log n\in[U,U+X^2]$.
   - If $n$ is prime, then $n\not\equiv1\pmod q$ by the contradiction hypothesis, so $a(n)=0$.
   - If $n$ is not prime, then $\|a(n)\|\le\Lambda(n)=\|b(n)\|$, by `residueClass_le`.
9. **Analyticity.** $G$ is analytic on the closed ball of radius $X^{-1}$. The numerator is analytic by D13, with non-vanishing from step 5. The denominator is an exponential, hence nonzero.
10. **Cauchy bound.** The Cauchy estimate at order $0$ (`norm_iteratedDeriv_le_of_forall_mem_sphere_norm_le`) gives $\|G(0)\|\le3U$.
11. **Value at $0$.** Directly, $\|G(0)\|=e^{X/4}/e^2/\varphi(q)$, since $F(0)=1/\varphi(q)$ and the $zP$ term vanishes.
12. **Contradiction.** From $\varphi(q)\le q\le X^{2A}$ and $U\le X^{2A}$ we get $3U\varphi(q)e^2\le3e^2X^{4A}<e^{X/4}$. So $3U<\|G(0)\|$, contradicting step 10.
