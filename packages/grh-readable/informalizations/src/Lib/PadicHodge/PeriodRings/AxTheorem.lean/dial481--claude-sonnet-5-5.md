---
module: "src/Lib/PadicHodge/PeriodRings/AxTheorem.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0e7bb41b5376fd69c7d61389728cde54abb1f02458e132cf42a42f4671d3663b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 39, "undecided": 13, "verified": 13, "wrong": 13}
---

# Account of the module

## Setting

The whole module lies inside one `noncomputable section`. It has two parts, "CpIntegers" and "AxTheorem".

**Part CpIntegers.**
- Namespaces opened: `Ideal`, `WittVector`, `Metric`, `Perfection`, `PadicComplex`, `RingHom`, `Valuation`, `Valued`, `ValuationRing`.
- D1–D13 live in the namespace `New.Variety`. D14 and the later declarations of this part live in `New`.
- Section variables for D1–D13:
  - A prime $p$ (implicit natural number with the `Fact` that it is prime).
  - Three commutative rings $R,R',R''$, each required to lie in `Type` (not an arbitrary universe).
  - For each of the three rings, the hypothesis that $p\cdot 1$ is not a unit.
  - Ring homomorphisms $f:R\to R'$ and $g:R'\to R''$ (explicit), and an element $x$ of the tilt $\mathrm{PreTilt}(R,p)$.
- $\mathrm{PreTilt}(R,p)$ is Mathlib's perfection of $R/(p)$. Its coordinate maps $x\mapsto x_n$ go to $R/(p)$ and satisfy $x_{n+1}^p=x_n$. Write $\mathrm{untilt}:\mathrm{PreTilt}(R,p)\to R$ for the untilt map and $\theta_R:W(\mathrm{PreTilt}(R,p))\to R$ for Fontaine's map `fontaineTheta`.
- From D6 onward two more section hypotheses are in force: $R$ is $(p)$-adically complete, and $R'$ is $(p)$-adically complete. A statement only carries the hypotheses about rings that occur in it.
- Before D12, the section variables $R$ a domain and $R$ a valuation ring are added.
- After the namespace `Variety` is closed, the section variables are $p$ (implicit, prime) and an element $g$ of the group `Gp p`. The namespaces `UniformSpace.Completion`, `Variety`, `IsLocalization` are opened.
- Before D27 these variables are replaced by: $p$ implicit with `ThePrime p`, $g\in\mathrm{Gp}\,p$, and $x\in\mathrm{OC}$.
- $\mathbb C_p$ is the completion of `PadicAlgCl p`. The canonical map $\mathrm{PadicAlgCl}\,p\to\mathbb C_p$ is written `coe'` or "the coercion".

**Part AxTheorem.**
- Namespaces opened: `Polynomial`, `Finset`, `IsAlgClosed`, `IsPrimitiveRoot`, `IsUltrametricDist`, `Multiset`, `Nat`, `PadicComplex`, `Real`, `UniformSpace.Completion`, `IntermediateField`, `InfiniteGalois`, `Padic`.
- Declarations live in `New.Period`.
- Section variables: $p$ prime (implicit); $F$ a normed field in any universe with ultrametric distance; $\zeta\in F$ implicit.
- $\varphi$ is Euler's totient.

---

## D1. `New.Variety.tiltMap`

A definition. Parameters: $p$ (implicit, prime); $R,R'$ in `Type`, commutative rings in which $p$ is a nonunit; $f:R\to R'$ explicit.

It is a ring homomorphism $\mathrm{PreTilt}(R,p)\to\mathrm{PreTilt}(R',p)$. It is the functorial map of perfections (`Perfection.map p`) applied to the ring map $R/(p)\to R'/(p)$ induced by $f$. That induced map exists because $f$ sends $(p)$ into $(p)$, which is proved by simplification.

## D2. `New.Variety.coeff_tiltMap`

Implicit: $x\in\mathrm{PreTilt}(R,p)$, $n\in\mathbb N$, $y\in R$. Hypothesis: the class of $y$ in $R/(p)$ equals the $n$-th coordinate $x_n$. Conclusion: the class of $f(y)$ in $R'/(p)$ equals the $n$-th coordinate of $\mathrm{tiltMap}(f)(x)$.

*Proof.* By definition, the $n$-th coordinate of the image is the induced map $R/(p)\to R'/(p)$ applied to $x_n$. Rewrite $x_n$ using the hypothesis, then use `quotientMap_mk`, which says the induced map sends the class of $y$ to the class of $f(y)$.

## D3. `New.Variety.tiltMap_id`

Statement: $\mathrm{tiltMap}(\mathrm{id}_R)(x)=x$.

*Proof.* Two tilt elements are equal when all coordinates agree. Fix $n$ and use surjectivity of $R\to R/(p)$ to choose $y$ lifting $x_n$. D2 for the identity map says the class of $y$ is the $n$-th coordinate of the image. This is also $x_n$, which gives equality.

## D4. `New.Variety.tiltMap_comp`

Statement: $\mathrm{tiltMap}(g\circ f)(x)=\mathrm{tiltMap}(g)(\mathrm{tiltMap}(f)(x))$.

*Proof.* Again compare coordinates. Fix $n$ and choose a lift $y$ of $x_n$. D2 for $g\circ f$ expresses the $n$-th coordinate of the left side as the class of $g(f(y))$. D2 for $f$ and then for $g$ expresses the right side's coordinate as the class of $g(f(y))$. These agree by the definition of composition.

## D5. `New.Variety.wittVector_ringHom_ext_of_teichmuller`

Parameters: $p$ prime. Commutative rings $b$ and $R$ in arbitrary universes, where $R$ here is a new variable shadowing the section one. Hypotheses on $b$: characteristic $p$ and perfect. Hypothesis on $R$: Hausdorff for the ideal $(p)$. Two ring homomorphisms $f,g:W_p(b)\to R$ (implicit) that agree on every Teichmüller representative $[a]$, $a\in b$. Conclusion: $f=g$.

*Proof.* Apply `Adic.ringHom_ext_of_approx`. Given a Witt vector $w$ and $n$, put
$$\mathrm{approx}=\sum_{i\le n}[\varphi^{-i}(w_i)]\,p^i,$$
where $\varphi^{-1}$ is the inverse of the Frobenius equivalence of $b$ and $[\cdot]$ is the Teichmüller lift. Then $p^{n+1}$ divides $w-\mathrm{approx}$ (by `dvd_sub_sum_teichmuller_iterateFrobeniusEquiv_coeff`), and hence $p^n$ does as well. Since $f$ and $g$ are ring homomorphisms agreeing on Teichmüller elements, they agree on $\mathrm{approx}$.

## D6. `New.Variety.untilt_tiltMap`

A simp lemma. Hypotheses: $R$ and $R'$ are $(p)$-adically complete. Statement: $\mathrm{untilt}(\mathrm{tiltMap}(f)(x))=f(\mathrm{untilt}(x))$.

*Proof.* Use `teichmuller_spec`: it suffices to show that for every $n$ there is an element of $R'$ lifting the $n$-th coordinate of $\mathrm{tiltMap}(f)(x)$ whose $p^n$-th power is $f(\mathrm{untilt}\,x)$. Let $\mathrm{root}$ be the $n$-fold iterated $p$-th root of $x$ in the tilt, obtained from the Frobenius equivalence. Its untilt lifts $x_n$. By D2, $f(\mathrm{untilt}\,\mathrm{root})$ lifts the required coordinate. Since $\mathrm{root}^{p^n}=x$ and $\mathrm{untilt}$ and $f$ are multiplicative, $f(\mathrm{untilt}\,\mathrm{root})^{p^n}=f(\mathrm{untilt}\,x)$.

## D7. `New.Variety.fontaineTheta_map_tiltMap`

Hypotheses: $R,R'$ adically complete. For $w\in W_p(\mathrm{PreTilt}(R,p))$:
$$\theta_{R'}\big(W(\mathrm{tiltMap}\,f)(w)\big)=f(\theta_R(w)).$$

*Proof.* The ring homomorphisms $\theta_{R'}\circ W(\mathrm{tiltMap}\,f)$ and $f\circ\theta_R$ from $W_p(\mathrm{PreTilt}(R,p))$ to $R'$ are equal by D5. D5 applies because $\mathrm{PreTilt}$ is perfect of characteristic $p$ and $R'$, being adically complete, is Hausdorff. On a Teichmüller element $[y]$ both sides equal $f(\mathrm{untilt}\,y)$, by `fontaineTheta_teichmuller` and D6. Then evaluate at $w$.

## D8. `New.Variety.untilt_dvd_iff`

Hypotheses: $R$ an integrally closed domain, $(p)$-adically complete. For $x,y\in\mathrm{PreTilt}(R,p)$: $\mathrm{untilt}\,x\mid\mathrm{untilt}\,y\iff x\mid y$.

*Proof.* Transport $x,y$ along the multiplicative equivalence between $\mathrm{PreTilt}(R,p)$ and $\mathrm{Perfection}(R,p)$ (compatible sequences $(x_n)$ in $R$ with $x_{n+1}^p=x_n$). Under it, the untilt is the zeroth term $x_0$.

*(⇐)* The untilt is a monoid homomorphism, so it preserves divisibility.

*(⇒)* Suppose $x_0\mid y_0$.
1. For each $n$, $x_n^{p^n}=x_0$ and $y_n^{p^n}=y_0$. Since $R$ is an integrally closed domain and $p^n\ne0$, $x_n\mid y_n$ (`IsIntegrallyClosed.pow_dvd_pow_iff`). Choose $e_n$ with $y_n=x_ne_n$.
2. Also $x_n=0\iff x_0=0$, because $x_n^{p^n}=x_0$.
3. If $x_0=0$, all $x_n$ vanish, so all $y_n=x_n\cdot1$ vanish too, and $y=x\cdot1$.
4. If $x_0\ne0$, then $x_n\neq0$ for all $n$. Cancelling $x_n$ in $x_n e_{n+1}^p = x_{n+1}^p e_{n+1}^p=y_{n+1}^p=y_n=x_ne_n$ gives $e_{n+1}^p=e_n$. So $(e_n)$ lies in the perfection, and $y=x\cdot e$ coordinatewise.

## D9. `New.Variety.untilt_eq_zero_iff`

Same hypotheses as D8. For $x\in\mathrm{PreTilt}(R,p)$: $\mathrm{untilt}\,x=0\iff x=0$.

*Proof.* Write both $x=0$ and $\mathrm{untilt}\,x=0$ as "$0\mid\cdot$" (`zero_dvd_iff`). Apply D8 with $0$ as the divisor. The fact $\mathrm{untilt}\,0=0$ comes from `fontaineTheta_teichmuller`.

## D10. `New.Variety.untilt_surjective_of_isAbsIntegrallyClosed`

Hypotheses: $R$ is absolutely integrally closed (every monic polynomial of positive degree has a root), and $(p)$-adically complete. Conclusion: $\mathrm{untilt}$ is surjective.

*Proof.* Given $r\in R$, every element has a $p$-th root (`IsAbsIntegrallyClosed.exists_pow_eq`). Take a right inverse $\rho$ of $a\mapsto a^p$. The sequence $n\mapsto\rho^{n}(r)$ satisfies $(\rho^{n+1}r)^p=\rho^nr$, so it is an element of the perfection. Its image in the tilt has untilt equal to its zeroth term $r$, by `teichmuller₀_mapMonoidHom_idealQuotientMk`.

## D11. `New.Variety.fontaineTheta_surjective_of_isAbsIntegrallyClosed`

Hypothesis: $R$ absolutely integrally closed (and adically complete). Conclusion: $\theta_R$ is surjective.

*Proof.* Given $r$, D10 gives $y$ in the tilt with $\mathrm{untilt}\,y=r$. Then $\theta_R([y])=r$ by `fontaineTheta_teichmuller`.

## D12. `New.Variety.instIsDomainPreTilt_lib`

Instance. Hypotheses: $R$ a domain and a valuation ring, $p$ a nonunit, $R$ $(p)$-adically complete. Conclusion: $\mathrm{PreTilt}(R,p)$ is a domain.

*Proof.* Nontriviality comes from the zeroth coordinate map being a ring homomorphism from the tilt to a nontrivial ring (`domain_nontrivial`). For no zero divisors: if $ab=0$ then $\mathrm{untilt}(a)\,\mathrm{untilt}(b)=0$. So one factor is $0$ in the domain $R$, and by D9 the corresponding element is $0$. D9 applies because a valuation domain is integrally closed (found by instance search). Conclude with `NoZeroDivisors.to_isDomain`.

## D13. `New.Variety.instValuationRingPreTilt_lib`

Instance, same hypotheses as D12. Conclusion: $\mathrm{PreTilt}(R,p)$ is a valuation ring.

*Proof.* Use the criterion that divisibility is total. For $a,b$, either $\mathrm{untilt}\,a\mid\mathrm{untilt}\,b$ or the reverse, since $R$ is a valuation ring. Translate each case back to the tilt by D8.

---

## D14. `New.Gp`

Abbreviation, with $p$ explicit, prime, valued in `Type`. $\mathrm{Gp}\,p=\mathrm{Gal}(\mathrm{PadicAlgCl}\,p/\mathbb Q_p)$, the group of $\mathbb Q_p$-algebra automorphisms of $\mathrm{PadicAlgCl}\,p$.

## D15. `New.OC`

Abbreviation, with $p$ implicit and `ThePrime p`, valued in `Type`. It is the subring $\mathcal O_{\mathbb C_p}=\{z\in\mathbb C_p:\|z\|\le1\}$ (`valRingCp p`), viewed as a type.

## D16. `New.intQpBar`

Abbreviation, with $p$ explicit and prime. It is the valuation subring of $\mathrm{PadicAlgCl}\,p$ attached to the valuation of the `Valued` structure `PadicAlgCl.valued p`.

## D17. `New.Selmer.valuation_intQpBar_le_iff`

For $x,y\in\mathrm{PadicAlgCl}\,p$: the valuation of the subring `intQpBar p` at $x$ is $\le$ its value at $y$ iff $\|x\|\le\|y\|$.

*Proof.* The valuation $v$ of the `Valued` structure is equivalent to the valuation attached to its valuation subring (`isEquiv_valuation_valuationSubring`). The symmetric form of that equivalence, evaluated at $x,y$, gives the claim.

## D18. `New.Selmer.valuation_intQpBar_lt_one_iff`

A simp lemma. For $z\in\mathrm{PadicAlgCl}\,p$: the valuation of `intQpBar p` at $z$ is $<1$ iff $\|z\|<1$.

*Proof.* Negate D17 with $x=1$, $y=z$, and simplify using $\|1\|=1$.

## D19. `New.instIsIsometricSMulGpPadicAlgCl`

Instance: $\mathrm{Gp}\,p$ acts on $\mathrm{PadicAlgCl}\,p$ by isometries.

*Proof.* Each $g$ is additive, so it suffices that $\|g x\|=\|x\|$. This holds because the norm is the spectral norm, which is invariant under field equivalences (`spectralNorm_eq_of_equiv`).

## D20. `New.instUniformContinuousConstSMulGpPadicAlgCl`

Instance: each $g\in\mathrm{Gp}\,p$ acts uniformly continuously on $\mathrm{PadicAlgCl}\,p$. *Proof.* It is an isometry (D19).

## D21. `New.instIsIsometricSMulGpPadicComplex`

Instance: $\mathrm{Gp}\,p$ acts isometrically on $\mathbb C_p$, using the completion's scalar action coming from D20.

*Proof.* The action of $g$ on the completion is the completion of the isometry $x\mapsto gx$. Apply `Isometry.completion_map`.

## D22. `New.smul_coe_Cp`

A simp lemma. For $g\in\mathrm{Gp}\,p$ and $x\in\mathrm{PadicAlgCl}\,p$: $g\cdot\iota(x)=\iota(g x)$, where $\iota$ is the embedding into $\mathbb C_p$. The proof is by cast-reflexivity.

## D23. `New.instContinuousSMulGpPadicComplex`

Instance: the action $\mathrm{Gp}\,p\times\mathbb C_p\to\mathbb C_p$ is jointly continuous, where $\mathrm{Gp}\,p$ has its Krull topology.

*Proof.* Apply `continuous_prod_of_dense_continuous_lipschitzWith'` with constant $1$, using three facts.
- The embedding $\iota$ has dense range.
- Each $g$ acts by an isometry (D21), hence a 1-Lipschitz map.
- For $x$ in the dense subset, $g\mapsto g\cdot\iota(x)$ is continuous. By `isLocallyConstant_smul`, $g\mapsto gx$ is locally constant, so composing with $\iota$ is continuous. D22 identifies this with the action.

## D24. `New.completionAction`

Instance: a `MulSemiringAction` of $\mathrm{Gp}\,p$ on $\mathbb C_p$. The ring endomorphism by which $g$ acts is the completion (`mapRingHom`) of the ring homomorphism by which $g$ acts on $\mathrm{PadicAlgCl}\,p$. Its continuity is `continuous_const_smul g`. The scalar action is the existing completion one. The axioms $g\cdot1=1$ and $g\cdot(ab)=(g\cdot a)(g\cdot b)$ come from the fact that this is a ring homomorphism.

## D25. `New.norm_smul_Cp`

A simp lemma. For $g\in\mathrm{Gp}\,p$ and $x\in\mathbb C_p$: $\|g\cdot x\|=\|x\|$.

*Proof.* Isometry (D21) gives $\mathrm{dist}(g x,g 0)=\mathrm{dist}(x,0)$; simplify with $g\cdot0=0$.

## D26. `New.instUniformContinuousConstSMulPadicIntPadicAlgCl_lib`

Instance: each $a\in\mathbb Z_p$ acts uniformly continuously on $\mathrm{PadicAlgCl}\,p$.

*Proof.* The action of $a$ is that of its image in $\mathbb Q_p$. Apply `uniformContinuous_const_smul`.

## D27. `New.instMulSemiringActionGpOC`

Instance (with `ThePrime p`): $\mathrm{Gp}\,p$ acts on $\mathrm{OC}$ by ring automorphisms. It is the action restricted to the subring $\mathcal O_{\mathbb C_p}$ of $\mathbb C_p$, using invariance of that subring. Invariance follows because $g$ preserves norms (D25) and by the membership criterion `mem_valRingCp`.

## D28. `New.OC.coe_smul`

A simp lemma. For $g\in\mathrm{Gp}\,p$ and $x\in\mathrm{OC}$, the underlying element of $g\cdot x$ in $\mathbb C_p$ is $g\cdot x$ for the underlying element of $x$. It holds by reflexivity.

## D29. `New.cyclotomicGp`

Abbreviation: a monoid homomorphism $\mathrm{Gp}\,p\to\mathbb Z_p^\times$, namely the $p$-adic cyclotomic character `cyclotomicChar` of $\mathrm{Gp}\,p$ acting on $\mathrm{PadicAlgCl}\,p$, with $\ell=p$.

## D30. `New.instFactNotIsUnitOCCast`

Instance: $p$ is not a unit in $\mathrm{OC}$.

*Proof.* $p$ is a unit iff $1\in(p)$, i.e. (`valRingCp.dvd_iff_norm_le`) iff $\|1\|\le\|p\|$. This fails since $\|p\|<1$ (`norm_p_lt_one`).

## D31. `New.OC.exists_dvd_pow`

For $s,t\in\mathrm{OC}$ with $s$ a nonunit and $t\ne0$, there is $n$ with $t\mid s^n$.

*Proof.* As in D30, nonunit means $\|s\|<1$. Since $\|t\|>0$, there is $n$ with $\|s\|^n<\|t\|$ (`exists_pow_lt_of_lt_one`). By `valRingCp.dvd_iff_norm_le`, $t\mid s^n$.

## D32. `New.instAwayOCCastPadicComplex`

Instance: $\mathbb C_p$ is the localization of $\mathrm{OC}$ away from $p$.

*Proof.* Check the three axioms.
- $p$ maps to a unit, since $p\neq0$ in the field.
- For $z\in\mathbb C_p$ choose $n$ with $\|z\|<p^n$ (`pow_unbounded_of_one_lt`). Since $\|p\|=p^{-1}$ (`norm_p_eq_inv`), $\|z\,p^n\|$... precisely, $\|z\|\cdot(p^{n})^{-1}\le1$, which gives the required norm bound for the appropriate multiple lying in $\mathrm{OC}$.
- The kernel condition holds since the algebra map is injective.

## D33. `New.instIsAdicCompleteOCSpanSingletonSetCast`

Instance: $\mathrm{OC}$ is $(p)$-adically complete.

*Proof.*
1. The closed ball of radius $\|p\|^n$ around $0$ in $\mathrm{OC}$ equals the ideal $(p)^n$. This uses `span_singleton_pow`, `mem_span_singleton` and `valRingCp.dvd_iff_norm_le`.
2. Therefore the metric topology on $\mathrm{OC}$ coincides with the $(p)$-adic topology. This uses the filter-basis comparison `nhds_basis_closedBall_pow` (valid as $p\ne0$ and $\|p\|<1$), `hasBasis_nhds_zero_adic`, and `IsTopologicalAddGroup.ext`.
3. Apply `IsAdic.isAdicComplete_iff`. Completeness of $\mathrm{OC}$ comes from `valRingCp.isClosed` (a closed subset of a complete space), and the Hausdorff condition is inferred.

## D34. `New.instIsAbsIntegrallyClosedOC`

Instance: $\mathrm{OC}$ is absolutely integrally closed.

*Proof.* Apply `IsAbsIntegrallyClosed.of_isIntegrallyClosedIn` with $\mathbb C_p$ as the larger ring. $\mathbb C_p$ is absolutely integrally closed because it is algebraically closed. $\mathrm{OC}$ is integrally closed in it.

---

## D35. `New.Period.norm_pow_sub_one_le_norm_sub_one`

For $\zeta\in F$ with $\|\zeta\|\le1$ and $a\in\mathbb N$: $\|\zeta^a-1\|\le\|\zeta-1\|$.

*Proof.* $\zeta$ lies in the valuation integers of $F$, where $\zeta-1\mid\zeta^a-1$ (`sub_one_dvd_pow_sub_one`). Divisibility in the integers implies the norm inequality (`Valuation.Integers.le_of_dvd`).

## D36. `New.Period.norm_zeta_sub_one_pow`

For $m\in\mathbb N$ (implicit) and $\zeta$ a primitive $p^{m+1}$-th root of unity in $F$:
$$\|\zeta-1\|^{\varphi(p^{m+1})}=\|p\|.$$

*Proof.*
1. If $\xi,\eta$ are primitive $p^{m+1}$-th roots, then $\eta=\xi^a$. As $\xi$ has finite order, $\|\xi\|=1$, so D35 gives $\|\eta-1\|\le\|\xi-1\|$. By symmetry the norms are equal.
2. So $\|1-\xi\|=\|\zeta-1\|$ for every primitive root $\xi$.
3. Evaluate the cyclotomic polynomial $\Phi_{p^{m+1}}$ at $1$ to get $p$ (`eval_one_cyclotomic_prime_pow`). Write it as $\prod(X-\xi)$ over the primitive roots, and take norms. This gives $\|\zeta-1\|^{N}$, where $N$ is the number of primitive roots, which is $\varphi(p^{m+1})$ (`card_primitiveRoots`).

## D37. `New.Period.pow_le_norm_aeval`

Let $K$ be an algebraically closed field, $L$ a normed field that is a $K$-algebra, $f\in K[X]$, $x\in L$, $r\ge0$. Suppose $\|x-w\|\ge r$ for every root $w\in K$ of $f$ (taken in the multiset of roots, mapped to $L$). Then
$$\|\mathrm{lc}(f)\|\,r^{\deg f}\le\|f(x)\|.$$

*Proof.* Since $f$ splits, $f=\mathrm{lc}(f)\prod_w(X-w)$ over the roots with multiplicity. Evaluating at $x$ and using multiplicativity of the norm gives $\|f(x)\|=\|\mathrm{lc}\|\prod_w\|x-w\|$. Each factor is $\ge r$, so the product is $\ge r^{\#\mathrm{roots}}$ (`prod_map_le_prod_map₀`). Finally $\#\mathrm{roots}=\deg f$.

## Auxiliary private results used in D38

These are not listed declarations. Here $\mathrm{axRadius}(\varepsilon,k)=\frac{\varepsilon}{16}\,2^{(2k+4)/2^k}$ with a real exponent.
- $\mathrm{axRadius}(\varepsilon,0)=\varepsilon$.
- $\mathrm{axRadius}(\varepsilon,k+1)^{2^k}=2^{-(k+1)}\,\mathrm{axRadius}(\varepsilon,k)^{2^k}$.
- For $\varepsilon>0$, $\varepsilon/16\le\mathrm{axRadius}(\varepsilon,k)$, hence it is nonnegative.
- For $0<n\le m$: $m^{-1}\le\|n\|_p$, because $p^{v_p(n)}$ divides $n$ and so is at most $m$.

**Key lemma.** Let $J\le\mathrm{Gp}\,p$ and $x\in\mathbb C_p$ be fixed by $J$. Let $\varepsilon>0$, and suppose $\|x-y\|\ge\varepsilon$ for every $y\in\mathrm{PadicAlgCl}\,p$ fixed by $J$. Then for each $k$, each $J$-stable multiset $S$ in $\mathrm{PadicAlgCl}\,p$ with at most $2^k$ distinct elements, and each $z\in S$: $\mathrm{axRadius}(\varepsilon,k)\le\|x-z\|$. The proof is by induction on $k$.
- *Base.* At most one distinct element, so $J$ fixes $z$ and the hypothesis applies.
- *Step.* Let $T$ be the elements $t$ of $S$ with $\|x-t\|=\|x-z\|$. It is $J$-stable, because $g$ is isometric (D25) and fixes $x$. Put $f=\sum_{t\in T}(X-t)^{2^k}$.
  - $f$ has degree exactly $2^k$, and its leading coefficient is $\#T$. By the $p$-adic bound above, its norm is at least $2^{-(k+1)}$.
  - $f(gw)=g(f(w))$, so the root multiset of $f$ is $J$-stable with at most $2^k$ distinct elements. The induction hypothesis gives $\mathrm{axRadius}(\varepsilon,k)\le\|x-w\|$ for every root $w$.
  - $f(x)=\sum_{t\in T}(x-t)^{2^k}$, so $\|f(x)\|\le\|x-z\|^{2^k}$ by the ultrametric inequality.
  - D37 and the recursion for $\mathrm{axRadius}$ give $\mathrm{axRadius}(\varepsilon,k+1)^{2^k}\le\|x-z\|^{2^k}$. Take $2^k$-th roots.

## D38. `New.Period.ax_mem_closure_fixedField`

For a subgroup $J\le\mathrm{Gp}\,p$ and $x\in\mathbb C_p$ fixed by every $g\in J$: $x$ lies in the closure in $\mathbb C_p$ of the image under the embedding of the fixed field of $J$ in $\mathrm{PadicAlgCl}\,p$.

*Proof.*
1. By the metric closure criterion, it suffices, for each $\varepsilon>0$, to find an element of the set within $\varepsilon$ of $x$. Suppose not. Then every $y$ fixed by $J$ satisfies $\|x-y\|\ge\varepsilon$.
2. By density of $\mathrm{PadicAlgCl}\,p$, pick $z$ with $\|x-z\|<\varepsilon/16$.
3. Let $\mathrm{conj}$ be the multiset of roots in $\mathrm{PadicAlgCl}\,p$ of the minimal polynomial of $z$ over $\mathbb Q_p$. It is $J$-stable because $J$ acts by algebra automorphisms, and it contains $z$ because $z$ is integral (the extension is Galois).
4. Apply the key lemma with $k=\log_2(\#\mathrm{conj}^{\mathrm{distinct}})+1$. The size bound follows from `lt_log2_self`. This gives $\mathrm{axRadius}(\varepsilon,k)\le\|x-z\|$.
5. Since $\varepsilon/16\le\mathrm{axRadius}(\varepsilon,k)$, we get $\varepsilon/16\le\|x-z\|$. This contradicts step 2.

## D39. `New.Period.exists_algebraic_of_fixed_near_one`

Let $x\in\mathbb C_p$ be such that $g\cdot x=x$ for all $g$ in some neighbourhood of $1$ in $\mathrm{Gp}\,p$ (an eventual statement along $\mathcal N(1)$). Then $x=\iota(y)$ for some $y\in\mathrm{PadicAlgCl}\,p$.

*Proof.*
1. By the description of neighbourhoods of $1$ in the Krull topology (`krullTopology_mem_nhds_one_iff`), there is a finite-dimensional intermediate field $E$ of $\mathrm{PadicAlgCl}\,p/\mathbb Q_p$ whose fixing subgroup stabilizes $x$.
2. By D38 applied to that fixing subgroup, together with `fixedField_fixingSubgroup`, $x$ lies in the closure of $\iota(E)$.
3. The image of $E$ under the continuous $\mathbb Q_p$-linear map `toComplL` into $\mathbb C_p$ is a finite-dimensional subspace, hence closed (`closed_of_finiteDimensional`). So the closure lies in that image.
4. Hence $x=\mathrm{toComplL}(y)=\iota(y)$ for some $y\in E$.
