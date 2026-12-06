---
module: "src/Lib/Analytic/DirichletTheta.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bf3bc4782d8ab1d4bad7b0ecf751d011d7f03ff51f8584eb9b131375e8b1702f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 34, "undecided": 19, "verified": 15, "wrong": 0}
---

# Account of the module `New`

## Setting

- The whole module is a `noncomputable section`, inside `namespace New`.
- The namespaces opened are `Complex`, `MeasureTheory`, `Set`, `Real`, `ZMod`, `HurwitzZeta`, `Filter`, `ArithmeticFunction` and `Moebius`.
- Notation in force:
  - `√` is `Real.sqrt`.
  - `rexp` is the real exponential and `cexp` the complex one.
  - `μ` is the Möbius function, cast from ℤ to ℂ when needed.
  - `𝓕⁻` is the inverse discrete Fourier transform on functions `ZMod q → ℂ`, with respect to `ZMod.stdAddChar`. It unfolds as $\mathcal F^{-1}\Phi(k)=q^{-1}\sum_{a\in \mathbb Z/q}\psi(ak)\,\Phi(a)$, where $\psi$ is the standard additive character.
  - `Gammaℝ` is the function $\Gamma_{\mathbb R}(s)=\pi^{-s/2}\Gamma(s/2)$.
  - `mellin f s` is $\int_{0}^\infty t^{s-1}\cdot f(t)\,dt$ with complex power.
  - `MellinConvergent f s` says $t\mapsto t^{s-1}\cdot f(t)$ is integrable on $(0,\infty)$.
  - `HasMellin f s F` means `MellinConvergent f s` and `mellin f s = F`.
- Section variables:
  - $j:\mathrm{Fin}\,2$, $c:\mathbb N\to\mathbb C$, $q:\mathbb N$, $t:\mathbb R$, $s:\mathbb C$, all implicit.
  - An instance `[NeZero q]`, i.e. $q\ne0$.
  - $\chi$, a Dirichlet character of level $q$ over ℂ, implicit.
  - A variable is only in force for a declaration that mentions it. In D21 the character $\chi$ is bound explicitly, shadowing the section variable.
  - D22 omits the `NeZero q` hypothesis.
- All types are ordinary (ℕ, ℕ+, ℤ, ℝ, ℂ, `ZMod q`, `Fin 2`). No universe-polymorphic type appears.
- In sums like $c_n$ with $n:\mathbb N^+$, the index is coerced to ℕ. For `Φ : ZMod q → ℂ`, the expression $\Phi(n)$ means $\Phi$ applied to the image of $n$ in `ZMod q`. A real monomial value is coerced to ℂ where needed.

---

## D1. `New.gaussianMonomial` (def)

Parameters: $j:\mathrm{Fin}\,2$ and $z:\mathbb R$, both explicit. The value is real:
$$\mathrm{gaussianMonomial}\ j\ z = z^{\,j.\mathrm{val}}\,e^{-\pi z^2}.$$
So it is $e^{-\pi z^2}$ for $j=0$ and $z e^{-\pi z^2}$ for $j=1$.

## D2. `New.gaussianTheta` (def)

Parameters: $j:\mathrm{Fin}\,2$, $c:\mathbb N\to\mathbb C$, $u:\mathbb R$, all explicit. The value is complex:
$$\mathrm{gaussianTheta}\ j\ c\ u=\sum'_{n\in\mathbb N^+} c(n)\cdot \mathrm{gaussianMonomial}\ j\ (n u).$$
This is the unconditional `tsum`, which is 0 if the series is not summable.

## D3. `New.thetaSeries` (def)

Parameters: $j$, $c$, $u$, all explicit. It is the complex number
$$\mathrm{thetaSeries}\ j\ c\ u=\sqrt{u}\cdot \mathrm{gaussianTheta}\ j\ c\ u,$$
with $\sqrt u$ cast to ℂ.

## D4. `New.gaussianMellin` (def)

Parameter: $j:\mathrm{Fin}\,2$, explicit. It is a function ℂ → ℂ, namely the Mellin transform of $t\mapsto(\mathrm{gaussianMonomial}\ j\ t:\mathbb C)$:
$$\mathrm{gaussianMellin}\ j=\mathrm{mellin}\bigl(t\mapsto \mathrm{gaussianMonomial}\ j\ t\bigr).$$

## D5. `New.measurable_gaussianTheta` (theorem)

Statement: for implicit $j$ and $c$, the function $\mathrm{gaussianTheta}\ j\ c:\mathbb R\to\mathbb C$ is measurable.

Proof: unfold the definitions and let the automatic measurability tactic show that a countable sum of measurable functions is measurable.

## D6. `New.measurable_thetaSeries` (theorem)

Statement: $\mathrm{thetaSeries}\ j\ c$ is measurable.

Proof: it is the product of $u\mapsto(\sqrt u:\mathbb C)$ and `gaussianTheta j c`. The first is measurable because $\sqrt{\cdot}$ is continuous and the real-to-complex cast is measurable. The second is measurable by D5.

## D7. `New.mellinConvergent_and_differentiableAt` (theorem)

Hypotheses, in order: $D:\mathbb R$ and $f:\mathbb R\to\mathbb C$ implicit; `h_bound`: for all real $t>0$, $\|f(t)\|\le D e^{-t}$; `h_meas`: $f$ is measurable; `hs`: $0<\mathrm{Re}\,s$.

Conclusion: `MellinConvergent f s` and $\mathrm{mellin} f$ is complex differentiable at $s$.

Proof:
1. Since $e^{-t}\le1$ for $t>0$, $f$ is bounded by $|D|$ on $(0,\infty)$, hence near every point of $(0,\infty)$.
2. $f=O(e^{-t})$ at $+\infty$ follows from `h_bound`.
3. $f=O(t^{0})$ as $t\to0^+$ follows from the boundedness.
4. Boundedness plus measurability gives local integrability of $f$ on $(0,\infty)$.
5. Apply Mathlib's `mellinConvergent_of_isBigO_rpow_exp` and `mellin_differentiableAt_of_isBigO_rpow_exp` with exponent parameter $1$.

## D8. `New.mellin_differentiableOn_and_bounded` (theorem)

Hypotheses: $D$ and $f$ as in D7, `h_bound` and `h_meas` as in D7, with no hypothesis on $s$.

Conclusion, a conjunction:
- $\mathrm{mellin} f$ is differentiable on $\{z:0<\mathrm{Re}\,z\}$.
- There is $G:\mathbb R$ with $\|\mathrm{mellin} f(z)\|\le G$ for all $z$ with $\mathrm{Re}\,z\in[1/2,2]$.

Proof:
1. By D7, `MellinConvergent` holds at $s=1/2$ and at $s=2$.
2. For $0<t$ and $\mathrm{Re}\,z\in[1/2,2]$, one has $t^{\mathrm{Re} z-1}\le t^{-1/2}+t^{1}$. For $t\le1$ use that the exponent is $\ge -1/2$. For $t\ge1$ use that it is $\le1$.
3. Multiplying by $\|f(t)\|$ gives $\|t^{z-1}\cdot f(t)\|\le\|t^{-1/2}\cdot f(t)\|+\|t^{1}\cdot f(t)\|$.
4. Both right-hand terms are integrable on $(0,\infty)$. Hence $\|\mathrm{mellin} f(z)\|$ is at most the integral of the sum, which serves as $G$.
5. Differentiability at each point with $\mathrm{Re}>0$ comes from D7, giving differentiability within the set.

## D9. `New.norm_gaussianMonomial_le` (theorem)

Hypothesis: $0\le t$ (implicit $j$, $t$). Conclusion: $\|\mathrm{gaussianMonomial}\ j\ t\|\le 3\,(e^{-t})^2$.

Proof:
1. $t^{j.\mathrm{val}}\le t+1\le e^{t}$, by checking the two cases of $j$ and using $1+t\le e^t$.
2. Since $\pi>3$, $t-\pi t^2\le 1-2t$, a polynomial inequality proved with squares.
3. So $\|\cdot\|=t^{j}e^{-\pi t^2}\le e^{t}e^{-\pi t^2}\le e^{1-2t}=e\,(e^{-t})^2<3(e^{-t})^2$, using $e<3$.

## D10. `New.summable_and_norm_gaussianTheta_le` (theorem)

Hypotheses: `hc`: $\forall n:\mathbb N$, $\|c(n)\|\le1$; `ht`: $0<t$.

Conclusion, a conjunction:
- $n\mapsto c(n)\,\mathrm{gaussianMonomial}\ j\ (nt)$ is summable over $\mathbb N^+$.
- $\|\mathrm{gaussianTheta}\ j\ c\ t\|\le 3e^{-t}/t$.

Proof:
1. Put $r=(e^{-t})^2$, so $|r|<1$.
2. $\sum_{n\ge1}3r^n=3(1-r)^{-1}-3$, from the geometric series.
3. By D9 and $\|c(n)\|\le1$, each term is bounded in norm by $3r^n$. This gives summability and $\|\text{tsum}\|\le 3(1-r)^{-1}-3=3r/(1-r)$.
4. Using $1+t\le e^t$ and $e^{-t}\le1$, one gets $t e^{-t}\le 1-r$.
5. Hence $3r/(1-r)\le 3r/(te^{-t})=3e^{-t}/t$.

## D11. `New.norm_thetaSeries` (theorem)

For $u:\mathbb R$ explicit: $\|\mathrm{thetaSeries}\ j\ c\ u\|=\sqrt u\,\|\mathrm{gaussianTheta}\ j\ c\ u\|$.

Proof: unfold, take the norm of the product, and use that $\sqrt u\ge0$.

## D12. `New.norm_thetaSeries_le` (theorem)

Hypotheses: `hc`: all $\|c(n)\|\le1$; `ht`: $0<t$. Conclusion: $\|\mathrm{thetaSeries}\ j\ c\ t\|\le 3e^{-t}/\sqrt t$.

Proof: by D11 and D10 the norm is at most $\sqrt t\cdot 3e^{-t}/t$, and $\sqrt t/t=1/\sqrt t$.

## D13. `New.integrableOn_norm_thetaSeries_div` (theorem)

Hypotheses: `hc`: all $\|c(n)\|\le1$; $r:\mathbb R$ implicit with `hr`: $0<r$.

Conclusion: $u\mapsto\|\mathrm{thetaSeries}\ j\ c\ u\|/u$ is integrable on $(r,\infty)$.

Proof:
1. The majorant $u\mapsto 3e^{-u}/\sqrt r/r$ is integrable on $(r,\infty)$.
2. For $u>r$, D12 gives $\|\mathrm{thetaSeries}\ j\ c\ u\|\le 3e^{-u}/\sqrt u$. Since $\sqrt u>\sqrt r$ and $u>r$, the quotient is at most the majorant.
3. The function is measurable by D6.
4. Conclude by domination (`Integrable.mono'`).

## D14. `New.cpow_smul_thetaSeries` (theorem)

Hypotheses: $s:\mathbb C$ explicit; `ht`: $0<t$.

Conclusion: $(t:\mathbb C)^{s-1/2-1}\cdot\mathrm{thetaSeries}\ j\ c\ t=(t:\mathbb C)^{s-1}\cdot\mathrm{gaussianTheta}\ j\ c\ t$.

Proof: $(\sqrt t:\mathbb C)=t^{1/2}$ as a complex power. Unfold `thetaSeries`, combine the exponents with `cpow_add` (using $t\neq0$), and simplify.

## D15. `New.mellin_thetaSeries_sub_half` (theorem)

For $s:\mathbb C$ explicit: $\mathrm{mellin}(\mathrm{thetaSeries}\ j\ c)(s-1/2)=\mathrm{mellin}(\mathrm{gaussianTheta}\ j\ c)(s)$.

Proof: the integrands agree pointwise on $(0,\infty)$ by D14, so the set integrals agree.

## D16. `New.mellin_pow_mul_comp_sq` (theorem)

For $F:\mathbb R\to\mathbb C$, $k:\mathbb N$, $s:\mathbb C$ all explicit:
$$\mathrm{mellin}\bigl(t\mapsto t^{k}F(t^2)\bigr)(s)=\mathrm{mellin}\,F\bigl((s+k)/2\bigr)/2.$$

Proof:
1. First, $\mathrm{mellin}(t\mapsto t^kF(t^2))(s)=\mathrm{mellin}(t\mapsto F(t^2))(s+k)$, by Mathlib's `mellin_cpow_smul`.
2. Then $\mathrm{mellin}(t\mapsto F(t^2))(w)=\mathrm{mellin}\,F(w/2)/2$, by `mellin_comp_rpow` with exponent 2.

## D17. `New.gaussianMellin_eq` (theorem)

Hypothesis: $0<\mathrm{Re}\,s$. Conclusion: $\mathrm{gaussianMellin}\ j\ s=\Gamma_{\mathbb R}(s+j.\mathrm{val})/2$.

Proof:
1. Let $F(u)=e^{-\pi u}$. Then $\mathrm{Re}(s+j)>0$.
2. Mathlib's `hasSum_mellin_pi_mul_sq`, with $a=1$, $r=1$ and a one-term (`Unit`-indexed) sum, gives that $\mathrm{mellin}\,F((s+j)/2)=\Gamma_{\mathbb R}(s+j)$.
3. By D16 with $k=j$, since $\mathrm{gaussianMonomial}\ j\ t=t^jF(t^2)$, $\mathrm{gaussianMellin}\ j\ s=\mathrm{mellin}\,F((s+j)/2)/2$.

## D18. `New.mellin_gaussianTheta` (theorem)

Hypotheses: `hc`: all $\|c(n)\|\le1$; `hs`: $1<\mathrm{Re}\,s$.

Conclusion: $\mathrm{mellin}(\mathrm{gaussianTheta}\ j\ c)(s)=\mathrm{gaussianMellin}\ j\ s\cdot \mathrm{LSeries}\ c\ s$.

Proof:
1. Put $a_n=c(n)n^{j}$ and $F(u)=\sum'_{n\in\mathbb N^+}a_ne^{-\pi n^2u}$. Then $\mathrm{gaussianTheta}\ j\ c=t\mapsto t^jF(t^2)$.
2. For $u>0$ the series defining $F(u)$ is summable. This follows from D10 applied at $\sqrt u$, divided by $\sqrt u^{\,j}$.
3. The coefficient series $\sum\|a_n\|/n^{\mathrm{Re}(s+j)}$ is summable, dominated by $\sum n^{-\mathrm{Re}\, s}$ since $\mathrm{Re}\,s>1$.
4. Mathlib's `hasSum_mellin_pi_mul_sq` gives that $\mathrm{mellin}\,F((s+j)/2)=\sum_n\Gamma_{\mathbb R}(s+j)a_n/n^{s+j}$.
5. Using D17, the $n$-th term divided by 2 equals $\mathrm{gaussianMellin}\ j\ s\cdot\mathrm{LSeries.term}\ c\ s\ n$.
6. By D16, $\mathrm{mellin}(\mathrm{gaussianTheta}\ j\ c)(s)=\mathrm{mellin}\,F((s+j)/2)/2$. This equals $\sum'_n\mathrm{gaussianMellin}\ j\ s\cdot\mathrm{term}$, which equals $\mathrm{gaussianMellin}\ j\ s\cdot\mathrm{LSeries}\ c\ s$, since the $n=0$ term vanishes.

## D19. `New.mellin_thetaSeries` (theorem)

Hypotheses: `hc`: all $\|c(n)\|\le1$; `hs`: $1<\mathrm{Re}\,s$.

Conclusion: $\mathrm{mellin}(\mathrm{thetaSeries}\ j\ c)(s-1/2)=\mathrm{gaussianMellin}\ j\ s\cdot\mathrm{LSeries}\ c\ s$.

Proof: rewrite with D15, then D18.

## D20. `New.norm_mul_moebius_le_one` (theorem)

Hypotheses: `hc`: all $\|c(n)\|\le1$; $n:\mathbb N$ explicit. Conclusion: $\|c(n)\mu(n)\|\le1$.

Proof: $\|c(n)\|\,|\mu(n)|\le1\cdot1$, using $|\mu(n)|\le1$.

## D21. `New.mellin_thetaSeries_moebius` (theorem)

Hypotheses: $\chi$ a Dirichlet character of level $q$ (explicit, with `NeZero q`); `hs`: $1<\mathrm{Re}\,s$.

Conclusion: $\mathrm{mellin}\bigl(\mathrm{thetaSeries}\ j\ (n\mapsto\chi(n)\mu(n))\bigr)(s-1/2)=\mathrm{gaussianMellin}\ j\ s/\chi.\mathrm{LFunction}\ s$.

Proof:
1. $L(\chi,s)\cdot\mathrm{LSeries}(\chi\mu)(s)=1$. This uses `LFunction_eq_LSeries` for $\mathrm{Re}\,s>1$ and `DirichletCharacter.LSeries.mul_mu_eq_one`.
2. Apply D19 to $c=\chi\mu$, whose bound is D20 combined with $\|\chi(n)\|\le1$.
3. Replace the LSeries by the inverse of the L-function and rewrite the product as a quotient.

## D22. `New.two_mul_gaussianTheta` (theorem; `NeZero q` omitted)

Hypotheses, in order:
- $t:\mathbb R$ (explicit).
- $\Phi:\mathbb Z/q\to\mathbb C$ and $S:\mathbb C$ (implicit).
- `h_parity`: for all $x$, $\Phi(-x)=(-1)^{j.\mathrm{val}}\Phi(x)$.
- `h_zero`: $\Phi(0)=0$.
- `h_sum`: the family $n\mapsto\Phi(n)\,\mathrm{gaussianMonomial}\ j\ (nt)$ over $n\in\mathbb Z$ has sum $S$.

Conclusion: $2\cdot\mathrm{gaussianTheta}\ j\ (n\mapsto\Phi(n))\ t=S$.

Proof:
1. The summand is an even function of $n\in\mathbb Z$. This is checked for each $j$ using `h_parity`.
2. For a summable even function on ℤ, the tsum is the value at 0 plus twice the sum over positive integers.
3. The value at 0 vanishes by `h_zero`, and the positive part is `gaussianTheta`.

## D23. `New.poisson_summation_gaussianMonomial` (theorem)

Hypotheses: $a:\mathbb R$ (explicit); `ht`: $0<t$.

Conclusion: there is $S:\mathbb R$ such that
- $\sum_{n\in\mathbb Z}\mathrm{gaussianMonomial}\ j\,((n+a)t)$ has sum $S$, and
- $\sum_{n\in\mathbb Z}e^{2\pi i a n}\,\mathrm{gaussianMonomial}\ j\,(nt^{-1})$ has sum $i^{j.\mathrm{val}}\,t\,S$.

Proof: case split on $j$, using the Hurwitz-zeta kernels.
- $j=0$: take $S=\mathrm{evenKernel}\ a\ (t^2)$. The first sum is `hasSum_int_evenKernel`. The second is `hasSum_int_cosKernel` at $(t^2)^{-1}$, together with the functional equation $\mathrm{cosKernel}\ a\ (t^2)^{-1}=t\cdot\mathrm{evenKernel}\ a\ t^2$.
- $j=1$: take $S=t\cdot\mathrm{oddKernel}\ a\ (t^2)$. The first sum is `hasSum_int_oddKernel` multiplied by $t$. The second comes from `hasSum_int_sinKernel` at $(t^2)^{-1}$ multiplied by $i/t$, using $\frac it\,\mathrm{sinKernel}\ a\ (t^2)^{-1}=i\,t\,(t\cdot\mathrm{oddKernel}\ a\ t^2)$.

In both cases the summands are matched by simplification.

## D24. `New.gaussianMellin_differentiableOn_and_bdd` (theorem)

Statement (implicit $j$): $\mathrm{gaussianMellin}\ j$ is differentiable on $\{z:0<\mathrm{Re}\,z\}$, and there is $G$ with $\|\mathrm{gaussianMellin}\ j\ z\|\le G$ whenever $\mathrm{Re}\,z\in[1/2,2]$.

Proof:
1. For $t>0$, D9 together with $(e^{-t})^2\le e^{-t}$ gives $\|\mathrm{gaussianMonomial}\ j\ t\|\le3e^{-t}$.
2. The monomial is measurable.
3. Apply D8 with $D=3$.

## D25. `New.exists_pos_le_norm_gaussianMellin` (theorem)

Hypotheses: $K:\mathbb C$-set implicit with `hK`: $K$ is compact; `h_re`: $\forall s\in K$, $0<\mathrm{Re}\,s$.

Conclusion: there is $c>0$ with $c\le\|\mathrm{gaussianMellin}\ j\ s\|$ for all $s\in K$.

Proof:
1. By D24, $\mathrm{gaussianMellin}\ j$ is differentiable, hence continuous on $K$. Its norm attains a minimum on the compact set $K$ (`IsCompact.exists_forall_le'`).
2. The value is nonzero at each $s\in K$, because by D17 it equals $\Gamma_{\mathbb R}(s+j)/2$ and $\Gamma_{\mathbb R}$ is nonzero at points of positive real part.

## D26. `New.hasSum_mul_gaussianMonomial_of_classes` (theorem)

Hypotheses: $\Phi:\mathbb Z/q\to\mathbb C$ (explicit); $S:\mathbb Z/q\to\mathbb R$ (implicit); `h_class`: for each $a\in\mathbb Z/q$, $\sum_{m\in\mathbb Z}\mathrm{gaussianMonomial}\ j\,((m+a.\mathrm{val}/q)(qt))$ has sum $S(a)$.

Conclusion: $\sum_{n\in\mathbb Z}\Phi(n)\,\mathrm{gaussianMonomial}\ j\,(nt)$ has sum $\sum_{a\in\mathbb Z/q}\Phi(a)\,S(a)$.

Proof:
1. For each $a$, the function $n\mapsto[n\equiv a]\,\Phi(n)\,\mathrm{gaussianMonomial}\ j\,(nt)$ has sum $\Phi(a)S(a)$.
   - Reparametrize along the injective map $m\mapsto \mathrm{cast}(a)+qm$, which has range $\{n\equiv a \bmod q\}$. The function vanishes off the range.
   - On the range, $\Phi$ equals $\Phi(a)$.
   - The argument identity $(\mathrm{cast}(a)+qm)t=(m+a.\mathrm{val}/q)(qt)$ holds.
2. Sum over the finite set of classes $a$ (`hasSum_sum`) to obtain the total.

## D27. `New.hasSum_invDFT_mul_gaussianMonomial` (theorem)

Hypotheses: $\Phi:\mathbb Z/q\to\mathbb C$ (explicit); $S:\mathbb Z/q\to\mathbb R$ (implicit); `h_dual`: for each $a$, $\sum_{n\in\mathbb Z}e^{2\pi i(a.\mathrm{val}/q)n}\,\mathrm{gaussianMonomial}\ j\,(n(qt)^{-1})$ has sum $i^{j.\mathrm{val}}\,(qt)\,S(a)$.

Conclusion: $\sum_{n\in\mathbb Z}\mathcal F^{-1}\Phi(n)\,\mathrm{gaussianMonomial}\ j\,(n(qt)^{-1})$ has sum $i^{j.\mathrm{val}}\,t\sum_a\Phi(a)S(a)$.

Proof:
1. $\psi(a\cdot n)=e^{2\pi i(a.\mathrm{val}/q)n}$, from the definition of the standard additive character.
2. Multiply each `h_dual a` by $\Phi(a)$ and sum over $a$.
3. Divide by $q$; the total is $\frac1q\sum_a\Phi(a)\,i^j\,qt\,S(a)=i^jt\sum\Phi(a)S(a)$.
4. Unfolding $\mathcal F^{-1}\Phi(n)=q^{-1}\sum_a\psi(an)\Phi(a)$ shows that the summands agree term by term.

## D28. `New.gaussianTheta_poisson_summation` (theorem)

Hypotheses: `hχ_ne`: $\chi\ne1$; `hχ_parity`: $\chi(-1)=(-1)^{j.\mathrm{val}}$; `ht`: $0<t$.

Conclusion: $t\,\|\mathrm{gaussianTheta}\ j\ (n\mapsto\chi(n))\ t\|=\|\mathrm{gaussianTheta}\ j\ (n\mapsto\mathcal F^{-1}\chi(n))\ (qt)^{-1}\|$.

Proof:
1. Parity of $\chi$ as a function on $\mathbb Z/q$: $\chi(-x)=(-1)^j\chi(x)$.
2. For each $a$, D23 with parameter $a.\mathrm{val}/q$ and $qt>0$ gives $S(a)$ satisfying the two `HasSum` statements. Choose these $S(a)$.
3. $\mathcal F^{-1}\chi$ has the same parity relation, via the behaviour of the DFT under negation and constant multiples.
4. $\mathcal F^{-1}\chi(0)=0$, since $\sum_a\chi(a)=0$ for $\chi\ne1$.
5. D22 with D26 gives $2\,\mathrm{gaussianTheta}\ j\ \chi\ t=\sum_a\chi(a)S(a)$. D22 with D27 gives $2\,\mathrm{gaussianTheta}\ j\ (\mathcal F^{-1}\chi)\ (qt)^{-1}=i^jt\sum_a\chi(a)S(a)$. Here $\chi(0)=0$ since $\chi\ne1$ forces level $\ne1$.
6. Hence $\mathrm{gaussianTheta}\ j\ (\mathcal F^{-1}\chi)\ (qt)^{-1}=i^j\,t\,\mathrm{gaussianTheta}\ j\ \chi\ t$.
7. Take norms, using $|i^j|=1$ and $t>0$.

## D29. `New.norm_thetaSeries_inv` (theorem)

Hypotheses: `hχ_ne`: $\chi\ne1$; `hχ_parity`: $\chi(-1)=(-1)^{j.\mathrm{val}}$; `hχ`: $\chi$ is primitive; `ht`: $0<t$.

Conclusion: $\|\mathrm{thetaSeries}\ j\ \chi\ (qt)^{-1}\|=\|\mathrm{thetaSeries}\ j\ \chi\ t\|$.

Proof:
1. For primitive $\chi$, $\mathcal F^{-1}\chi(n)=q^{-1}\,g(\chi,\psi)\,\overline{\chi(n)}$, where $g$ is the Gauss sum. This uses `hχ.fourierTransform_eq_inv_mul_gaussSum`.
2. Hence $\mathrm{gaussianTheta}\ j\ (\mathcal F^{-1}\chi)\ u=q^{-1}g\cdot\overline{\mathrm{gaussianTheta}\ j\ \chi\ u}$.
3. By `New.norm_gaussSum_of_isPrimitive`, $\|g\|=\sqrt q$. Therefore $\sqrt q\,\|\mathrm{gaussianTheta}\ j\ (\mathcal F^{-1}\chi)\ u\|=\|\mathrm{gaussianTheta}\ j\ \chi\ u\|$ for every $u$.
4. Rewrite both sides with D11, apply step 3 at $u=(qt)^{-1}$, and use D28.
5. Finish with $\sqrt{(qt)^{-1}}=(\sqrt q\sqrt t)^{-1}$ and $\sqrt t^2=t$.

## D30. `New.norm_gaussianTheta_char_le` (theorem)

Hypotheses: `hχ_ne`, `hχ_parity` as in D28, and `ht`: $0<t$.

Conclusion: $\|\mathrm{gaussianTheta}\ j\ (n\mapsto\chi(n))\ t\|\le 3\,q\,e\,e^{-t}$.

Proof: split on $1\le t$ or $t\le1$.
- Case $1\le t$: D10 (using $\|\chi(n)\|\le1$) gives $\le3e^{-t}/t\le3e^{-t}\le3qe\,e^{-t}$, since $1\le q$ and $1\le e$.
- Case $t\le1$:
  1. $\|\mathcal F^{-1}\chi(n)\|\le1$, since it is an average of $q$ values of norm at most 1.
  2. D28 gives $t\|\mathrm{gaussianTheta}\ j\ \chi\ t\|=\|\mathrm{gaussianTheta}\ j\ (\mathcal F^{-1}\chi)\ (qt)^{-1}\|$.
  3. D10 applied to the coefficients $\mathcal F^{-1}\chi$ at $(qt)^{-1}>0$ bounds this by $3e^{-(qt)^{-1}}/(qt)^{-1}$.
  4. Since $-(qt)^{-1}\le 1-t$, this is at most $3e^{1-t}\,qt=t\cdot(3qe\,e^{-t})$.
  5. Cancel $t>0$.

## D31. `New.mellin_gaussianTheta_char` (theorem)

Hypotheses: `hχ_ne`, `hχ_parity`; `hs`: $0<\mathrm{Re}\,s$.

Conclusion: $\mathrm{mellin}(\mathrm{gaussianTheta}\ j\ (n\mapsto\chi(n)))(s)=\mathrm{gaussianMellin}\ j\ s\cdot L(\chi,s)$, where $L$ is `χ.LFunction`.

Proof:
1. Let $f$ be the left-hand Mellin transform and $g(z)=\mathrm{gaussianMellin}\ j\ z\cdot L(\chi,z)$.
2. $f$ is differentiable on $\{\mathrm{Re}>0\}$: D8 applies with the bound from D30 (with $D=3qe$) and measurability from D5.
3. $g$ is differentiable on $\{\mathrm{Re}>0\}$, as the product of D24's differentiability with the differentiability of the L-function (for $\chi\ne1$ it is entire).
4. Near $z=2$ (on the open set $\mathrm{Re}>1$), $f=g$. This uses D18 with $\|\chi(n)\|\le1$ and `LFunction_eq_LSeries`.
5. $\{\mathrm{Re}>0\}$ is open, convex and hence preconnected. By the identity theorem for analytic functions, $f=g$ on all of it, in particular at $s$.

## D32. `New.hasMellin_thetaSeries_char` (theorem)

Hypotheses: `hχ_ne`, `hχ_parity`; `hs`: $0<\mathrm{Re}\,s$.

Conclusion: $\mathrm{HasMellin}(\mathrm{thetaSeries}\ j\ (n\mapsto\chi(n)))\ (s-1/2)\ (\mathrm{gaussianMellin}\ j\ s\cdot L(\chi,s))$.

Proof:
1. `MellinConvergent` of $\mathrm{gaussianTheta}\ j\ \chi$ at $s$ comes from D7, using the bound D30 and measurability D5.
2. By D14, on $(0,\infty)$ the integrand for `thetaSeries` at $s-1/2$ equals the integrand for `gaussianTheta` at $s$. So convergence transfers.
3. The value is $\mathrm{mellin}(\mathrm{thetaSeries})(s-1/2)=\mathrm{mellin}(\mathrm{gaussianTheta})(s)$ by D15, which equals $\mathrm{gaussianMellin}\ j\ s\cdot L(\chi,s)$ by D31.

## D33. `New.image_inv_const_mul_Ioo` (theorem)

Hypotheses: $b,r:\mathbb R$ implicit; `hb`: $0<b$; `hr`: $0<r$; `h_fix`: $(br)^{-1}=r$.

Conclusion: the image of $(0,r)$ under $u\mapsto(bu)^{-1}$ equals $(r,\infty)$.

Proof: by extensionality.
- If $u\in(0,r)$, then $(bu)^{-1}>(br)^{-1}=r$, since inversion is strictly decreasing on positives.
- Conversely, if $v>r$, then $u=(bv)^{-1}$ lies in $(0,r)$, because $(bv)^{-1}<(br)^{-1}=r$. Also $(bu)^{-1}=v$.

## D34. `New.integral_norm_thetaSeries_div` (theorem)

Hypotheses: `hχ_ne`, `hχ_parity`, and `hχ`: $\chi$ is primitive.

Conclusion:
$$\int_{(0,\infty)}\frac{\|\mathrm{thetaSeries}\ j\ \chi\ u\|}{u}\,du=2\int_{((\sqrt q)^{-1},\infty)}\frac{\|\mathrm{thetaSeries}\ j\ \chi\ u\|}{u}\,du.$$

Proof:
1. Let $f(u)=\|\mathrm{thetaSeries}\ j\ \chi\ u\|/u$ and $r=(\sqrt q)^{-1}>0$. Then $(qr)^{-1}=r$.
2. $f$ is integrable on $(0,\infty)$. D32 at $s=1/2$ gives `MellinConvergent` of `thetaSeries` at $0$, i.e. integrability of $t^{-1}\cdot\mathrm{thetaSeries}(t)$. Its norm is $f$.
3. Consider $\phi(u)=(qu)^{-1}$ on $(0,r)$.
   - It has derivative $-q/(qu)^2$.
   - It is injective.
   - By D33 it maps $(0,r)$ onto $(r,\infty)$.
4. By D29, $f((qu)^{-1})\cdot|-q/(qu)^2|=f(u)$ for $u\in(0,r)$.
5. The change-of-variables formula (`integral_image_eq_integral_abs_deriv_smul`) gives $\int_{(r,\infty)}f=\int_{(0,r)}f=\int_{(0,r]}f$.
6. Split $(0,\infty)=(0,r]\cup(r,\infty)$ using the integrability from step 2. Then $\int_{(0,\infty)}f=\int_{(0,r]}f+\int_{(r,\infty)}f=2\int_{(r,\infty)}f$.
