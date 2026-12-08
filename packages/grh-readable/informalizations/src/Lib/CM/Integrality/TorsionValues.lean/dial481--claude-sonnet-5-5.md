---
module: "src/Lib/CM/Integrality/TorsionValues.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6be219ced0cb1002d1cd1ed17a294ac2fc2f890c1726c35644c108ec1be57324", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 42, "undecided": 24, "verified": 18, "wrong": 0}
---

# Account of the module

## Setting

The module has two parts. All declarations live in the namespace `New.CMLattice`.

**Part 1 (D1–D3).** The ambient variables are:
- a natural number `d`, with an instance assumption `PrimeSevenModEight d` (so `d` is a prime congruent to 7 mod 8);
- an explicit `C : CMLattice d`;
- an implicit prime `p : ℕ` with `Fact p.Prime`.

Each declaration uses only the variables it mentions. D1 and D2 do not involve `d` or `C`.

**Part 2 (D4–D42).** The variable scope is reset and the following are in force:
- `Complex` and `ComplexConjugate` are open, and the scoped notation of `Real` is open, so `π` is the real number π.
- The implicit variable is `d : ℕ`. It carries **no** `PrimeSevenModEight` assumption in general. The hypothesis `[PrimeSevenModEight d]` is stated explicitly on exactly those declarations that need it.
- `C : CMLattice d` is explicit.
- From D18 on there is also an implicit prime `p` with `Fact p.Prime` and an instance `[PadicPlace p]`. `ιₚ : ℂ →+* ℂ_[p]` denotes the ring homomorphism supplied by this instance.
- Where the statements say `(p := p)`, this just names that implicit `p`.

Notation and conventions:
- `C.Λ` is the period lattice of `C`.
- `C.area` is the area of the period pair, and `C.hermitianForm` is the hermitian form $H(l,z)=\frac{\pi}{A}\,\bar l\,z$.
- `C.twistedTranslate m y f` is $z\mapsto \exp\!\big(-(mH(y,z)+mH(y,y)/2)\big)\,f(z+y)$.
- `C.θ`, `C.σ` are the theta and sigma functions, and `C.t` and `C.a₁` are the data of the CM lattice.
- Only `IsTorsion`'s companion `torsionValue` (D5), `squarePair` (D24), and the theorems that use these are marked noncomputable. Other definitions are plain Props.
- Nothing in this module needs to lie in `Type` rather than a universe, beyond the fixed types `ℂ`, `ℂ_[p]`, `ℕ`.

---

## D1. `New.CMLattice.mem_valRingCp_iff_norm_le_one`

For $x\in\mathbb C_p$ (implicit), $x\in$ `valRingCp p` $\iff \|x\|\le 1$. This holds by definition (`Iff.rfl`).

## D2. `New.CMLattice.norm_le_one_of_sq_add_mul_eq`

Let $g,u,v\in\mathbb C_p$ (all implicit) with $\|u\|\le1$, $\|v\|\le1$ and $g^2+ug=v$. Then $\|g\|\le 1$.

*Proof.* Suppose $\|g\|>1$.
1. Rewrite $g^2=u(-g)+v$.
2. By the ultrametric inequality, $\|g\|^2\le\max(\|u\|\|g\|,\|v\|)$.
3. Since $\|u\|,\|v\|\le1<\|g\|$, the maximum is at most $\|g\|$. So $\|g\|^2\le\|g\|$.
4. But $\|g\|>1$ gives $\|g\|<\|g\|^2$, a contradiction.

## D3. `New.CMLattice.norm_a₁_le_one`

For `[PadicPlace p]` (with `PrimeSevenModEight d`, `C` explicit): $\|\iota_p(C.a_1)\|\le 1$.

*Proof.*
1. By `norm_disc_eq_one`, $\|\iota_p(a_1)^4-64\|=1$, so $\iota_p(a_1)^4-64$ lies in `valRingCp p`.
2. The integer 64 also lies in `valRingCp p`, so their sum $\iota_p(a_1)^4$ does too. That is, $\|\iota_p(a_1)\|^4\le1$.
3. Hence $\|\iota_p(a_1)\|\le 1$, since a nonnegative real whose fourth power is at most 1 is at most 1.

---

## D4. `New.CMLattice.IsTorsion`

A definition of a Prop. Parameters: `C : CMLattice d` (explicit), `u : ℂ` (explicit).

`C.IsTorsion u` means there is a natural number $n\neq0$ with $n u\in C.\Lambda$.

## D5. `New.CMLattice.torsionValue`

A noncomputable definition. Parameters: `C` (explicit), `n : ℕ`, `G : ℂ → ℂ`, `u : ℂ`. Its value in $\mathbb C$ is
$$\text{torsionValue}_C(n,G,u)=\big(C.\text{twistedTranslate}\ n\ u\ G\big)(0),$$
the twisted translate of degree $n$ by $u$, evaluated at $0$.

## D6. `New.CMLattice.IsTorsion.of_mem`

For $u\in C.\Lambda$ (with $C,u$ implicit), `C.IsTorsion u`. *Proof:* take $n=1$.

## D7. `New.CMLattice.IsTorsion.natCast_mul`

If `C.IsTorsion u` and $k\in\mathbb N$, then `C.IsTorsion (k*u)`.

*Proof.* Take the same $n$ as for $u$. Then $n(ku)=k\cdot(nu)\in\Lambda$, because $\Lambda$ is closed under natural multiples.

## D8. `New.CMLattice.IsTorsion.neg`

`C.IsTorsion u` implies `C.IsTorsion (-u)`. *Proof:* the same $n$ works, since $n(-u)=-(nu)\in\Lambda$.

## D9. `New.CMLattice.IsTorsion.add`

`C.IsTorsion u` and `C.IsTorsion v` imply `C.IsTorsion (u+v)`.

*Proof.* Let $m u\in\Lambda$ and $n v\in\Lambda$ with $m,n\neq0$. Use $mn\neq 0$. Then $mn(u+v)=n\cdot(mu)+m\cdot(nv)\in\Lambda$.

## D10. `New.CMLattice.IsTorsion.mul_of_isogeny`

Let $C,C'$ be CM lattices for the same $d$, $a,u\in\mathbb C$, $N\in\mathbb N$, with `h : C.IsIsogeny C'.periodPair a N` and `hu : C.IsTorsion u`. Then `C'.IsTorsion (a*u)`.

*Proof.* Use the first component of `h`: $a x\in C'.\Lambda$ for all $x\in C.\Lambda$. With $n u\in C.\Lambda$ this gives $a(nu)=n(au)\in C'.\Lambda$, so the same $n$ works.

## D11. `New.CMLattice.torsionValue_eq`

For $n\in\mathbb N$, $G:\mathbb C\to\mathbb C$, $u\in\mathbb C$:
$$\text{torsionValue}_C(n,G,u)=G(u)\cdot\exp\!\Big(-\frac{\pi\|u\|^2}{2\,C.\text{area}}\Big)^{n}.$$

*Proof.*
1. Compute $-\big((n\cdot H)(u,u)/2\big)=n\cdot\big(-\pi\|u\|^2/(2A)\big)$. This uses `hermitianForm_apply` and $u\bar u=\|u\|^2$.
2. Unfold `thetaShift` at $z=0$ (the shift in the argument vanishes).
3. Convert $\exp(n x)=\exp(x)^n$.

## D12. `New.CMLattice.torsionValue_mul`

For $m,n\in\mathbb N$, $F,G$, $u$:
$$\text{torsionValue}(m+n,F\cdot G,u)=\text{torsionValue}(m,F,u)\cdot\text{torsionValue}(n,G,u).$$
*Proof:* rewrite with D11 and apply `ring`.

## D13. `New.CMLattice.torsionValue_pow`

For $k,n\in\mathbb N$, $G$, $u$:
$$\text{torsionValue}(k n,G^k,u)=\text{torsionValue}(n,G,u)^k.$$
*Proof:* rewrite with D11 and apply `ring`.

## D14. `New.CMLattice.torsionValue_eq_mul_theta_pow`

Let $n\in\mathbb N$, $G$, $u,c\in\mathbb C$ be implicit, with $G(u)=\theta(u)^n\,c$ (where $\theta=C.\theta$). Then
$$\text{torsionValue}(n,G,u)=\text{torsionValue}(1,\theta,u)^n\cdot c.$$
*Proof:* rewrite both sides with D11, substitute $h$, and apply `ring`.

## D15. `New.CMLattice.torsionValue_comp_isogeny`

Let $C'$ be a CM lattice, $a\in\mathbb C$, $N\in\mathbb N$ (implicit), `h : C.IsIsogeny C'.periodPair a N`, and $n\in\mathbb N$, $G$, $u$. Then
$$C.\text{torsionValue}\big(nN,\ z\mapsto G(az),\ u\big)=C'.\text{torsionValue}(n,G,au).$$
*Proof.* Unfold `torsionValue` and use `twistedTranslate_comp_isogeny`, which says the twisted translate of degree $nN$ by $u$ of $z\mapsto G(az)$ is $z\mapsto C'.\text{twistedTranslate}\ n\ (au)\ G\ (az)$. At $z=0$ this is the claim.

## D16. `New.CMLattice.pi_mul_I_mul_riemannForm_eq`

For $n\in\mathbb N$, $u,v\in\mathbb C$:
$$\pi\, i\,\big(\text{riemannForm}(n\cdot H)\big)(u,v)=-\frac{n\pi i\,\mathrm{Im}(u\bar v)}{C.\text{area}}.$$

*Proof.*
1. Use $\mathrm{Im}(\bar u v)=-\mathrm{Im}(u\bar v)$.
2. The Riemann form is additive in $B$, so $E_{nH}=n\,E_H$.
3. Use `riemannForm_hermitianForm`: $E_H(u,v)=\mathrm{Im}(\bar u v)/A$.
4. Finish with `push_cast` and `ring`.

## D17. `New.CMLattice.torsionValue_twistedTranslate`

For $n\in\mathbb N$, $G$, $u,v\in\mathbb C$:
$$\text{torsionValue}\big(n,\ C.\text{twistedTranslate}\ n\ v\ G,\ u\big)=\exp\!\Big(-\frac{n\pi i\,\mathrm{Im}(u\bar v)}{C.\text{area}}\Big)\cdot\text{torsionValue}(n,G,u+v).$$

*Proof.*
1. Rewrite the exponential using D16 backwards.
2. The pair $(nH,\chi^n)$ is Appell–Humbert data, from `isAppellHumbert_multiplier` and `IsAppellHumbert.nsmul`. By `thetaShift_thetaShift`, $T_u(T_vG)=\exp(\pi i E_{nH}(u,v))\cdot T_{u+v}G$.
3. Evaluate at $0$.

## D18. `New.CMLattice.norm_torsionValue_twistedTranslate`

With `[PadicPlace p]`, for $n\in\mathbb N$, $G$, and implicit $u,v$ with `C.IsTorsion u` and `C.IsTorsion v`:
$$\big\|\iota_p\big(\text{torsionValue}(n,\ \text{twistedTranslate}\ n\ v\ G,\ u)\big)\big\|=\big\|\iota_p\big(\text{torsionValue}(n,G,u+v)\big)\big\|.$$

*Proof.*
1. Take $k,l\neq0$ with $ku,\,lv\in\Lambda$.
2. Set $c=\exp(\pi i E_{nH}(u,v))$. By `exp_riemannForm_pow_eq_one` (for the data $(nH,\chi^n)$), $c^{2kl}=1$, so $c$ has finite order.
3. Hence $\iota_p(c)$ has finite order in $\mathbb C_p$, so $\|\iota_p c\|=1$.
4. By D17 and D16, the left-hand torsion value is $c\cdot\text{torsionValue}(n,G,u+v)$. Take $\iota_p$ and the norm, which is multiplicative; $\|\iota_p c\|=1$ removes the factor.

## D19. `New.CMLattice.HasIntegralValues`

A definition of a Prop, with `[PadicPlace p]` and `p` implicit. Parameters: `C` (explicit), `n : ℕ`, `G : ℂ → ℂ`. It states:
$$\forall u\in\mathbb C,\ C.\text{IsTorsion}\ u\ \Rightarrow\ \|\iota_p(\text{torsionValue}(n,G,u))\|\le1.$$

The following four results are stated with `C` implicit.

## D20. `New.CMLattice.HasIntegralValues.mul`

If `C.HasIntegralValues m F` and `C.HasIntegralValues n G`, then `C.HasIntegralValues (m+n) (F*G)`.

*Proof.* For a torsion $u$, D12 and multiplicativity of $\iota_p$ and the norm give $\|\iota_p\,\text{tv}(m,F,u)\|\cdot\|\iota_p\,\text{tv}(n,G,u)\|$. Since the first factor is at most $1$, the product is at most the second factor, which is at most $1$.

## D21. `New.CMLattice.HasIntegralValues.pow`

If `C.HasIntegralValues n G` and $k\in\mathbb N$, then `C.HasIntegralValues (k*n) (G^k)`.

*Proof.* D13 turns the value into the $k$-th power of $\iota_p(\text{tv}(n,G,u))$. Its norm is the $k$-th power of a number in $[0,1]$.

## D22. `New.CMLattice.HasIntegralValues.comp_isogeny`

Let $C'$ be a CM lattice, $a\in\mathbb C$, $N,n\in\mathbb N$, $G$ implicit, `h : C.IsIsogeny C'.periodPair a N`, and `hG : C'.HasIntegralValues n G`. Then `C.HasIntegralValues (n*N) (z ↦ G (a*z))`.

*Proof.* For torsion $u$, D15 turns the torsion value into $C'.\text{torsionValue}(n,G,au)$. The point $au$ is $C'$-torsion by D10, so `hG` applies.

## D23. `New.CMLattice.HasIntegralValues.translate`

If `C.HasIntegralValues n G` and `C.IsTorsion v`, then `C.HasIntegralValues n (C.twistedTranslate n v G)`.

*Proof.* For torsion $u$, D18 reduces the norm to that of the torsion value of $G$ at $u+v$. The point $u+v$ is torsion by D9, so `hG` applies.

## D24. `New.CMLattice.squarePair`

A noncomputable definition, with `[PadicPlace p]`, `p` implicit. Parameters: `C`, `u : ℂ`. Its value in $\mathbb C_p\times\mathbb C_p$ is
$$\big(\iota_p(\text{torsionValue}(1,\theta,u))^2,\ \iota_p(\text{torsionValue}(1,\sigma,u))^2\big).$$

## D25. `New.CMLattice.squarePair_fst_eq_zero_iff`

$(C.\text{squarePair}\ u).1=0\iff u+C.t\in C.\Lambda$.

*Proof.* By D11 the torsion value is $\theta(u)\cdot\exp(\dots)$, and the exponential is nonzero. The map $\iota_p$ is injective, being a ring homomorphism out of a field. So the first component vanishes iff $\theta(u)=0$, which holds iff $u+t\in\Lambda$ by `theta_eq_zero_iff`.

## D26. `New.CMLattice.squarePair_snd_eq_zero_iff`

$(C.\text{squarePair}\ u).2=0\iff u\in C.\Lambda$. The proof is the same, using `sigma_eq_zero_iff`.

## D27. `New.CMLattice.squarePair_ne_zero`

For all $u$, `C.squarePair u ≠ 0`.

*Proof.* If both components vanished, then $u\in\Lambda$ (D26) and $u+t\in\Lambda$ (D25). Hence $t\in\Lambda$, contradicting `C.t_notMem`.

## D28. `New.CMLattice.norm_squarePair_add_of_mem`

If `C.IsTorsion u` and $l\in C.\Lambda$, then $\|\text{squarePair}(u+l)\|=\|\text{squarePair}(u)\|$. The norm on the product is the max norm.

*Proof.*
1. **Auxiliary claim.** Suppose $s=\pm1$ and $C.\text{twistedTranslate}\ 1\ l\ G=s\cdot G$. Then $\|\iota_p\,\text{tv}(1,G,u+l)\|=\|\iota_p\,\text{tv}(1,G,u)\|$.
   - Use D18 with $l$ torsion (D6) to rewrite the left side as the norm of $\text{tv}(1,s G,u)$.
   - For $s=1$ this is trivial. For $s=-1$ it is minus the torsion value, which has the same norm.
2. **For $\theta$.**
   - `twistedTranslate_theta_of_mem` gives translation by $l$ equal to multiplication by `C.multiplier l`.
   - `multiplier_eq_neg_sigmaSign` together with the fact that `sigmaSign` is always $\pm1$ shows `C.multiplier l` $=\pm1$.
3. **For $\sigma$.** `thetaShift_of_mem` with `sigma_mem_thetaSpace` gives translation by $l$ equal to multiplication by `sigmaSign l`, which is $\pm1$.
4. Both components are squares of such quantities, so the max of the norms agree.

## D29. `New.CMLattice.torsionValue_two_mul`

For $G$, $u$: $\text{torsionValue}(1,G,2u)=\text{torsionValue}(4,\ z\mapsto G(2z),\ u)$.

*Proof.* D15 applied to the isogeny `isIsogeny_two` (multiplication by $2$ of degree $4$ from $C$ to itself), with $n=1$, read backwards.

## D30. `New.CMLattice.torsionValue_theta_two_mul` (assuming `PrimeSevenModEight d`)

$\text{tv}(1,\theta,2u)=\text{tv}(1,\theta,u)^4-\text{tv}(1,\sigma,u)^4$.

*Proof.* Apply D29, expand by D11, use `theta_two_mul` ($\theta(2z)=\theta(z)^4-\sigma(z)^4$), and apply `ring`.

## D31. `New.CMLattice.torsionValue_sigma_two_mul_sq` (assuming `PrimeSevenModEight d`)

Writing $\theta_u=\text{tv}(1,\theta,u)$ and $\sigma_u=\text{tv}(1,\sigma,u)$:
$$\text{tv}(1,\sigma,2u)^2=\theta_u^2\,\sigma_u^2\,\big(4\theta_u^4+a_1^2\,\theta_u^2\sigma_u^2+4\sigma_u^4\big).$$

*Proof.* Apply D29 and D11, expand powers, use `sigma_two_mul_sq`, and apply `ring`.

## D32. `New.CMLattice.squarePair_two_mul` (assuming `PrimeSevenModEight d`)

$C.\text{squarePair}(2u)=\text{doublingForms}(\iota_p(a_1))\,(C.\text{squarePair}\ u)$.

*Proof.* Compare components.
- The first component follows from D30 and the ring homomorphism properties of $\iota_p$.
- The second follows from applying $\iota_p$ to D31.

## D33. `New.CMLattice.squarePair_two_pow_mul` (assuming `PrimeSevenModEight d`)

For $u$ and $j\in\mathbb N$: $C.\text{squarePair}(2^j u)=(\text{doublingForms}(\iota_p a_1))^{[j]}(C.\text{squarePair}\ u)$.

*Proof.* Induction on $j$. The case $j=0$ is trivial. For the step, write $2^{j+1}u=2\cdot(2^ju)$, use D32, and apply the induction hypothesis.

## D34. `New.CMLattice.norm_squarePair_two_pow_mul` (assuming `PrimeSevenModEight d`)

$\|\text{squarePair}(2^ju)\|=\|\text{squarePair}(u)\|^{4^j}$.

*Proof.* Induction on $j$. In the step, use D32 and `norm_doublingForms`, which gives $\|\text{doublingForms}\ c\ w\|=\|w\|^4$. Its hypotheses are $\|c\|\le1$ (D3) and $\|c^4-64\|=1$ (`norm_disc_eq_one`), applied to $c=\iota_p a_1$. Then use the induction hypothesis and $4^{j+1}=4^j\cdot4$.

## D35. `New.CMLattice.exists_ne_two_pow_modEq`

For $n\in\mathbb N$ with $n\ne0$: there exist $i,j\in\mathbb N$ with $i\neq j$ and $2^i\equiv2^j\pmod n$ in $\mathbb Z$.

*Proof.* The ring $\mathbb Z/n$ is finite for $n\ne0$. By pigeonhole, the map $i\mapsto 2^i\bmod n$ from the infinite set $\mathbb N$ is not injective. Translate equality in $\mathbb Z/n$ to a congruence.

## D36. `New.CMLattice.norm_squarePair` (assuming `PrimeSevenModEight d`)

For `C.IsTorsion u` (and `[PadicPlace p]`): $\|\text{squarePair}(u)\|=1$.

*Proof.*
1. Take $n\ne0$ with $nu\in\Lambda$. By D35 take $i\ne j$ with $2^i\equiv2^j\pmod n$. So $2^j-2^i=nk$ for some $k\in\mathbb Z$.
2. Then $2^ju=2^iu+k\cdot(nu)$.
3. The point $2^iu$ is torsion (D7) and $k\cdot(nu)\in\Lambda$. By D28, $\|\text{squarePair}(2^ju)\|=\|\text{squarePair}(2^iu)\|$.
4. By D34, $\|s\|^{4^j}=\|s\|^{4^i}$ where $s=\text{squarePair}(u)$.
5. Suppose $\|s\|\ne1$. We have $\|s\|>0$ by D27, so injectivity of $x\mapsto x^m$ for the base $\|s\|$ gives $4^j=4^i$, hence $i=j$, a contradiction.

## D37. `New.CMLattice.max_norm_torsionValue` (assuming `PrimeSevenModEight d`)

For `C.IsTorsion u`: $\max\big(\|\iota_p\,\text{tv}(1,\sigma,u)\|,\ \|\iota_p\,\text{tv}(1,\theta,u)\|\big)=1$.

*Proof.*
1. The square of the max equals the max of the squares, which is $\|\text{squarePair}(u)\|$ by definition of the product norm. This is $1$ by D36.
2. Since the max is nonnegative and its square is $1$, the max is $1$.

## D38. `New.CMLattice.hasIntegralValues_sigma` (assuming `PrimeSevenModEight d`)

`C.HasIntegralValues 1 C.σ`. *Proof:* by D37 the max is $1$, so the $\sigma$-norm is at most $1$.

## D39. `New.CMLattice.hasIntegralValues_theta` (assuming `PrimeSevenModEight d`)

`C.HasIntegralValues 1 C.θ`. *Proof:* as D38, using the other entry of the max.

## D40. `New.CMLattice.torsionValue_translatedYThetaCube_sq_add` (assuming `PrimeSevenModEight d`)

Let $G=C.\text{translatedYThetaCube}$, $\theta_u=\text{tv}(1,\theta,u)$, $\sigma_u=\text{tv}(1,\sigma,u)$ and $g_u=\text{tv}(3,G,u)$. Then
$$g_u^2+a_1\,\theta_u\,\sigma_u^2\,g_u=\sigma_u^6+\theta_u^4\sigma_u^2.$$

*Proof.* Rewrite all torsion values with D11. The identity is $\exp(-\pi\|u\|^2/(2A))^6$ times the identity `translatedYThetaCube_sq_add` at $u$, i.e. $G(u)^2+a_1\sigma(u)^2\theta(u)G(u)=\sigma(u)^6+\sigma(u)^2\theta(u)^4$. Conclude by `linear_combination`.

## D41. `New.CMLattice.hasIntegralValues_translatedYThetaCube` (assuming `PrimeSevenModEight d`)

`C.HasIntegralValues 3 C.translatedYThetaCube`.

*Proof.* Fix a torsion $u$.
1. Put $\theta_u=\iota_p\,\text{tv}(1,\theta,u)$ and $\sigma_u=\iota_p\,\text{tv}(1,\sigma,u)$. Both have norm at most $1$ (D39, D38).
2. Hence $\|\iota_p(a_1)\theta_u\sigma_u^2\|\le1$, using D3.
3. Also $\|\sigma_u^6+\theta_u^4\sigma_u^2\|\le1$, by the ultrametric inequality.
4. Apply $\iota_p$ to D40. This shows $g=\iota_p\,\text{tv}(3,G,u)$ satisfies $g^2+(\iota_p(a_1)\theta_u\sigma_u^2)\,g=\sigma_u^6+\theta_u^4\sigma_u^2$.
5. D2 gives $\|g\|\le1$.

## D42. `New.CMLattice.hasIntegralValues_monomialSection` (assuming `PrimeSevenModEight d`)

For $x=(a,b,c)\in\mathbb N\times\mathbb N\times\mathbb N$: `C.HasIntegralValues (monomialDeg x) (C.monomialSection x)`. Here $\text{monomialDeg}\ x=a+2b+3c$ and $\text{monomialSection}\ x=\theta^a\cdot\big((\sigma^2)^b\cdot G^c\big)$.

*Proof.* Destructure $x$ into $(a,b,c)$ and combine:
- D39 with `pow` (D21) gives degree $a\cdot1$ for $\theta^a$.
- D38 with `pow` twice gives degree $b\cdot(2\cdot1)$ for $(\sigma^2)^b$.
- D41 with `pow` gives degree $c\cdot3$ for $G^c$.
- Combine with `mul` (D20), first the last two factors and then with $\theta^a$.

The total degree $a\cdot1+(b\cdot(2\cdot1)+c\cdot3)$ simplifies to $a+2b+3c$ by `simp`, using `mul_one` and `add_assoc`.
