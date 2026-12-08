---
module: "src/Lib/Analytic/QuadraticTwist.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f091630c624dda22cc02df47ac5eaeaab4fe4899885dbd0b4615eb475f9b6bf0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 33, "undecided": 12, "verified": 13, "wrong": 8}
---

# Account of the module (namespace `New`)

## Setting

- Everything lies in the namespace `New`. Many namespaces are opened, among them arithmetic functions, Dirichlet characters, `Real`, `Complex`, `ZMod`, `Finset`, `Filter`, measure theory, `jacobiSym` and `legendreSym`.
- Notation in force:
  - $\mu$ is the Möbius function `ArithmeticFunction.moebius`.
  - $J(a\mid b)$ is the Jacobi symbol `jacobiSym a b` with $a\in\mathbb Z$, $b\in\mathbb N$. It is cast to $\mathbb C$ or $\mathbb R$ when needed.
  - $\mathrm{ordCompl}[2]\,n = n/2^{v_2(n)}$ is the odd part of $n$.
  - $\#S$ is the cardinality of a finset.
  - For a Dirichlet character $\chi$ modulo $q$, the coefficient sequence "$\chi\cdot$" is $n\mapsto\chi(n \bmod q)$, with $n\in\mathbb N$.
  - `Primes` is `Nat.Primes`; a prime $d$ is a number with $\mathrm{Fact}(d\text{ prime})$ via the library instance.
  - $\mathrm{Ioc}\ 0\ X=\{1,\dots,X\}$.
- Ambient variables: $N:\mathbb N$ with `[NeZero N]` (implicit), $j:\mathrm{Fin}\,2$ (explicit), $\delta:\mathbb R$ (implicit). A variable is included in a declaration only when it is mentioned there.
- The first part of the file is a section `ThreeLines`, with `Set` and `HadamardThreeLines` open. Inside it the variables $j$ (implicit), $c:\mathbb N\to\mathbb C$, $T:\mathbb R$, $z:\mathbb C$ are implicit. Later $q:\mathbb N$ with `[NeZero q]` and $\chi:$ `DirichletCharacter ℂ q` are implicit as well. These section variables disappear at `end ThreeLines`. After that, $j$ is again explicit, $\delta$ is implicit, and $N$, `[NeZero N]` are implicit.
- D1 and D2 are `noncomputable`. Nothing is required to lie in `Type` rather than a universe.
- Notation for the reference material:
  - $w_j(x)=x^{j}e^{-\pi x^2}$ is `gaussianMonomial j x`.
  - $\theta_{j,c}(u)=\sqrt u\sum_{n\ge1}c(n)w_j(nu)$ is `thetaSeries j c u`.
  - $\vartheta_{j,c}$ is `gaussianTheta j c`, the series without the factor $\sqrt u$.
  - $\Gamma_j$ is `gaussianMellin j`.

---

## D1. `New.thetaTailIntegral`

Definition, noncomputable. Explicit arguments: $j:\mathrm{Fin}\,2$, $c:\mathbb N\to\mathbb C$, $T:\mathbb R$. The value is real:
$$\mathrm{thetaTailIntegral}\ j\ c\ T=\int_{u\in(T^{-1},\infty)}\frac{\|\theta_{j,c}(u)\|+\|\theta_{j,\,c\mu}(u)\|}{u}\,du ,$$
where $c\mu$ is $n\mapsto c(n)\mu(n)$.

## D2. `New.mollifier`

Definition, noncomputable. Explicit arguments: $j$, $c:\mathbb N\to\mathbb C$, $T:\mathbb R$, $s:\mathbb C$. The value is complex:
$$\mathrm{mollifier}\ j\ c\ T\ s=\int_{u\in(T^{-1},\infty)}u^{\,s-\frac12-1}\cdot\theta_{j,\,c\mu}(u)\,du .$$
The power is the complex power of $(u:\mathbb C)$, and the product is scalar multiplication.

## D3. `New.thetaTailIntegral_eq_add`

Hypotheses: $hc:\forall n,\ \|c(n)\|\le1$; $hT:0<T$. Conclusion:
$$\mathrm{thetaTailIntegral}\ j\ c\ T=\int_{(T^{-1},\infty)}\frac{\|\theta_{j,c}(u)\|}{u}du+\int_{(T^{-1},\infty)}\frac{\|\theta_{j,c\mu}(u)\|}{u}du .$$

Proof. Unfold the definition and split the sum of fractions. Apply additivity of the integral. Integrability on $(T^{-1},\infty)$ comes from `integrableOn_norm_thetaSeries_div` with $r=T^{-1}>0$. It is applied once to $c$, and once to $c\mu$, whose bound $\le 1$ comes from `norm_mul_moebius_le_one`.

## D4. `New.integral_norm_thetaSeries_div_nonneg`

Hypothesis: $r\ge 0$ (real, implicit). Conclusion: $0\le\int_{(r,\infty)}\|\theta_{j,c}(u)\|/u\,du$.

Proof. This is `setIntegral_nonneg`: the integrand is a quotient of a norm by $u>r\ge0$, hence nonnegative.

## D5. `New.mollifier_differentiableOn_and_bounded`

Hypotheses: $\forall n,\|c(n)\|\le1$; $0<T$. Conclusion: the function $\mathrm{mollifier}\ j\ c\ T$ is complex-differentiable on $\{z:\operatorname{Re}z>0\}$, and there is a real $G$ with $\|\mathrm{mollifier}\ j\ c\ T\ z\|\le G$ whenever $\operatorname{Re}z\in[\tfrac12,2]$.

Proof.
1. Let $f$ be the indicator of $(T^{-1},\infty)$ times $\vartheta_{j,c\mu}$.
2. `cpow_smul_thetaSeries` gives $u^{s-1/2-1}\theta_{j,c\mu}(u)=u^{s-1}\vartheta_{j,c\mu}(u)$ for $u>0$. Together with `setIntegral_indicator`, this shows the mollifier equals $\mathrm{mellin}\,f$.
3. For $u>0$, $\|f(u)\|\le 3T e^{-u}$.
   - If $u>T^{-1}$: use `summable_and_norm_gaussianTheta_le` for the coefficients $c\mu$ (bounded by `norm_mul_moebius_le_one`). This gives $\le 3e^{-u}/u\le 3e^{-u}T$.
   - Otherwise $f(u)=0$.
4. $f$ is measurable by `measurable_gaussianTheta`. Conclude with `mellin_differentiableOn_and_bounded`.

## D6. `New.norm_integral_cpow_smul_thetaSeries_le`

Hypotheses: $\operatorname{Re}z=\tfrac12$; $r\ge0$ (implicit real). Conclusion:
$$\Big\|\int_{(r,\infty)}u^{z-\frac12-1}\theta_{j,c}(u)\,du\Big\|\le\int_{(r,\infty)}\frac{\|\theta_{j,c}(u)\|}{u}du .$$

Proof. The norm of an integral is at most the integral of the norm. For $u>r\ge 0$, $|u^{z-3/2}|=u^{\operatorname{Re}z-3/2}=u^{-1}$, so the two integrands agree pointwise.

## D7. `New.norm_mollifier_le`

Hypotheses: $\forall n,\|c(n)\|\le1$; $0<T$; $\operatorname{Re}z=\tfrac12$. Conclusion: $\|\mathrm{mollifier}\ j\ c\ T\ z\|\le\mathrm{thetaTailIntegral}\ j\ c\ T$.

Proof. Rewrite the right side by D3 as $A+B$, with $A$ the integral for $c$ and $B$ the integral for $c\mu$. Then $A\ge0$ by D4, and $\|\mathrm{mollifier}\|\le B$ by D6 applied to the coefficients $c\mu$ with $r=T^{-1}$.

## D8. `New.norm_cpow_smul_thetaSeries_le`

Hypotheses: $\forall n,\|c(n)\|\le1$; $\operatorname{Re}z=2$; $u>0$ (implicit real). Conclusion: $\|u^{z-\frac12-1}\theta_{j,c}(u)\|\le 3e^{-u}$.

Proof. $|u^{z-3/2}|=u^{1/2}=\sqrt u$. By `norm_thetaSeries_le`, $\|\theta_{j,c}(u)\|\le 3e^{-u}/\sqrt u$. Multiply and cancel $\sqrt u$.

## D9. `New.norm_mul_mollifier_sub_le`

Here $q$, `[NeZero q]`, $\chi$ are the section variables. Hypotheses: $0<T$; $\operatorname{Re}z=2$. Conclusion:
$$\big\|\Gamma_j(z)\,L(z,\chi)\,\mathrm{mollifier}\ j\ (\chi\cdot)\ T\ z-\Gamma_j(z)^2\big\|\le 9/T ,$$
where $L(z,\chi)$ is `χ.LFunction z`.

Proof. Put $F(u)=u^{z-3/2}\theta_{j,\chi\mu}(u)$.
1. By D8 (with `norm_mul_moebius_le_one`), $\|F(u)\|\le3e^{-u}$ on $(0,\infty)$. Hence $F$ is integrable there, using measurability.
2. Since $1<\operatorname{Re}z$, `mellin_thetaSeries_moebius` gives $\Gamma_j(z)/L(z,\chi)=\int_{(0,\infty)}F$. Removing the part over $(T^{-1},\infty)$ via `setIntegral_sdiff` gives $\Gamma_j(z)/L(z)-\mathrm{mollifier}=\int_{(0,T^{-1}]}F$. This has norm $\le 3T^{-1}$, since $\|F\|\le 3e^{-u}\le3$ on an interval of length $T^{-1}$.
3. By `LFunction_eq_LSeries` and `mellin_thetaSeries`, $\Gamma_j(z)L(z)=\mathrm{mellin}(\theta_{j,\chi\cdot})(z-\tfrac12)$. Bounding the integrand by D8 gives $\|\Gamma_jL\|\le\int_0^\infty3e^{-u}du=3$.
4. $L(z,\chi)\ne0$ because $\operatorname{Re}z\ge1$.
5. The target expression equals $\Gamma_jL\cdot(\mathrm{mollifier}-\Gamma_j/L)$. Its norm is $\le3\cdot3T^{-1}=9/T$.

## D10. `New.norm_gaussianMellin_mul_LFunction_le`

Hypotheses, in order: $\chi$ primitive; $\chi\ne1$; $\chi(-1)=(-1)^{j}$; $0<T$; $q\le T^2$ (cast to $\mathbb R$); $\operatorname{Re}z=\tfrac12$. Conclusion: $\|\Gamma_j(z)L(z,\chi)\|\le 2\,\mathrm{thetaTailIntegral}\ j\ (\chi\cdot)\ T$.

Proof, by a chain of inequalities.
1. By `hasMellin_thetaSeries_char`, $\Gamma_jL(z)=\int_{(0,\infty)}u^{z-3/2}\theta_{j,\chi}(u)\,du$. By D6 with $r=0$, its norm is $\le\int_{(0,\infty)}\|\theta_{j,\chi}\|/u$.
2. By `integral_norm_thetaSeries_div`, this equals $2\int_{((\sqrt q)^{-1},\infty)}\|\theta_{j,\chi}\|/u$.
3. Since $q\le T^2$, $T^{-1}\le(\sqrt q)^{-1}$. So the integral over $(T^{-1},\infty)$ is larger: the integrand is nonnegative and integrable by `integrableOn_norm_thetaSeries_div`.
4. By D3 and D4, this integral is at most `thetaTailIntegral j (χ·) T`.

## D11. `New.three_lines_bound_of_LFunction_eq_zero`

Explicit argument: $j:\mathrm{Fin}\,2$. Conclusion: there is $C:\mathbb R$ such that for all implicit $\delta,T:\mathbb R$, $q:\mathbb N$ with `[NeZero q]`, $\chi$ a Dirichlet character mod $q$, and $s:\mathbb C$, the following chain holds. The hypotheses, in order:
- $0<\delta$;
- $\chi$ primitive;
- $\chi\ne1$;
- $\chi(-1)=(-1)^j$;
- $0<T$;
- $q\le T^2$;
- $\mathrm{thetaTailIntegral}\ j\ (\chi\cdot)\ T\le T^{2\delta}$ (real power);
- $L(s,\chi)=0$;
- $\tfrac12+9\delta\le\operatorname{Re}s$;
- $\operatorname{Re}s\le1$.

The conclusion is $\|\Gamma_j(s)\|^2\le C\,T^{-(2\delta)}$.

Proof.
1. From `gaussianMellin_differentiableOn_and_bdd`, $\Gamma_j$ is differentiable on $\operatorname{Re}>0$ and bounded by some $G$ on $\tfrac12\le\operatorname{Re}\le2$. Set $C=9+G^2$.
2. Since $1\le q\le T^2$, $T\ge1$. Define $\Psi(z)=\Gamma_j(z)L(z,\chi)\,\mathrm{mollifier}\ j\ (\chi\cdot)\ T\ z-\Gamma_j(z)^2$.
3. On $\operatorname{Re}z=\tfrac12$: by D10 and the hypothesis, $\|\Gamma_jL\|\le2T^{2\delta}$. By D7 and the hypothesis, $\|\mathrm{mollifier}\|\le T^{2\delta}$. Also $\|\Gamma_j\|\le G$. So $\|\Psi\|\le2T^{4\delta}+G^2\le C T^{4\delta}$, using $T^{4\delta}\ge1$.
4. On $\operatorname{Re}z=2$: D9 gives $\|\Psi\|\le9/T\le C\,T^{-1}$.
5. $\Psi$ is differentiable on $\operatorname{Re}>0$. This uses that $L(\cdot,\chi)$ is entire for $\chi\ne1$ (`differentiable_LFunction`) and D5 for the mollifier. Hence it is differentiable and continuous on the closure of the strip $\tfrac12<\operatorname{Re}<2$.
6. $\Psi$ is bounded on the closed strip, by $G_1G_2+G^2$.
   - $G_1$ bounds $\mathrm{mellin}(\vartheta_{j,\chi\cdot})$ on the strip. It comes from `mellin_differentiableOn_and_bounded` together with `norm_gaussianTheta_char_le` and `measurable_gaussianTheta`.
   - $G_2$ bounds the mollifier, by D5.
   - Use `mellin_gaussianTheta_char` to identify $\Gamma_jL=\mathrm{mellin}(\vartheta)$.
7. Let $\mathrm{weight}=(\operatorname{Re}s-\tfrac12)/(2-\tfrac12)$. Then $\mathrm{weight}\ge6\delta$. Since $L(s)=0$, $\|\Gamma_j(s)\|^2=\|\Psi(s)\|$.
8. By Hadamard's three lines (`norm_le_interp_of_mem_verticalClosedStrip'`), $\|\Psi(s)\|\le (CT^{4\delta})^{1-\mathrm{weight}}(CT^{-1})^{\mathrm{weight}}=C\,T^{4\delta(1-\mathrm{weight})-\mathrm{weight}}$.
9. The exponent is $\le-2\delta$, since $\mathrm{weight}\ge6\delta$ and $\delta>0$. As $T\ge1$, the bound is $\le C\,T^{-2\delta}$.

## D12. `New.eventually_rpow_lt_thetaTailIntegral`

Explicit argument: $j$. Implicit: $\delta$. Hypotheses: $0<\delta$ and $H:\mathbb R$. Conclusion: for all sufficiently large real $T$ (eventually along `atTop`), the following holds for all $q$ with `[NeZero q]`, $\chi$ mod $q$, $s\in\mathbb C$. If
- $\chi$ is primitive,
- $\chi\ne1$,
- $\chi(-1)=(-1)^j$,
- $q\le T^2$,
- $\tfrac12+9\delta\le\operatorname{Re}s$,
- $|\operatorname{Im}s|\le H$,
- $L(s,\chi)=0$,

then $T^{2\delta}<\mathrm{thetaTailIntegral}\ j\ (\chi\cdot)\ T$.

Proof.
1. Take $C$ from D11.
2. By `exists_pos_le_norm_gaussianMellin` on the compact rectangle $[\tfrac12,1]\times[-H,H]$ (where $\operatorname{Re}>0$), get $c>0$ with $c\le\|\Gamma_j\|$ there.
3. $C T^{-2\delta}\to0$ as $T\to\infty$ (`tendsto_rpow_neg_atTop`). So eventually $CT^{-2\delta}<c^2$ and $T>0$.
4. Given such data: $\operatorname{Re}s\le1$, because $L(\cdot,\chi)$ has no zero with $\operatorname{Re}\ge1$ when $\chi\ne1$ (`LFunction_ne_zero_of_one_le_re`).
5. Suppose the tail integral is $\le T^{2\delta}$. Then $s$ lies in the rectangle, so $c^2\le\|\Gamma_j(s)\|^2$. By D11, $\|\Gamma_j(s)\|^2\le CT^{-2\delta}<c^2$, a contradiction.

## D13. `New.norm_jacobiSym_le_one`

For $v:\mathbb Z$ and $m:\mathbb N$: $\|(J(v\mid m):\mathbb C)\|\le1$. Proof: the Jacobi symbol is $0$, $1$ or $-1$ (`trichotomy`), and in each case the norm is $\le1$.

## D14. `New.norm_mul_jacobiSym_le_one`

For $\alpha:\mathbb N\to\mathbb C$ with $\forall n,\|\alpha(n)\|\le1$, and $v,n:\mathbb N$: $\|\alpha(n)\,J(-v\mid\mathrm{ordCompl}[2]\,n)\|\le1$. Proof: multiplicativity of the norm, the bound on $\alpha$, D13.

## D15. `New.exists_dirichletCharacter_eq_jacobiSym`

For $b:\mathbb N$: there exists $\psi:$ `DirichletCharacter ℂ b` such that, if $b\ne0$, then $\psi(v)=J(v\mid b)$ for every $v:\mathbb Z$.

Proof, by `induction_on_primes`.
- $b=0$: trivial.
- $b=1$: take the trivial character; every $v$ is $1$ in $\mathbb Z/1$.
- $b=pb'$ with $p$ prime: take $\psi'$ from the induction hypothesis for $b'$ and use `quadTwist ψ' p`, which has level $b'p$. By `quadTwist_apply`, its value at $v$ is $\psi'(v)\cdot\mathrm{legendreSym}(p,v)$. This equals $J(v\mid b')J(v\mid p)$, using `to_jacobiSym`. By multiplicativity in the modulus (`jacobiSym.mul_right'`, valid as $b'\ne0$ and $p\ne0$) and the cast of a product, this is $J(v\mid pb')$.

## D16. `New.dirichletCharacter_jacobiSym_ne_one`

For $m:\mathbb N$ odd and not a square, and $\psi$ a Dirichlet character mod $m$ with $\psi(v)=J(v\mid m)$ for all $v\in\mathbb Z$: $\psi\ne1$.

Proof. Suppose $\psi=1$.
1. Write $m=ac^2$ with $a$ squarefree (`Nat.sq_mul_squarefree_of_pos`). Since $m$ is not a square, $a\ne1$, so some prime $p\mid a$; write $a=pb$.
2. Then $p\ne2$ (as $m$ is odd), $b$ is coprime to $p$ (squarefree), and $c,b\neq0$.
3. Take $\psi_b$ from D15 for $b$. By `quadTwist_ne_one`, it suffices to show `quadTwist ψ_b p = 1`. Via `changeLevel_eq_one_iff` (the level divides $c^2pb$), it suffices to show the changed-level character is trivial on each unit $u$.
4. For $v$ a lift of $u$: $J(v\mid c)^2J(v\mid p)J(v\mid b)=J(v\mid m)=1$.
5. Hence $J(v\mid c)^2=1$ (the symbol is $0,\pm1$ and the product is nonzero). So $J(v\mid p)J(v\mid b)=1$.
6. This says `quadTwist ψ_b p` takes value $1$ at $v$.

## D17. `New.norm_sum_jacobiSym_le`

For $m$ odd and not a square, and $X:\mathbb N$:
$$\Big\|\sum_{v=1}^{X}J(-v\mid m)\Big\|\le2\sqrt m\,(1+\log m).$$

Proof.
1. Take $\psi$ from D15; $m\ne0$.
2. $J(-v\mid m)=\psi(-1)\psi(v)$.
3. Pull out $\|\psi(-1)\|\le1$.
4. Apply `polya_vinogradov`, with $\psi\ne1$ from D16.

## D18. `New.norm_sum_jacobiSym_ordCompl_le`

Hypotheses: $0<\delta$; $n\ne0$; $\mathrm{ordCompl}[2]\,n$ not a square; $X:\mathbb N$. Conclusion:
$$\Big\|\sum_{v=1}^{X}J(-v\mid\mathrm{ordCompl}[2]\,n)\Big\|\le2\Big(1+\frac2\delta\Big)n^{\frac12+\frac\delta2}.$$

Proof.
1. The odd part $m=\mathrm{ordCompl}[2]\,n$ is odd (`coprime_ordCompl`) and positive.
2. $1+\log n\le(1+2/\delta)\,n^{\delta/2}$. This follows from $1\le n^{\delta/2}$ and $\log n\le n^{\delta/2}/(\delta/2)$ (`log_le_rpow_div`).
3. $m\le n$, so D17 gives a bound $2\sqrt n(1+\log n)$.
4. Insert step 2, and use $\sqrt n=n^{1/2}$ with `rpow_add`.

## D19. `New.exists_abs_gaussianMonomial_le_rpow`

Explicit $j$; $A>0$ (implicit). There is $C>0$ such that for all $x>0$: $|w_j(x)|\le C\,x^{-A}$.

Proof. Take $C=3A^A$.
1. By `norm_gaussianMonomial_le`, $|w_j(x)|\le3(e^{-x})^2$.
2. $(x/A)^A\le e^x$, since $\log(x/A)\le x/A$.
3. $e^{-2x}\le e^{-x}\le((x/A)^A)^{-1}$.
4. Rewrite $3((x/A)^A)^{-1}=3A^Ax^{-A}$.

## D20. `New.exists_mul_abs_gaussianMonomial_mul_le`

Explicit $j$; $A>0$. There is $C>0$ such that for all $u>0$ and all $n,m:\mathbb N_+$:
$$u\,|w_j(nu)|\,|w_j(mu)|\le C\,u^{1-2A}(nm)^{-A}$$
(with $n,m$ cast to $\mathbb R$).

Proof. Take $C=C_0^2$ with $C_0$ from D19. Bound $|w_j(nu)|\le C_0(nu)^{-A}$ and $|w_j(mu)|\le C_0(mu)^{-A}$. Combine the powers using `mul_rpow` and `rpow_add`.

## D21. `New.exists_summable_ge_of_isSquare`

Hypotheses: $\sigma>\tfrac12$ (implicit real); $k:\mathbb N_+$. Conclusion: there is $W:\mathbb N_+\times\mathbb N_+\to\mathbb R$ such that
- $W$ is summable;
- $W\ge0$;
- for all $n,m\in\mathbb N_+$: if $k\cdot(n\cdot m)$ (as a natural number) is a square, then $(k\,n\,m)^{-\sigma}\le W(n,m)$.

Proof.
1. Let $f(a,b,c)=a^{-2\sigma}b^{-2\sigma}c^{-2\sigma}$ on $\mathbb N^3$. It is summable, since $\sum a^{-2\sigma}$ converges for $2\sigma>1$. It is nonnegative.
2. Define $\mathrm{pair}(a,b,c)=\big(\lfloor ab^2/k\rfloor,\ ac^2\big)$, converted to $\mathbb N_+$ by `toPNat'`.
3. Define $W(p)=\sum'_{x\in\mathrm{pair}^{-1}(p)}f(x)$. It is summable by `tsum_fiberwise` and nonnegative.
4. Suppose $knm=r^2$. Let $g=\gcd(kn,r)$, with $kn=bg$, $r=cg$ and $b,c$ coprime. Then $bm=c^2g$, so $b\mid g$; write $g=ab$. This gives $kn=ab^2$ and $m=ac^2$.
5. Then $knm=(abc)^2$, so $(knm)^{-\sigma}=f(a,b,c)$.
6. The triple $(a,b,c)$ lies in the fibre over $(n,m)$. Hence $f(a,b,c)\le W(n,m)$ by `le_tsum` and nonnegativity.

## D22. `New.exists_summable_ge_of_isSquare_ordCompl`

Hypothesis: $\sigma>\tfrac12$. Conclusion: there is $W:\mathbb N_+\times\mathbb N_+\to\mathbb R$, summable and nonnegative, such that for all $n,m\in\mathbb N_+$: if $\mathrm{ordCompl}[2](nm)$ is a square, then $(nm)^{-\sigma}\le W(n,m)$.

Proof. Take $W_k$ from D21 for each $k\in\{1,2\}$, and set $W=W_1+2^\sigma W_2$. It is summable and nonnegative. Write $nm=2^e\cdot l^2$ with $e=v_2(nm)$ and $l$ odd (here $l^2$ is the odd part).
- If $e$ is even, then $1\cdot nm$ is a square. So $(nm)^{-\sigma}\le W_1(n,m)\le W(n,m)$.
- If $e$ is odd, then $2nm$ is a square. So $2^{-\sigma}(nm)^{-\sigma}\le W_2(n,m)$, i.e. $(nm)^{-\sigma}\le2^\sigma W_2(n,m)\le W(n,m)$.

## D23. `New.exists_summable_mul_norm_sum_jacobiSym_le`

Explicit $j$; $\delta>0$. There is a summable $M:\mathbb N_+\times\mathbb N_+\to\mathbb R$ such that for all $T>0$, all $u\ge T^{-1}$, and all $n,m\in\mathbb N_+$:
$$u\,|w_j(nu)|\,|w_j(mu)|\,\Big\|\sum_{v=1}^{\lfloor T^2\rfloor}J\big(-v\mid\mathrm{ordCompl}[2](nm)\big)\Big\|\le M(n,m)\,\big(T^2u^{-2\delta}\big).$$

Proof.
1. Get $C_1$ from D20 with $A=\tfrac12+\delta$, $C_2$ from D20 with $A=\tfrac32+\delta$, and $W$ from D22 with $\sigma=\tfrac12+\delta$. Put $C_3=C_2\cdot2(1+2/\delta)$.
2. Define $M(n,m)=C_1W(n,m)+C_3\,n^{-1-\delta/2}m^{-1-\delta/2}$. It is summable, since $\sum n^{-1-\delta/2}$ converges.
3. If $\mathrm{ordCompl}[2](nm)$ is a square: the sum has norm $\le\lfloor T^2\rfloor\le T^2$, by D13. By D20, $u|w_j(nu)||w_j(mu)|\le C_1u^{-2\delta}(nm)^{-1/2-\delta}\le C_1u^{-2\delta}W(n,m)$. So the left side is $\le C_1W(n,m)T^2u^{-2\delta}\le M\cdot T^2u^{-2\delta}$.
4. Otherwise: by D20 with $A=\tfrac32+\delta$ and by D18, the left side is at most
   $C_2u^{1-2(3/2+\delta)}(nm)^{-(3/2+\delta)}\cdot2(1+2/\delta)(nm)^{1/2+\delta/2}$.
   Using $u\ge T^{-1}$, so $u^{-2}\le T^2$, this is $\le C_3(nm)^{-1-\delta/2}\,T^2u^{-2\delta}$. That is $\le M\cdot T^2u^{-2\delta}$.

## D24. `New.sum_sq_thetaSeries_jacobiSym_le`

Explicit $j$; $\delta>0$. There is $C$ such that for all $T>0$, $u\ge T^{-1}$, and $\alpha:\mathbb N\to\mathbb C$ with $\|\alpha(n)\|\le1$:
$$\sum_{v=1}^{\lfloor T^2\rfloor}\big\|\theta_{j,\ n\mapsto\alpha(n)J(-v\mid\mathrm{ordCompl}[2]\,n)}(u)\big\|^2\le C\,\big(T^2u^{-2\delta}\big).$$

Proof.
1. Take $M$ from D23 and $C=\sum'M$.
2. Fix $T,u,\alpha$. Set $a_v(n)=\sqrt u\,\alpha(n)J(-v\mid\mathrm{ordCompl}[2]\,n)\,w_j(nu)$ and $\theta_v=\theta_{j,\cdot}(u)=\sum_na_v(n)$. The series converges by `summable_and_norm_gaussianTheta_le` and D14.
3. Expanding the product of sums gives a double series (`hasSum_sum`, `summable_mul_of_summable_norm`): $\sum_v\theta_v\overline{\theta_v}=\sum_{(n,m)}\sum_va_v(n)\overline{a_v(m)}$.
4. By multiplicativity of the Jacobi symbol in the modulus and $\sqrt u\sqrt u=u$, $a_v(n)\overline{a_v(m)}=\alpha(n)\overline{\alpha(m)}\,u\,w_j(nu)w_j(mu)\,J(-v\mid\mathrm{ordCompl}[2](nm))$.
5. Summing over $v$ and taking norms, $\big\|\sum_va_v(n)\overline{a_v(m)}\big\|\le u|w_j(nu)||w_j(mu)|\,\big\|\sum_vJ(-v\mid\mathrm{ordCompl}[2](nm))\big\|\le M(n,m)T^2u^{-2\delta}$, using $\|\alpha\|\le1$ and D23.
6. Then $\sum_v\|\theta_v\|^2=\sum_v\theta_v\overline{\theta_v}\le\big\|\sum_v\theta_v\overline{\theta_v}\big\|$, and the norm of the double sum is at most $\sum'M\cdot T^2u^{-2\delta}$ (`HasSum.norm_le_of_bounded`).

## D25. `New.sum_integral_norm_thetaSeries_div_le`

Explicit $j$; $\delta>0$. There is $C$ such that for all $T>0$ and $\alpha$ with $\|\alpha(n)\|\le1$:
$$\sum_{v=1}^{\lfloor T^2\rfloor}\int_{(T^{-1},\infty)}\frac{\|\theta_{j,\ n\mapsto\alpha(n)J(-v\mid\mathrm{ordCompl}[2]n)}(u)\|}{u}du\le C\,T^{2+\delta}.$$

Proof. Take $C'$ from D24 and $C=\sqrt{C'}/\delta$.
1. Each integral is finite, by `integrableOn_norm_thetaSeries_div` and D14.
2. For $u>T^{-1}$, by Cauchy–Schwarz and D24:
   $\sum_v\|\theta_v(u)\|\le\sqrt{\lfloor T^2\rfloor\,C'T^2u^{-2\delta}}\le\sqrt{C'}\,T^2u^{-\delta}$.
3. Swap the finite sum and the integral (`integral_finsetSum`). Compare with $\int_{(T^{-1},\infty)}\sqrt{C'}T^2u^{-\delta-1}du$.
4. Evaluate by `integral_Ioi_rpow_of_lt`: $\int_{T^{-1}}^\infty u^{-\delta-1}du=T^{\delta}/\delta$. The result is $\frac{\sqrt{C'}}\delta T^{2+\delta}$.

## D26. `New.sum_thetaTailIntegral_le`

Explicit $j$; $\delta>0$. There is $C$ such that for all $T>0$ and $\alpha$ with $\|\alpha(n)\|\le1$:
$$\sum_{v=1}^{\lfloor T^2\rfloor}\mathrm{thetaTailIntegral}\ j\ \big(n\mapsto\alpha(n)J(-v\mid\mathrm{ordCompl}[2]\,n)\big)\ T\le C\,T^{2+\delta}.$$

Proof. Take $C'$ from D25 and $C=C'+C'$.
1. Rewrite each summand by D3, with coefficients bounded by D14. Then reassociate to split the $\mu$-twisted part (`mul_right_comm`, `sum_add_distrib`).
2. The two resulting sums are bounded by D25. The first uses $\alpha$. The second uses $n\mapsto\alpha(n)\mu(n)$, which is bounded by `norm_mul_moebius_le_one`.

## D27. `New.legendreSym_eq_jacobiSym_ordCompl`

For a prime $d$ (`Fact`) with $d\equiv7\pmod8$ and $n\ne0$ a natural number: $\mathrm{legendreSym}\ d\ n=J(-d\mid\mathrm{ordCompl}[2]\,n)$ (integers).

Proof. Write $n=2^km$ with $m$ odd. $d$ is odd, and $J(2\mid d)=1$ since $d\equiv7\pmod 8$ (`jacobiSym.at_two`, $\chi_8$). So $\mathrm{legendreSym}\ d\ n=J(m\mid d)$, using multiplicativity and `to_jacobiSym`. By quadratic reciprocity (`quadratic_reciprocity'`), with $d\equiv3\pmod 4$, this equals $J(-1\mid m)J(d\mid m)=J(-d\mid m)$. Finally $m=\mathrm{ordCompl}[2](2^km)$.

## D28. `New.isPrimitive_quadTwist`

Implicit: $M,d:\mathbb N$, `[NeZero M]`, `[Fact d.Prime]`, $\psi$ a Dirichlet character mod $M$. Hypotheses: $\psi$ primitive; $d\ne2$; $M$ coprime to $d$. Conclusion: `quadTwist ψ d` (level $Md$) is primitive.

Proof. Let $\varepsilon$ be the Legendre character mod $d$ cast to $\mathbb C$.
1. `quadTwist ψ d` is the product of $\psi$ and $\varepsilon$, each raised to level $Md$.
2. $\varepsilon\ne1$ (by `quadTwist_ne_one` for the trivial character). Hence $\varepsilon$ has conductor $d$, since $d$ is prime.
3. For any $\chi'$ of level $Md$, the conductor of (twist)$\cdot\chi'^{-1}$ divides (conductor of twist)·(conductor of $\chi'$). Apply this with $\chi'=\varepsilon$ raised to level $Md$. Since $\psi$ is primitive with conductor $M$, this gives $M\mid\mathrm{cond}\cdot d$.
4. Apply it with $\chi'=\psi$ raised to level $Md$. This gives $d\mid\mathrm{cond}\cdot M$.
5. By coprimality, $M\mid\mathrm{cond}$ and $d\mid\mathrm{cond}$. So $Md\mid\mathrm{cond}$. Since the conductor divides the level, it equals $Md$.

## D29. `New.IsPrimeWithTwistZero` (structure, a `Prop`)

Parameters, all explicit: $\psi:$ `DirichletCharacter ℂ N` (with implicit $N$ and `[NeZero N]`), $\beta,H:\mathbb R$, $d:\mathbb N$. Fields, in order:
1. `prime`, an instance-implicit field: `Fact (Nat.Prime d)`.
2. `exists_zero`: there exists $s\in\mathbb C$ with $\beta\le\operatorname{Re}s$, $|\operatorname{Im}s|\le H$, and $L(s,\,\mathrm{quadTwist}\ \psi\ d)=0$ (`LFunction` of the level-$Nd$ character).

## D30. `New.exists_card_zero_quadTwist_le`

Uses classical decidability. Implicit: $\delta>0$ (hypothesis `hδ`), $M$ with `[NeZero M]`, $\psi$ a character mod $M$. Explicit: $H:\mathbb R$. Hypothesis: $\psi$ primitive. Conclusion: there is $C$ such that eventually in $T\to\infty$,
$$\#\{d\in\{1,\dots,\lfloor T^2\rfloor\}: d\equiv7\ (8),\ \gcd(M,d)=1,\ Md\le T^2,\ \mathrm{IsPrimeWithTwistZero}\ \psi\ (\tfrac12+9\delta)\ H\ d\}\le C\,T^{2-\delta}.$$

Proof.
1. A primitive character is even or odd. So $\psi(-1)=-(-1)^j$ for some $j\in\{0,1\}$.
2. Take $C$ from D26 with this $j$. Eventually (D12) $T>0$ and the conclusion of D12 holds.
3. Set $F(v)=\mathrm{thetaTailIntegral}\ j\ (n\mapsto\psi(n)J(-v\mid\mathrm{ordCompl}[2]\,n))\ T$. It is nonnegative.
4. For a qualifying $d$, with $s$ the zero from `exists_zero`:
   - `quadTwist ψ d` is primitive (D28).
   - It is $\ne1$ (`quadTwist_ne_one`).
   - Its value at $-1$ is $\psi(-1)\cdot(-1)=(-1)^j$, since $d\equiv3\pmod4$ (`legendreSym.at_neg_one`).
   - Its coefficients are $\psi(n)J(-d\mid\mathrm{ordCompl}[2]n)$ (`quadTwist_apply` and D27).
   - Therefore D12 gives $T^{2\delta}<F(d)$.
5. Let $S$ be the set counted. Then $\#S\cdot T^{2\delta}\le\sum_{d\in S}F(d)\le\sum_{v\le\lfloor T^2\rfloor}F(v)\le CT^{2+\delta}=CT^{2-\delta}\cdot T^{2\delta}$, using nonnegativity of $F$ and D26.
6. Divide by $T^{2\delta}>0$.

## D31. `New.IsBadPrime`

Definition (`Prop`). Implicit $N$ with `[NeZero N]`. Explicit arguments: $a:\mathbb Z/N$, $\beta,H:\mathbb R$, $d:\mathbb N$.
$$\mathrm{IsBadPrime}\ a\ \beta\ H\ d\ :\iff\ (d:\mathbb Z/N)=a\ \wedge\ \exists\,\xi:\mathrm{DirichletCharacter}\ \mathbb C\ N,\ \mathrm{IsPrimeWithTwistZero}\ \xi\ \beta\ H\ d .$$

## D32. `New.zero_density_quadTwist`

Uses classical decidability. Implicit: $N$ with `[NeZero N]`, $\delta$, $a:\mathbb Z/N$. Hypotheses, in order:
- $0<\delta$;
- (explicit) $H:\mathbb R$;
- $h\_class$: for every prime $d$ with $(d:\mathbb Z/N)=a$, $d\equiv7\pmod8$ and $\gcd(N,d)=1$.

Conclusion: as $X\to\infty$ over $\mathbb N$,
$$\#\{d\in\{1,\dots,X\}:\mathrm{IsBadPrime}\ a\ (\tfrac12+9\delta)\ H\ d\}=O\big(X^{1-\delta/2}\big).$$

Proof.
1. For each character $\xi$ mod $N$, choose (`exists_isPrimitive_changeLevel_eq`) a divisor $M_\xi\mid N$ and a primitive $\psi_\xi$ mod $M_\xi$ inducing $\xi$.
2. Let $S_\xi(T)$ be the finset of D30 for $\psi_\xi$. D30 gives constants $C_\xi$ with $\#S_\xi(T)\le C_\xi T^{2-\delta}$ eventually. Take the bound $(\sum_\xi C_\xi)N^{1-\delta/2}$.
3. For large $X$ put $T=\sqrt{NX}$, so $T^2=NX$ and $T^{2-\delta}=N^{1-\delta/2}X^{1-\delta/2}$. It suffices to show the bad primes $\le X$ lie in $\bigcup_\xi S_\xi(T)$. The cardinality is then bounded by the sum of cardinalities (`card_biUnion_le`), hence by $\sum_\xi C_\xi T^{2-\delta}$.
4. Let $d\le X$ be bad, witnessed by $\xi$ and $s$. By `h_class`, $d\equiv7\pmod 8$ and $\gcd(N,d)=1$. So $\gcd(M_\xi,d)=1$ and $M_\xi d\le NX=T^2$.
5. `quadTwist ξ d` is the level change of `quadTwist ψ_ξ d`. Hence its $L$-function is that of the primitive twist multiplied by a finite Euler-factor product (`LFunction_changeLevel`). This product is nonzero for $\operatorname{Re}s\ne0$ (`prod_euler_factor_ne_zero`). So $L(s,\mathrm{quadTwist}\ \psi_\xi\ d)=0$.
6. Also $d\le\lfloor T^2\rfloor=NX$. Therefore $d\in S_\xi(T)$.

## D33. `New.exists_entireL_quadTwist_ne_zero`

Implicit: $N$ with `[NeZero N]`, $\beta:\mathbb R$, $a:\mathbb Z/N$. Explicit: $H:\mathbb R$. Hypotheses, in order:
- $\beta>\tfrac12$;
- $a$ is a unit;
- $h\_class$: for all $d\in\mathrm{Primes}$, if $(d:\mathbb Z/N)=a$ then $d\equiv7\pmod8$ and $\gcd(N,d)=1$.

Conclusion: there is a prime $d$ with $(d:\mathbb Z/N)=a$ such that for every Dirichlet character $\xi$ mod $N$ and every $s\in\mathbb C$ with $\beta\le\operatorname{Re}s$ and $|\operatorname{Im}s|\le H$: $\mathrm{entireL}(\mathrm{quadTwist}\ \xi\ d)\ s\ne0$.

Proof.
1. Reduce to $\beta<1$. If $\beta\ge1$, apply the case $\beta=\tfrac34$ and use that the conditions on $s$ are then weaker.
2. Write $\beta=\tfrac12+9\delta$ with $\delta=(\beta-\tfrac12)/9>0$.
3. Argue by contradiction: suppose every prime $d$ in the class $a$ has some $\xi$ and some $s$ with a zero of $\mathrm{entireL}(\mathrm{quadTwist}\ \xi\ d)$ in the region.
4. Since `quadTwist ξ d` is nonprincipal (`quadTwist_ne_one`, using $d\ne2$ and coprimality), `entireL` is its $L$-function there. So every such prime is bad: `IsBadPrime a (1/2+9δ) H d`.
5. Let $f(n)=1$ if $n$ is prime and $(n:\mathbb Z/N)=a$, and $0$ otherwise. Then $\sum_{n\le X}\|f(n)\|=O(X^{1-\delta/2})$ by D32, applied with the class hypothesis, by comparing the counted primes with bad primes.
6. Hence $L$-series summability: $f$ is $L$-series summable at $1-\delta/4$ (`LSeriesSummable_of_sum_norm_bigO`). So $\mathrm{logMul}\,f$ is summable at $1$ (`LSeriesSummable_logMul_of_lt_re`).
7. For primes $n$, $\log n\ge1$ and the von Mangoldt value is $\log n$. So $\|(\text{indicator of primes in the class }a)(n)/n\|\le\|\mathrm{term}(\mathrm{logMul}\,f)\ 1\ n\|$. This makes $\sum_{p\equiv a}1/p$ summable.
8. This contradicts `not_summable_residueClass_prime_div` for the unit $a$.
