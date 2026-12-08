---
module: "src/Lib/CM/ConjugateCurve.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "94ec78a48d0530771dbf7e5e4f9861e5fc020aaf3ad8ecb3745122043c7402a3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 31, "undecided": 15, "verified": 12, "wrong": 4}
---

# Account of the module

## Setting

- Everything lies in the namespace `New`. The opened namespaces are `PowerSeries`, `CMLattice`, `PeriodPair` and `Submodule`.
- $\mathbb C⟦X⟧$ denotes `PowerSeries ℂ`, and $d/dX$ the formal derivative of power series.
- All types are in `Type`: $\mathbb C$, `QuadField d`, and `CMLattice d : Type`.
- Notation for a CM lattice $C$ (data from the reference material):
  - $C.\theta$, $C.\sigma$ are its theta and sigma functions.
  - $C.t$, $C.a_1$ are the 2-torsion point and the square root of $12\wp(t)$.
  - $C.\Lambda$ is the period lattice.
  - `translatedX`, `translatedY`, `translatedYThetaCube` are as in the reference material.
  - $C.g_2$, $C.g_3$ are those of `C.periodPair`.
- Writing $\sigma(a)$ means applying the automorphism.
- The only definitions in the module are D1 and D14, and both are noncomputable. Everything else is a theorem.

**First part** (D1–D7). The variables are $d,d'\in\mathbb N$ implicit, $C:\text{CMLattice } d$ implicit, $\sigma:\mathbb C\simeq+*\mathbb C$ explicit, and $C':\text{CMLattice } d'$ implicit. There is no `PrimeSevenModEight` hypothesis in this part. The map $\sigma$ is used as a ring homomorphism $\mathbb C\to\mathbb C$ via coercion.

**Second part** (section `ConjugateCurve`, namespace `New`; D8 onward). The variables, in order, are:
- $d,d'$ implicit;
- $C,D:\text{CMLattice } d$ implicit;
- $a\in\mathbb C$ implicit;
- the instance `[PrimeSevenModEight d]`;
- $\sigma:\mathrm{Gal}(\mathbb C/\text{QuadField } d)$, i.e. a field automorphism of $\mathbb C$ fixing `QuadField d`, explicit.

The instance is carried by every declaration of this part mentioning $d$, except those marked "omitted" (D11, D16, D22, D23, D24). Where $\sigma$ is passed to results of the first part it is coerced to a ring equivalence. Inside `namespace CMLattice`, from D12 on, the variable $C$ is made explicit. After D21 both $C$ and $D$ are made explicit.

Standard facts about the maps that are used repeatedly:
- `taylorVia ι f` is the Taylor series of $f$ at $0$ with $\iota$ applied to the coefficients, and `taylorVia (id)` $=$ `taylorAtZero`.
- The rescaling relation: $\text{taylorAtZero}(z\mapsto f(az))=\text{rescale}_a(\text{taylorAtZero} f)$.

---

## D1. `New.thetaQuotient`

A noncomputable definition. The arguments, in order, are $C:\text{CMLattice } d$, $\sigma:\mathbb C\simeq+*\mathbb C$ and $C':\text{CMLattice } d'$, all explicit. The value lies in $\mathbb C⟦X⟧$ and is
$$\text{thetaQuotient}\ C\ \sigma\ C' \;=\; \text{taylorAtZero}(C'.\theta)\cdot\big(\text{taylorVia}\ \sigma\ C.\theta\big)^{-1}.$$
The inverse is the inverse in the power series ring over the field $\mathbb C$.

## D2. `New.map_taylorAtZero_translatedX_and_translatedY`

Hypothesis: $C'.a_1=\sigma(C.a_1)$. Conclusion: both
$$(\text{taylorAtZero } C.\text{translatedX}).\text{map}\,\sigma=\text{taylorAtZero } C'.\text{translatedX}$$
and the same statement for `translatedY`.

*Proof.*
- Show, by induction on $n$ and for every series $a$, that $\text{coeff}_n(a\cdot\text{taylorVia}\,\sigma\,C.\text{translatedX})=\text{coeff}_n(a\cdot\text{taylorAtZero}\,C'.\text{translatedX})$, and likewise for `translatedY`.
- Base case: the constant terms vanish, since both functions vanish at $0$.
- Step: write $\text{coeff}_{n+1}f=\text{coeff}_n(f')/(n+1)$. The Leibniz rule and the differential equations of the Taylor series, `derivative_taylorVia_translatedX` and `derivative_taylorVia_translatedY`, give
  - $(aX)'=2aY+(a'+a\,a_1)X$,
  - $(aY)'=a+3aX^2+(a'-a\,a_1)Y$.
  Here $a_1$ is $\sigma(C.a_1)$ on the left and $C'.a_1$ on the right, and these agree by hypothesis.
- Apply the induction hypothesis to the new multipliers. For the $X^2$ term, write $X^2=X\cdot X$ and use the induction hypothesis twice.
- Take $a=1$ and use `PowerSeries.ext`.

## D3. `New.taylorAtZero_monomialSection`

Hypotheses: $C'.a_1=\sigma(C.a_1)$ and $j\in\mathbb N\times\mathbb N\times\mathbb N$. Conclusion:
$$\text{taylorAtZero}(C'.\text{monomialSection } j)=\text{thetaQuotient}\ C\ \sigma\ C'^{\,\text{monomialDeg } j}\cdot\text{taylorVia}\ \sigma\ (C.\text{monomialSection } j).$$

*Proof.*
- From D2 get the $X$ and $Y$ series statements.
- Show $\text{thetaQuotient}\cdot\text{taylorVia}\,\sigma\,C.\theta=\text{taylorAtZero}\,C'.\theta$. This holds because the constant coefficient $\sigma(\theta(0))=1$ is nonzero, so the series is invertible.
- Expand both sides with `taylorAtZero_monomialSection_eq`, which gives $\theta^{\deg}\cdot(X^{b}Y^{c})$.
- Push the ring homomorphism `map` through, substitute the $X,Y$ and $\theta$ identities, and rearrange with `mul_pow`.

## D4. `New.exists_conjugate_factor_of_mem`

Hypothesis: $z\in\mathbb C$ with $z+C'.t\in C'.\Lambda$. No hypothesis on $a_1$ is made. Conclusion: there is $\mu\ne0$ such that
- $C'.\theta(z)=\mu\,\sigma(C.\theta(C.t))$;
- $C'.\sigma(z)^2=\mu^2\,\sigma(C.\sigma(C.t)^2)$;
- $C'.\text{translatedYThetaCube}(z)=\mu^3\,\sigma(C.\text{translatedYThetaCube}(C.t))$.

*Proof.*
- Here $C'.\theta(z)=0$ and $C.\theta(C.t)=0$, the latter because $t+t\in\Lambda$.
- The relation `translatedYThetaCube_sq_add` gives $G'(z)^2=\sigma'(z)^6$, and, after applying $\sigma$ to the $C$-relation at $t$, $\sigma(G(t))^2=\sigma(\sigma_C(t))^6$.
- $C'.\sigma(z)\ne0$ because $z\notin\Lambda'$. This uses $z+t\in\Lambda'$, $t\notin\Lambda'$ and `sigma_eq_zero_iff`.
- $\sigma(\sigma_C(t))\ne0$, so $\sigma(G(t))\ne0$.
- Put $r=G'(z)/\sigma(G(t))$ and $q=\sigma'(z)/\sigma(\sigma_C(t))$. Then $r^2=q^6$.
- Take $\mu=r/q^2$. Then $\mu^2=q^2$ and $\mu^3=r$, and $\mu\neq 0$ since $q\ne0$.
- The three identities follow by direct computation.

## D5. `New.exists_conjugate_point_of_notMem`

Hypotheses: $C'.a_1=\sigma(C.a_1)$, and $z$ with $z+C'.t\notin C'.\Lambda$. Conclusion: there are $u\in\mathbb C$ and $\mu\ne0$ with
- $C'.\theta(z)=\mu\,\sigma(C.\theta(u))$;
- $C'.\sigma(z)^2=\mu^2\sigma(C.\sigma(u)^2)$;
- $C'.\text{translatedYThetaCube}(z)=\mu^3\sigma(C.\text{translatedYThetaCube}(u))$.

*Proof.*
- Apply $\sigma^{-1}$ to the Weierstrass equation of $C'$ at $z$ (`weierstrass_equation`).
- Using $a_1$-compatibility, the definition of `translatedY`, `g₂_eq` and `g₃_eq`, this gives $y^2=4x^3-g_2x-g_3$ for the lattice of $C$. Here $x=\sigma^{-1}(C'.\text{translatedX}(z))+\wp_C(t)$ and $y=\sigma^{-1}(\wp'_{C'}(z+t'))$.
- `PeriodPair.exists_weierstrassP_eq_of_cubic` gives $w\notin C.\Lambda$ with $\wp(w)=x$ and $\wp'(w)=y$.
- Set $u=w-C.t$. Then $\sigma(\text{translatedX}_C(u))=\text{translatedX}_{C'}(z)$ and similarly for $Y$.
- $\theta'(z)\ne0$ and $\sigma(\theta_C(u))\ne0$.
- Take $\mu=\theta'(z)/\sigma(\theta_C(u))$. The three identities follow from `sigma_sq_eq_and_translatedYThetaCube_eq` applied to both curves.

## D6. `New.exists_conjugate_point`

Hypotheses: $C'.a_1=\sigma(C.a_1)$ and $z\in\mathbb C$. Conclusion: there are $u$ and $\mu\neq 0$ such that
- $C'.\theta(z)=0\Rightarrow u=C.t$, and
- the three identities of D5 hold.

*Proof.* Split on whether $z+C'.t\in C'.\Lambda$. If it is, use D4 with $u=C.t$. If not, use D5; the implication $\theta'(z)=0\to u=C.t$ holds vacuously, by `theta_eq_zero_iff`.

## D7. `New.exists_conjugate_section`

Hypotheses: $C'.a_1=\sigma(C.a_1)$ and $z\in\mathbb C$. Conclusion: there are $u$ and $\mu\ne0$ such that $C'.\theta(z)=0\to u=C.t$, and for all $m$ and $f\in C.\text{sections}\ m$ there is $g\in C'.\text{sections}\ m$ with
- $\text{taylorAtZero}\ g=\text{thetaQuotient}\ C\ \sigma\ C'^{\,m}\cdot\text{taylorVia}\ \sigma\ f$, and
- $g(z)=\mu^m\,\sigma(f(u))$.

*Proof.*
- Take $u,\mu$ from D6.
- Prove the stronger statement that $f$ is differentiable and such a $g$ exists, by `span_induction`. This uses `sections_le_span_monomialSection`, which puts $f$ in the span of the monomial sections of exponents in `spanningExponents m`.
- Generators $f=C.\text{monomialSection } j$, where $m=\text{monomialDeg } j$: take $g=C'.\text{monomialSection } j$. It lies in the right sections by `monomialSection_mem`. The series identity is D3. The value identity comes from the three identities of D6 together with the definition of the monomial.
- Zero: take $g=0$.
- Sum: take $g_1+g_2$.
- Scalar multiple $c f$: take $\sigma(c)\,g$.

---

## D8. `New.exists_conj_isogeny_sections`

Setting: $\sigma\in\mathrm{Gal}(\mathbb C/\text{QuadField } d)$, $C,D$ at level $d$, $C',D'$ at level $d'$, $N\in\mathbb N$, and $a$ as above. Hypotheses:
- $C'.a_1=\sigma(C.a_1)$;
- $D'.a_1=\sigma(D.a_1)$;
- `C.IsIsogeny D.periodPair a N`.

Conclusion: there are $A\in C'.\text{sections}(2N)$ and $B\in C'.\text{sections}(N)$ with
1. $A(0)=0$;
2. $B(0)=1$;
3. $A(C'.t)=0\Rightarrow a\,C.t\in D.\Lambda$;
4. $\text{taylorAtZero } B=\text{thetaQuotient } C\ \sigma\ C'^{\,N}\cdot\text{taylorVia}\ \sigma\ (z\mapsto D.\theta(az))$;
5. for all $z$: $A(z)\,D'.\theta(\sigma(a)z)^2=D'.\sigma(\sigma(a)z)^2\,B(z)^2$.

*Proof.*
- Apply D7 at $z=C'.t$. Since $\theta'(t')=0$ (`theta_eq_zero_iff`, `two_t_mem`), we get $u=C.t$ and some $\mu\ne0$.
- For each $j$, apply the transport to the section $z\mapsto D.\text{monomialSection } j(az)$. It lies in $C.\text{sections}(\deg j\cdot N)$ by `comp_mul_mem_sections`.
- Take $A$ from $j=(0,1,0)$ (the monomial $\sigma_D^2$) and $B$ from $j=(1,0,0)$ ($\theta_D$).
- The two sides of (5) are entire and have the same Taylor series. This follows from D3 for $D,D'$, the rescale relation, and the series formulas for $A,B$. Hence they are equal by `eq_of_taylorAtZero_eq`.
- (1) and (2) come from the constant coefficients of the series formulas. The constant coefficient of `thetaQuotient` is $1$, $\sigma_D(0)=0$ and $\theta_D(0)=1$.
- (3): $A(t')=\mu^{2N}\sigma(\sigma_D(aC.t)^2)$ with $\mu\ne 0$. If this vanishes then $\sigma_D(aC.t)=0$, so $aC.t\in D.\Lambda$ by `sigma_eq_zero_iff`.

## D9. `New.conj_isogeny_mul_mem_lattice`

Same data and hypotheses $hC$, $hD$, $ha$ as D8. Additional hypothesis: $l\in C'.\Lambda$. Conclusion: $\sigma(a)\,l\in D'.\Lambda$.

*Proof.*
- Take $A,B$ from D8.
- $A(l)=0$: apply the quasi-periodicity of sections to $A(0+l)$ and use $A(0)=0$.
- $B(l)\ne0$: periodicity gives $B(l)=(\text{nonzero factor})\cdot B(0)$. The factor is nonzero because `isAppellHumbert_multiplier.ne_zero` and the exponential are nonzero, and $B(0)=1$.
- Identity (5) at $l$ gives $\sigma_{D'}(\sigma(a)l)^2=0$. Then `sigma_eq_zero_iff` applies.

## D10. `New.mul_t_mem_of_conj_isogeny_mul_t_mem`

Same data as D8. Hypotheses: $hC$, $hD$, $ha$, and $\sigma(a)\,C'.t\in D'.\Lambda$. Conclusion: $a\,C.t\in D.\Lambda$.

*Proof.*
- $D'.\theta(\sigma(a)t')\ne0$: otherwise $\sigma(a)t'+D'.t\in D'.\Lambda$, so $D'.t\in D'.\Lambda$ by `add_mem_cancel_left`, contradicting `t_notMem`.
- Identity (5) at $z=t'$ has right side $0$, since $\sigma_{D'}(\sigma(a)t')=0$. So $A(t')=0$.
- Property (3) of D8 gives the conclusion.

## D11. `New.map_eq_self_of_mem_quadInt` (omitted `PrimeSevenModEight`; attributes simp, grind)

Hypotheses: $\sigma\in\mathrm{Gal}(\mathbb C/\text{QuadField } d)$ and $a\in\text{quadInt } d$. Conclusion: $\sigma(a)=a$.

*Proof.* Write $a$ as the image of an element $x$ of `QuadField d`, which is possible by definition of `quadInt`. Then use that $\sigma$ commutes with the algebra map.

## D12. `New.CMLattice.exists_galConjugate_of_g₂_g₃`

Arguments: $C$ explicit, then $\sigma$, $L:\text{PeriodPair}$, $hg_2: L.g_2=\sigma(C.g_2)$ and $hg_3: L.g_3=\sigma(C.g_3)$. Conclusion: there is $C':\text{CMLattice } d$ with $C'.\text{periodPair}=L$ and $C'.a_1=\sigma(C.a_1)$.

*Proof.*
1. Use `exists_weierstrassP_eq_of_cubic` with $x=\sigma(\wp_C(C.t))$ and $y=0$. The cubic holds by $\sigma$ applied to `g₃_eq` and $hg_3$. This gives $t\notin L.\text{lattice}$ with $\wp_L(t)=\sigma(\wp_C(C.t))$ and $\wp'_L(t)=0$.
2. Then $L.g_2=12\wp_L(t)^2-4$ (from $hg_2$ and `g₂_eq`), and $t+t\in L.\text{lattice}$ by `derivWeierstrassP_eq_zero_iff`. Also $\sigma(C.a_1)^2=12\wp_L(t)$.
3. These facts define a `CMLattice 0` (level $0$, so the two quadratic-integer conditions are void), with period pair $L$, point $t$ and $a_1=\sigma(C.a_1)$. Call it $D_0$.
4. For $a\in\text{quadInt } d$, `exists_isIsogeny_of_mul_mem_lattice` applied to `C.mul_mem_of_quadInt` gives $N$ with $C.\text{IsIsogeny } C.\text{periodPair}\ a\ N$. Apply D9 and D10 with $C'=D'=D_0$ (both hypotheses hold by `rfl`). Then rewrite $\sigma(a)=a$ by D11. This yields: $a\cdot L.\text{lattice}\subseteq L.\text{lattice}$, and $a\,t\in L.\text{lattice}\Rightarrow a\,C.t\in C.\Lambda$.
5. Apply this to $\omega=\text{quadGen } d$ and $\bar\omega$, using `quadGen_mem_quadInt` and `conj_mem_quadInt`. Together with `C.quadGen_mem_quadInt`-type non-membership $\omega C.t,\bar\omega C.t\notin C.\Lambda$ from `C.quadGen_mul_t_notMem`, this shows $\omega t,\bar\omega t\notin L$.
6. So $D_0$ extends to a `CMLattice d` with the same period pair, $t$ and $a_1$, and stability under quadratic integers.

## D13. `New.CMLattice.exists_galConjugate`

Arguments: $C$ explicit and $\sigma$. Conclusion: there is $C'$ with $C'.a_1=\sigma(C.a_1)$.

*Proof.* The discriminant $\sigma(C.g_2)^3-27\sigma(C.g_3)^2$ is nonzero. This follows from injectivity of $\sigma$ and `weierstrass_disc_ne_zero`. So `exists_lattice_of_g₂_g₃` gives a period pair $L$ with $L.g_2=\sigma(C.g_2)$ and $L.g_3=\sigma(C.g_3)$. Then use D12.

## D14. `New.CMLattice.galConjugate`

A noncomputable definition with arguments $C$ and $\sigma$ (explicit). Its value is `CMLattice d`, the element chosen by `Classical.choose` from D13.

## D15. `New.CMLattice.galConjugate_a₁`

Arguments $C,\sigma$. Conclusion: $(C.\text{galConjugate}\ \sigma).a_1=\sigma(C.a_1)$. This is the specification of the chosen element in D13.

## D16. `New.CMLattice.exists_eq_const_mul_twistedTranslate_theta` (omitted `PrimeSevenModEight`; no $\sigma$)

Arguments: $C:\text{CMLattice } d$, and $E:\text{CMLattice } e$ with $e,m\in\mathbb N$, $f:\mathbb C\to\mathbb C$, $u,a\in\mathbb C$. Hypotheses:
- $a\ne0$;
- $(z\mapsto E.\text{twistedTranslate } 1\ u\ E.\theta\ (az))\in C.\text{sections } m$;
- $f\in C.\text{sections } m$;
- for all $z$: $E.\text{twistedTranslate } 1\,u\,E.\theta(az)=0\Rightarrow f(z)=0$.

Conclusion: there is $c\in\mathbb C$ with $f(z)=c\cdot E.\text{twistedTranslate } 1\,u\,E.\theta(az)$ for all $z$.

*Proof.* Apply `exists_mul_eq_of_mem_sections` with $k=0$ and $S$ the submodule of constants (using `sections_zero_le_const`). It gives a constant function $q=c$ with $q\cdot g=f$, where $g$ is the given section.

## D17. `New.rescale_thetaQuotient_of_conj_isogeny`

Additional instance `[PrimeSevenModEight d']`. Data: $\sigma$, $C,D$ at level $d$, $C',D'$ at level $d'$, $N$, $a$. Hypotheses:
- $C'.a_1=\sigma(C.a_1)$;
- $D'.a_1=\sigma(D.a_1)$;
- `C.IsIsogeny D.periodPair a N`;
- $a\ne0$;
- `C'.IsIsogeny D'.periodPair (σ a) N`.

Conclusion: $\text{rescale}_{\sigma(a)}(\text{thetaQuotient } D\ \sigma\ D')=\text{thetaQuotient } C\ \sigma\ C'^{\,N}$.

*Proof.*
- Take $A,B$ from D8.
- If $D'.\theta(\sigma(a)z)=0$, then $\sigma(a)z\notin D'.\Lambda$, since otherwise $t'\in\Lambda'$. So $\sigma_{D'}(\sigma(a)z)\ne0$, and identity (5) forces $B(z)=0$.
- Both $B$ and $z\mapsto D'.\theta(\sigma(a)z)$ lie in $C'.\text{sections } N$. The latter is `comp_mul_mem_sections` for the isogeny applied to `D'.theta_mem`. By D16 with $u=0$ and $B(0)=1$, $B=z\mapsto D'.\theta(\sigma(a)z)$.
- D3 for $(D,D')$ with $j=(1,0,0)$ gives $\text{taylorAtZero } D'.\theta=\text{thetaQuotient } D\ \sigma\ D'\cdot\text{taylorVia}\ \sigma\ D.\theta$.
- Property (4) of D8 and the rescale relation give $\text{rescale}_{\sigma a}(\text{taylorAtZero } D'.\theta)=\text{thetaQuotient } C\ \sigma\ C'^{\,N}\cdot\text{rescale}_{\sigma a}(\text{taylorVia}\ \sigma\ D.\theta)$.
- Substitute the first formula and expand the multiplicative map `rescale`. Cancel the common factor $\text{rescale}_{\sigma a}(\text{taylorVia}\,\sigma\,D.\theta)$, which is nonzero because its constant coefficient is $1$.

## D18. `New.one_lt_norm_quadGen`

With `[PrimeSevenModEight d]`: $1<\|\text{quadGen } d\|$.

*Proof.* $d\equiv7\pmod 8$ and $d$ prime imply $d>3$. Computing $\|\omega\|^2=(1+d)/4$ gives $>1$, and the claim follows by `nlinarith`.

## D19. `New.CMLattice.thetaQuotient_eq_one`

Setting: $\sigma\in\mathrm{Gal}(\mathbb C/\text{QuadField } d)$ explicit, $C,D$ implicit at level $d$. Hypothesis: $D.a_1=\sigma(C.a_1)$. Conclusion: $\text{thetaQuotient } C\ \sigma\ D=1$.

*Proof.* Write $q=\text{thetaQuotient } C\ \sigma\ D$ and argue by contradiction.
- $q-1\ne0$, so $q-1=X^nW$ with $X\nmid W$ (`WfDvdMonoid.max_power_factor`).
- Let $\omega=\text{quadGen } d\in\text{quadInt}$. By D18, $\|\omega\|>1$, so $\omega\ne0$.
- `exists_isIsogeny_of_mul_mem_lattice` gives $N$ with `C.IsIsogeny C.periodPair ω N`. The area condition gives $\omega\bar\omega=N$.
- Since $\sigma(\omega)=\omega$ (D11), `D.IsIsogeny D.periodPair (σ ω) N` holds.
- D17 with $C,C\to$ level-$d$ lattices $C,C$ and $D,D$ gives $\text{rescale}_\omega(q)=q^N$. Hence $\text{rescale}_\omega(q-1)=q^N-1$.
- Using $q^N-1=(q-1)\sum_{i<N}q^i$, we get $\text{rescale}_\omega(X^nW)=X^n\,W\sum_{i<N}q^i$.
- Compare the coefficients of $X^n$. Since $q$ has constant coefficient $1$, $\sum q^i$ has constant coefficient $N$, so $\omega^n\,W(0)=W(0)N$.
- $W(0)\ne0$, so $\omega^n=N=\omega\bar\omega$.
- Taking norms gives $\|\omega\|^n=\|\omega\|^2$, so $n=2$.
- Then $\omega^2=\omega\bar\omega$ gives $\omega=\bar\omega$, which is false because the imaginary part of $\omega$ is $\sqrt d/2\ne0$.

## D20. `New.CMLattice.taylorAtZero_monomialSection_eq_taylorVia`

Arguments: $\sigma$ explicit, $C,D$ implicit (binders), hypothesis $D.a_1=\sigma(C.a_1)$, and $j\in\mathbb N^3$. Conclusion: $\text{taylorAtZero}(D.\text{monomialSection } j)=\text{taylorVia}\ \sigma\ (C.\text{monomialSection } j)$.

*Proof.* D3 with the factor $\text{thetaQuotient}=1$ (D19).

## D21. `New.CMLattice.taylorAtZero_theta_eq_taylorVia`

Hypothesis $D.a_1=\sigma(C.a_1)$. Conclusion: $\text{taylorAtZero } D.\theta=\text{taylorVia}\ \sigma\ C.\theta$.

*Proof.* D20 with $j=(1,0,0)$, since `monomialSection (1,0,0)` is $\theta$.

## D22. `New.CMLattice.twistedTranslate_add_self_apply_neg` (omitted `PrimeSevenModEight`)

Arguments: $C$ and $u\in\mathbb C$, both explicit. Conclusion: $C.\text{twistedTranslate } 1\,(u+u)\,C.\theta\,(-u)=C.\theta(u)$.

*Proof.* Unfold the twisted translation. The exponential factor is $\exp(-(H(u+u)(-u)+H(u+u)(u+u)/2))$. By bilinearity, $H(u+u)(-u)=-2H(u)(u)$ and $H(u+u)(u+u)/2=2H(u)(u)$, so the exponent is $0$. Also $-u+(u+u)=u$.

## D23. `New.CMLattice.twistedTranslate_add_self_apply_zero` (omitted `PrimeSevenModEight`)

Arguments: $C$ explicit, $u$ implicit. Hypothesis: $C.\theta(u)=0$. Conclusion: $C.\text{twistedTranslate } 1\,(u+u)\,C.\theta\,0=-1$.

*Proof.*
- $u+t\in\Lambda$ by `theta_eq_zero_iff`.
- $u+u=(u+t)+((u+t)-(t+t))\in\Lambda$ and $(u+u)/2-t=(u+t)-(t+t)\in\Lambda$.
- By `twistedTranslate_theta_eq_neg_iff`, $\text{twistedTranslate } 1\,(u+u)\,\theta=-\theta$.
- Evaluate at $0$ using `theta_zero`.

## D24. `New.CMLattice.twistedTranslate_theta_add_two_mul` (omitted `PrimeSevenModEight`)

Arguments: $C$, and implicit $u,l\in\mathbb C$, $N\in\mathbb N$. Hypotheses: $N u\in C.\Lambda$ and $l\in C.\Lambda$. Conclusion: $C.\text{twistedTranslate } 1\,(u+2Nl)\,C.\theta=C.\text{twistedTranslate } 1\,u\,C.\theta$.

*Proof.*
- $Nl\in\Lambda$ and $2Nl\in\Lambda$.
- `multiplier(2Nl)=1`. By `multiplier_eq_neg_sigmaSign` it equals $-\text{sigmaSign}(t+t+2Nl)$. Since $(t+t+2Nl)/2=t+Nl\notin\Lambda$, the sign is $-1$.
- By `le_dualLattice`, the Riemann form value $E(Nu,l)$ is an integer $k$. Thus $E(u,2Nl)=2k$, using `riemannForm_hermitianForm`. The phase $\exp(-\pi i\cdot2k)=1$.
- Apply `thetaShift_add_eq_smul_of_mem` to $\theta\in$ sections, with $2Nl\in\Lambda$. The scalar $\exp(-\pi i E(u,2Nl))\cdot\chi(2Nl)$ equals $1$.

## D25. `New.CMLattice.twistedTranslate_theta_eq_of_isIntegral`

Arguments: $C$ explicit; $\Omega\in\mathbb C$; $e,m\in\mathbb N$; $s,s'\in\text{QuadField } d$ (cast to $\mathbb C$). Hypotheses:
- $e\ne0$;
- $m\ne0$;
- $\Omega e\in C.\Lambda$;
- $m(s\Omega)\in C.\Lambda$;
- $(s'-s)/(2me)$ is integral over $\mathbb Z$.

Conclusion: $C.\text{twistedTranslate } 1\,(s'\Omega)\,C.\theta=C.\text{twistedTranslate } 1\,(s\Omega)\,C.\theta$.

*Proof.* Put $k=(s'-s)/(2me)$, an algebraic integer. Then $k\,(\Omega e)\in\Lambda$ by `mul_mem_of_quadInt`. Field arithmetic gives $s'\Omega=s\Omega+2m\,(k\Omega e)$. Apply D24 with $N=m$, $u=s\Omega$, $l=k\Omega e$.

## D26. `New.CMLattice.twistedTranslate_theta_comp_intCast_mul_mem`

Arguments: $C$ explicit; $n\in\mathbb Z$, $s,v\in\mathbb C$. Hypotheses: $n s\in\text{quadInt } d$ and $v\in C.\Lambda$. Conclusion:
$$(z\mapsto C.\text{twistedTranslate } 1\,(sv)\,C.\theta\,(nz))\in C.\text{sections}(1\cdot|n\cdot n|).$$

*Proof.*
- $n(sv)\in\Lambda$ by `mul_mem_of_quadInt`.
- Multiplication by $\bar n=n$ is an isogeny from $C.\text{periodPair}$ to itself of degree $|n^2|$. The lattice is stable under integer multiples, and the area condition is immediate.
- Apply `twistedTranslate_comp_mem` with $\delta=n$, $u=sv$.

## D27. `New.CMLattice.exists_forall_apply_mul_eq_pow_mul`

Setting: $\sigma$ explicit; $C,D$ implicit; $a,u,u',\mu\in\mathbb C$. Hypotheses:
- $a\in\text{quadInt } d$;
- (transport) for all $m$ and $f\in D.\text{sections } m$ there is $g\in C.\text{sections } m$ with $\text{taylorAtZero } g=\text{taylorVia}\ \sigma\ f$ and $g(u)=\mu^m\sigma(f(u'))$.

Conclusion: there is $N\in\mathbb N$ such that for all $m$ and $f,g$ with $f\in D.\text{sections } m$, $\text{taylorAtZero } g=\text{taylorVia}\ \sigma\ f$ and $g$ differentiable, $g(au)=\mu^{mN}\sigma(f(au'))$.

*Proof.*
- Take $N$ from `exists_isIsogeny_of_mul_mem_lattice` applied to `D.mul_mem_of_quadInt ha`.
- Then $z\mapsto f(az)\in D.\text{sections}(mN)$ by `comp_mul_mem_sections`.
- Transport yields $G\in C.\text{sections}(mN)$ with series $\text{taylorVia}\ \sigma(f(a\cdot))$ and $G(u)=\mu^{mN}\sigma(f(au'))$.
- $G=(z\mapsto g(az))$ by `eq_of_taylorAtZero_eq`. The Taylor series of $g(a\cdot)$ is $\text{rescale}_a$ of that of $g$, which equals $\text{rescale}_a(\text{taylorVia}\,\sigma\,f)=\text{taylorVia}\,\sigma\,(f(a\cdot))$, using $\sigma(a)=a$ (D11).
- So $g(au)=G(u)$.

## D28. `New.CMLattice.apply_mul_eq_zero_iff_of_transport`

Setting: as D27, with also $m$, $f$, $g$. Hypotheses: $\mu\ne0$; $a\in\text{quadInt } d$; transport as in D27; $f\in D.\text{sections } m$; $\text{taylorAtZero } g=\text{taylorVia}\ \sigma\ f$; $g$ differentiable. Conclusion: $g(au)=0\iff f(au')=0$.

*Proof.* By D27, $g(au)=\mu^{mN}\sigma(f(au'))$. Then use $\mu\ne0$ and injectivity of $\sigma$.

## D29. `New.CMLattice.exists_quadInt_of_twistedTranslate_theta_eq_zero`

Arguments: $C$ explicit; $n\in\mathbb Z$, $s,w,z\in\mathbb C$. Hypotheses:
- $n\ne0$;
- $hΛ$: for all $l$, $l\in C.\text{latticeModule}\iff\exists a\in\text{quadInt } d,\ 2n^2wa=l$;
- $C.\text{twistedTranslate } 1\,(s(2n^2w))\,C.\theta\,(nz)=0$.

Conclusion: there is $b\in\text{quadInt } d$ with $z=(b-(ns+ns))\,w$.

*Proof.*
- The vanishing means $x:=nz+s(2n^2w)+t\in\Lambda$. This uses `theta_eq_zero_iff`, with the exponential factor nonzero.
- Then $n\cdot(x+(x-(t+t)))\in\Lambda$. By $hΛ$ it equals $2n^2wb$ for some $b\in\text{quadInt}$.
- Cancel $2n^2\ne0$ by `linear_combination`.

## D30. `New.CMLattice.eq_one_of_taylorVia_twistedTranslate_theta`

Setting: $\sigma$ explicit; $C,D$ implicit; $n\in\mathbb Z$; $s,w,w',c,\mu\in\mathbb C$. Hypotheses:
- $\mu\ne0$;
- $ns\in\text{quadInt } d$;
- $2n^2w'\in D.\Lambda$;
- $\text{taylorAtZero } C.\theta=\text{taylorVia}\ \sigma\ D.\theta$;
- transport: for all $m$ and $f\in D.\text{sections } m$ there is $g\in C.\text{sections } m$ with $\text{taylorAtZero } g=\text{taylorVia}\ \sigma\ f$ and $g(w)=\mu^m\sigma(f(w'))$;
- $hg$: $(z\mapsto c\cdot C.\text{twistedTranslate } 1\,(s(2n^2w))\,C.\theta\,(nz))\in C.\text{sections}(1\cdot|nn|)$;
- $hg\_ser$: the Taylor series of this function equals $\text{taylorVia}\ \sigma\ (z\mapsto D.\text{twistedTranslate } 1\,(s(2n^2w'))\,D.\theta\,(nz))$.

Conclusion: $c=1$.

*Proof.*
- By D26 with $v=0$, $z\mapsto E.\theta(nz)\in E.\text{sections}(1\cdot|nn|)$ for $E=C,D$.
- D27 with $a=-(ns)$ gives $N$.
- Apply it to the twisted translate of $D$ and to $\theta$. The Taylor series of $\theta(n\cdot)$ agree by the $\theta$ hypothesis. This yields
  - $h\_shift$: $c\,C.\text{twT}(\ldots)(-(n(nsw)))=\mu^{|nn|N}\sigma(D.\text{twT}(\ldots)(-(n(nsw'))))$, and
  - $h\_plain$: $C.\theta(n(nsw))=\mu^{|nn|N}\sigma(D.\theta(n(nsw')))$.
- The constant coefficient of $hg\_ser$ gives $h\_origin$: $c\,C.\text{twT}(\ldots)(0)=\sigma(D.\text{twT}(\ldots)(0))$.
- Note $s(2n^2v)=n(nsv)+n(nsv)$.
- Case $C.\theta(n(nsw))=0$: then $D.\theta(\ldots)=0$ by $h\_plain$ and $\mu\ne0$. By D23 both origin values are $-1$, so $-c=-1$.
- Case $C.\theta(n(nsw))\ne0$: by D22, $h\_shift$ reads $c\,\theta(u)=\theta(u)$ after $h\_plain$. Hence $c=1$.

## D31. `New.CMLattice.exists_taylorVia_twistedTranslate_theta`

Arguments, in order: $C,D$ explicit, then $\sigma$ explicit. Hypotheses:
- $hD$: $D.a_1=\sigma(C.a_1)$;
- $\Omega\in\mathbb C$;
- $hΛ$: for all $z$, $z\in C.\text{latticeModule}\iff\exists a\in\text{quadInt } d,\ \Omega a=z$;
- a finset $S\subseteq\text{QuadField } d$.

Conclusion: there is $v\in D.\text{latticeModule}$ such that for all $s\in S$,
$$\text{taylorVia}\ \sigma\ (C.\text{twistedTranslate } 1\,(s\Omega)\,C.\theta)=\text{taylorAtZero}\,(D.\text{twistedTranslate } 1\,(sv)\,D.\theta).$$

*Proof.*
1. Choose $n\in\mathbb Z\setminus\{0\}$ with $n s$ integral for all $s\in S$ (`exists_integral_multiples`). Write $\Omega=2n^2w$, so $2n^2w\in C.\Lambda$.
2. From $hD$, $C.a_1=\sigma^{-1}(D.a_1)$.
3. Apply D7 for $\sigma^{-1}$ with the roles of the lattices exchanged, at the point $w$. This gives $w'$ and $\mu\ne0$. By D19, $\text{thetaQuotient}=1$. So transport holds: for $f\in D.\text{sections } m$ there is $g\in C.\text{sections } m$ with series $\text{taylorVia}\ \sigma^{-1}f$ and $g(w)=\mu^m\sigma^{-1}(f(w'))$.
4. By D28 with D20, each monomial section $j$ satisfies: $C.\text{monomialSection } j(aw)=0\iff D.\text{monomialSection } j(aw')=0$, for $a\in\text{quadInt}$.
5. Using the monomial $\sigma^2$ and $a=2n^2$, we get $v:=2n^2w'\in D.\Lambda\subseteq D.\text{latticeModule}$.
6. Fix $s\in S$. Then $ns\in\text{quadInt}$ (integrality). The function $z\mapsto D.\text{twT}(s\,2n^2w')\theta(nz)$ is in $D.\text{sections}(1\cdot|nn|)$ by D26. Transport gives $g\in C.\text{sections}(1\cdot|nn|)$ with series $\text{taylorVia}\ \sigma^{-1}$ of it.
7. If $C.\text{twT}(s\,2n^2w)\theta(nz)=0$ then $g(z)=0$.
   - By D29, $z=(b-(ns+ns))w$ with $b\in\text{quadInt}$.
   - Using the monomial $\theta$, $nbw+t\in C.\Lambda\iff nbw'+t\in D.\Lambda$.
   - D28 then yields $g(z)=0$.
8. By D16 (with $E=C$), $g=c\cdot C.\text{twT}(\ldots)(n\cdot)$ for some constant $c$.
9. By D30 (for $\sigma^{-1}$, with D21 for the $\theta$ hypothesis), $c=1$.
10. Hence $\text{taylorAtZero}(C.\text{twT}(s\,2n^2w)\theta(n\cdot))=\text{taylorVia}\ \sigma^{-1}(D.\text{twT}(s\,2n^2w')\theta(n\cdot))$.
11. Apply $\sigma$ to the $k$-th coefficients. The coefficient of $z^k$ in $f(n\cdot)$ is $n^k$ times that of $f$, and $\sigma(n)=n\neq 0$. Cancelling $n^k$ gives the stated equality.
