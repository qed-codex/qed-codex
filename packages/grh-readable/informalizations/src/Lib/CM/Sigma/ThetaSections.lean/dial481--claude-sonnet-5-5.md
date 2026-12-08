---
module: "src/Lib/CM/Sigma/ThetaSections.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4ede1723bfe49f582b6da211823009626e6c8bbcaf92ab02d94ead0fcd45556e", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 65, "undecided": 35, "verified": 30, "wrong": 0}
---

# Account of the module on theta functions for CM lattices

## Setting

**Namespaces and sections.** Every declaration lies in the namespace `New.CMLattice`.
- D1–D41 are in a section `CurveTheta`, with `Complex`, `PeriodPair`, `ComplexConjugate` and `Set` opened.
- D42–D58 open `Submodule`, `Complex`, `ComplexConjugate`, `Function` and `IsAppellHumbert`.
- D59–D65 are in a section `FormalCurve` with `PowerSeries` opened.

**Ambient variables.**
- $d\in\mathbb N$ is implicit.
- $C$ is an explicit object of the structure `CMLattice d`, which lies in `Type`.
- In the first block, $z\in\mathbb C$ is an implicit variable.
- From D36 to D41 there is an additional typeclass assumption that $d$ is a prime congruent to 7 mod 8 (`PrimeSevenModEight d`). It is not in force for D42–D57. It reappears as an explicit assumption in D58.
- In the third block, $K$ is a field (`Type*`, any universe, not restricted to `Type`) and $\iota:\mathbb C\to K$ is an explicit ring homomorphism. From D64 on, $K$ has characteristic zero.
- D52 uses a second natural number $e$ and a second lattice $D$ of type `CMLattice e`.

Only D45 is declared noncomputable.

**Notation for $C$.** Since `CMLattice d` extends `PeriodPair`, the following are available for $C$:
- the lattice $\Lambda=C.\Lambda\subset\mathbb C$, the Weierstrass functions $\wp,\wp'$ (written `℘[·]`, `℘'[·]`), the sigma function $\sigma$, the area $A$, and $g_2,g_3$;
- the hermitian form $H(l,z)=\frac{\pi}{A}\,z\bar l$ (`C.hermitianForm`) with Riemann form $E$;
- `C.IsIsogeny`, and `C.eq_of_eq_off_lattice` (see below).

The fields of `CMLattice d` that are used are:
- a point $t$ with $2t\in\Lambda$ and $t\notin\Lambda$;
- a number $a_1$ with $a_1^2=12\wp(t)$;
- the relation $g_2=12\wp(t)^2-4$;
- for $d\ne0$, stability of $\Lambda$ under multiplication by elements of `quadInt d`;
- for $d\neq 0$, the facts $\omega t\notin\Lambda$ and $\bar\omega t\notin\Lambda$, where $\omega=$ `quadGen d`.

The fact `eq_of_eq_off_lattice` says: if $f,g$ are entire and $f(z)=g(z)$ whenever $z+s\notin\Lambda$, then $f=g$ everywhere. Here $s$ is a given shift.

**Objects from the reference material, in mathematical notation.**
- $T^{(m)}_y f(z)=\exp\bigl(-(mH(y,z)+mH(y,y)/2)\bigr)f(z+y)$ is `twistedTranslate m y f`, the twisted translation for the form $mH$.
- $\chi(l)=\operatorname{sgn}_\sigma(l)\cdot e^{2\pi iE(l,t)}$ is `C.multiplier`. Here $\operatorname{sgn}_\sigma(l)$ is $1$ if $l/2\in\Lambda$ and $-1$ otherwise.
- $S_m$ is `C.sections m`, the theta space of the form $mH$ and multiplier $\chi^m$. It consists of the entire $f$ such that $f(z+l)=\chi(l)^m\exp(mH(l,z)+mH(l,l)/2)f(z)$ for all $l\in\Lambda$ and all $z$.
- $\theta(z)=T^{(1)}_t\sigma(z)/T^{(1)}_t\sigma(0)$.
- $X(z)=\wp(z+t)-\wp(t)$ is `translatedX`.
- $Y(z)=\tfrac12(\wp'(z+t)-a_1X(z))$ is `translatedY`.
- $G=\sigma\cdot\bigl(\sigma'\theta-\sigma(\theta'+\tfrac{a_1}{2}\theta)\bigr)$ is `translatedYThetaCube`, with pointwise products of functions.
- $\mathrm{Taylor}_0 f$ is the formal Taylor series at $0$ (`taylorAtZero`).
- $\mathrm{taylorVia}_\iota f$ is the series obtained by applying $\iota$ to its coefficients (`taylorVia`).
- $\frac{d}{dX}$ is the formal derivative of power series.

---

## D1. `New.CMLattice.isAppellHumbert_multiplier` (instance)

**Statement.** $(H,\chi)$ is Appell–Humbert data for $\Lambda$.

**Proof.** Apply `IsAppellHumbert.mul_riemannPhase` to the instance `isAppellHumbert_hermitianForm`. That instance says $(H,\operatorname{sgn}_\sigma)$ is Appell–Humbert data. The phase is taken against the point $t$, with the default form $H$.

## D2. `New.CMLattice.theta_mem` (theorem)

**Statement.** $\theta\in S_1$.

**Proof.**
- By `IsAppellHumbert.thetaShift_mem` applied to `sigma_mem_thetaSpace`, the function $s=T^{(1)}_t\sigma$ lies in the theta space of $H$ and $\chi$.
- $\theta$ is $s$ divided by the constant $s(0)$, so it is entire.
- The transformation law of $s$ for $l\in\Lambda$ divides through by that constant to give the law of $\theta$.

## D3. `New.CMLattice.differentiable_theta` (theorem, `fun_prop`)

**Statement.** $\theta$ is entire.

**Proof.** It is the first component of D2.

## D4. `New.CMLattice.theta_zero` (theorem, simp)

**Statement.** $\theta(0)=1$.

**Proof.** Unfold $\theta$ and `thetaShift_apply`. The denominator is a nonzero multiple of $\sigma(t)$, and $\sigma(t)\ne0$ because $t\notin\Lambda$.

## D5. `New.CMLattice.theta_eq_zero_iff` (theorem, simp)

**Statement.** $\theta(z)=0\iff z+t\in\Lambda$.

**Proof.** Unfold $\theta$. The exponential factor and the normalising constant are nonzero. So $\theta(z)=0$ iff $\sigma(z+t)=0$, which holds iff $z+t\in\Lambda$ (`sigma_eq_zero_iff`).

## D6. `New.CMLattice.deriv_θ_ne_zero` (theorem)

**Statement.** If $z+t\in\Lambda$ then $\theta'(z)\ne0$.

**Proof.**
- Write $\theta(w)=e(w)\sigma(w+t)/c$, where $e(w)=\exp(-(H(t,w)+H(t,t)/2))$ and $c=T^{(1)}_t\sigma(0)\neq0$.
- The product rule and $\sigma(z+t)=0$ give $\theta'(z)=e(z)\sigma'(z+t)/c$.
- This is nonzero by `deriv_sigma_ne_zero`.

## D7. `New.CMLattice.twistedTranslate_theta_of_mem` (theorem)

**Statement.** For $l\in\Lambda$ (implicit), $T^{(1)}_l\theta=\chi(l)\,\theta$.

**Proof.** Apply `thetaShift_of_mem` to D2 and simplify the power $\chi^1$.

## D8. `New.CMLattice.mem_sections_iff_twistedTranslate` (theorem)

**Statement.** For $n\in\mathbb N$ and $F:\mathbb C\to\mathbb C$ (both implicit): $F\in S_n$ iff $F$ is entire and $T^{(n)}_lF=\chi(l)^nF$ for all $l\in\Lambda$.

**Proof.**
- Forward: use `thetaShift_of_mem`.
- Backward: evaluating the functional equation at $z$ gives $\exp(-(\cdots))F(z+l)=\chi(l)^nF(z)$. Multiplying by the nonzero exponential gives the defining law of the theta space.

## D9. `New.CMLattice.multiplier_eq_neg_sigmaSign` (theorem)

**Statement.** For $z\in\Lambda$ (implicit variable), $\chi(z)=-\operatorname{sgn}_\sigma(2t+z)$.

**Proof.**
- The semicharacter property of $\operatorname{sgn}_\sigma$ (from `isAppellHumbert_hermitianForm`), applied to the lattice points $2t$ and $z$, gives $\operatorname{sgn}_\sigma(2t+z)=\operatorname{sgn}_\sigma(2t)\operatorname{sgn}_\sigma(z)e^{\pi iE(z,2t)}$.
- $\operatorname{sgn}_\sigma(2t)=-1$, since $t\notin\Lambda$.
- The phase $e^{2\pi iE(z,t)}$ equals $e^{\pi iE(z,2t)}$ by bilinearity.
- Substituting into the definition of $\chi$ gives the claim.

## D10. `New.CMLattice.twistedTranslate_theta_eq_neg_iff` (theorem)

**Statement.** For $l\in\Lambda$ (implicit): $T^{(1)}_l\theta=-\theta$ iff $l/2-t\in\Lambda$.

**Proof.**
- Because $2t\in\Lambda$, $l/2-t\in\Lambda$ iff $(2t+l)/2\in\Lambda$.
- By D7 and D9, the left side reads $-\operatorname{sgn}_\sigma(2t+l)\,\theta=-\theta$.
- If $(2t+l)/2\in\Lambda$ the sign is $1$ and both sides hold.
- Otherwise the sign is $-1$, and the equation evaluated at $0$ would give $\theta(0)=-\theta(0)$. This is impossible since $\theta(0)=1$.

## D11. `New.CMLattice.sigma_add_two_t` (theorem)

**Statement.** For all $z$: $\sigma(z+2t)=-\exp\bigl(2H(t,z)+2H(t,t)\bigr)\sigma(z)$.

**Proof.** $\sigma$ is a theta function for $\operatorname{sgn}_\sigma$ and $H$, and $2t\in\Lambda$ with $\operatorname{sgn}_\sigma(2t)=-1$. By additivity of $H$ in its first argument, $H(2t,z)+H(2t,2t)/2=2H(t,z)+2H(t,t)$.

## D12. `New.CMLattice.theta_neg` (theorem, simp)

**Statement.** $\theta(-z)=\theta(z)$, with $z$ explicit.

**Proof.**
- From D11 and oddness of $\sigma$, derive $\sigma(z+t)=-e^{2H(t,z)}\sigma(z-t)$.
- After unfolding $\theta$ and cancelling nonzero factors, it suffices to prove $e^{H(t,z)}\sigma(-z+t)=e^{-H(t,z)}\sigma(z+t)$.
- Rewrite $\sigma(-z+t)=-\sigma(z-t)$, apply the relation above, combine the exponentials, and clear denominators.

## D13. `New.CMLattice.theta_sq` (theorem)

**Statement.** If $z\notin\Lambda$, then $\theta(z)^2=(\wp(z)-\wp(t))\,\sigma(z)^2$.

**Proof.**
- By D12, $\theta(z)^2=\theta(-z)\theta(z)$.
- After unfolding and cancelling exponentials, it suffices to show $\sigma(-z+t)\sigma(z+t)=\sigma(t)^2(\wp(z)-\wp(t))\sigma(z)^2$.
- This is `sigma_add_mul_sigma_sub` for the non-lattice points $t$ and $z$.

## D14. `New.CMLattice.g₃_eq` (theorem)

**Statement.** $g_3=4\wp(t)^3-g_2\wp(t)$.

**Proof.** Since $2t\in\Lambda$ and $t\notin\Lambda$, `derivWeierstrassP_eq_zero_iff` gives $\wp'(t)=0$. The identity $\wp'^2=4\wp^3-g_2\wp-g_3$ at $t$ then gives the claim.

## D15. `New.CMLattice.disc_eq` (theorem)

**Statement.** $g_2^3-27g_3^2=a_1^4-64$.

**Proof.** Algebra from D14, $a_1^2=12\wp(t)$ and $g_2=12\wp(t)^2-4$.

## D16. `New.CMLattice.translatedX_add_of_mem` (theorem)

**Statement.** For $z$ explicit and $l\in\Lambda$ (implicit), $X(z+l)=X(z)$.

**Proof.** Periodicity of $\wp$ at the point $z+t$.

## D17. `New.CMLattice.translatedX_neg` (theorem)

**Statement.** $X(-z)=X(z)$, with $z$ explicit.

**Proof.** Write $-z+t=-(z+t)+2t$. Then use periodicity of $\wp$ by $2t\in\Lambda$ and evenness of $\wp$.

## D18. `New.CMLattice.deriv_translatedX` (theorem, simp)

**Statement.** $X'(z)=2Y(z)+a_1X(z)$.

**Proof.** By the translation rule, $X'(z)=\wp'(z+t)$. Unfolding $Y$ gives $2Y+a_1X=\wp'(z+t)$.

## D19. `New.CMLattice.deriv_translatedY_eq` (theorem)

**Statement.** If $z+t\notin\Lambda$, then $Y'(z)=1+3X(z)^2-a_1Y(z)$.

**Proof.** By `deriv_derivWeierstrassP` and the translation rule, $Y'(z)=\tfrac12\bigl(6\wp(z+t)^2-g_2/2-a_1\wp'(z+t)\bigr)$. Algebra with $a_1^2=12\wp(t)$, $g_2=12\wp(t)^2-4$ and the definitions of $X,Y$ finishes.

## D20. `New.CMLattice.deriv_translatedX_sq` (theorem)

**Statement.** If $z+t\notin\Lambda$, then $X'(z)^2=X(z)\bigl(4X(z)^2+a_1^2X(z)+4\bigr)$.

**Proof.** $X'(z)=\wp'(z+t)$, so use the equation $\wp'^2=4\wp^3-g_2\wp-g_3$. Then substitute D14, $g_2=12\wp(t)^2-4$, $a_1^2=12\wp(t)$ and the definition of $X$, and simplify with ring arithmetic.

## D21. `New.CMLattice.weierstrass_equation` (theorem)

**Statement.** If $z+t\notin\Lambda$, then $Y(z)^2+a_1X(z)Y(z)=X(z)^3+X(z)$.

**Proof.** By D18 and D20, $(2Y+a_1X)^2=X(4X^2+a_1^2X+4)$. Dividing by 4 gives the claim.

## D22. `New.CMLattice.theta_add_mul_theta_sub` (theorem)

**Statement.** If $z+t\notin\Lambda$, then for every $w$ (explicit after the hypothesis): $\theta(z+w)\theta(z-w)=\theta(z)^2\bigl(\theta(w)^2-X(z)\sigma(w)^2\bigr)$.

**Proof.**
- Both sides are entire in $w$, so by `eq_of_eq_off_lattice` with shift $0$ it suffices to take $w\notin\Lambda$.
- Unfolding $\theta$ and using D13 for $\theta(w)^2$, the claim reduces to $\sigma(z+w+t)\sigma(z-w+t)=\sigma(z+t)^2\sigma(w)^2(\wp(w)-\wp(t)-X(z))$.
- This follows from `sigma_add_mul_sigma_sub` for the points $z+t$ and $w$.

## D23. `New.CMLattice.analyticAt_translatedX_zero` (theorem, `fun_prop`)

**Statement.** $X$ is analytic at $0$.

**Proof.** $\wp$ is analytic at $t\notin\Lambda$ (`analyticAt_weierstrassP`).

## D24. `New.CMLattice.analyticAt_translatedY_zero` (theorem, `fun_prop`)

**Statement.** $Y$ is analytic at $0$.

**Proof.** Both $\wp$ and $\wp'$ are analytic at $t\notin\Lambda$.

## D25. `New.CMLattice.deriv_translatedY_zero` (theorem, simp)

**Statement.** $Y'(0)=1$.

**Proof.** D19 at $z=0$, where $0+t\notin\Lambda$ and $X(0)=Y(0)=0$.

## D26. `New.CMLattice.exists_mul_sigma_sq_eq_translatedX_mul_theta_sq` (theorem)

**Statement.** There is $K\in\mathbb C$ such that for every $z$ with $z+t\notin\Lambda$, $K\sigma(z)^2=X(z)\theta(z)^2$.

**Proof.**
- Let $P=\wp\sigma^2-\wp(t)\sigma^2$, where $\wp\sigma^2$ is `weierstrassPMulSq σ`. By `thetaSpace_two_eq_span_sigma`, $P$ lies in the theta space of $2H$ and multiplier $\operatorname{sgn}_\sigma^2$.
- The point $t$ lies in the dual lattice of $2H$. This follows from `mem_dualLattice_nsmul`, `le_dualLattice` and $2t\in\Lambda$.
- Hence $T^{(2)}_tP$ is again in this two-dimensional space (`thetaShift_mem_of_mem_dualLattice`).
- Put $c=T^{(1)}_t\sigma(0)\ne0$. For $z+t\notin\Lambda$, $T^{(2)}_tP(z)=c^2X(z)\theta(z)^2$. This uses $T^{(2)}_t(\sigma^2)=(c\theta)^2$ (by `thetaShift_pow`) and $P(z+t)=X(z)\sigma(z+t)^2$.
- By the span description, $T^{(2)}_tP=a\,\wp\sigma^2+b\,\sigma^2$ for some $a,b$.
- Evaluate at $0$. The translate vanishes there since $X(0)=0$. Also $\wp\sigma^2(0)=\sigma'(0)^2=1$. So $a=0$.
- Hence $b\sigma^2=c^2X\theta^2$ off $-t+\Lambda$, and $K=b/c^2$ works.

## D27. `New.CMLattice.isOpen_setOf_add_t_notMem` (theorem)

**Statement.** $\{w\in\mathbb C: w+t\notin\Lambda\}$ is open.

**Proof.** $\Lambda$ is closed (`isClosed_lattice`), so its complement is open. Take the preimage under the continuous map $w\mapsto w+t$ (`IsOpen.preimage_of_continuous`).

## D28. `New.CMLattice.mul_sigma_mul_deriv_sigma_eq_of_mul_sigma_sq_eq` (theorem)

**Statement.** Let $K\in\mathbb C$ (implicit) satisfy: for all $w$ with $w+t\notin\Lambda$, $K\sigma(w)^2=X(w)\theta(w)^2$. Let $z$ (implicit) satisfy $z+t\notin\Lambda$. Then
$$K\cdot 2\sigma(z)\sigma'(z)=(2Y(z)+a_1X(z))\theta(z)^2+X(z)\cdot2\theta(z)\theta'(z).$$

**Proof.** The two functions in the hypothesis agree on the open set of D27, so their derivatives at $z$ agree (`EqOn.deriv`). Compute both derivatives, using D18 for $X'$.

## D29. `New.CMLattice.sigma_sq_eq_translatedX_mul_theta_sq` (theorem)

**Statement.** If $z+t\notin\Lambda$ (with $z$ implicit), then $\sigma(z)^2=X(z)\theta(z)^2$.

**Proof.**
- Take $K$ from D26.
- By D28 the functions $w\mapsto K\cdot2\sigma(w)\sigma'(w)$ and $w\mapsto(2Y+a_1X)\theta^2+X\cdot2\theta\theta'$ agree on the open set of D27. This set contains $0$, so their derivatives at $0$ agree.
- Compute using $\sigma(0)=0$, $\sigma'(0)=1$, $\theta(0)=1$, $X(0)=0$, $Y(0)=0$, $X'(0)=a_1X(0)+2Y(0)=0$ and $Y'(0)=1$. This yields $2K=2$.
- Hence $K=1$, and the hypothesis of D26 gives the claim.

## D30. `New.CMLattice.translatedX_mul_translatedX_add_t` (theorem)

**Statement.** If $z\notin\Lambda$ and $z+t\notin\Lambda$, then $X(z)X(z+t)=1$.

**Proof.**
- By D13 and periodicity of $\wp$ by $2t$, $\theta(z)^2=X(z+t)\sigma(z)^2$.
- D29 gives $\sigma(z)^2=X(z)\theta(z)^2$.
- Combine, then cancel $\theta(z)^2$. It is nonzero by D5, since $z+t\notin\Lambda$.

## D31. `New.CMLattice.translatedYThetaCube_eq_translatedY_mul_theta_cube` (theorem)

**Statement.** If $z+t\notin\Lambda$, then $G(z)=Y(z)\theta(z)^3$.

**Proof.**
- By D29 the hypothesis of D28 holds with $K=1$.
- Unfold $G(z)=\sigma(z)\bigl(\sigma'(z)\theta(z)-\sigma(z)(\theta'(z)+\tfrac{a_1}{2}\theta(z))\bigr)$.
- Combine D28 (with $K=1$) and the relation $\sigma^2=X\theta^2$ linearly.

## D32. `New.CMLattice.sigma_sq_eq_and_translatedYThetaCube_eq` (theorem)

**Statement.** For $z$ explicit with $z+t\notin\Lambda$: both $\sigma(z)^2=X(z)\theta(z)^2$ and $G(z)=Y(z)\theta(z)^3$.

**Proof.** The pair (D29, D31).

## D33. `New.CMLattice.translatedYThetaCube_sq_add` (theorem)

**Statement.** For $z$ explicit: $G(z)^2+a_1\sigma(z)^2\theta(z)G(z)=\sigma(z)^6+\sigma(z)^2\theta(z)^4$.

**Proof.**
- Both sides are entire in $z$. By `eq_of_eq_off_lattice` with shift $t$, it suffices to treat $z+t\notin\Lambda$.
- There, write $\sigma^6=(\sigma^2)^3$ and substitute D29 and D31.
- The result is $\theta(z)^6$ times the Weierstrass equation D21.

## D34. `New.CMLattice.hermitianForm_mul_of_isIsogeny` (theorem)

**Statement.** Let $C'$ be a `CMLattice d`, $a\in\mathbb C$, $N\in\mathbb N$ (implicit), and suppose $C$ is an isogeny to the period pair of $C'$ via $a$ of degree $N$. That is, $a\Lambda\subseteq\Lambda'$ and $a\bar aA=NA'$. Then for all $u,v$: $H'(au,av)=N\,H(u,v)$.

**Proof.** Use $H(l,z)=\frac{\pi}{A}z\bar l$, the relation $a\bar aA=NA'$, and positivity of the areas (`area_pos`). A direct algebraic computation finishes.

## D35. `New.CMLattice.twistedTranslate_comp_isogeny` (theorem)

**Statement.** With $C',a,N$ and the isogeny hypothesis of D34, for $n\in\mathbb N$, $G:\mathbb C\to\mathbb C$ and $u\in\mathbb C$: the function $z\mapsto$ (the translate $T^{(nN)}_u$ of $w\mapsto G(aw)$, evaluated at $z$) equals $z\mapsto (T'^{(n)}_{au}G)(az)$. Here $T'$ is the twisted translate for $C'$.

**Proof.** By D34, $((nN)H)(v,w)=(nH')(av,aw)$. Unfold both twisted translates with `thetaShift_apply`, rewrite the forms, and use $a(z+u)=az+au$.

## D36. `New.CMLattice.multiplier_quadGen_mul` (theorem; assumes `PrimeSevenModEight d`)

**Statement.** Let $a\in\mathbb C$ (implicit) with $a=\omega$ or $a=\bar\omega$, where $\omega=$ `quadGen d`. Let $z\in\Lambda$. Then $\chi(az)=1$.

**Proof.**
- $\Lambda$ is stable under multiplication by $a$, because $\omega$ and $\bar\omega$ lie in `quadInt d` (`quadGen_mem_quadInt`, `conj_mem_quadInt`).
- Since $d\equiv7\pmod 8$, $\omega\bar\omega=2(\lfloor d/8\rfloor+1)$.
- Claim: $(2t+az)/2\notin\Lambda$. Suppose it lay in $\Lambda$. Then $\frac{2t+az}{2}-a\frac{2t+az}{2}-(\lfloor d/8\rfloor+1)z=(1-a)t$ would lie in $\Lambda$. Here $1-a$ is the conjugate of $a$ (`conj_quadGen`). This contradicts `quadGen_mul_t_notMem`.
- Hence $\operatorname{sgn}_\sigma(2t+az)=-1$, and D9 gives $\chi(az)=1$.

## D37. `New.CMLattice.mul_mem_or_mul_sub_t_mem` (theorem; assumes `PrimeSevenModEight d`)

**Statement.** Let the ambient $z$ satisfy $z=\omega$ or $z=\bar\omega$. Let $x\in\mathbb C$ with $2x\in\Lambda$. Then $zx\in\Lambda$ or $z(x-t)\in\Lambda$.

**Proof.**
- Suppose neither holds. By `quadGen_mul_t_notMem`, also $zt\notin\Lambda$.
- Put $e(l)=e^{2\pi iE(l,t)}$.
- For $y$ with $2y\in\Lambda$ and $zy\notin\Lambda$, D36 gives $\chi(z\cdot2y)=1$. By the definition of $\chi$ and since $\operatorname{sgn}_\sigma(z\cdot 2y)=-1$, this gives $e(z\cdot 2y)=-1$.
- Apply this to $y=x$, to $y=x-t$ (whose double lies in $\Lambda$ because $2t\in\Lambda$), and to $y=t$.
- Since $z\cdot2x=z\cdot2(x-t)+z\cdot2t$ and $e$ is additive on exponents, $-1=(-1)(-1)$. This is a contradiction.

## D38. `New.CMLattice.multiplier_eq_canonicalMultiplier` (theorem; assumes `PrimeSevenModEight d`)

**Statement.** For $z\in\Lambda$ (implicit), $\chi(z)=\exp(\pi iE(\bar\omega z,z))$. This is `ThetaTori.canonicalMultiplier` for $H$ and the endomorphism "multiplication by $\bar\omega$".

**Proof.**
- $\omega z$ and $\bar\omega z$ lie in $\Lambda$.
- The semicharacter law gives $\chi(\omega z+\bar\omega z)=\chi(\omega z)\chi(\bar\omega z)e^{\pi iE(\bar\omega z,\omega z)}$.
- Since $\omega+\bar\omega=1$, the sum is $z$.
- $E(\bar\omega z,\omega z)=E(\bar\omega z,z)$, because $E(\bar\omega z,\bar\omega z)=0$ and $\omega z=z-\bar\omega z$.
- By D36, $\chi(\omega z)=\chi(\bar\omega z)=1$. This leaves the claim.

## D39. `New.CMLattice.exists_int_twistedTranslate_theta_eq_neg_one_zpow` (theorem; assumes `PrimeSevenModEight d`)

**Statement.** For $l\in\Lambda$ (implicit) there is $n\in\mathbb Z$ with $n=\|l\|^2\sqrt d/(2A)$ as real numbers, and $T^{(1)}_l\theta=(-1)^n\theta$.

**Proof.**
- $\bar\omega l\in\Lambda$ and $l\in\Lambda$. Since $\Lambda$ lies in its dual lattice (`le_dualLattice`), $E(\bar\omega l,l)=n$ is an integer.
- By `riemannForm_hermitianForm`, $E(\bar\omega l,l)=\operatorname{Im}(\omega\bar l\,\bar{\ }\cdots)/A$ reduces to $\|l\|^2\operatorname{Im}(\omega)/A$ with $\operatorname{Im}\omega=\sqrt d/2$. So $n=\|l\|^2\sqrt d/(2A)$.
- By D38, $\chi(l)=e^{\pi in}=(-1)^n$.
- Conclude with D7.

## D40. `New.CMLattice.multiplier_mul_of_isIsogeny` (theorem; assumes `PrimeSevenModEight d`)

**Statement.** Let $C',a,N$ be as in D34, with $C\to C'$ an isogeny, and $l\in\Lambda$ (implicit). Then $\chi'(al)=\chi(l)^N$.

**Proof.**
- By D39 evaluated at $0$ (using $\theta(0)=1$), for any such lattice $D$ and $w\in D.\Lambda$ there is an integer $n$ with $n=\|w\|^2\sqrt d/(2A_D)$ and $\chi_D(w)=(-1)^n$.
- Apply this to $l$ for $C$, getting $n$, and to $al\in\Lambda'$ for $C'$, getting $n'$.
- The isogeny condition gives $\|a\|^2A=NA'$. Hence $n'=nN$.
- So $\chi'(al)=(-1)^{nN}=((-1)^n)^N$.

## D41. `New.CMLattice.comp_mul_mem_sections` (theorem; assumes `PrimeSevenModEight d`)

**Statement.** Let $C',a,N$ be as in D34 and suppose $C\to C'$ is an isogeny. Let $k\in\mathbb N$ and $g\in S'_k$ (the sections of $C'$), both implicit. Then $z\mapsto g(az)$ lies in $S_{kN}$.

**Proof.**
- Use D8 for $g$ on $C'$. The composite is entire.
- For $l\in\Lambda$, D35 turns $T^{(kN)}_l(g(a\,\cdot))$ into $z\mapsto T'^{(k)}_{al}g(az)$.
- Since $al\in\Lambda'$, the law for $g$ turns this into $\chi'(al)^kg(az)$.
- By D40, $\chi'(al)=\chi(l)^N$, so the factor is $\chi(l)^{kN}$.
- Conclude by D8 for $C$.

## D42. `New.CMLattice.mem_sections_iff` (theorem)

**Statement.** For $n\in\mathbb N$ and $F$ (implicit): $F\in S_n$ iff $F$ is entire and for all $l\in\Lambda$ and all $z$,
$$F(z+l)=\bigl(\chi(l)\exp(H(l,z)+H(l,l)/2)\bigr)^nF(z).$$

**Proof.** Membership unfolds to the law with factor $\chi(l)^n\exp(nH(l,z)+nH(l,l)/2)$. This equals $\bigl(\chi(l)\exp(H(l,z)+H(l,l)/2)\bigr)^n$ since $\exp$ turns natural multiples into powers. The equivalence then holds by definition.

## D43. `New.CMLattice.deriv_add_of_mem_sections` (theorem)

**Statement.** Let $F\in S_n$, $l\in\Lambda$ and $F(z)=0$ (with $n,F,l,z$ implicit). Then
$$F'(z+l)=\bigl(\chi(l)\exp(H(l,z)+H(l,l)/2)\bigr)^nF'(z).$$

**Proof.**
- By D42, $F(w+l)=e(w)F(w)$ with $e(w)=(\chi(l)\exp(H(l,w)+H(l,l)/2))^n$.
- Differentiate at $z$ using the translation rule and the product rule. The term containing $F(z)$ vanishes since $F(z)=0$.

## D44. `New.CMLattice.monomialDeg` (abbrev, simp)

**Definition.** For $x=(a,b,c)\in\mathbb N\times\mathbb N\times\mathbb N$, $\operatorname{monomialDeg}(x)=a+2b+3c\in\mathbb N$. It does not depend on $C$.

## D45. `New.CMLattice.monomialSection` (def, noncomputable, local simp)

**Definition.** For $C$ and $x=(a,b,c)\in\mathbb N^3$, the function $\mathbb C\to\mathbb C$ given by $\theta^a\cdot(\sigma^2)^b\cdot G^c$, with products and powers taken pointwise.

## D46. `New.CMLattice.differentiable_monomialSection` (theorem, `fun_prop`)

**Statement.** For $e\in\mathbb N^3$ (explicit), $\operatorname{monomialSection}(e)$ is entire.

**Proof.** Unfold. $\theta$, $\sigma$ and $G$ are entire.

## D47. `New.CMLattice.monomialSection_eq` (theorem)

**Statement.** For $e=(a,b,c)$ and $z$ explicit with $z+t\notin\Lambda$:
$$\operatorname{monomialSection}(e)(z)=\theta(z)^{\operatorname{monomialDeg}(e)}\,X(z)^bY(z)^c.$$

**Proof.** Unfold pointwise, rewrite $\sigma(z)^2$ by D29 and $G(z)$ by D31, then simplify by ring arithmetic.

## D48. `New.CMLattice.monomialSection_mem` (theorem)

**Statement.** $\operatorname{monomialSection}(e)\in S_{\operatorname{monomialDeg}(e)}$.

**Proof.**
- Use D42 and D46. Fix $l\in\Lambda$. Both sides of the law are entire in $z$, so by `eq_of_eq_off_lattice` (shift $t$) it suffices to check $z+t\notin\Lambda$. Then also $z+l+t\notin\Lambda$.
- Apply D47 at $z+l$ and at $z$.
- $X$ is $l$-periodic (D16), and $Y$ is $l$-periodic by periodicity of $\wp$ and $\wp'$.
- The law for $\theta$ comes from D2 with D42.
- So $\theta(z+l)^{\deg}=(\chi(l)e^{\cdots})^{\deg}\theta(z)^{\deg}$, which matches.

## D49. `New.CMLattice.sections_zero_le_const` (theorem)

**Statement.** $S_0$ is contained in the submodule of constant functions.

**Proof.** For $f\in S_0$, apply `apply_smul_of_nonpos` with $u=1$. Its hypothesis $E(1,i\cdot1)\le0$ holds because the form $0\cdot H$ has zero Riemann form. It gives $f(s)=\exp(\text{something zero})f(0)$ for every $s$. So $f$ is constant with value $f(0)$.

## D50. `New.CMLattice.deriv_twistedTranslate_theta_comp_mul_ne_zero` (theorem)

**Statement.** For $u$ explicit and $a,z$ implicit with $a\ne0$ and $T^{(1)}_u\theta(az)=0$: the derivative at $z$ of $w\mapsto T^{(1)}_u\theta(aw)$ is nonzero.

**Proof.**
- $T^{(1)}_u\theta(w)=e(w)\theta(w+u)$ with $e$ a nonvanishing exponential. So $\theta(az+u)=0$.
- By the product rule, the derivative is $a\,e(az)\,\theta'(az+u)$.
- This is nonzero. $a\ne0$ and $e\ne0$. Also $\theta(az+u)=0$ gives $az+u+t\in\Lambda$ (D5), so $\theta'(az+u)\neq0$ by D6.

## D51. `New.CMLattice.differentiable_ite_deriv_div_deriv` (theorem)

**Statement.** Let $f,g$ be entire. Assume every zero of $g$ is simple ($g(z)=0\Rightarrow g'(z)\ne0$) and every zero of $g$ is a zero of $f$. Then the function $z\mapsto f'(z)/g'(z)$ if $g(z)=0$, and $f(z)/g(z)$ otherwise, is entire.

**Proof.**
- If $g(z)\ne0$, the function equals $f/g$ near $z$, which is differentiable.
- If $g(z)=0$, use the difference-quotient functions `dslope f z` and `dslope g z`. They are differentiable at $z$, and `dslope g z z` is $g'(z)\ne0$. So their quotient is differentiable at $z$.
- Near $z$ the quotient agrees with the given function. At $w\ne z$ with $g(w)\ne0$, `dslope F z w` is $F(w)/(w-z)$ for $F=f,g$, since $F(z)=0$. At $w=z$ the value is $f'(z)/g'(z)$.

## D52. `New.CMLattice.exists_mul_eq_of_mem_sections` (theorem)

**Statement.** Let $e\in\mathbb N$ with $D$ a `CMLattice e` (explicit), and $u\in\mathbb C$ (explicit). Let $m,k\in\mathbb N$, a submodule $S$ of $\mathbb C\to\mathbb C$, functions $f,g$, and $a\in\mathbb C$ be implicit. Assume:
1. $S_k\subseteq S$ (sections of $C$);
2. $g\in S_m$;
3. $f\in S_{m+k}$;
4. $a\ne0$;
5. $g(z)=T^{(1)}_u\theta_D(az)$ for all $z$, where the translate and $\theta_D$ are those of $D$;
6. $g(z)=0\Rightarrow f(z)=0$.

Then there is $c\in S$ with $c\cdot g=f$ pointwise.

**Proof.**
- By D50 (for $D$), every zero of $g$ is simple.
- Define $c(z)=f'(z)/g'(z)$ if $g(z)=0$ and $f(z)/g(z)$ otherwise. It is entire by D51.
- Show $c\in S_k$ using D42 and D43. Let $j=\chi(l)\exp(H(l,z)+H(l,l)/2)$, which is nonzero.
  - Then $f(z+l)=j^{m+k}f(z)$ and $g(z+l)=j^mg(z)$.
  - Hence $g(z+l)=0\iff g(z)=0$.
  - In the zero case, D43 gives $f'(z+l)=j^{m+k}f'(z)$ and $g'(z+l)=j^mg'(z)$.
  - In both cases $c(z+l)=j^kc(z)$.
- Then $c\in S$ by assumption 1.
- Finally $cg=f$: where $g=0$ both sides vanish by assumption 6, and elsewhere $c=f/g$.

## D53. `New.CMLattice.monomialSection_neg_t_ne_zero` (theorem)

**Statement.** For $b,c\in\mathbb N$, $\operatorname{monomialSection}(0,b,c)(-t)\ne0$.

**Proof.**
- $\theta(-t)=0$ by D5, so D33 at $z=-t$ gives $G(-t)^2=\sigma(-t)^6$.
- $\sigma(-t)\ne0$ since $-t\notin\Lambda$. Hence $G(-t)\neq0$.
- The monomial value is $(\sigma(-t)^2)^bG(-t)^c\ne0$.

## D54. `New.CMLattice.spanningExponents` (def)

**Definition.** For $m\in\mathbb N$, the set of $e=(a,b,c)\in\mathbb N^3$ with $c\le1$ and $\operatorname{monomialDeg}(e)=m$. It does not depend on $C$.

## D55. `New.CMLattice.mk_mem_spanningExponents` (theorem, simp)

**Statement.** For $a,b,c,m\in\mathbb N$: $(a,b,c)\in\operatorname{spanningExponents}(m)\iff c\le1\wedge a+2b+3c=m$.

**Proof.** Definitional.

## D56. `New.CMLattice.mul_theta_mem_span_monomialSection` (theorem)

**Statement.** Let $m\in\mathbb N$ and $q$ lie in the $\mathbb C$-span of $\{\operatorname{monomialSection}(e): e\in\operatorname{spanningExponents}(m)\}$. Then $q\theta$ lies in the analogous span for $m+1$.

**Proof.** Multiplication by $\theta$ is linear and sends the generator $\operatorname{monomialSection}(a,b,c)$ to $\operatorname{monomialSection}(a+1,b,c)$. The exponent $(a+1,b,c)$ lies in $\operatorname{spanningExponents}(m+1)$. So the span maps into the target span.

## D57. `New.CMLattice.sections_le_span_monomialSection` (theorem)

**Statement.** For $m\in\mathbb N$, $S_m$ is contained in the span of $\{\operatorname{monomialSection}(e): e\in\operatorname{spanningExponents}(m)\}$.

**Proof.** Two-step induction on $m$.
- **$m=0$.** $S_0$ consists of constants (D49). The constant $1$ is $\operatorname{monomialSection}(0,0,0)$, and $(0,0,0)\in\operatorname{spanningExponents}(0)$.
- **$m=1$.**
  - $S_1$ has dimension 1 (`finrank_thetaSpace_nsmul`).
  - It contains $\theta\ne0$, since $\theta(0)=1$. So by `eq_span_singleton_of_mem_of_finrank_eq_one`, $S_1=\mathbb C\theta$.
  - $\theta=\operatorname{monomialSection}(1,0,0)$, and $(1,0,0)\in\operatorname{spanningExponents}(1)$.
- **Step $m\to m+2$, given the claim for $m+1$.**
  - Let $e_0=(0,\lfloor m/2\rfloor+1-(m\bmod2),m\bmod2)$. It has degree $m+2$ and last coordinate $\le1$.
  - For $f\in S_{m+2}$ put $c=f(-t)/\operatorname{monomialSection}(e_0)(-t)$, which is defined by D53.
  - Put $g=f-c\cdot\operatorname{monomialSection}(e_0)$. By D48, $g\in S_{1+(m+1)}$, and $g(-t)=0$.
  - $g$ vanishes wherever $\theta$ does. If $\theta(z)=0$ then $z+t\in\Lambda$ (D5), and the transformation law (D42) relates $g(z)$ to $g(-t)=0$.
  - Apply D52 with $D=C$, $u=0$, $a=1$, the pair $(\theta,g)$ with $\theta\in S_1$, $S=$ the degree-$(m+1)$ span, and $k=m+1$ (so the hypothesis $S_k\subseteq S$ is the inductive claim). This gives $q$ in the degree-$(m+1)$ span with $q\theta=g$.
  - Then $f=q\theta+c\cdot\operatorname{monomialSection}(e_0)$. The first term lies in the degree-$(m+2)$ span by D56. The second is a multiple of a generator.

## D58. `New.CMLattice.twistedTranslate_comp_mem` (theorem; explicit assumption `PrimeSevenModEight d`)

**Statement.** Let $\delta,u\in\mathbb C$ and $N\in\mathbb N$ (implicit). Assume $C$ is an isogeny of itself via multiplication by $\bar\delta$ of degree $N$, and $\delta u\in\Lambda$. Then $z\mapsto T^{(1)}_u\theta(\bar\delta z)$ lies in $S_N$.

**Proof.** Use D8. The function is entire. Let $l\in\Lambda$, so $\bar\delta l\in\Lambda$.
- Since $\delta u\in\Lambda$ and $\Lambda$ lies in the dual lattice, $E(l,\delta u)$ is an integer $k$. Hence $E_{1\cdot H}(\bar\delta l,u)=k$.
- So the Riemann phase of $\bar\delta l$ against $u$ is $e^{2\pi ik}=1$.
- By `thetaShift_comm`, the twisted translates by $u$ and by $\bar\delta l$ commute.
- By D35 with $n=1$, $T^{(N)}_l(T^{(1)}_u\theta(\bar\delta\,\cdot))(z)=T^{(1)}_{\bar\delta l}(T^{(1)}_u\theta)(\bar\delta z)$.
- By commutativity and D7, this equals $\chi(\bar\delta l)\,T^{(1)}_u\theta(\bar\delta z)$.
- By D40 with $C'=C$, $\chi(\bar\delta l)=\chi(l)^N$. This is the law needed for D8.

## D59. `New.CMLattice.constantCoeff_taylorVia` (theorem, simp)

**Statement.** For $f:\mathbb C\to\mathbb C$, the constant coefficient of $\mathrm{taylorVia}_\iota f$ is $\iota(f(0))$.

**Proof.** The constant coefficient is the coefficient at $0$ of the mapped series. Unfolding `taylorVia` and `taylorAtZero`, that coefficient is $\iota(f(0)/0!)=\iota(f(0))$.

## D60. `New.CMLattice.derivative_taylorVia` (theorem; assumes `CharZero K`)

**Statement.** For $f:\mathbb C\to\mathbb C$, $\frac{d}{dX}\mathrm{taylorVia}_\iota f=\mathrm{taylorVia}_\iota(f')$.

**Proof.** Compare coefficients. By `coeff_derivative` and `iteratedDeriv_succ'`, the coefficient of $X^n$ on the left is $(n+1)\,\iota\bigl(f^{(n+1)}(0)/(n+1)!\bigr)$. On the right it is $\iota\bigl((f')^{(n)}(0)/n!\bigr)$. These agree after clearing denominators, using $n+1\ne0$ in characteristic $0$.

## D61. `New.CMLattice.taylorAtZero_congr` (theorem)

**Statement.** Let $f,g$ (implicit) satisfy $f(z)=g(z)$ whenever $z+t\notin\Lambda$. Then $\mathrm{Taylor}_0f=\mathrm{Taylor}_0g$.

**Proof.** Compare coefficients. $f$ and $g$ agree on the open set of D27, which contains $0$. Hence all their iterated derivatives at $0$ agree (`EqOn.iteratedDeriv_of_isOpen`).

## D62. `New.CMLattice.taylorAtZero_monomialSection_eq` (theorem)

**Statement.** For $e=(a,b,c)$:
$$\mathrm{Taylor}_0(\operatorname{monomialSection}(e))=(\mathrm{Taylor}_0\theta)^{\operatorname{monomialDeg}(e)}\cdot\bigl((\mathrm{Taylor}_0X)^b(\mathrm{Taylor}_0Y)^c\bigr).$$

**Proof.** Replace the monomial section by the function of D47, using D61. Then apply the product and power rules for Taylor series (`taylorAtZero_mul`, `taylorAtZero_pow`). The analyticity side conditions at $0$ for $\theta$, $X$, $Y$ are discharged automatically.

## D63. `New.CMLattice.taylorVia_curve_eq` (theorem)

**Statement.** In $K[[T]]$, with $x=\mathrm{taylorVia}_\iota X$ and $y=\mathrm{taylorVia}_\iota Y$:
$$y^2+\iota(a_1)\,x\,y=x^3+x.$$

**Proof.**
- By D21 the functions $Y^2+a_1XY$ and $X^3+X$ agree wherever $z+t\notin\Lambda$.
- By D61 their Taylor series at $0$ agree.
- Apply the ring map induced by $\iota$.
- Rewrite with the sum, product and power rules for Taylor series, using analyticity of $X$ and $Y$ at $0$ (D23, D24).

## D64. `New.CMLattice.derivative_taylorVia_translatedX` (theorem, simp; `CharZero K`)

**Statement.** $\frac{d}{dX}\mathrm{taylorVia}_\iota X=2\,\mathrm{taylorVia}_\iota Y+\iota(a_1)\,\mathrm{taylorVia}_\iota X$.

**Proof.**
- By D60 the left side is $\mathrm{taylorVia}_\iota(X')$.
- By D18, $X'=2Y+a_1X$ as functions.
- Additivity and constant-multiple rules for $\mathrm{taylorVia}$ finish, with analyticity discharged.

## D65. `New.CMLattice.derivative_taylorVia_translatedY` (theorem, simp; `CharZero K`)

**Statement.** $\frac{d}{dX}\mathrm{taylorVia}_\iota Y=1+3\,(\mathrm{taylorVia}_\iota X)^2-\iota(a_1)\,\mathrm{taylorVia}_\iota Y$.

**Proof.**
- By D60 the left side is $\mathrm{taylorVia}_\iota(Y')$.
- By D19 and D61, $\mathrm{Taylor}_0(Y')$ equals the Taylor series of the function $1+3X^2-a_1Y$.
- Apply $\mathrm{map}\ \iota$.
- Use the sum, product and power rules for Taylor series, with analyticity of $X$ and $Y$ at $0$.
