---
module: "src/Lib/Analytic/PrimeNumberTheorem/Tauberian.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a2c9e39a6fe3e2bba5c17fc4ba39bdd2952f700e2e0bf8e33d26646669d2fd03", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 12, "undecided": 8, "verified": 4, "wrong": 0}
---

# Setting

- Everything lies in the namespace `New`. The opened namespaces are `Complex`, `Filter`, `MeasureTheory`, `Metric`, `Set`, `Topology`, and the scoped notations of `Nat` and `Real` are open.
- So $k!$ is the factorial, $\mathrm{rexp}=\exp$ on $\mathbb R$, $\mathrm{cexp}=\exp$ on $\mathbb C$, $\sqrt{\cdot}$ is the real square root, and $\mathcal N$-filters are written as usual.
- Real numbers are coerced into $\mathbb C$ wherever needed. No declaration is marked noncomputable; all of them are lemmas or theorems.
- All types involved are $\mathbb R$, $\mathbb C$ and $\mathbb N$, so no universe issues arise.
- After D3 the module declares the implicit variables $R:\mathbb R\to\mathbb R$, $F,\Phi:\mathbb C\to\mathbb C$ and $C,L\in\mathbb R$. D1–D3 do not use them as ambient variables; their own binders are listed below. From D4 on, each statement includes only those of these variables that it mentions, and they are implicit.
- Throughout, $\int_{\mathrm{Ioi}\,0}$ means the integral over $(0,\infty)$ with respect to Lebesgue measure.

---

## D1. `New.iteratedDeriv_transform`

**Implicit parameters:** $R:\mathbb R\to\mathbb R$, $C\in\mathbb R$, $\Phi:\mathbb C\to\mathbb C$.

**Hypotheses, in order:**
- `hR`: $R$ is measurable.
- `R_le`: for all real $v\ge 0$, $|R(v)|\le C e^{v}$.
- `Φ_eq`: for all $s\in\mathbb C$ with $\operatorname{re}s>2$, $\Phi(s)=\int_{(0,\infty)}R(v)\,e^{(1-s)v}\,dv$.
- Explicit arguments: $k\in\mathbb N$, $s\in\mathbb C$, and `hs`: $2<\operatorname{re}s$.

**Conclusion:** both of the following hold.
1. The function $v\mapsto(-v)^kR(v)e^{(1-s)v}$ is integrable on $(0,\infty)$.
2. $\displaystyle \Phi^{(k)}(s)=\int_{(0,\infty)}(-v)^kR(v)e^{(1-s)v}\,dv$, where $\Phi^{(k)}$ is `iteratedDeriv k Φ`.

**Proof.** Induction on $k$, with $s$ generalized.

*Case $k=0$.* Integrability is `New.integrableOn_laplace_of_abs_le`, applied with `hR`, `R_le` and `hs`. The integral formula is `Φ_eq`.

*Step $k\to k+1$.*
1. Choose $\varepsilon>0$ with $2\varepsilon<\operatorname{re}s-2$.
2. Put $G(z,v)=(-v)^kR(v)e^{(1-z)v}$.
3. **Domination.** For $v>0$ and $\operatorname{re}z>2\varepsilon+2$, we have $\|-vG(z,v)\|\le\|G(\varepsilon+2,v)\|/\varepsilon$. The proof has three parts.
   - First, $v\varepsilon\,e^{(1-\operatorname{re}z)v}\le e^{(1-(\varepsilon+2))v}$. This uses $v\varepsilon<v\varepsilon+1\le e^{v\varepsilon}$ and the inequality $\varepsilon+1-\operatorname{re}z\le-1-\varepsilon$.
   - Second, $\|G(w,v)\|=v^k|R(v)|e^{(1-\operatorname{re}w)v}$.
   - Third, the two are combined.
4. **Derivative.** For each $v$, $z\mapsto G(z,v)$ has complex derivative $-v\,G(z,v)$ at every $z$.
5. **Measurability.** By the induction hypothesis, $G(z,\cdot)$ is a.e.-strongly measurable on $(0,\infty)$ for all $z$ in the neighbourhood $\{\operatorname{re}z>2\}$ of $s$.
6. **Integrable bound.** $v\mapsto\|G(\varepsilon+2,v)\|/\varepsilon$ is integrable on $(0,\infty)$, again by the induction hypothesis at $\varepsilon+2$.
7. **Differentiation under the integral.** Apply `hasDerivAt_integral_of_dominated_loc_of_deriv_le` on the neighbourhood $\{\operatorname{re}z>2\varepsilon+2\}$ of $s$. It yields two facts:
   - $v\mapsto-vG(s,v)$ is integrable on $(0,\infty)$;
   - $z\mapsto\int_{(0,\infty)}G(z,v)\,dv$ has derivative $\int_{(0,\infty)}-vG(s,v)\,dv$ at $s$.
8. **Identification.** By the induction hypothesis, $\Phi^{(k)}$ agrees with $z\mapsto\int G(z,v)\,dv$ on the neighbourhood $\{\operatorname{re}z>2\}$ of $s$. Hence $\Phi^{(k+1)}(s)=\frac{d}{dz}\Phi^{(k)}(z)|_{z=s}=\int-vG(s,v)\,dv$.
9. Finally $(-v)^{k+1}R(v)e^{(1-s)v}=-vG(s,v)$, which gives both claims.

---

## D2. `New.integrableOn_and_integral_pow_mul_exp_neg_mul`

**Parameters:** $H\in\mathbb R$ (implicit) with `hH`: $0<H$; $j\in\mathbb N$ (explicit).

**Conclusion:** $v\mapsto v^je^{-Hv}$ is integrable on $(0,\infty)$, and
$$\int_{(0,\infty)}v^je^{-Hv}\,dv=\frac{j!}{H^{j+1}}.$$

**Proof.**
1. The integral formula is `New.laplace_pow` with $s=H$ (real part $>0$), transported from $\mathbb C$ to $\mathbb R$ by casting.
2. The right-hand side $j!/H^{j+1}$ is positive, so the integral is nonzero.
3. A function with nonzero integral is integrable (`MeasureTheory.Integrable.of_integral_ne_zero`), giving integrability.

---

## D3. `New.integrableOn_and_integral_gamma_mul_quadratic`

**Parameters:** $H\in\mathbb R$ (implicit) with `hH`: $0<H$; $k\in\mathbb N$ and $a,b\in\mathbb R$ (explicit).

**Conclusion:** $v\mapsto v^ke^{-Hv}\bigl(a+b(v-\tfrac{k+1}{H})^2\bigr)$ is integrable on $(0,\infty)$, and
$$\int_{(0,\infty)}v^ke^{-Hv}\Bigl(a+b\bigl(v-\tfrac{k+1}{H}\bigr)^2\Bigr)dv=\frac{k!}{H^{k+1}}\Bigl(a+b\,\frac{k+1}{H^2}\Bigr).$$

**Proof.**
1. Write $f_j(v)=v^je^{-Hv}$. By D2, each $f_j$ is integrable with $\int f_j=j!/H^{j+1}$.
2. Put $m=(k+1)/H$. The integrand equals $(a+bm^2)f_k-2bm\,f_{k+1}+b\,f_{k+2}$, which is a ring identity.
3. Integrability follows from integrability of each $f_j$ and closure under constant multiples, sums and differences.
4. The integral splits by linearity into $(a+bm^2)\frac{k!}{H^{k+1}}-2bm\frac{(k+1)!}{H^{k+2}}+b\frac{(k+2)!}{H^{k+3}}$.
5. Using `Nat.factorial_succ`, casting, and field simplification, this equals the stated value.

---

## D4. `New.norm_taylorCoeff_transform_sub_le`

**Implicit parameters:** $R,\Phi,C$ (ambient variables); $H,a,b,c\in\mathbb R$.

**Hypotheses, in order:**
- `hR`: $R$ is measurable.
- `R_le`: $\forall v\ge0$, $|R(v)|\le Ce^v$.
- `Φ_eq`: $\forall s$ with $\operatorname{re}s>2$, $\Phi(s)=\int_{(0,\infty)}R(v)e^{(1-s)v}dv$.
- `hH`: $1<H$.
- $k\in\mathbb N$ (explicit).
- `h_near`: $\forall v>0$, $|R(v)-c|\le a+b\,(v-\frac{k+1}{H})^2$.

**Conclusion:**
$$\Bigl\|\frac{(-H)^kH}{k!}\,\Phi^{(k)}(1+H)-c\Bigr\|\le a+b\,\frac{k+1}{H^2}.$$

**Proof.**
1. Take $H>0$. Take the facts of D2 (with $j=k$) and D3 (with $a,b$), and the fact $\operatorname{re}(1+H)>2$.
2. Apply D1 at $s=1+H$. It gives integrability of $(-v)^kR(v)e^{-Hv}$ and a formula for $\Phi^{(k)}(1+H)$. Since $(1-(1+H))v=-Hv$, we have $(-v)^kR(v)e^{-Hv}=(-1)^k\cdot(v^ke^{-Hv}R(v))$, where the second factor is real. So $v\mapsto v^ke^{-Hv}R(v)$ is integrable, and $\Phi^{(k)}(1+H)=(-1)^k\int v^ke^{-Hv}R(v)\,dv$ (the real integral, cast to $\mathbb C$).
3. By D2, $\int v^ke^{-Hv}(R(v)-c)\,dv=\int v^ke^{-Hv}R(v)\,dv-\frac{k!}{H^{k+1}}c$.
4. Since $(-H)^k(-1)^k=H^k$ and $\frac{H^{k+1}}{k!}\cdot\frac{k!}{H^{k+1}}c=c$, the quantity inside the norm equals the real number $\frac{H^{k+1}}{k!}\int v^ke^{-Hv}(R(v)-c)\,dv$.
5. Estimate its absolute value. First, $|\int v^ke^{-Hv}(R-c)|\le\int v^ke^{-Hv}(a+b(v-\frac{k+1}H)^2)$. This uses `norm_integral_le_of_norm_le`, with the integrable majorant from D3 and `h_near` pointwise on $(0,\infty)$. Second, D3 evaluates that integral. Third, the factor $\frac{H^{k+1}}{k!}$ cancels the factor $\frac{k!}{H^{k+1}}$, leaving $a+b\frac{k+1}{H^2}$.

---

## D5. `New.norm_iteratedDeriv_dslope_le`

**Implicit parameters:** $F$ (ambient); $H,\eta,M\in\mathbb R$.

**Hypotheses, in order:**
- `hH`: $0\le H$.
- `hη`: $0<\eta$.
- `hF`: for every $s$ in the closed ball $\bar B(1+H,\,H+\eta)\subset\mathbb C$, $F$ is complex differentiable at $s$ and $\|F(s)\|\le M$.
- $k\in\mathbb N$ (explicit).

**Conclusion:** with $\operatorname{dslope}F\,1$ the slope function (value $F'(1)$ at $1$, and $(F(s)-F(1))/(s-1)$ elsewhere),
$$\bigl\|(\operatorname{dslope}F\,1)^{(k)}(1+H)\bigr\|\le\frac{k!\,(2M/\eta)}{(H+\eta)^k}.$$

**Proof.**
1. The point $1$ lies in the open ball $B(1+H,H+\eta)$, because $|1-(1+H)|=H<H+\eta$. Hence the closed ball is a neighbourhood of $1$.
2. By `differentiableOn_dslope`, $\operatorname{dslope}F\,1$ is differentiable on the closed ball, since $F$ is differentiable at each of its points.
3. Apply the Cauchy estimate `norm_iteratedDeriv_le_of_forall_mem_sphere_norm_le` with radius $H+\eta>0$. It suffices to bound $\|\operatorname{dslope}F\,1(s)\|\le 2M/\eta$ for $s$ on the sphere.
4. For such $s$, the triangle inequality and $\operatorname{dist}(1,1+H)=H$ give $\|s-1\|\ge\eta$.
5. Then $\eta\|\operatorname{dslope}F\,1(s)\|\le\|(s-1)\operatorname{dslope}F\,1(s)\|=\|F(s)-F(1)\|\le\|F(s)\|+\|F(1)\|\le 2M$. Here $1$ lies in the ball, and both $s$ and $1$ lie in the closed ball, so `hF` bounds both norms by $M$.

---

## D6. `New.norm_taylorCoeff_dslope_le`

**Implicit parameters:** $F$ (ambient); $H,\eta,M\in\mathbb R$.

**Hypotheses, in order:**
- `hη`: $0<\eta$.
- `hηH`: $\eta\le H$.
- `hF`: as in D5.
- $k\in\mathbb N$ (explicit).

**Conclusion:**
$$\Bigl\|\frac{(-H)^kH}{k!}(\operatorname{dslope}F\,1)^{(k)}(1+H)\Bigr\|\le\frac{4MH}{\eta}\exp\bigl(-(k+1)\tfrac{\eta}{2H}\bigr).$$

**Proof.**
1. We have $H>0$ and $M\ge0$ ($M\ge\|F(1+H)\|$, as $1+H$ is the centre of the ball).
2. **Ratio bound.** $\frac{H}{H+\eta}=1-\frac{\eta}{H+\eta}\le1-\frac{\eta}{2H}\le e^{-\eta/(2H)}$. The first inequality uses $H+\eta\le2H$. The second is `Real.one_sub_le_exp_neg`.
3. **Chain of estimates.**
   - The norm equals $\frac{H^kH}{k!}\|(\operatorname{dslope}F\,1)^{(k)}(1+H)\|$.
   - By D5 this is at most $\frac{H^{k+1}}{k!}\cdot\frac{k!\,2M/\eta}{(H+\eta)^k}=\frac{2M}{\eta}(H+\eta)\bigl(\frac H{H+\eta}\bigr)^{k+1}$.
   - By the ratio bound and $H+\eta\le2H$, this is at most $\frac{2M}\eta(2H)\,e^{-(\eta/(2H))(k+1)}$.
   - Rewriting $(e^{-x})^{k+1}=e^{-(k+1)x}$ gives the stated right-hand side.

---

## D7. `New.abs_sub_le_of_unit_steps`

**Implicit parameters:** $R$, $L$ (ambient); $u,v\in\mathbb R$.

**Hypotheses, in order:**
- `h_step_le`: $\forall u,v\in\mathbb R$ with $0\le u\le v\le u+1$, $|R(v)-R(u)|\le L(v-u)$.
- `hu`: $0\le u$.
- `hv`: $0\le v$.

**Conclusion:** $|R(v)-R(u)|\le L\,|v-u|$.

**Proof.**
1. By symmetry (`abs_sub_comm`), assume $u\le v$.
2. Choose $n\in\mathbb N$ with $v-u<n$. Then $n>0$. Put $t=(v-u)/n$, so $0\le t\le1$.
3. Each consecutive step $|R(u+it)-R(u+(i+1)t)|\le Lt$, by `h_step_le` applied to $u+it\ge0$ and $u+it+t$.
4. Then $|R(v)-R(u)|=\operatorname{dist}(R(u+0\cdot t),R(u+nt))$. By `dist_le_range_sum_of_dist_le`, this is at most $\sum_{i<n}Lt=nLt=L(v-u)=L|v-u|$.

---

## D8. `New.norm_taylorCoeff_transform_sub_le_of_lipschitz`

**Implicit parameters:** $R,\Phi,L$ (ambient); $u,\delta,H\in\mathbb R$; $k\in\mathbb N$.

**Hypotheses, in order:**
- `hR`: $R$ is measurable.
- `h_lip`: $\forall x\ge0,\ \forall y\ge0$, $|R(y)-R(x)|\le L|y-x|$.
- `Φ_eq`: as in D4.
- `hu`: $0<u$.
- `hδ`: $0<\delta$.
- `H_eq`: $H=(k+1)/u$.
- `hH`: $1<H$.

**Conclusion:**
$$\Bigl\|\frac{(-H)^kH}{k!}\Phi^{(k)}(1+H)-R(u)\Bigr\|\le L\Bigl(\delta+\frac{u^2}{(k+1)\,\delta}\Bigr),$$
where the last term is read as $u^2/(k+1)/\delta$.

**Proof.**
1. $L\ge0$, since $0\le|R(1)-R(0)|\le L$.
2. **Growth bound.** For $v\ge0$, $|R(v)|\le(|R(0)|+L)e^v$. This follows from $|R(v)-R(0)|\le Lv$, from $|R(v)|\le|R(0)|+|R(v)-R(0)|$, and from $v+1\le e^v$.
3. **Quadratic bound.** For $v>0$, $|R(v)-R(u)|\le L\delta+\frac L\delta(v-u)^2$.
   - First, $|x|\le\delta+x^2/\delta$ (AM–GM, from $(|x|-\delta)^2\ge0$).
   - Second, $(k+1)/H=u$ by `H_eq`.
   - Combine with `h_lip` at $(u,v)$.
4. Apply D4 with $C=|R(0)|+L$, $a=L\delta$, $b=L/\delta$, $c=R(u)$. It gives the bound $L\delta+\frac L\delta\cdot\frac{k+1}{H^2}$.
5. Substituting $H=(k+1)/u$ gives $\frac{k+1}{H^2}=\frac{u^2}{k+1}$, so the bound equals the stated one.

---

## D9. `New.eventually_log_pow_le_and_pow_le_exp_sqrt`

**Parameters (all explicit):** $c\in\mathbb R$, $A,j\in\mathbb N$.

**Conclusion:** for all sufficiently large real $u$ (filter `atTop`), both
$$(c\log u)^{2A}\le u\qquad\text{and}\qquad u^{j}\le\exp(\sqrt u/2).$$

**Proof.**
1. From `Real.isLittleO_pow_log_id_atTop` (that $(\log u)^n=o(u)$) multiplied by the constant $c^{2A}$, we get $(c\log u)^{2A}=o(u)$. Hence eventually $(c\log u)^{2A}\le u$.
2. From `isLittleO_pow_exp_pos_mul_atTop`, eventually $|t^{2j}|\le|e^{t/2}|$.
3. Compose with $t=\sqrt u$, using `Real.tendsto_sqrt_atTop`. Since $(\sqrt u)^{2j}=u^j$ for $u\ge0$, this gives $u^j\le e^{\sqrt u/2}$.
4. Intersect the three eventualities (including $u\ge0$).

---

## D10. `New.one_sub_le_re_and_norm_le_of_mem_closedBall`

**Implicit parameters:** $H,\eta\in\mathbb R$; $s\in\mathbb C$.

**Hypotheses, in order:**
- `hH`: $0\le H$.
- `hs`: $s\in\bar B(1+H,\,H+\eta)$.

**Conclusion:** $1-\eta\le\operatorname{re}s$ and $\|s\|\le2H+\eta+1$.

**Proof.**
1. Membership means $\|s-(1+H)\|\le H+\eta$. Since $|\operatorname{re}z|\le\|z\|$, we get $|\operatorname{re}s-(1+H)|\le H+\eta$, which yields $\operatorname{re}s\ge1-\eta$.
2. $\|1+H\|=1+H$, because $1+H\ge0$ (using $H\ge0$).
3. The triangle inequality gives $\|s\|\le\|s-(1+H)\|+\|1+H\|\le(H+\eta)+(1+H)=2H+\eta+1$.

---

## D11. `New.norm_taylorCoeff_dslope_le_inv_pow`

**Implicit parameters:** $F$ (ambient); $u,l,H\in\mathbb R$; $A,B,k\in\mathbb N$.

**Hypotheses, in order:**
- `hu`: $0<u$.
- `hl`: $1\le l$.
- `H_eq`: $H=(k+1)/u$.
- `hH`: $1<H$.
- `hH_le`: $4H\le u\cdot u^{2B+4}$.
- `h_pow`: $l^{2A}\le u$.
- `h_exp`: $u^{3B+7}\le\exp(\sqrt u/2)$.
- `hF`: for all $s\in\bar B(1+H,\,H+1/l^A)$, $F$ is differentiable at $s$ and $\|F(s)\|\le l^A$.

**Conclusion:**
$$\Bigl\|\frac{(-H)^kH}{k!}(\operatorname{dslope}F\,1)^{(k)}(1+H)\Bigr\|\le\frac1{u^{B+1}}.$$

**Proof.**
1. $\eta:=1/l^A\le1<H$, since $l^A\ge1$. So $\eta\le H$.
2. $l^A\le\sqrt u$, because $(l^A)^2=l^{2A}\le u$.
3. **Gain.** $\sqrt u/2=\frac{u}{\sqrt u}/2\le\frac{u}{l^A}/2=(k+1)\cdot\frac{1/l^A}{2H}$. The last equality is by $H=(k+1)/u$.
4. Apply D6 with $\eta=1/l^A$, $M=l^A$. The norm is at most $\frac{4l^AH}{1/l^A}\exp\bigl(-(k+1)\frac{1/l^A}{2H}\bigr)=\frac{l^{2A}\,4H}{\exp((k+1)(1/l^A)/(2H))}$.
5. Bound the numerator by $u\cdot(u\cdot u^{2B+4})$, using `h_pow` and `hH_le`. Bound the denominator from below by $u^{3B+7}$, using the gain inequality and `h_exp`. The result is $\frac{u\cdot u\cdot u^{2B+4}}{u^{3B+7}}=\frac1{u^{B+1}}$.

---

## D12. `New.eventually_abs_le_inv_pow_of_transform`

**Implicit parameters:** $R,F,L$ (ambient); $A\in\mathbb N$.

**Hypotheses, in order:**
- `hR`: $R$ is measurable.
- `h_lip`: $\forall u,v$ with $0\le u\le v\le u+1$, $|R(v)-R(u)|\le L(v-u)$.
- `h_transform`: $\forall s$ with $\operatorname{re}s>2$, $\frac{F(s)-F(1)}{s-1}=\int_{(0,\infty)}R(v)e^{(1-s)v}dv$.
- `hF`: for all sufficiently large real $l$: for every $s\in\mathbb C$ with $1-1/l^A\le\operatorname{re}s$ and $\|s\|\le e^l$, $F$ is differentiable at $s$ and $\|F(s)\|\le l^A$.
- $B\in\mathbb N$ (explicit).

**Conclusion:** for all sufficiently large real $u$, $|R(u)|\le 1/u^B$.

**Proof.**
1. $L\ge0$, since $0\le|R(1)-R(0)|\le L$.
2. **Slope identity.** `Φ_eq` holds for $\Phi=\operatorname{dslope}F\,1$. For $\operatorname{re}s>2$ we have $s\ne1$, so $\operatorname{dslope}F\,1(s)=(F(s)-F(1))/(s-1)$, which equals the integral by `h_transform`.
3. Let $l(u)=(2B+5)\log u$, which tends to $\infty$. For all large $u$ the following hold simultaneously:
   - `hF` at $l(u)$;
   - $l(u)\ge1$;
   - $u\ge2L+8$;
   - the conclusion of D9 with $c=2B+5$, $A$ and $j=3B+7$, giving $l^{2A}\le u$ and $u^{3B+7}\le e^{\sqrt u/2}$.
4. Fix such $u$ and write $l=l(u)$. Then $u\ge8>1$.
5. Set $k=\lfloor u^{2B+4}\rfloor$. Then $u^{2B+4}\le k+1$ and $k\le u^{2B+4}$.
6. Set $H=(k+1)/u$.
   - $H>1$, since $k+1\ge u^{2B+4}>u$.
   - $H\le2u^{2B+4}$.
7. Set $\eta=1/l^A\le1$ and $\mathrm{coeff}=\frac{(-H)^kH}{k!}(\operatorname{dslope}F\,1)^{(k)}(1+H)$.
8. **Closeness.** $\|\mathrm{coeff}-R(u)\|\le2L/u^{B+1}$.
   - D8 is applied to $\Phi=\operatorname{dslope}F\,1$. Its Lipschitz hypothesis is supplied by D7 from `h_lip`, and its measurability and transform hypotheses are as above. The parameters are $\delta=1/u^{B+1}$, $H=(k+1)/u$, $u>0$.
   - It gives $\|\mathrm{coeff}-R(u)\|\le L\bigl(\frac1{u^{B+1}}+\frac{u^2}{k+1}\cdot u^{B+1}\bigr)$.
   - Using $k+1\ge u^{2B+4}$, this is at most $L\bigl(\frac1{u^{B+1}}+\frac{u^2}{u^{2B+4}}u^{B+1}\bigr)=2L/u^{B+1}$.
9. **Region.** For every $s$ in $\bar B(1+H,H+\eta)$, $F$ is differentiable at $s$ and $\|F(s)\|\le l^A$.
   - D10 gives $1-\eta\le\operatorname{re}s$ and $\|s\|\le2H+\eta+1$.
   - It remains to show $2H+\eta+1\le e^l$. We have $e^l=u^{2B+5}=u\cdot u^{2B+4}$, which uses `Real.exp_nat_mul` and `Real.exp_log`.
   - Also $2H+\eta+1\le4u^{2B+4}+2\le8u^{2B+4}\le u\cdot u^{2B+4}$, since $u\ge8$.
   - The `hF` region condition therefore applies.
10. **Smallness.** Apply D11 with $H=(k+1)/u$, $l$, $A$, $B$, $k$.
    - `hH_le` is $4H\le8u^{2B+4}\le u\cdot u^{2B+4}$.
    - `h_pow` and `h_exp` come from D9.
    - `hF` is the region fact of step 9.
    - D11 gives $\|\mathrm{coeff}\|\le1/u^{B+1}$.
11. **Conclusion.** $|R(u)|=\|\mathrm{coeff}-(\mathrm{coeff}-R(u))\|\le\|\mathrm{coeff}\|+\|\mathrm{coeff}-R(u)\|\le\frac{1+2L}{u^{B+1}}=\frac{(1+2L)/u}{u^B}\le\frac1{u^B}$. The last step uses $1+2L\le u$, from $u\ge 2L+8$.
