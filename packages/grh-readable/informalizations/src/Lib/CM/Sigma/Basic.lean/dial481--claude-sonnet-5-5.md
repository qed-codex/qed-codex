---
module: "src/Lib/CM/Sigma/Basic.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9fc160aefb1397767b8d6fdfd58c76e7e2f84f0478316651020124d1b17c2639", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 82, "undecided": 2, "verified": 2, "wrong": 78}
---

# Setting

- The whole module is one `noncomputable section`. `New.sigmaSign` and `PeriodPair.weierstrassPMulSq` use classical decidability of membership in the lattice.
- Library notation. For a period pair $L$ (type `PeriodPair`):
  - $\wp_L$ is its Weierstrass function and $\wp'_L$ its derivative.
  - $\wp_{L-z}$ is the ℘-function with the lattice point $z$ omitted from the sum.
  - $L.\text{lattice}$ is a $\mathbb Z$-submodule of $\mathbb C$, and $\omega_1,\omega_2$ are the two periods.
  - $g_2, g_3$ are the invariants, $G_k$ is the Eisenstein sum over the lattice, and $\bar{\ }$ is complex conjugation.
- All types are in `Type`: `PeriodPair`, `CMLattice d`, $\mathbb C$, $\mathbb H$, and $\mathbb C\to\mathbb C$.
- The first section opens many namespaces, including `New`, `PeriodPair`, `Complex` and `IsAppellHumbert`. It has variables $L$ (a period pair, explicit), $m\in\mathbb N$, and $\chi,f,g:\mathbb C\to\mathbb C$, all implicit apart from $L$. A variable is included in a declaration only when it is used.
- After D12 the module declares $L$ implicit. This applies to D13–D15, D18, D20–D35 and D37–D48. Declarations that bind $L$ explicitly themselves are D16, D17, D36, D49–D54, and D70, D72, D77 and the later ones, where stated.
- The theta-space notions come from the reference material. `ThetaTori.LatticeForm L.lattice` is the type $\mathbb C\to_{L,\mathbb R}\mathbb C\to_{L,\mathbb C}\mathbb C$, of forms that are real-linear in the first argument and complex-linear in the second.
- $\Theta(\chi,B)$ denotes `thetaSpace χ B`. It is the space of entire $f$ with $f(z+l)=\chi(l)\,e^{B(l,z)+B(l,l)/2}f(z)$ for all $l\in L$ and all $z$.
- $T_a^B f(z)=e^{-(B(a,z)+B(a,a)/2)}f(z+a)$ denotes `thetaShift`.
- $E_B$ denotes the Riemann form of $B$, $E_B(u,v)=\operatorname{Im}(B(u,v)-B(v,u))/(2\pi)$.
- $H$ abbreviates `L.hermitianForm`.

---

## D1. `PeriodPair.eq_of_eq_off_lattice`

**Statement.** Let $L$ be a period pair (explicit), $f,g:\mathbb C\to\mathbb C$ (implicit) and $t\in\mathbb C$ (explicit). Assume $f$ and $g$ are entire, and $f(z)=g(z)$ whenever $z+t\notin L.\text{lattice}$. Then $f(z)=g(z)$ for all $z$.

**Proof.** The set $\{l-t: l\in L.\text{lattice}\}$ is countable, so its complement is dense in $\mathbb C$. $f$ and $g$ are continuous and agree on this complement, because a point $z$ of the complement has $z+t$ outside the lattice. Hence $f=g$ everywhere.

## D2. `PeriodPair.area`

For a period pair $L$, $L.\text{area}\in\mathbb R$ is $|\operatorname{Im}(\overline{\omega_1}\,\omega_2)|$.

## D3. `PeriodPair.hermitianForm`

For a period pair $L$, `L.hermitianForm` is an element of `ThetaTori.LatticeForm L.lattice`. It is the scalar $\pi/L.\text{area}$ times the composite $z\mapsto\bar z$ followed by the (real-restricted) multiplication map $\mathbb C\to_L\mathbb C\to_L\mathbb C$. Concretely (D8) it is the form $(l,z)\mapsto \frac{\pi}{\text{area}}\,z\,\bar l$.

## D4. `PeriodPair.IsIsogeny`

A simp-tagged definition of a proposition. The arguments are $L,M$ (period pairs; $L$ is the one in the variable, $M$ explicit), a complex number $a$ and a natural number $N$. The proposition is the conjunction of two conditions:

1. $a x\in M.\text{lattice}$ for every $x\in L.\text{lattice}$;
2. $a\bar a\cdot L.\text{area}=N\cdot M.\text{area}$ (in $\mathbb C$, with the real areas and $N$ cast).

## D5. `New.area_pos`

A simp lemma. For $L$ a period pair, $0<L.\text{area}$.

**Proof.** Unfold the area as the absolute value of the determinant of $L.\text{basis}$ with respect to the real basis $(1,i)$ of $\mathbb C$. This determinant is a unit, because `L.basis` is a basis. A simplification with the determinant expansion gives positivity.

## D6. `New.sigmaSign`

For a period pair $L$ and $w\in\mathbb C$, $\text{sigmaSign}_L(w)\in\mathbb C$ equals $1$ if $w/2\in L.\text{lattice}$ and $-1$ otherwise.

## D7. `New.sigmaSign_neg`

$\text{sigmaSign}_L(-w)=\text{sigmaSign}_L(w)$.

**Proof.** Unfold, use $(-w)/2=-(w/2)$, and use that the lattice is closed under negation.

## D8. `New.hermitianForm_apply`

A simp lemma. $H(l,z)=\frac{\pi}{L.\text{area}}\,z\,\bar l$ for all $l,z\in\mathbb C$. The proof unfolds the definition and simplifies.

## D9. `New.two_nsmul_hermitianForm_apply`

$(2\cdot H)(l,z)=2\,H(l,z)$. The proof is a simplification that does not use D8.

## D10. `New.riemannForm_hermitianForm`

$E_H(u,v)=\operatorname{Im}(\bar u v)/L.\text{area}$ for all $u,v\in\mathbb C$.

**Proof.** By D8, $\operatorname{Im}(H(u,v)-H(v,u))=2\pi\cdot\operatorname{Im}(\bar u v)/\text{area}$. Insert this in the definition of the Riemann form and cancel $2\pi$.

## D11. `New.exists_riemannForm_periods_eq_sign`

There is $k\in\{1,-1\}$ (an integer in the list $[1,-1]$) with $E_H(\omega_1,\omega_2)=k$.

**Proof.** By D10 the value is $\operatorname{Im}(\overline{\omega_1}\omega_2)/\text{area}$. The numerator has absolute value equal to the area, which is positive (D5). So the quotient is $\pm1$.

## D12. `New.half_mem_lattice_iff_even`

For integers $m,n$: $(m\omega_1+n\omega_2)/2\in L.\text{lattice}$ if and only if $m$ and $n$ are both even.

**Proof.** Rewrite the point as $\tfrac m2\omega_1+\tfrac n2\omega_2$ with rational coefficients. Use the library fact `mul_ω₁_add_mul_ω₂_mem_lattice`: a rational combination of $\omega_1,\omega_2$ lies in the lattice iff both coefficients are integers. A rational $m/2$ is an integer iff its denominator is $1$ iff $2\mid m$.

## D13. `New.isAppellHumbert_hermitianForm` (instance)

For implicit $L$, the pair $(H,\text{sigmaSign}_L)$ satisfies `IsAppellHumbert`. The three fields are proved as follows.

- **Symmetry of the real part:** a simplification using D8.
- **Norm one on $L$:** the sign function takes values $\pm1$.
- **Semicharacter law.**
  1. Write $l=a\omega_1+b\omega_2$ and $m=c\omega_1+d\omega_2$ with integer coefficients, using `mem_lattice`.
  2. Let $k=\pm1$ be given by D11. Then $E_H(m,l)=(cb-da)k$, by D10.
  3. By D12, $(l+m)/2$ is in the lattice iff $a+c$ and $b+d$ are both even. The integer $k$ is odd.
  4. A case analysis on parities (using `Int.even_add`, `Int.even_sub`) gives $\sigma(l+m)=\sigma(l)\sigma(m)(-1)^{(cb-da)k}$, where $\sigma$ is the sign function.
  5. This matches $e^{\pi i\,n}=(-1)^n$ for the integer $n=(cb-da)k$.

## D14. `New.exists_isIsogeny_of_mul_mem_lattice`

**Statement.** For implicit period pairs $L,M$ and $a\in\mathbb C$, assume $a x\in M.\text{lattice}$ for every $x\in L.\text{lattice}$. Then there is $N\in\mathbb N$ with `L.IsIsogeny M a N`.

**Proof.**
1. The inclusion $M.\text{lattice}\le$ dual lattice of $M.H$ (D13, via `le_dualLattice`) gives an integer $n$ with $E_{M.H}(a\omega_1,a\omega_2)=n$.
2. By D10 this equals $\|a\|^2\operatorname{Im}(\overline{\omega_1}\omega_2)/M.\text{area}$.
3. Take absolute values and use D5 for $M$. This gives $\|a\|^2 L.\text{area}=|n|\,M.\text{area}$.
4. Take $N=|n|$. Since $a\bar a=\|a\|^2$, both conditions hold.

## D15. `New.instIsPosRiemannComplexHermitianForm` (instance)

For implicit $L$, `IsPosRiemann L.hermitianForm` holds.

**Proof.** For $u\ne0$, $E_H(u,iu)=\operatorname{Im}(\bar u\cdot iu)/\text{area}=|u|^2/\text{area}>0$, by D10 and D5.

## D16. `New.riemannForm_periods_mul_eq_sub`

For $L$ explicit and $w\in\mathbb C$, with $E=E_H$:
$$E(\omega_1,\omega_2)\,w=E(w,\omega_2)\,\omega_1-E(w,\omega_1)\,\omega_2,$$
with the real number $E(\omega_1,\omega_2)$ cast to $\mathbb C$.

**Proof.** Compare real and imaginary parts, using D10 and `ring`.

## D17. `New.addSubgroupOf_dualLattice_nsmul_eq_range`

**Statement.** Let $L$ be explicit, $m\in\mathbb N$ with $m\ne0$, and $\Lambda'$ the dual lattice of $m\cdot H$. Then $L.\text{lattice}$, viewed as a subgroup of $\Lambda'$, equals the range of multiplication by $m$ on the additive group $\Lambda'$.

**Proof.** Double inclusion.

- **($\subseteq$).** Let $a\in L.\text{lattice}$.
  - By `le_dualLattice` for D13, $a$ is in the dual lattice of $H$.
  - Since $m\cdot(a/m)=a$, `mem_dualLattice_nsmul` shows $a/m\in\Lambda'$.
  - So $a$ is $m$ times an element of $\Lambda'$.
- **($\supseteq$).** Let $x\in\Lambda'$.
  1. There are integers $a,b$ with $E_{mH}(x,\omega_1)=a$ and $E_{mH}(x,\omega_2)=b$. Equivalently $E_H(mx,\omega_1)=a$ and $E_H(mx,\omega_2)=b$.
  2. With $k=\pm1$ from D11, D16 gives $k\,(mx)=b\omega_1-a\omega_2$.
  3. Since $k^2=1$, $mx=(kb)\omega_1+(-ka)\omega_2$, which lies in the lattice.

## D18. `New.IsAppellHumbert.finrank_thetaSpace_nsmul`

**Statement.** Implicit $L,m,\chi$. Assume $(H,\chi)$ satisfies `IsAppellHumbert` and $m\neq0$. Then $\dim_{\mathbb C}\Theta(\chi^m,m\cdot H)=m$.

**Proof.** Let $\Lambda'$ be the dual lattice of $mH$.
1. `finrank_thetaSpace_sq`, applied to the instance for $(mH,\chi^m)$, says the squared dimension equals the index of $L.\text{lattice}$ in $\Lambda'$.
2. By D17 this index is the index of the range of multiplication by $m$ on $\Lambda'$.
3. This index is $m^{\operatorname{rank}\Lambda'}$ (`index_range_nsmul`).
4. $\operatorname{rank}_{\mathbb Z}\Lambda'=2$ (`ZLattice.rank`).
5. So the squared dimension is $m^2$, and the dimension is $m$.

## D19. `PeriodPair.weierstrassPMulSq`

For a period pair $L$, a function $f:\mathbb C\to\mathbb C$ and $z\in\mathbb C$:
$$\text{weierstrassPMulSq}_L(f)(z)=\begin{cases} f'(z)^2 & z\in L.\text{lattice},\\ \wp_L(z)f(z)^2 & \text{otherwise.}\end{cases}$$

## D20. `PeriodPair.weierstrassPMulSq_of_mem`

If $z\in L.\text{lattice}$, then $\text{weierstrassPMulSq}_L(f)(z)=f'(z)^2$. This holds by unfolding the case split.

## D21. `PeriodPair.weierstrassPMulSq_of_notMem`

If $z\notin L.\text{lattice}$, then $\text{weierstrassPMulSq}_L(f)(z)=\wp_L(z)f(z)^2$. This holds by unfolding the case split.

## D22. `New.differentiable_weierstrassPMulSq`

**Statement.** If $f$ is entire and $f(l)=0$ for all $l\in L.\text{lattice}$, then $\text{weierstrassPMulSq}_L(f)$ is entire.

**Proof.** Work at a point $z$.

- **Case $z\in L.\text{lattice}$.**
  1. The slope function $\operatorname{dslope}(f,z)$ is analytic at $z$.
  2. On the neighbourhood of $z$ that is the complement of the lattice minus $\{z\}$, the function equals $\operatorname{dslope}(f,z)^2-(z^{-1}f)^2+\wp_{L-z}\,f^2$.
  3. At $w=z$ this follows from D20 and $f(z)=0$.
  4. At $w\ne z$ the slope equals $f(w)/(w-z)$. The identity then follows from D21 and `weierstrassPExcept_add`, which expresses $\wp_L$ as $\wp_{L-z}$ plus $(w-z)^{-2}$ (via `ring`).
  5. The right-hand side is differentiable, so the function is differentiable at $z$.
- **Case $z\notin L.\text{lattice}$.**
  1. $\wp_L$ is analytic at $z$.
  2. On the open complement of the lattice the function equals $\wp_L f^2$ (D21), so it is differentiable at $z$.

## D23. `New.theta_eq_zero_of_mem_lattice`

If $f\in\Theta(\chi,H)$, $f(0)=0$ and $l\in L.\text{lattice}$, then $f(l)=0$.

**Proof.** Apply the automorphy law of $f$ at $z=0$ and use $f(0)=0$.

## D24. `New.weierstrassPMulSq_mem_thetaSpace`

**Statement.** If $f\in\Theta(\chi,H)$ and $f(0)=0$, then $\text{weierstrassPMulSq}_L(f)\in\Theta(\chi^2,2H)$.

**Proof.**
1. The function is entire by D22 and D23.
2. For the automorphy law at $l\in L$, use D1 with $t=0$. It suffices to verify the identity at $z\notin L.\text{lattice}$; then also $z+l\notin L.\text{lattice}$.
3. By D21, the periodicity $\wp(z+l)=\wp(z)$ and the law for $f$, the identity reduces to a computation.
4. This needs $\big(e^{H(l,z)+H(l,l)/2}\big)^2=e^{(2H)(l,z)+(2H)(l,l)/2}$, which follows from D9 and `exp_nat_mul`.

## D25. `New.linearIndependent_sq_weierstrassPMulSq`

**Statement.** If $f$ is entire, $f\neq0$, and $f$ vanishes on $L.\text{lattice}$, then the pair $(f^2,\ \text{weierstrassPMulSq}_L(f))$ is linearly independent over $\mathbb C$.

**Proof.** By the pair criterion, it suffices that $\text{weierstrassPMulSq}_L(f)=c\,f^2$ is impossible for every constant $c$. Suppose it holds.
1. Then $f(z)=0$ whenever $\wp(z)\ne c$. On the lattice this is the hypothesis. Off the lattice, evaluate the identity using D21.
2. $\wp$ has a pole at $0$. So $\wp\to\infty$ along punctured neighbourhoods of $0$, and $\wp(z)\neq c$ near $0$.
3. Hence $f$ vanishes frequently near $0$. Since $f$ is entire and analytic, the identity theorem gives $f=0$, contradicting $f\ne0$.

## D26. `New.IsAppellHumbert.thetaSpace_two_eq_span_pair`

**Statement.** Assume $(H,\chi)$ is Appell–Humbert, $f\in\Theta(\chi,H)$, $f\neq0$ and $f(0)=0$. Then
$$\Theta(\chi^2,2H)=\operatorname{span}_{\mathbb C}\{\text{weierstrassPMulSq}_L(f),\ f^2\}.$$

**Proof.**
1. The left side $V$ has dimension $2$ by D18 with $m=2$, so it is finite-dimensional.
2. The span lies in $V$, by D24 and `thetaSpace.pow`.
3. The two generators are independent by D25, with D23 giving the vanishing on the lattice. So the span has dimension $2$.
4. A subspace of full dimension is the whole space (`eq_of_le_of_finrank_le`).

## D27. `New.IsAppellHumbert.weierstrassPMulSq_ne_zero`

**Statement.** Under the hypotheses of D26 (with the instance on $\chi$), if $f(z)=0$ then $\text{weierstrassPMulSq}_L(f)(z)\ne0$.

**Proof.**
1. By `exists_mem_thetaSpace_nsmul_apply_ne_zero` (with $n=2$) there is $g\in\Theta(\chi^2,2H)$ with $g(z)\ne0$.
2. By D26, $g=a\cdot\text{weierstrassPMulSq}_L(f)+b f^2$.
3. If $\text{weierstrassPMulSq}_L(f)(z)$ were $0$, then together with $f(z)=0$ we would get $g(z)=0$, a contradiction.

## D28. `New.IsAppellHumbert.theta_eq_zero_iff_mem_lattice`

**Statement.** Under the hypotheses of D26: $f(z)=0\iff z\in L.\text{lattice}$.

**Proof.** ($\Leftarrow$) is D23. ($\Rightarrow$): suppose $f(z)=0$ but $z\notin L.\text{lattice}$. Then by D21 the value $\text{weierstrassPMulSq}_L(f)(z)=\wp(z)f(z)^2=0$. This contradicts D27.

## D29. `New.IsAppellHumbert.deriv_theta_ne_zero`

**Statement.** Under the hypotheses of D26, if $z\in L.\text{lattice}$ then $f'(z)\neq0$.

**Proof.** By D23, $f(z)=0$. D27 gives $\text{weierstrassPMulSq}_L(f)(z)\ne0$, and by D20 this equals $f'(z)^2$.

## D30. `New.IsAppellHumbert.thetaSpace_two_eq_span`

Under the hypotheses of D26 (with the instance on $\chi$), the conclusion is the conjunction of three statements:

1. $f(z)=0\iff z\in L.\text{lattice}$ for all $z$;
2. $f'(z)\neq0$ for all $z\in L.\text{lattice}$;
3. $\Theta(\chi^2,2H)=\operatorname{span}\{\text{weierstrassPMulSq}_L(f),f^2\}$.

These are D28, D29 and D26 respectively.

## D31. `New.comp_neg_mem_thetaSpace`

If $f\in\Theta(\text{sigmaSign}_L,H)$, then $z\mapsto f(-z)$ is in the same space.

**Proof.** Differentiability follows by composing with negation. For $l\in L$, apply the law of $f$ at $-l\in L$ and $-z$. Then use D7 and bilinearity of $H$.

## D32. `New.theta_half_period_eq_neg`

For $f$ as in D31 and an integer $m$, put $p=(m\omega_1+\omega_2)/2$. Then $f(p)=-f(-p)$.

**Proof.** Let $l=m\omega_1+\omega_2\in L.\text{lattice}$.
1. By D12 (with $n=1$ odd), $l/2\notin L.\text{lattice}$.
2. Apply the law at $z=-l/2$. This gives $f(l/2)=\text{sigmaSign}(l)\,e^{H(l,-l/2)+H(l,l)/2}f(-l/2)$.
3. The exponent is $0$, because $H(l,-l/2)=-H(l,l)/2$.
4. $\text{sigmaSign}(l)=-1$ since $l/2$ is not in the lattice.

## D33. `New.not_even_of_mem_thetaSpace`

If $f\in\Theta(\text{sigmaSign}_L,H)$ and $f\ne0$, then $f$ is not an even function.

**Proof.** Suppose $f$ is even.
1. By D32, $f((m\omega_1+\omega_2)/2)=0$ for every integer $m$.
2. Let $s=T_{\omega_2/2}f$ (the twisted translate by $H$).
3. $s\neq0$, since $f\neq0$. Also $s(0)=0$ and $s(\omega_1/2)=0$, because they are values of $f$ at $\omega_2/2$ and $(\omega_1+\omega_2)/2$ up to a nonzero factor.
4. By `thetaShift_mem`, $s$ lies in a theta space for the character $l\mapsto\chi(l)\,e^{2\pi iE_H(l,\omega_2/2)}$. This still satisfies the Appell–Humbert conditions, by `IsAppellHumbert.mul_riemannPhase`.
5. D28 for $s$ then gives $\omega_1/2\in L.\text{lattice}$, contradicting `ω₁_div_two_notMem_lattice`.

## D34. `New.sub_comp_neg_ne_zero_of_mem_thetaSpace`

For $f$ as in D31 with $f\ne0$, the function $f-f(-\,\cdot)$ is not zero.

**Proof.** If it were zero then $f$ would be even, contradicting D33.

## D35. `New.exists_odd_mem_thetaSpace_deriv_eq_one`

For implicit $L$ there is $f\in\Theta(\text{sigmaSign}_L,H)$ that is odd and satisfies $f'(0)=1$.

**Proof.**
1. By `exists_mem_thetaSpace_ne_zero`, take a nonzero $f$ in the space.
2. Put $g=f-f(-\,\cdot)$. It lies in the space by D31, is odd, and $g(0)=0$.
3. $g\ne0$ by D34.
4. By D29, $g'(0)\ne0$.
5. The function $f_0=g'(0)^{-1}g$ is in the space and odd, and $f_0'(0)=1$ (`deriv_const_mul_field`, `inv_mul_cancel₀`).

## D36. `PeriodPair.σ`

For a period pair $L$ (explicit), $\sigma_L:\mathbb C\to\mathbb C$ is the function chosen via D35: an odd element of $\Theta(\text{sigmaSign}_L,H)$ with $\sigma_L'(0)=1$.

## D37. `New.sigma_mem_thetaSpace`

$\sigma_L\in\Theta(\text{sigmaSign}_L,H)$. This is the first component of the choice property from D35.

## D38. `New.sigma_add_of_mem_lattice`

For $l\in L.\text{lattice}$ and $z\in\mathbb C$:
$$\sigma(z+l)=\text{sigmaSign}_L(l)\,e^{H(l,z)+H(l,l)/2}\,\sigma(z).$$
This is the automorphy part of D37.

## D39. `New.differentiable_sigma`

$\sigma_L$ is entire (tagged for `fun_prop`). This is the differentiability part of D37.

## D40. `New.sigma_neg`

A simp lemma. $\sigma(-z)=-\sigma(z)$. This is the oddness part of the choice property of D35.

## D41. `New.sigma_apply_zero`

A simp lemma. $\sigma(0)=0$. This follows from oddness (D40).

## D42. `New.deriv_sigma_zero`

A simp lemma. $\sigma'(0)=1$. This is the derivative part of the choice property of D35.

## D43. `PeriodPair.sigma_ne_zero`

$\sigma_L\ne0$.

**Proof.** If $\sigma=0$ then $\sigma'(0)=0\ne1$, contradicting D42.

## D44. `New.sigma_eq_zero_iff`

A simp lemma. $\sigma(z)=0\iff z\in L.\text{lattice}$. This is D28 applied to $\sigma$, using D37, D43 and D41.

## D45. `New.deriv_sigma_ne_zero`

For $z\in L.\text{lattice}$, $\sigma'(z)\neq0$. This is D29 applied to $\sigma$.

## D46. `New.thetaSpace_two_eq_span_sigma`

$\Theta(\text{sigmaSign}_L^2,2H)=\operatorname{span}\{\text{weierstrassPMulSq}_L(\sigma),\sigma^2\}$. This is D26 applied to $\sigma$.

## D47. `New.sigma_add_mul_sigma_sub_mem_thetaSpace`

For every $v\in\mathbb C$, the function $z\mapsto\sigma(z+v)\sigma(z-v)$ lies in $\Theta(\text{sigmaSign}_L^2,2H)$.

**Proof.**
1. It is entire.
2. For $l\in L$, apply D38 to both factors, after rearranging $z+l+v$ and $z+l-v$.
3. The two exponents add up to $(2H)(l,z)+(2H)(l,l)/2$, by bilinearity and D9.
4. The two signs multiply to $\text{sigmaSign}(l)^2$.

## D48. `New.sigma_add_mul_sigma_sub`

For $u,v\notin L.\text{lattice}$:
$$\sigma(u+v)\sigma(u-v)=(\wp(v)-\wp(u))\,\sigma(u)^2\sigma(v)^2 .$$

**Proof.**
1. By D47 and D46 there are $a,b\in\mathbb C$ with $a\cdot\text{weierstrassPMulSq}_L(\sigma)+b\,\sigma^2=\big(z\mapsto\sigma(z+v)\sigma(z-v)\big)$.
2. Evaluate at $0$, using D20 and $\sigma'(0)=1$. This gives $a=-\sigma(v)^2$.
3. Evaluate at $v$. This gives $a\wp(v)\sigma(v)^2+b\sigma(v)^2=0$.
4. $\sigma(v)\neq0$ by D44, so $b=-a\wp(v)$.
5. Evaluate at $u$ and combine linearly to obtain the formula.

## D49. `PeriodPair.exists_weierstrassP_eq_of_cubic`

**Statement.** For $L$ explicit and $x,y\in\mathbb C$ with $y^2=4x^3-g_2x-g_3$, there is $z\notin L.\text{lattice}$ with $\wp_L(z)=x$ and $\wp'_L(z)=y$.

**Proof.**
1. $\text{weierstrassPMulSq}_L(\sigma)-x\sigma^2$ lies in $\Theta(\text{sigmaSign}^2,2H)$, by D46.
2. It has a zero $z$. Otherwise `eq_exp_of_ne_zero` would force the Riemann form of $2H$ to be $0$. That contradicts `IsPosRiemann.nondegenerate`.
3. $z\notin L.\text{lattice}$. At a lattice point the value would be $\sigma'(z)^2$ (D20, D44), which is nonzero by D45.
4. Therefore $\wp(z)=x$.
5. By `derivWeierstrassP_sq`, $\wp'(z)^2=4x^3-g_2x-g_3=y^2$, so $\wp'(z)=\pm y$.
6. In the case $\wp'(z)=-y$, use $-z$ instead: $\wp$ is even and $\wp'$ is odd.

## D50. `New.analyticAt_weierstrassP`

For $L$ explicit and $z\notin L.\text{lattice}$, $\wp_L$ is analytic at $z$ (tagged for `fun_prop`). This is `analyticOnNhd_weierstrassP`.

## D51. `New.analyticAt_derivWeierstrassP`

For $z\notin L.\text{lattice}$, $\wp'_L$ is analytic at $z$ (tagged for `fun_prop`). This is `analyticOnNhd_derivWeierstrassP`.

## D52. `New.sigma_two_mul`

For $L$ explicit and $z\notin L.\text{lattice}$: $\sigma(2z)=-\wp'(z)\,\sigma(z)^4$.

**Proof.**
1. By D48, $v\mapsto\sigma(z+v)\sigma(z-v)$ and $v\mapsto(\wp(v)-\wp(z))\sigma(z)^2\sigma(v)^2$ agree on the open complement of the lattice, which contains $z$. Hence their derivatives at $z$ agree.
2. The left derivative at $z$ is $\sigma'(2z)\sigma(0)-\sigma(2z)\sigma'(0)=-\sigma(2z)$.
3. The right derivative is $\wp'(z)\sigma(z)^4$, since the first factor vanishes at $v=z$.
4. Hence $-\sigma(z+z)=\wp'(z)\sigma(z)^4$.

## D53. `New.derivWeierstrassP_eq_zero_iff`

For $z\notin L.\text{lattice}$: $\wp'_L(z)=0\iff z+z\in L.\text{lattice}$.

**Proof.** By D44, $z+z\in L.\text{lattice}$ iff $\sigma(2z)=0$. By D52, $\sigma(2z)=-\wp'(z)\sigma(z)^4$, and $\sigma(z)\ne0$ since $z\notin L.\text{lattice}$.

## D54. `New.deriv_derivWeierstrassP`

For $L$ explicit and $z\notin L.\text{lattice}$: $\wp''_L(z)=6\wp_L(z)^2-g_2/2$, where $\wp''$ is the derivative of $\wp'$.

**Proof.**
1. Differentiate $\wp'^2=4\wp^3-g_2\wp-g_3$ on the open complement of the lattice. This gives $2\wp'\wp''=12\wp^2\wp'-g_2\wp'$ at every non-lattice point $w$.
2. If $\wp'(z)\neq0$, cancel $2\wp'(z)$.
3. If $\wp'(z)=0$:
   1. Differentiate the relation of step 1 once more at $z$, giving $2\wp''(z)^2=12\wp(z)^2\wp''(z)-g_2\wp''(z)$.
   2. By D53, $2z\in L.\text{lattice}$, so $\sigma'(2z)\neq0$ by D45.
   3. Differentiating D52 at $z$ (using $\wp'(z)=0$) gives $2\sigma'(2z)=-\wp''(z)\sigma(z)^4$. Hence $\wp''(z)\ne0$.
   4. Cancel $\wp''(z)$ in the second relation.

## D55. `New.taylorAtZero`

For $f:\mathbb C\to\mathbb C$, `taylorAtZero f` is the formal power series over $\mathbb C$ whose $n$-th coefficient is $f^{(n)}(0)/n!$, using the iterated derivative.

## D56. `New.taylorVia`

An abbreviation. For a type $K$ with a semiring structure (implicit), a ring homomorphism $\iota:\mathbb C\to K$ and $f:\mathbb C\to\mathbb C$, `taylorVia ι f` is the power series over $K$ obtained by applying $\iota$ to the coefficients of `taylorAtZero f`.

## D57. `New.linearSeries`

For types $\iota$ (a `Fintype`) and $R$ (a commutative semiring), and a function $c:\iota\to R$ (explicit), `linearSeries c` is the multivariate power series $\sum_{i\in\iota}c_i X_i$ in the variables indexed by $\iota$.

## D58. `New.quadGen`

For $d\in\mathbb N$, $\text{quadGen}(d)=(1+i\sqrt d)/2\in\mathbb C$.

## D59. `New.quadInt`

For $d\in\mathbb N$, `quadInt d` is the subring of $\mathbb C$ equal to the range of the composite ring homomorphism from $\mathcal O_{K}$ to $K$ to $\mathbb C$, where $K=$ `QuadField d`. It is the image in $\mathbb C$ of the ring of integers of $K$.

## D60. `New.CMLattice`

A structure with explicit parameter $d\in\mathbb N$, in `Type`, extending `PeriodPair`. The parent is called `periodPair`. The fields, in order, are:

1. $t\in\mathbb C$.
2. $a_1\in\mathbb C$.
3. `g₂_eq`: $g_2=12\,\wp(t)^2-4$, where $g_2$ and $\wp$ are those of the underlying period pair.
4. `mul_mem_of_quadInt`: assuming $d\ne0$ (an instance argument), for every $a\in\text{quadInt}(d)$ and every $x$ in the lattice, $ax$ is in the lattice.
5. `two_t_mem`: $t+t$ is in the lattice.
6. `t_notMem`: $t$ is not in the lattice.
7. `quadGen_mul_t_notMem`: assuming $d\ne0$, neither $\text{quadGen}(d)\,t$ nor $\overline{\text{quadGen}(d)}\,t$ is in the lattice.
8. `a₁_sq`: $a_1^2=12\,\wp(t)$.

## D61. `New.CMLattice.Λ`

An abbreviation. For $C:\text{CMLattice}\,d$, $C.\Lambda$ is the lattice of $C$, as a $\mathbb Z$-submodule of $\mathbb C$.

## D62. `New.CMLattice.twistedTranslate`

An abbreviation. For $C:\text{CMLattice}\,d$, $m\in\mathbb N$, $y\in\mathbb C$ and $f:\mathbb C\to\mathbb C$ (with $C$ and $m$ explicit via variables), it is the twisted translation $T_y^{mH}f$, where $H$ is $C.\text{hermitianForm}$.

## D63. `New.CMLattice.multiplier`

For $C$ and $l\in\mathbb C$, the multiplier is $\text{sigmaSign}(l)\cdot e^{2\pi iE_H(l,t)}$. Here `sigmaSign` is for the underlying period pair, $H$ is $C.\text{hermitianForm}$, and $t$ is the field of $C$. The second factor is `riemannPhase`.

## D64. `New.CMLattice.sections`

An abbreviation. For $C$ and $m\in\mathbb N$, `C.sections m` is the $\mathbb C$-submodule $\Theta(\text{multiplier}^m,\ mH)$ of $\mathbb C\to\mathbb C$.

## D65. `New.CMLattice.θ`

For $z\in\mathbb C$, $\theta(z)=\dfrac{(T^{H}_{t}\sigma)(z)}{(T^{H}_{t}\sigma)(0)}$. Here $T_t^H$ is the twisted translation with $m=1$ by the point $t$. So the numerator is $e^{-(H(t,z)+H(t,t)/2)}\sigma(z+t)$.

## D66. `New.CMLattice.translatedX`

$\text{translatedX}(z)=\wp(z+t)-\wp(t)$.

## D67. `New.CMLattice.translatedY`

$\text{translatedY}(z)=\big(\wp'(z+t)-a_1\,\text{translatedX}(z)\big)/2$.

## D68. `New.CMLattice.translatedYThetaCube`

This is the function $\sigma\cdot\big(\sigma'\theta-\sigma\,(\theta'+\tfrac{a_1}{2}\theta)\big)$ on $\mathbb C$. Products and sums are pointwise, and $\sigma',\theta'$ are the derivatives as functions.

## D69. `New.CMLattice.translatedY_zero`

A simp lemma: $\text{translatedY}(0)=0$.

**Proof.** By D53, with `t_notMem` and `two_t_mem`, $\wp'(t)=0$. Also $\text{translatedX}(0)=\wp(t)-\wp(t)=0$. Unfolding the definition gives the result.

## D70. `New.area_eq_norm_sq_mul_abs_im`

For $L$ explicit: $L.\text{area}=\|\omega_2\|^2\,|\operatorname{Im}(\omega_1\omega_2^{-1})|$.

**Proof.** $\omega_2\ne0$, so $|\omega_2|^2\ne0$. Unfolding real and imaginary parts, $-\operatorname{Im}(\overline{\omega_1}\omega_2)=|\omega_2|^2\operatorname{Im}(\omega_1\omega_2^{-1})$. Take absolute values.

## D71. `New.riemannZeta_six_eq`

$\zeta(6)=\pi^6/945$.

**Proof.** `bernoulli 6` $=1/42$, by evaluation. Insert this into `riemannZeta_two_mul_nat` with $k=3$, and simplify numerically.

## D72. `New.exists_lattice_eq_mul_tau`

**Statement.** For $L$ explicit, there are $a\in\mathbb C$, $\tau\in\mathbb H$ and a bijection $e:\mathbb Z\times\mathbb Z\simeq L.\text{lattice}$ such that:
- $e(p)=a\,(p_1\tau+p_2)$ for every $p$;
- $a\neq0$;
- $L.\text{area}=\|a\|^2\operatorname{Im}\tau$.

**Proof.**
1. Take $a=\omega_2$ and choose a sign $\varepsilon=\pm1$ with $|\operatorname{Im}(\omega_1\omega_2^{-1})|=\operatorname{Im}(\varepsilon\omega_1\omega_2^{-1})$.
2. Put $\text{ratio}=\varepsilon\omega_1/\omega_2$. By D70, $\text{area}=\|\omega_2\|^2\operatorname{Im}(\text{ratio})$.
3. D5 gives $\operatorname{Im}(\text{ratio})>0$, so $\tau=\text{ratio}\in\mathbb H$.
4. Let $e$ be the inverse of the library's coordinate equivalence of the lattice with $\mathbb Z\times\mathbb Z$, precomposed with multiplication by $\varepsilon$ on the first coordinate.
5. Then $e(p)=\varepsilon p_1\omega_1+p_2\omega_2=\omega_2(p_1\,\text{ratio}+p_2)$.

## D73. `New.G_eq_riemannZeta_mul_eisenstein`

**Statement.** Take implicit $L$, $a\in\mathbb C$, $\tau\in\mathbb H$, a bijection $e:\mathbb Z\times\mathbb Z\simeq L.\text{lattice}$, and $k\in\mathbb N$. Assume $e(p)=a(p_1\tau+p_2)$ for all $p$, and $3\le k$. Then $G_k(L)=2\zeta(k)\,E_k(\tau)/a^k$. Here $E_k$ is the level-one Eisenstein series of weight $k$ (`E hk τ`).

**Proof.**
1. Re-index the lattice sum through $\mathbb Z^2$ using $e$. This gives $G_k(L)=a^{-k}\sum_v \text{eisSummand}_k(v,\tau)$.
2. Apply `tsum_eisSummand_eq_riemannZeta_mul_eisensteinSeries`.
3. Use $E_k=\tfrac12\,\text{eisensteinSeries}(0,k)$.

## D74. `New.g₂_eq_eisenstein`

Under the enumeration hypothesis of D73: $g_2(L)=(2\pi/a)^4E_4(\tau)/12$.

**Proof.** Unfold $g_2$, rewrite with D73 for $k=4$ and `riemannZeta_four`, then `ring`.

## D75. `New.g₃_eq_eisenstein`

Under the same hypothesis: $g_3(L)=(2\pi/a)^6E_6(\tau)/216$.

**Proof.** As in D74, with D73 for $k=6$ and D71.

## D76. `New.g₂_pow_three_sub_g₃_sq_eq_discriminant`

Under the same hypothesis: $g_2^3-27g_3^2=(2\pi/a)^{12}\Delta(\tau)$.

**Proof.** Rewrite with D74, D75 and `discriminant_eq_E₄_cube_sub_E₆_sq`, then `ring`.

## D77. `New.weierstrass_disc_ne_zero`

For $L$ explicit: $g_2(L)^3-27g_3(L)^2\ne0$.

**Proof.** Take $a,\tau,e$ from D72 and rewrite by D76. Then use $a\ne0$ and `discriminant_ne_zero`.

## D78. `New.exists_g₂_g₃_eq_pow_mul_eisenstein`

**Statement.** For $\tau\in\mathbb H$ and $w\neq0$, there is a period pair $L$ with $g_2(L)=w^4E_4(\tau)/12$ and $g_3(L)=w^6E_6(\tau)/216$.

**Proof.**
1. The numbers $\tau\cdot 2\pi/w$ and $2\pi/w$ are $\mathbb R$-linearly independent. A real relation $s\tau+t=0$ forces $s=0$ because $\operatorname{Im}\tau\ne0$, and then $t=0$.
2. This gives a period pair $L$ with these two periods.
3. Its lattice enumeration is $p\mapsto(2\pi/w)(p_1\tau+p_2)$.
4. Apply D74 and D75 and simplify.

## D79. `New.exists_lattice_of_E₄_cube_mul_eq`

**Statement.** For implicit $a,b\in\mathbb C$ and $\tau\in\mathbb H$, assume $a^3-27b^2\ne0$ and $E_4(\tau)^3(a^3-27b^2)=(12a)^3\Delta(\tau)$. Then there is a period pair $L$ with $g_2(L)=a$ and $g_3(L)=b$.

**Proof.** Use $\Delta=(E_4^3-E_6^2)/1728$.

- **Case $E_4(\tau)=0$.**
  1. Then $a=0$ (since $\Delta\ne0$), so $b\ne0$. Also $E_6(\tau)\ne0$, otherwise $\Delta(\tau)=0$.
  2. Choose $w$ with $w^6=216b/E_6(\tau)$, which exists since $\mathbb C$ is separably closed. Then $w\ne0$.
  3. Apply D78.
- **Case $E_4(\tau)\neq0$.**
  1. Then $a\neq0$.
  2. Choose $c$ with $c^4=12a/E_4(\tau)$. Then $c\ne0$ and $c^4E_4/12=a$.
  3. From the hypothesis, $(c^6E_6/216)^2=b^2$.
  4. If $c^6E_6/216=b$, apply D78 with $w=c$.
  5. Otherwise it equals $-b$. Apply D78 with $w=ci$, using $i^4=1$ and $i^6=-1$.

## D80. `New.exists_eq_zero_of_weight_twelve_of_tendsto_one`

**Statement.** If $g$ is a level-one modular form of weight $12$ with $g(\tau)\to1$ as $\operatorname{Im}\tau\to\infty$, then $g(\tau)=0$ for some $\tau\in\mathbb H$.

**Proof.** Suppose $g$ has no zeros.
1. $\tau\mapsto g(\tau)^{-1}$ is invariant under the weight $-12$ slash action of $SL(2,\mathbb Z)$.
2. It is holomorphic, since $g$ has no zeros.
3. It is bounded at $i\infty$, since $g\to1$.
4. By the $SL_2(\mathbb Z)$ criterion for cusps, it is bounded at every cusp.
5. So it is a level-one modular form of weight $-12$. By `levelOne_neg_weight_eq_zero` it is identically $0$.
6. This contradicts that its value at $i$ is nonzero.

## D81. `New.tendsto_E₄_atImInfty`

$E_4(\tau)\to1$ as $\operatorname{Im}\tau\to\infty$.

**Proof.**
1. $E_4$ tends to its value at infinity, by exponential decay of the difference.
2. That value is the zeroth coefficient of the $q$-expansion, via `qExpansion_coeff_zero`.
3. This coefficient is $1$, by `E_qExpansion_coeff_zero`.

## D82. `New.exists_lattice_of_g₂_g₃`

**Statement.** For implicit $a,b\in\mathbb C$ with $a^3-27b^2\ne0$, there is a period pair $L$ with $g_2(L)=a$ and $g_3(L)=b$.

**Proof.**
1. Let $c=(12a)^3/(a^3-27b^2)$.
2. Let $g=E_4^3-c\,\Delta$, a weight-$12$ level-one modular form. Here $\Delta$ is the modular form attached to `CuspForm.discriminant`.
3. By D81, and since $\Delta$ vanishes at infinity, $g\to1$.
4. By D80, $g$ has a zero $\tau$.
5. At $\tau$ this reads $E_4(\tau)^3=c\,\Delta(\tau)$. Equivalently $E_4(\tau)^3(a^3-27b^2)=(12a)^3\Delta(\tau)$.
6. Apply D79.
