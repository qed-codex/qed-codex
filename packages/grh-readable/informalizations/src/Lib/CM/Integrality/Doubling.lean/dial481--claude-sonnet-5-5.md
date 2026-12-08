---
module: "src/Lib/CM/Integrality/Doubling.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "09afd21b87a1dbfdfb0b15c7c1926899925fca3f9f2319cb1df9adbe9a768e19", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 24, "undecided": 4, "verified": 20, "wrong": 0}
---

# Setting

The module has two parts.

**Part 1: doubling on a CM lattice.**
- The namespace is `New.CMLattice`. The namespaces `Complex`, `ComplexConjugate` and `PeriodPair` are open.
- The variables are an implicit natural number $d$ and an explicit CM lattice $C$ of parameter $d$.
- Notation:
  - $\Lambda$ is the period lattice of $C$, a $\mathbb Z$-submodule of $\mathbb C$.
  - $\sigma$ is the sigma function of the underlying period pair.
  - $t$ is the point with $t+t\in\Lambda$, $t\notin\Lambda$.
  - $a_1$ is the chosen square root of $12\wp(t)$.
  - $H(l,z)$ denotes the value of the hermitian form `C.hermitianForm` at $l$ and then $z$.
  - $\theta$ is `C.θ`, the normalised twisted translate of $\sigma$ by $t$.
  - $x$ and $y$ are `C.translatedX` and `C.translatedY`.
- `C.twistedTranslate` $m\,y\,f$ is the twisted shift of $f$ by $y$ for the form $m\cdot H$. For $m=1$ it is the function $z\mapsto \exp(-(H(y,z)+H(y,y)/2))\,f(z+y)$.
- I write $c_0 := $ `C.twistedTranslate 1 C.t C.σ 0`, the value at $0$ of the twisted translate of $\sigma$ by $t$.
- No declaration of Part 1 is a definition, so computability does not arise.

**Part 2: doubling forms.**
- The namespace is `New`. It has two sections.
  - The first section is purely algebraic. $R$ and $S$ are commutative rings and $k$ is a field, all in arbitrary universes.
  - The second section concerns $\mathbb C_p$, written ℂ_[p]. Here $p$ is a natural number carrying a `Fact` that it is prime.
- Notation for the second section:
  - $\mathcal O$ denotes `valRingCp p`, the subring of ℂ_[p] of elements of norm $\le 1$.
  - $\iota:\mathcal O\to\mathbb C_p$ is the subring inclusion, and $\iota\times\iota$ is its componentwise action on $\mathcal O\times\mathcal O$.
  - $\rho$ is the residue map `IsLocalRing.residue` from $\mathcal O$ to its residue field, and $\rho\times\rho$ is its componentwise action.
  - Norms on products are the max norm.
- `IsLocalRing` is open. `doublingForms` is an ordinary definition, not marked noncomputable. No type is required to lie in `Type` specifically.

---

## D1. `New.CMLattice.isIsogeny_two`

**Statement.** Multiplication by $2$ is an isogeny of degree $4$ from the period pair of $C$ to itself.
- Unfolded, this means: $x\in\Lambda\Rightarrow 2x\in\Lambda$; and $2\cdot\overline 2\cdot\mathrm{area}=4\cdot\mathrm{area}$.

**Proof.**
- The first part holds because $2x=x+x$ and $\Lambda$ is closed under addition.
- The second is a numeric identity, since $\overline 2=2$. It is closed by `norm_num`.

## D2. `New.CMLattice.twistedTranslate_t_sigma_zero_ne_zero`

**Statement.** $c_0\neq 0$.

**Proof.**
- Unfold the shift. $c_0$ is an exponential times $\sigma(0+t)$.
- The exponential is nonzero.
- $\sigma(t)\ne0$ because $t\notin\Lambda$ (field `t_notMem`) and $\sigma$ vanishes exactly on $\Lambda$.

## D3. `New.CMLattice.sigma_add_t`

**Statement.** For every $z\in\mathbb C$,
$$\sigma(z+t)=\exp\big(H(t,z)+H(t,t)/2\big)\cdot\big(c_0\,\theta(z)\big).$$

**Proof.**
- Unfold $\theta$ as a quotient by $c_0$ and cancel $c_0$ using D2.
- The remaining numerator is $\exp(-(H(t,z)+H(t,t)/2))\,\sigma(z+t)$.
- Multiply by the forward exponential and merge the two exponentials. The exponents sum to $0$, so the product is $1$.

## D4. `New.CMLattice.theta_add_t`

**Statement.** For every $z$,
$$c_0\,\theta(z+t)=-\exp\big(H(t,z)+H(t,t)/2\big)\,\sigma(z).$$

**Proof.**
- Exponent identity: $-(H(t,z+t)+H(t,t)/2)+(2H(t,z)+2H(t,t))=H(t,z)+H(t,t)/2$. This follows from additivity of $H(t,\cdot)$ and ring arithmetic.
- Unfold $\theta$ and cancel $c_0$ (D2). The left side becomes $\exp(-(H(t,z+t)+H(t,t)/2))\,\sigma(z+t+t)$.
- Regroup $z+t+t$ as $z+(t+t)$. The imported lemma `sigma_add_two_t` gives $\sigma(z+(t+t))=-\exp(2H(t,z)+2H(t,t))\,\sigma(z)$.
- Insert the exponent identity, split the exponential of a sum into a product, and finish with ring arithmetic.

## D5. `New.CMLattice.twistedTranslate_t_sigma_zero_pow_four`

**Statement.** $c_0^4=1$.

**Proof.** Put $z=t/2$ and $e=\exp(H(t,z)+H(t,t)/2)$, which is nonzero.

1. *Non-memberships.*
   - $z\notin\Lambda$, since otherwise $t=z+z\in\Lambda$.
   - $z+t\notin\Lambda$, since otherwise $t=2(z+t)-(t+t)\in\Lambda$, using `two_t_mem`.
   - $z+t+t\notin\Lambda$, since $t+t\in\Lambda$ and $z+t\notin\Lambda$.
2. *Key identity:* $x(z+t)\,\sigma(z)^2=c_0^4\,\theta(z)^2$.
   - `sigma_sq_eq_translatedX_mul_theta_sq` at the point $z+t$ is applicable because $z+t+t\notin\Lambda$. It gives $\sigma(z+t)^2=x(z+t)\,\theta(z+t)^2$.
   - D3 gives $\sigma(z+t)=e\,c_0\,\theta(z)$.
   - D4 gives $c_0\,\theta(z+t)=-e\,\sigma(z)$.
   - Cancelling the nonzero factor $e^2$, it suffices to verify $e^2\,x(z+t)\sigma(z)^2=e^2c_0^4\theta(z)^2$. This follows from the chain
     $e^2x(z+t)\sigma(z)^2=x(z+t)(e\sigma(z))^2=c_0^2\,x(z+t)\theta(z+t)^2=c_0^2\,\sigma(z+t)^2=e^2c_0^4\theta(z)^2$.
3. *Conclusion.*
   - $\theta(z)\ne0$, since by `theta_eq_zero_iff` it would force $z+t\in\Lambda$.
   - Using $\sigma(z)^2=x(z)\theta(z)^2$ (valid since $z+t\notin\Lambda$), step 2 gives $c_0^4\theta(z)^2=x(z)x(z+t)\theta(z)^2$.
   - `translatedX_mul_translatedX_add_t` (needing $z\notin\Lambda$ and $z+t\notin\Lambda$) gives $x(z)x(z+t)=1$.
   - Cancel $\theta(z)^2$.

## D6. `New.CMLattice.theta_two_mul`

**Statement.** For all $z$: $\theta(2z)=\theta(z)^4-\sigma(z)^4$.

**Proof.**
- Both sides are entire. By `PeriodPair.eq_of_eq_off_lattice` with the point $t$, it suffices to prove the identity when $z+t\notin\Lambda$.
- `theta_add_mul_theta_sub` with $w=z$ gives $\theta(z+z)\,\theta(z-z)=\theta(z)^2(\theta(z)^2-x(z)\sigma(z)^2)$.
- Since $z-z=0$, $\theta(0)=1$ and $z+z=2z$, the left side is $\theta(2z)$.
- With $\sigma(z)^2=x(z)\theta(z)^2$, the claim is a linear combination of this identity and the $\sigma^2$ relation.

## D7. `New.CMLattice.sigma_two_mul_eq`

**Statement.** If $z+t\notin\Lambda$, then $\sigma(2z)=x'(z)\,\theta(z)^4$, where $x'$ is the derivative of $x$ (`deriv C.translatedX`).

**Proof.** Put $e=\exp(H(t,z)+H(t,t)/2)$.
- *Period relation:* $\sigma(2(z+t))=-e^4\sigma(2z)$.
  - Write $2(z+t)=2z+(t+t)$ and apply `sigma_add_two_t` at $2z$.
  - The exponent is $2H(t,2z)+2H(t,t)=4\,(H(t,z)+H(t,t)/2)$, so the exponential equals $e^4$.
- *Fourth power:* $\sigma(z+t)^4=e^4\theta(z)^4$. This follows from D3 and D5.
- *Derivative:* $x'(z)=\wp'(z+t)$. This follows from `deriv_translatedX` (the derivative is $2y+a_1x$) and the definition of $y$.
- *Doubling formula:* `sigma_two_mul` at $z+t$ (a non-lattice point) gives $\sigma(2(z+t))=-\wp'(z+t)\,\sigma(z+t)^4$.
- Substituting the first three facts gives $-e^4\sigma(2z)=-\wp'(z+t)\,e^4\theta(z)^4$. Cancel the nonzero $e^4$.

## D8. `New.CMLattice.sigma_two_mul_sq`

**Statement.** For all $z$:
$$\sigma(2z)^2=\theta(z)^2\sigma(z)^2\big(4\theta(z)^4+a_1^2\theta(z)^2\sigma(z)^2+4\sigma(z)^4\big).$$

**Proof.**
- Both sides are entire, so again `eq_of_eq_off_lattice` reduces to $z+t\notin\Lambda$.
- Square D7 to get $\sigma(2z)^2=(x'(z))^2\theta(z)^8$.
- `deriv_translatedX_sq` gives $(x')^2=x(4x^2+a_1^2x+4)$.
- Replace $\sigma(z)^2$ by $x(z)\theta(z)^2$. This includes $\sigma^4$ as the square of $\sigma^2$.
- The identity then follows by ring arithmetic.

---

## D9. `New.doublingForms` (definition)

Parameters: a commutative ring $R$ (implicit), $c\in R$ and $w=(w_1,w_2)\in R\times R$ (both explicit). The value is the pair
$$\big((w_1^2-w_2^2)^2,\; w_1w_2\,(4w_1^2+c^2w_1w_2+4w_2^2)\big).$$
I write $D_c$ for the map $w\mapsto$ `doublingForms c w`.

## D10. `New.doublingForms_smul`

For $c,a\in R$ and $w\in R\times R$: $D_c(a\cdot w)=a^4\cdot D_c(w)$.

**Proof.** Compare components. Both are homogeneous of degree $4$, so each equality is ring arithmetic.

## D11. `New.iterate_doublingForms_smul`

For $c,a\in R$, $w\in R\times R$, $j\in\mathbb N$: $D_c^{\,j}(a\cdot w)=a^{4^j}\cdot D_c^{\,j}(w)$.

**Proof.** Induction on $j$.
- The case $j=0$ is trivial.
- For the step, peel off one application of $D_c$ on the outside on both sides. Apply the inductive hypothesis, then D10. Combine exponents using $(a^{4^j})^4=a^{4^{j+1}}$.

## D12. `New.map_doublingForms`

For a ring homomorphism $f:R\to S$, $c\in R$, $w\in R\times R$: applying $f$ componentwise to $D_c(w)$ gives $D_{f(c)}$ of the componentwise image of $w$.

**Proof.** Unfold the definition. Ring homomorphisms preserve powers, differences, products, sums and the numeral $4$.

## D13. `New.map_iterate_doublingForms`

For $f:R\to S$, $c\in R$, $w\in R\times R$, $j\in\mathbb N$: applying $f$ componentwise to $D_c^{\,j}(w)$ gives $D_{f(c)}^{\,j}$ of the componentwise image of $w$.

**Proof.** D12 says that componentwise $f$ semiconjugates $D_c$ to $D_{f(c)}$. Semiconjugacy is preserved under iteration (`Function.Semiconj.iterate_right`).

## D14. `New.eq_zero_of_doublingForms_eq_zero`

Let $k$ be a field, $c\in k$ with $c^4-64\neq0$, and $w\in k\times k$ with $D_c(w)=0$. Then $w=0$.

**Proof.** Write $w=(w_0,w_1)$. The hypothesis gives $(w_0^2-w_1^2)^2=0$ and $w_0w_1(4w_0^2+c^2w_0w_1+4w_1^2)=0$.
- Since $c^4-64=-(8+c^2)(8-c^2)$, both $8+c^2$ and $8-c^2$ are nonzero.
- The first equation gives $w_0^2=w_1^2$, so $w_1=w_0$ or $w_1=-w_0$.
- If $w_1=w_0$, the second equation reads $(8+c^2)w_1^4=0$. Hence $w_1=0$, so $w=0$.
- If $w_1=-w_0$, it reads $(8-c^2)w_0^4=0$. Hence $w_0=0$, so $w=0$.

## D15. `New.exists_eq_smul_of_det_eq_zero`

Let $k$ be a field and $w,w'\in k\times k$ with $w'\ne0$ and $w_1w'_2-w_2w'_1=0$. Then $w=a\cdot w'$ for some $a\in k$.

**Proof.** Split on whether $w'_1=0$.
- If $w'_1=0$, then $w'_2\ne0$. Take $a=w_2/w'_2$.
  - The second components agree by cancellation.
  - The determinant condition gives $w_1w'_2=0$, so $w_1=0=a\,w'_1$.
- Otherwise take $a=w_1/w'_1$.
  - The first components agree by cancellation.
  - The second-component equation $w_2=(w_1/w'_1)\,w'_2$ is, after clearing the denominator, the determinant condition.

## D16. `New.norm_coe_valRingCp_le_one`

For $a\in\mathcal O$, $\|\iota(a)\|\le1$.

**Proof.** This is the defining membership condition of $\mathcal O$.

## D17. `New.residue_eq_zero_iff_norm_lt_one`

For $a\in\mathcal O$: $\rho(a)=0\iff\|\iota(a)\|<1$.

**Proof.**
- $\rho(a)=0$ iff $a$ lies in the maximal ideal, iff $a$ is a non-unit.
- By `isUnit_integer_iff_norm_eq_one`, $a$ is a unit iff $\|\iota(a)\|=1$.
- Since $\|\iota(a)\|\le1$ (D16), being $<1$ is the same as being $\ne1$.

## D18. `New.map_residue_eq_zero_iff`

For $v\in\mathcal O\times\mathcal O$: $(\rho\times\rho)(v)=0\iff\|(\iota\times\iota)(v)\|<1$.

**Proof.** The left side says both components have zero residue, which by D17 means both coordinate norms are $<1$. For the max norm this is equivalent to the norm being $<1$.

## D19. `New.exists_eq_map_subtype`

For $w\in\mathbb C_p\times\mathbb C_p$ with $\|w\|\le1$, there is $v\in\mathcal O\times\mathcal O$ with $w=(\iota\times\iota)(v)$.

**Proof.** Take $v=(w_1,w_2)$, with each coordinate viewed in $\mathcal O$. Each coordinate has norm at most $\|w\|\le1$ (`norm_fst_le`, `norm_snd_le`), and the equality holds by definition.

## D20. `New.norm_map_subtype_le_one`

For $v\in\mathcal O\times\mathcal O$: $\|(\iota\times\iota)(v)\|\le1$.

**Proof.** The norm is the max of two coordinate norms, each at most $1$ by D16.

## D21. `New.norm_map_subtype_eq_one_iff_map_residue_ne_zero`

For $v\in\mathcal O\times\mathcal O$: $\|(\iota\times\iota)(v)\|=1\iff(\rho\times\rho)(v)\ne0$.

**Proof.** Negate D18. The norm is $<1$ iff it is $\ne1$, because it is $\le1$ by D20.

## D22. `New.norm_doublingForms_eq_one`

Let $c\in\mathbb C_p$ with $\|c\|\le1$ and $\|c^4-64\|=1$, and let $w\in\mathbb C_p\times\mathbb C_p$ with $\|w\|=1$. Then $\|D_c(w)\|=1$.

**Proof.**
- Regard $c$ as an element of $\mathcal O$.
- *The residue of $c^4-64$ is nonzero.* Its norm is $1$, hence not $<1$, so D17 applies. Since $\rho$ is a ring homomorphism, this residue equals $\rho(c)^4-64$.
- *Setting up.* By D19 write $w=(\iota\times\iota)(v)$. By D21, $\|w\|=1$ gives $(\rho\times\rho)(v)\ne0$.
- *Transporting the goal.* By D12 for $\iota$, $D_c(w)=(\iota\times\iota)(D_c(v))$. By D21 the goal becomes $(\rho\times\rho)(D_c(v))\ne0$. By D12 for $\rho$ this equals $D_{\rho(c)}$ applied to $(\rho\times\rho)(v)$.
- *Conclusion.* If that were $0$, D14 over the residue field (using $\rho(c)^4-64\ne0$) would force $(\rho\times\rho)(v)=0$, a contradiction.

## D23. `New.norm_doublingForms`

For $c\in\mathbb C_p$ with $\|c\|\le1$ and $\|c^4-64\|=1$, and any $w\in\mathbb C_p\times\mathbb C_p$: $\|D_c(w)\|=\|w\|^4$.

**Proof.**
- Choose $a\in\mathbb C_p$ with $\|a\|=\|w\|$, namely whichever coordinate attains the max.
- If $a=0$, then $w=0$, and both sides are $0$ by unfolding the definition.
- Otherwise $\|a^{-1}w\|=1$, and $w=a\cdot(a^{-1}w)$.
  - By D10 and homogeneity of the norm, $\|D_c(w)\|=\|a\|^4\,\|D_c(a^{-1}w)\|$.
  - By D22 the last factor is $1$. So $\|D_c(w)\|=\|a\|^4=\|w\|^4$.

## D24. `New.norm_det_eq_one_of_iterate_doublingForms`

**Hypotheses, in order.**
- $c\in\mathbb C_p$ with $\|c\|\le1$.
- $w,w'\in\mathbb C_p\times\mathbb C_p$ with $\|w\|=1$ and $\|w'\|=1$.
- $j\in\mathbb N$ with $\|D_c^{\,j}(w)\|=1$.
- The first coordinate of $D_c^{\,j}(w)$ is $0$.
- The second coordinate of $D_c^{\,j}(w')$ is $0$.

**Conclusion.** $\|w_1w'_2-w_2w'_1\|=1$.

**Proof.**
- Regard $c$ as an element of $\mathcal O$. Write $\mathrm{red}=\rho\times\rho$.
- By D19 write $w=(\iota\times\iota)(v)$ and $w'=(\iota\times\iota)(v')$. Using D13 for $\iota$, restate the three iterate hypotheses in terms of $D_c^{\,j}(v)$ and $D_c^{\,j}(v')$ in $\mathcal O\times\mathcal O$.
- Let $\delta=v_1v'_2-v_2v'_1\in\mathcal O$. The goal is $\|\iota(\delta)\|=1$. Since $\|\iota(\delta)\|\le1$ (D16), it suffices to rule out $\|\iota(\delta)\|<1$. Assume it for contradiction.
- By D17, $\rho(\delta)=0$. So the determinant of $\mathrm{red}(v)$ and $\mathrm{red}(v')$ over the residue field vanishes.
- By D21 and $\|w'\|=1$, $\mathrm{red}(v')\ne0$. D15 then gives $a$ in the residue field with $\mathrm{red}(v)=a\cdot\mathrm{red}(v')$.
- By D13 for $\rho$ and then D11, $\mathrm{red}(D_c^{\,j}v)=a^{4^j}\cdot\mathrm{red}(D_c^{\,j}v')$.
- This vector is $0$.
  - Its first coordinate is the residue of the first coordinate of $D_c^{\,j}(v)$. That coordinate is $0$ by the first-coordinate hypothesis.
  - Its second coordinate is $a^{4^j}$ times the residue of the second coordinate of $D_c^{\,j}(v')$. That coordinate is $0$ by the second-coordinate hypothesis.
- But $\|D_c^{\,j}(w)\|=1$, so by D21, $\mathrm{red}(D_c^{\,j}v)\ne0$. This is a contradiction.
