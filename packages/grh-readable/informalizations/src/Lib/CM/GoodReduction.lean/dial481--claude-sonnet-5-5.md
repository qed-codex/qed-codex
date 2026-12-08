---
module: "src/Lib/CM/GoodReduction.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f01a1cf35e0413df5a619786af86b496156062f1469f33a408ea9bfdc5b29a3d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 48, "undecided": 6, "verified": 1, "wrong": 41}
---

# Account of the module

## Setting

* The whole module lies in one `noncomputable section`, so all definitions are noncomputable. It has two parts. No type is required to be in `Type` rather than a general universe, except where stated. The only universe-polymorphic statement is D31, whose group lives in an arbitrary `Type*`.
* **Part 1** (D1–D14) is in namespace `New`. The namespaces `Complex`, `Set`, `PeriodPair`, `NumberField`, `Module`, `FractionalIdeal`, `nonZeroDivisors`, `Submodule`, `CMLattice`, `QuadField`, `RingOfIntegers`, `NeZero`, `Basis` are open. The variable $d:\mathbb N$ is implicit throughout.
  * Abbreviations used in this account:
    * $K=\mathrm{QuadField}\ d=\mathbb Q(i\sqrt d)\subset\mathbb C$, and $\mathcal O=\mathcal O_K$ its ring of integers.
    * $\omega=\mathrm{quadGen}\ d=(1+i\sqrt d)/2$, and $\beta=\mathrm{betaK}\ d\in\mathcal O$, with $\beta\mapsto\omega$ under $K\subset\mathbb C$.
    * $\mathcal F$ is the group of units of the monoid of fractional ideals of $\mathcal O$ in $K$ (fractions with denominators in the nonzero divisors $\mathcal O^0$).
    * $\wp_L$ and $\wp'_L$ are the Weierstrass function and its derivative for a period pair $L$. $\Lambda_L$ is its lattice, and $\mathrm{sumInvPow}$ and $G$ are lattice sums as in the library.
  * Elements of $K$ are coerced to $\mathbb C$ silently.
  * From D1 on, `C : CMLattice d` is an implicit variable. From D3 on, `x` is an implicit variable in $\mathbb C^\times\times\mathcal F$.
  * Before D11, the instance variable `[PrimeSevenModEight d]` is added. It stays in force until the end of Part 1.
* **Part 2** (D15–D48) is in section `GoodReduction`. It opens `NumberField`, `Finset`, `ComplexConjugate`, `nonZeroDivisors`.
  * D15–D28 are in namespace `PeriodPair` (with `New` open). Variables are $L,L'$ (period pairs) and $u,u_1,u_2,u_3\in\mathbb C$. A bar denotes complex conjugation.
  * D29–D31 and D48 are in `New`, with $p$ a natural number, `[Fact p.Prime]`, and $x,y\in\mathbb C_p$ (the $p$-adic complex numbers, a normed field with ultrametric distance).
  * D32–D47 are in `New.CMLattice`, with variables $d$, $C:\mathrm{CMLattice}\ d$ (explicit), $D:\mathrm{CMLattice}\ d$ (implicit), $b\in\mathbb C$ (implicit). The instance `[PrimeSevenModEight d]` is added after D34, so it applies from D35 on. D32–D34 do not assume it.
* Recall from the reference material: a `CMLattice d` is a period pair with fields $t$, $a_1$, and the conditions $g_2=12\wp(t)^2-4$, $2t\in\Lambda$, $t\notin\Lambda$, $a_1^2=12\wp(t)$. In addition, when $d\neq0$, $\Lambda$ is stable under multiplication by $\mathrm{quadInt}\ d$, and neither $\omega t$ nor $\bar\omega t$ lies in $\Lambda$. Here $\Lambda=C.\Lambda$ is the lattice. `PrimeSevenModEight d` says $d$ is prime with $d\equiv7\pmod 8$.

---

## D1. `New.CMLattice.latticeModule`

Assumptions: $d$ implicit, `[PrimeSevenModEight d]`, and an explicit $C:\mathrm{CMLattice}\ d$.

It is the $\mathcal O$-submodule of $\mathbb C$ whose underlying additive group is $C.\Lambda$. The scalar action is multiplication by the image of $y\in\mathcal O$ in $\mathbb C$. Closure under scalars holds because the image of $y$ lies in $\mathrm{quadInt}\ d$, and $C$ has the stability field `mul_mem_of_quadInt`.

## D2. `New.QuadField.scaledIdeal`

Explicit argument: $d:\mathbb N$.

It is a monoid homomorphism $\mathbb C^\times\times\mathcal F\to\mathrm{Submodule}\ \mathcal O\ \mathbb C$, where the target is a monoid under the product of submodules. It is the coproduct of two homomorphisms:
* $u\mapsto$ the $\mathcal O$-span of $\{u\}$, i.e. $u\mathcal O$;
* $\mathfrak a\mapsto$ the image of the $\mathcal O$-module $\mathfrak a\subset K$ under the $\mathcal O$-linear inclusion $K\to\mathbb C$.

So $\mathrm{scaledIdeal}\ d\,(u,\mathfrak a)=u\cdot\mathfrak a\subset\mathbb C$.

## D3. `New.QuadField.mem_scaledIdeal`

For $x\in\mathbb C^\times\times\mathcal F$ and $z\in\mathbb C$ (both implicit): $z\in\mathrm{scaledIdeal}\ d\ x$ iff there is $y$ in the fractional ideal $x_2$ with $x_1\cdot y=z$.

Proof: unfold `scaledIdeal` and simplify with `mem_span_singleton_mul`.

## D4. `New.QuadField.linearIndependent_mul_basis`

Hypotheses: `[PrimeSevenModEight d]`, $\mathfrak c\in\mathcal F$, $b$ a $\mathbb Z$-basis of $\mathfrak c$ indexed by $\mathrm{Fin}\,2$, and $c\in\mathbb C^\times$.

Conclusion: the two complex numbers $cb_0,cb_1$ are linearly independent over $\mathbb R$.

Proof:
1. It suffices to show that no real $a$ has $ab_1=b_0$.
2. Suppose such $a$ exists. Expand $\beta b_1$ in the basis: $\beta b_1=mb_0+nb_1$ with $m,n\in\mathbb Z$. In $\mathbb C$ this reads $\omega b_1=mb_0+nb_1$.
3. Substitute $b_0=ab_1$ and cancel $b_1\ne0$. This gives $\omega=ma+n$, which is real.
4. This contradicts $\mathrm{Im}\,\omega=\sqrt d/2\neq0$.

## D5. `New.QuadField.not_lattice_le_comap_half`

Hypotheses: $L$ a period pair (explicit), $a\in\mathbb C$ with $\mathrm{Re}\,a=\mathrm{Re}\,\omega$.

Conclusion: it is not true that $(a/2)\Lambda_L\subseteq\Lambda_L$.

Proof: assume it is true.
1. Then $(a/2+1)\Lambda_L\subseteq\Lambda_L$ as well.
2. By `exists_isIsogeny_of_mul_mem_lattice`, there are naturals $N,N'$ such that multiplication by $a/2$ is an isogeny of degree $N$ and multiplication by $a/2+1$ is one of degree $N'$, each from $L$ to itself.
3. Using $a\bar a=\mathrm{normSq}\,a$ and the positivity of the area, this gives $\mathrm{normSq}\,a=4N$ and $\mathrm{normSq}(a+2)=4N'$.
4. Since $\mathrm{normSq}(a+2)=\mathrm{normSq}\,a+4\mathrm{Re}\,a+4$ and $4\mathrm{Re}\,a=2$, we get $4N+6=4N'$, an impossibility in $\mathbb N$.

## D6. `New.weierstrassP_mul_eq_of_mul_mem_iff`

Hypotheses: period pairs $L,L'$, $c\in\mathbb C$ with $c\ne0$, and for all $x$: $cx\in\Lambda_{L'}\iff x\in\Lambda_L$; also $z\in\mathbb C$.

Conclusion: $\wp_{L'}(cz)=\wp_L(z)\cdot(c^2)^{-1}$.

Proof: multiplication by $c$ is a bijection $\Lambda_L\to\Lambda_{L'}$. Unfold $\wp$ as a lattice sum, reindex the $L'$-sum along this bijection, and compare termwise. The identity $\big((cz-cl)^{-2}-(cl)^{-2}\big)=c^{-2}\big((z-l)^{-2}-l^{-2}\big)$ holds for each $l$.

## D7. `New.g₂_eq_of_mul_mem_iff`

Hypotheses: as in D6, without $z$.

Conclusion: $g_2(L')=g_2(L)\cdot(c^4)^{-1}$.

Proof: use the same bijection. Unfold $g_2$ via the lattice sum $G$ of $l^{-4}$. Reindex and use $(cl)^{-4}=c^{-4}l^{-4}$.

## D8. `New.exists_mem_lattice_quadGen_mul_half_notMem`

Hypothesis: a period pair $L$ (explicit), $d$ implicit.

Conclusion: there is $l\in\Lambda_L$ with $\omega\cdot(l/2)\notin\Lambda_L$ and $\bar\omega\cdot(l/2)\notin\Lambda_L$.

Proof:
1. D5 applies to $a=\omega$, trivially. It also applies to $a=\bar\omega$, by `conj_re`. So $\Lambda_L$ is contained in neither of the two subgroups $\{l:\tfrac a2l\in\Lambda_L\}$.
2. An additive group is not the union of two proper subgroups (`AddSubgroupClass.subset_union`). So some $l\in\Lambda_L$ lies in neither.
3. Unwinding the comaps gives the claim.

## D9. `New.QuadField.exists_cmLattice_latticeModule_eq_scaledIdeal`

Hypotheses: `[PrimeSevenModEight d]`, $\mathfrak c\in\mathcal F$.

Conclusion: there are $C:\mathrm{CMLattice}\ d$ and $u\in\mathbb C^\times$ with $\mathrm{latticeModule}\ C=\mathrm{scaledIdeal}\ d\,(u,\mathfrak c)$.

Proof:
1. $\mathfrak c$ has $\mathbb Z$-rank $2$ (`fractionalIdeal_rank`, with $\mathrm{finrank}_{\mathbb Q}K=2$). Choose a $\mathbb Z$-basis $b$.
2. For $c\in\mathbb C^\times$, let $L(c)$ be the period pair $(cb_0,cb_1)$, independent by D4. Then $\Lambda_{L(c)}=\mathrm{scaledIdeal}\ d\,(c,\mathfrak c)$ as sets. In particular, it is stable under $\mathcal O$.
3. Apply D8 to $L(1)$ to get $l$. Then $l/2\notin\Lambda_{L(1)}$, since otherwise $\omega\cdot l/2=\beta\cdot(l/2)$ would lie in it.
4. Choose $c$ with $c^4=3\wp_{L(1)}(l/2)^2-g_2(L(1))/4$.
   * The right side is nonzero. Since $l/2$ has order two, $\wp'(l/2)=0$ (`derivWeierstrassP_eq_zero_iff`). Hence $4\wp^3-g_2\wp-g_3=0$ there (`derivWeierstrassP_sq`). Together with `weierstrass_disc_ne_zero` this forces $3\wp^2\ne g_2/4$.
   * So $c$ is a unit.
5. By step 2, $cz\in\Lambda_{L(c)}\iff z\in\Lambda_{L(1)}$. D6 and D7 then give $g_2(L(c))=12\,\wp_{L(c)}(c\,l/2)^2-4$.
6. Define $C$ with period pair $L(c)$, $t=c\,l/2$, and $a_1$ a square root of $12\wp_{L(c)}(t)$ (`cpow_ofNat_inv_pow`). The remaining fields hold:
   * $2t\in\Lambda$ and $t\notin\Lambda$, by step 5;
   * $\omega t,\bar\omega t\notin\Lambda$, by the choice of $l$;
   * stability under $\mathrm{quadInt}$, by step 2.
7. Take $u=c$.

## D10. `New.QuadField.exists_eq_scaledIdeal_mul_of_mk_eq_one`

Hypotheses: $\mathfrak c\in\mathcal F$ with $\mathrm{ClassGroup.mk}\ K\ \mathfrak c=1$, and an $\mathcal O$-submodule $N\subseteq\mathbb C$.

Conclusion: there is $u\in\mathbb C^\times$ with $N=\mathrm{scaledIdeal}\ d\,(u,\mathfrak c)\cdot N$.

Proof: by `ClassGroup.equiv`, $\mathfrak c$ is the principal fractional ideal generated by some $\gamma\in K^\times$. Take $u$ to be the image of $\gamma^{-1}$ in $\mathbb C^\times$. Then $\mathrm{scaledIdeal}\ d\,(u,\mathfrak c)=\mathcal O\cdot1$, the identity for products of submodules.

## D11. `New.CMLattice.exists_latticeModule_eq_scaledIdeal`

Hypotheses: `[PrimeSevenModEight d]`, $C:\mathrm{CMLattice}\ d$.

Conclusion: there is $x\in\mathbb C^\times\times\mathcal F$ with $\mathrm{latticeModule}\ C=\mathrm{scaledIdeal}\ d\ x$.

Proof:
1. $\omega\omega_2\in\Lambda$, so $m\omega_1+n\omega_2=\omega\omega_2$ for some integers $m,n$.
2. $\omega\ne n$ since $\omega$ is non-real. Hence $\omega_2=\omega_1\cdot m/(\omega-n)$.
3. Take $x=(\omega_1,\ \mathfrak a)$, where $\mathfrak a$ is the fractional ideal generated by $1$ and $m/(\beta-n)$. This is a unit of $\mathcal F$, and $\omega_1\ne0$ by independence.
4. $\mathrm{latticeModule}\ C$ is the $\mathcal O$-span of $\{\omega_1,\omega_2\}$, because $\Lambda$ is the $\mathbb Z$-span and $\mathbb Z\subseteq\mathcal O$.
5. Substitute $\omega_2$ and compute the product of spans.

## D12. `New.CMLattice.exists_latticeModule_eq_scaledIdeal_mul`

Hypotheses: `[PrimeSevenModEight d]`, $\mathfrak c\in\mathcal F$, $C:\mathrm{CMLattice}\ d$ (both explicit).

Conclusion: there are $D:\mathrm{CMLattice}\ d$ and $u\in\mathbb C^\times$ with $\mathrm{latticeModule}\ D=\mathrm{scaledIdeal}\ d\,(u,\mathfrak c)\cdot\mathrm{latticeModule}\ C$.

Proof: D11 gives $(v,\mathfrak a)$ for $C$. D9 applied to $\mathfrak c\mathfrak a$ gives $D$ and $u'$. Take $u=u'/v$ and use multiplicativity of `scaledIdeal`.

## D13. `New.QuadField.latticeEquiv`

Assumptions: `[PrimeSevenModEight d]`; $C$ and $x=(x_1,x_2)$ implicit; and a hypothesis $h:\mathrm{latticeModule}\ C=\mathrm{scaledIdeal}\ d\ x$.

It is an additive isomorphism from the fractional ideal $x_2$ (as an additive group) to $C.\Lambda$, given by $y\mapsto x_1y$.
* It lands in $\Lambda$ by $h$ and D3.
* It is additive.
* It is injective since $x_1\ne0$.
* It is surjective: by $h$ and D3, each $z\in\Lambda$ equals $x_1y$ for some $y\in x_2$.

## D14. `New.QuadField.area_eq_of_eq_scaledIdeal`

Hypotheses: `[PrimeSevenModEight d]`, $C$, $x$, and $\mathrm{latticeModule}\ C=\mathrm{scaledIdeal}\ d\ x$.

Conclusion: $C.\mathrm{area}=\|x_1\|^2\cdot\mathrm{absNorm}(x_2)\cdot\sqrt d/2$.

Proof:
1. By `different_eq_span_and_adjoin_betaK` ($\mathbb Z[\beta]=\top$) there is a power basis of $\mathcal O$ generated by $\beta$, of dimension $2$. This gives a $\mathbb Z$-basis $(1,\beta)$ of $\mathcal O$, and the induced $\mathbb Q$-basis $B_K$ of $K$.
2. Transport the lattice basis of $C$ along the inverse of D13 to a basis of $x_2$. Then `abs_det_basis_change` gives that the absolute value of its determinant in $B_K$ equals $\mathrm{absNorm}(x_2)$.
3. Each $z\in\Lambda$ equals $x_1(r_0+r_1\omega)$, where $(r_0,r_1)$ are the $B_K$-coordinates of the corresponding element of $x_2$.
4. Express the area $|\mathrm{Im}(\bar\omega_1\omega_2)|$ in terms of these. Square both sides (`sq_eq_sq₀`) and expand the $2\times2$ determinant. Use $\mathrm{normSq}$ and $\mathrm{Im}\,\omega=\sqrt d/2$ to close.

## D15. `PeriodPair.IsOrderTwo`

A structure in `Prop` on a period pair $L$ and $u\in\mathbb C$ (both explicit). Fields, in order:
* `notMem`: $u\notin\Lambda_L$;
* `add_self_mem`: $u+u\in\Lambda_L$.

## D16. `PeriodPair.scaledDisc`

Noncomputable. For a period pair $L$ and $u\in\mathbb C$:
$$\mathrm{scaledDisc}\ L\ u=\frac{288\,\wp_L(u)^2}{\wp_L''(u)}-64,$$
where $\wp_L''(u)$ is the derivative of $\wp'_L$ at $u$.

## D17. `PeriodPair.deriv_derivWeierstrassP_eq_sumInvPow`

Hypothesis: $u\notin\Lambda_L$. Conclusion: $\wp_L''(u)=6\,\mathrm{sumInvPow}_L(u,4)$.

Proof: rewrite $\wp'$ using `derivWeierstrassPExcept_of_notMem` and apply `deriv_derivWeierstrassPExcept_self`.

## D18. `PeriodPair.weierstrassP_congr`

Hypothesis: $u_1-u_2\in\Lambda_L$. Conclusion: $\wp_L(u_1)=\wp_L(u_2)$.

Proof: `weierstrassP_add_coe` at $u_2$ with the lattice element $u_1-u_2$.

## D19. `PeriodPair.scaledDisc_congr`

Hypotheses: $u_1\notin\Lambda_L$ and $u_1-u_2\in\Lambda_L$. Conclusion: $\mathrm{scaledDisc}\ L\ u_1=\mathrm{scaledDisc}\ L\ u_2$.

Proof: then $u_2\notin\Lambda_L$ too. Unfold the definition, rewrite $\wp''$ at both points by `deriv_derivWeierstrassP` ($\wp''=6\wp^2-g_2/2$), and apply D18.

## D20. `PeriodPair.IsOrderTwo.weierstrassP_cubic_eq_zero`

Hypothesis: $L.\mathrm{IsOrderTwo}\ u$. Conclusion: $4\wp_L(u)^3-g_2\wp_L(u)-g_3=0$.

Proof: this expression equals $\wp'_L(u)^2$ (`derivWeierstrassP_sq`), and $\wp'_L(u)=0$ by `derivWeierstrassP_eq_zero_iff`, since $u+u\in\Lambda_L$.

## D21. `PeriodPair.IsOrderTwo.weierstrassP_ne`

Hypotheses: $L.\mathrm{IsOrderTwo}$ at each of $u_1,u_2,u_3$, and $u_1+u_2+u_3\in\Lambda_L$.

Conclusion: $\wp_L(u_1)\neq\wp_L(u_2)$.

Proof: assume equality.
1. $u_1+u_2\notin\Lambda_L$, since otherwise $u_3\in\Lambda_L$.
2. $u_1-u_2\notin\Lambda_L$, since otherwise adding $2u_2$ would put $u_1+u_2$ in $\Lambda_L$.
3. By `sigma_add_mul_sigma_sub`, $\sigma(u_1+u_2)\sigma(u_1-u_2)=(\wp u_2-\wp u_1)\sigma(u_1)^2\sigma(u_2)^2=0$.
4. By `sigma_eq_zero_iff`, one of $u_1\pm u_2$ lies in the lattice. This is a contradiction.

## D22. `PeriodPair.IsOrderTwo.sum_eq_zero_and_deriv_derivWeierstrassP_eq`

Hypotheses: as in D21.

Conclusion: $\wp u_1+\wp u_2+\wp u_3=0$ and $\wp''(u_1)=2(\wp u_1-\wp u_2)(\wp u_1-\wp u_3)$.

Proof:
1. By D21 applied to permuted triples (the sum condition is preserved by rotation and swap), the three values $\wp u_i$ are pairwise distinct.
2. For $v=u_2$ and $v=u_3$, subtract the cubic relations of D20 at $u_1$ and $v$ and cancel $\wp u_1-\wp v\neq0$. This gives $g_2=4(\wp u_1^2+\wp u_1\wp v+\wp v^2)$.
3. Subtract the two resulting expressions and cancel $\wp u_2-\wp u_3\neq0$. This yields the vanishing sum.
4. For the derivative, use `deriv_derivWeierstrassP` together with the $v=u_2$ expression for $g_2$, and finish by a linear combination with the zero-sum fact.

## D23. `PeriodPair.IsOrderTwo.scaledDisc_eq`

Hypotheses: as in D21.

Conclusion:
$$\mathrm{scaledDisc}\ L\ u_1=\frac{-16(\wp u_2-\wp u_3)^2}{(\wp u_3-\wp u_1)(\wp u_1-\wp u_2)}.$$

Proof: unfold the definition and substitute the value of $\wp''(u_1)$ from D22. The factors $\wp u_3-\wp u_1$ and $\wp u_1-\wp u_2$ are nonzero by D21. The `grind` tactic closes the algebra.

## D24. `PeriodPair.IsOrderTwo.scaledDisc_sum_prod`

Hypotheses: as in D21.

Conclusion: $\sum_i\mathrm{scaledDisc}\,L\,u_i=-48$ and $\prod_i\mathrm{scaledDisc}\,L\,u_i=-2^{12}$.

Proof: the sum condition is invariant under cyclic rotation, so D23 applies to each of $(u_1,u_2,u_3)$, $(u_2,u_3,u_1)$, $(u_3,u_1,u_2)$, with the needed non-equalities from D21. The sum and product identities then follow by field arithmetic.

## D25. `PeriodPair.sumInvPow_four_of_two_cosets`

Hypotheses: $c\neq0$; $u\notin\Lambda_L$; for all $x$, $cx\in\Lambda_{L'}\iff(x+u\in\Lambda_L\ \vee\ x\in\Lambda_L)$; and $y\in\mathbb C$.

Conclusion: $\mathrm{sumInvPow}_{L'}(cy,4)=\big(\mathrm{sumInvPow}_L(u+y,4)+\mathrm{sumInvPow}_L(y,4)\big)/c^4$.

Proof:
1. By `hasSum_sumInvPow`, each such sum is an unconditional sum over $\mathbb C$ of the function $l\mapsto(l-z)^{-4}$ times the indicator of the lattice.
2. Reindex the $L'$-sum by $x\mapsto cx$. Reindex the $L$-sum at $u+y$ by $x\mapsto x+u$.
3. The cosets $\Lambda_L$ and $\Lambda_L-u$ are disjoint since $u\notin\Lambda_L$. Using the coset hypothesis and $((cx-cy)^4)^{-1}=((x-y)^4)^{-1}/c^4$, the two sums divided by $c^4$ agree termwise with the reindexed $L'$-sum.
4. Conclude by uniqueness of sums.

## D26. `PeriodPair.deriv_derivWeierstrassP_of_two_cosets`

Hypotheses: those of D25 ($c\neq0$, $u\notin\Lambda_L$, the coset condition), and $y\in\mathbb C$ (implicit) with $cy\notin\Lambda_{L'}$, $u+y\notin\Lambda_L$, $y\notin\Lambda_L$.

Conclusion: $\wp_{L'}''(cy)=\big(\wp_L''(u+y)+\wp_L''(y)\big)/c^4$.

Proof: rewrite all three second derivatives by D17, apply D25, and use `ring`.

## D27. `PeriodPair.g₂_eq_of_two_cosets`

Hypotheses: $c\neq0$, $u\notin\Lambda_L$, and the coset condition of D25.

Conclusion: $g_2(L')=\big(g_2(L)+10\,\wp_L''(u)\big)/c^4$.

Proof: D25 at $y=0$ gives $G_4(L')=(\mathrm{sumInvPow}_L(u,4)+G_4(L))/c^4$. Unfold $g_2$ on both sides, use D17, and apply `ring`.

## D28. `PeriodPair.IsOrderTwo.scaledDisc_mul_of_isogeny`

Hypotheses: period pairs $L,L'$; $L.\mathrm{IsOrderTwo}$ at each of $u_1,u_2,u_3$; $u_1+u_2+u_3\in\Lambda_L$; $c\ne0$; and for all $x$: $cx\in\Lambda_{L'}\iff(x+u_1\in\Lambda_L\vee x\in\Lambda_L)$.

Conclusion: $\mathrm{scaledDisc}\ L\ u_1\cdot\mathrm{scaledDisc}\ L'\ (cu_2)=2^{12}$.

Proof:
1. $u_1+u_2\notin\Lambda_L$, and $u_1+u_2-u_3\in\Lambda_L$. Also $cu_2\notin\Lambda_{L'}$, by the coset condition.
2. D22 applied cyclically gives $\wp''(u_i)=2(\wp u_i-\wp u_j)(\wp u_i-\wp u_k)$ for each $i$, and $\wp u_3=-(\wp u_1+\wp u_2)$. D21 gives that the three differences are nonzero.
3. Since $u_1+u_2-u_3\in\Lambda_L$, D18 and D19 give $\wp''(u_1+u_2)=\wp''(u_3)$. D26 with $y=u_2$ then yields $\wp''_{L'}(cu_2)=2(\wp u_2-\wp u_3)^2/c^4$.
4. Apply `deriv_derivWeierstrassP` for $L'$ at $cu_2$, with $g_2(L')$ from D27, and for $L$ at $u_1$. A linear combination gives $\wp_{L'}(cu_2)^2=(2\wp u_1)^2/c^4$.
5. Rewrite $\mathrm{scaledDisc}\ L\ u_1$ via D23. Unfold the $L'$ side using steps 3 and 4. Then `field_simp`, substitute $\wp u_3$, and `ring`.

## D29. `New.norm_sub_le_one`

For $x,y\in\mathbb C_p$ with $\|x\|\le1$, $\|y\|\le1$: $\|x-y\|\le1$.

Proof: the ultrametric inequality for $x+(-y)$, with $\|{-y}\|=\|y\|$.

## D30. `New.norm_sq_eq_of_norm_add_le_one`

For $x,y\in\mathbb C_p$ with $\|x+y\|\le1$ and $1<\|xy\|$: $\|x\|^2=\|xy\|$.

Proof: first $\|x\|=\|y\|$. If not, then $\|x+y\|=\max(\|x\|,\|y\|)\le1$, so both norms are $\le1$ and $\|xy\|\le1$, a contradiction. Then $\|xy\|=\|x\|\|y\|=\|x\|^2$.

## D31. `New.norm_le_one_of_cycle`

Hypotheses: a group $G$ (in any universe), finite; $g\in G$; functions $s,s',s_0:G\to\mathbb C_p$ with, for all $c\in G$:
* $\|s(c)+s'(c)+s_0(c)\|\le1$;
* $\|s(c)\,s'(gc)\|\le1$;
* $s(gc)\,s_0(gc)=-s(c)$;

and a point $c\in G$.

Conclusion: $\|s(c)\|\le1$.

Proof:
1. *Halving.* If $1<\|s(c)\|$ then $\|s(gc)\|^2=\|s(c)\|$.
   * From the second hypothesis, $\|s'(gc)\|\le1$.
   * The first hypothesis at $gc$ and D29 give $\|s(gc)+s_0(gc)\|\le1$.
   * The third hypothesis gives $\|s(gc)s_0(gc)\|=\|s(c)\|>1$.
   * Apply D30.
2. Suppose $\|s(c)\|>1$. By induction on $i$, $\|s(g^ic)\|^{2^i}=\|s(c)\|$, using halving at each step. Each $\|s(g^ic)\|>1$ follows from the identity.
3. At $i=\mathrm{orderOf}\ g$, we have $g^i=1$, so $\|s(c)\|^{2^i}=\|s(c)\|$. But $2^i>1$ and $\|s(c)\|>1$ give $\|s(c)\|<\|s(c)\|^{2^i}$. Contradiction.

## D32. `New.CMLattice.isOrderTwo_t`

For $C$ (explicit): $C.\mathrm{IsOrderTwo}\ C.t$. This is immediate from the fields $t\notin\Lambda$ and $2t\in\Lambda$.

## D33. `New.CMLattice.scaledDisc_t`

$C.\mathrm{scaledDisc}\ C.t=a_1^4-64$.

Proof: unfold `scaledDisc`. Rewrite $\wp''(t)$ by `deriv_derivWeierstrassP` (valid since $t\notin\Lambda$), and $g_2$ by the field $g_2=12\wp(t)^2-4$. The denominator becomes $2$. Close by a linear combination using $a_1^2=12\wp(t)$.

## D34. `New.CMLattice.one_sub_eq_quadGen_or_conj`

For $b\in\mathbb C$: if $b=\omega$ or $b=\bar\omega$, then $1-b=\omega$ or $1-b=\bar\omega$.

Proof: rewrite $\bar\omega=1-\omega$ (`conj_quadGen`) and split the cases.

## D35. `New.CMLattice.mem_quadInt_of_eq_quadGen_or_conj`

Assumption `[PrimeSevenModEight d]`. If $b=\omega$ or $b=\bar\omega$, then $b\in\mathrm{quadInt}\ d$.

Proof: `quadGen_mem_quadInt`, and `conj_mem_quadInt` for the conjugate.

## D36. `New.CMLattice.isOrderTwo_mul_t`

Assumption `[PrimeSevenModEight d]`, $C$ explicit, and $b=\omega$ or $b=\bar\omega$.

Conclusion: $C.\mathrm{IsOrderTwo}\ (b\cdot C.t)$.

Proof:
* `notMem` is the corresponding component of the field `quadGen_mul_t_notMem`.
* `add_self_mem`: $bt+bt=b(t+t)$ lies in $\Lambda$ by stability under $\mathrm{quadInt}$ (D35), applied to $2t\in\Lambda$.

## D37. `New.CMLattice.scaledDisc_sum_prod`

Hypotheses: `[PrimeSevenModEight d]`, $C$, and $b\in\{\omega,\bar\omega\}$.

Conclusion: write $s_b=C.\mathrm{scaledDisc}(bt)$, $s_{1-b}=C.\mathrm{scaledDisc}((1-b)t)$ and $s_0=C.\mathrm{scaledDisc}(t)$. Then $s_b+s_{1-b}+s_0=-48$ and $s_bs_{1-b}s_0=-2^{12}$.

Proof: apply D24 to the order-two points $bt$, $(1-b)t$ (by D36 and D34) and $t$ (D32). Their sum is $2t\in\Lambda$.

## D38. `New.CMLattice.halfIdeal`

Noncomputable. `[PrimeSevenModEight d]` is in scope. Argument: $e\in\mathcal O$ (explicit).

It is the element of $\mathcal F$ whose underlying fractional ideal is $\mathcal O+(e/2)\mathcal O$, i.e. the sum of $1$ and the principal fractional ideal generated by $e/2$. The proof that it is a unit uses that it is nonzero, because it contains $1$.

## D39. `New.CMLattice.mul_mem_iff_of_halfIdeal`

Hypotheses: `[PrimeSevenModEight d]`, $C$ (explicit), $D$ (implicit), $b\in\{\omega,\bar\omega\}$, $e\in\mathcal O$ with image $b$ in $\mathbb C$, $c\in\mathbb C^\times$ with $\mathrm{latticeModule}\ D=\mathrm{scaledIdeal}\ d\,(c,\mathrm{halfIdeal}\ e)\cdot\mathrm{latticeModule}\ C$, and $z\in\mathbb C$.

Conclusion: $cz\in D.\Lambda\iff(z+bt\in C.\Lambda\ \vee\ z\in C.\Lambda)$, where $t=C.t$.

Proof:
1. By the module equation, $cz\in D.\Lambda$ iff $cz$ lies in the product module. Unfolding the definitions of `scaledIdeal` and `halfIdeal`, and computing the product of spans, this is equivalent to: there exist $l,m\in C.\Lambda$ with $l+\tfrac b2m=z$.
2. (⇒) Given such $l,m$, apply `mul_mem_or_mul_sub_t_mem` to $x=m/2$ (so $x+x=m\in\Lambda$). Then $bx\in\Lambda$ or $b(x-t)\in\Lambda$.
   * In the first case $z=l+bx\in\Lambda$.
   * In the second case $z+bt=l+b(m/2-t)+(bt+bt)\in\Lambda$, using `add_self_mem` for $bt$ from D36.
3. (⇐) If $z+bt\in\Lambda$, take $l=z+bt$ and $m=-(t+t)$. If $z\in\Lambda$, take $l=z$ and $m=0$.

## D40. `New.CMLattice.scaledDisc_two_isogeny`

Hypotheses: `[PrimeSevenModEight d]`, $C$, $D$, $b\in\{\omega,\bar\omega\}$, $c\neq0$, and for all $z$: $cz\in D.\Lambda\iff(z+bC.t\in C.\Lambda\vee z\in C.\Lambda)$.

Conclusion (with $t_C=C.t$, $t_D=D.t$):
* $C.\mathrm{scaledDisc}(bt_C)\cdot D.\mathrm{scaledDisc}((1-b)t_D)=2^{12}$;
* $D.\mathrm{scaledDisc}(bt_D)\cdot D.\mathrm{scaledDisc}(t_D)=-C.\mathrm{scaledDisc}(bt_C)$.

Proof:
1. $1-b$ also lies in $\{\omega,\bar\omega\}$ (D34), so $C.\mathrm{IsOrderTwo}((1-b)t_C)$ by D36. By the coset hypothesis, $c(1-b)t_C\notin D.\Lambda$.
2. *Point comparison.* $2ct_C\in D.\Lambda$ by the coset hypothesis. By `mul_mem_or_mul_sub_t_mem` for $D$ at $x=ct_C$, either $(1-b)ct_C\in D.\Lambda$ (excluded by step 1) or $(1-b)(ct_C-t_D)\in D.\Lambda$. So $c(1-b)t_C-(1-b)t_D\in D.\Lambda$.
3. *First identity.* D19 for $D$ gives $D.\mathrm{scaledDisc}((1-b)t_D)=D.\mathrm{scaledDisc}(c(1-b)t_C)$. D28 applies with $u_1=bt_C$, $u_2=(1-b)t_C$, $u_3=t_C$ and $L=C$, $L'=D$. The sum is $2t_C\in\Lambda$, and the coset hypothesis is the one assumed.
4. *Second identity.* From the first, $D.\mathrm{scaledDisc}((1-b)t_D)\neq0$. Cancel it against the identity $s_bs_{1-b}s_0=-2^{12}$ for $D$ (D37) and the first identity.

## D41. `New.CMLattice.IsInClass`

Assumption `[PrimeSevenModEight d]`; arguments $C:\mathrm{CMLattice}\ d$ and a class $\mathcal C\in\mathrm{ClassGroup}(\mathcal O)$. It is a proposition:

there exist $c\in\mathbb C^\times$ and $\mathfrak a\in\mathcal F$ with $\mathrm{ClassGroup.mk}\ K\ \mathfrak a=\mathcal C$ and $\mathrm{latticeModule}\ C=\mathrm{scaledIdeal}\ d\,(c,\mathfrak a)$.

## D42. `New.CMLattice.exists_forall_isInClass`

Assumption `[PrimeSevenModEight d]`; $C$ explicit.

Conclusion: there is a function $D:\mathrm{ClassGroup}(\mathcal O)\to\mathrm{CMLattice}\ d$ such that $(D\,\mathcal C).\mathrm{IsInClass}\ \mathcal C$ for every $\mathcal C$, and $D\,\mathcal C=C$ for some $\mathcal C$.

Proof:
1. By D11, the module of $C$ is $\mathrm{scaledIdeal}\ d\,(c,\mathfrak a)$.
2. For each class $\mathcal C$ there is some lattice in that class. By `ClassGroup.induction` it suffices to treat $\mathcal C=\mathrm{mk}\,\mathfrak b$, where D9 supplies the lattice. Choose one for each class.
3. Update the choice at the class $\mathrm{mk}\,\mathfrak a$ to the value $C$. The updated function still satisfies the class condition, via the witness $(c,\mathfrak a)$ from step 1.

## D43. `New.CMLattice.IsInClass.exists_eq_scaledIdeal_mul`

Hypotheses: `[PrimeSevenModEight d]`, implicit $C,D$, a class $\mathcal C$, $\mathfrak b\in\mathcal F$, $C.\mathrm{IsInClass}\ \mathcal C$, and $D.\mathrm{IsInClass}\ (\mathrm{mk}\,\mathfrak b\cdot\mathcal C)$.

Conclusion: there is $c\in\mathbb C^\times$ with $\mathrm{latticeModule}\ D=\mathrm{scaledIdeal}\ d\,(c,\mathfrak b)\cdot\mathrm{latticeModule}\ C$.

Proof:
1. $C$'s module is $\mathrm{scaledIdeal}\,(u,\mathfrak a)$ with $\mathrm{mk}\,\mathfrak a=\mathcal C$. $D$'s module is $\mathrm{scaledIdeal}\,(v,\mathfrak a')$ with $\mathrm{mk}\,\mathfrak a'=\mathrm{mk}\,\mathfrak b\cdot\mathcal C$.
2. So $\mathrm{mk}(\mathfrak b\mathfrak a/\mathfrak a')=1$. D10 gives $w$ with $D$'s module $=\mathrm{scaledIdeal}(w,\mathfrak b\mathfrak a/\mathfrak a')\cdot D$'s module.
3. In the group: $D$'s module $=\mathrm{scaledIdeal}(w,\mathfrak b\mathfrak a/\mathfrak a')\cdot\mathrm{scaledIdeal}(v,\mathfrak a')=\mathrm{scaledIdeal}(wv,\mathfrak b\mathfrak a)=\mathrm{scaledIdeal}(wv/u,\mathfrak b)\cdot C$'s module. So $c=wv/u$.

## D44. `New.CMLattice.exists_class_scaledDisc_mul`

Hypotheses: `[PrimeSevenModEight d]`, $b\in\{\omega,\bar\omega\}$.

Conclusion: there is a class $\mathfrak g\in\mathrm{ClassGroup}(\mathcal O)$ such that for all $C,D:\mathrm{CMLattice}\ d$ and classes $\mathcal C$, if $C.\mathrm{IsInClass}\ \mathcal C$ and $D.\mathrm{IsInClass}\ (\mathfrak g\mathcal C)$ then
$$C.\mathrm{scaledDisc}(bC.t)\cdot D.\mathrm{scaledDisc}((1-b)D.t)=2^{12}\ \wedge\ D.\mathrm{scaledDisc}(bD.t)\cdot D.\mathrm{scaledDisc}(D.t)=-C.\mathrm{scaledDisc}(bC.t).$$

Proof: by D35 pick $e\in\mathcal O$ with image $b$. Let $\mathfrak g=\mathrm{mk}(\mathrm{halfIdeal}\ e)$. Given $C,D$ in the stated classes, D43 yields $c$ with $D$'s module $=\mathrm{scaledIdeal}(c,\mathrm{halfIdeal}\ e)\cdot C$'s module. D39 gives the coset criterion for $c$, and $c\neq0$ since it is a unit. D40 finishes.

## D45. `New.CMLattice.norm_scaledDisc_le_one`

Hypotheses: $p$ prime (`Fact`), $d$ with `[PrimeSevenModEight d]`, a family $D:\mathrm{ClassGroup}(\mathcal O)\to\mathrm{CMLattice}\ d$ with $(D\,\mathcal C).\mathrm{IsInClass}\ \mathcal C$ for all $\mathcal C$, a ring homomorphism $\iota:\mathbb C\to\mathbb C_p$, and a class $\mathcal C$.

Conclusion: both of the following hold.
* For every $b\in\{\omega,\bar\omega\}$: $\|\iota((D\mathcal C).\mathrm{scaledDisc}(b\,(D\mathcal C).t))\|\le1$.
* $\|\iota((D\mathcal C).\mathrm{scaledDisc}((D\mathcal C).t))\|\le1$.

Proof:
1. $\|\iota(-48)\|\le1$ and $\|\iota(2^{12})\|\le1$, because natural numbers have $p$-adic norm at most $1$.
2. For the first claim, take $\mathfrak g$ from D44. Let $t_{\mathcal C'}=(D\mathcal C').t$. Define $s(a,\mathcal C')=\iota\big((D\mathcal C').\mathrm{scaledDisc}(a\,t_{\mathcal C'})\big)$ and $s_0(\mathcal C')=\iota\big((D\mathcal C').\mathrm{scaledDisc}(t_{\mathcal C'})\big)$. The hypotheses of D31 hold with $G=\mathrm{ClassGroup}(\mathcal O)$, $g=\mathfrak g$, $s=s(b,\cdot)$, $s'=s(1-b,\cdot)$:
   * the sum condition, from D37 (sum $=-48$) and step 1;
   * the dual condition, from the first identity in D44 (product $=2^{12}$) and step 1;
   * the step condition, from the second identity in D44.

   D31 gives $\|s(b,\mathcal C)\|\le1$.
3. For the second claim, use D37 at $b=\omega$: $s_0=-48-s(\omega)-s(1-\omega)$. Apply $\iota$, and apply D29 twice with the bounds for $\omega$ and $1-\omega$ (the latter by D34 and step 2).

## D46. `New.CMLattice.prod_scaledDisc_t`

Hypotheses: `[PrimeSevenModEight d]`, a family $D:\mathrm{ClassGroup}(\mathcal O)\to\mathrm{CMLattice}\ d$ with $(D\mathcal C).\mathrm{IsInClass}\ \mathcal C$ for all $\mathcal C$.

Conclusion: $\prod_{\mathcal C}(D\mathcal C).\mathrm{scaledDisc}((D\mathcal C).t)=(-1)^{|\mathrm{ClassGroup}(\mathcal O)|}$, where $|\cdot|$ is the cardinality.

Proof:
1. D44 at $b=\omega$ gives $\mathfrak g$. Let $s(\mathcal C)=(D\mathcal C).\mathrm{scaledDisc}(\omega\,(D\mathcal C).t)$ and $s_0(\mathcal C)=(D\mathcal C).\mathrm{scaledDisc}((D\mathcal C).t)$.
2. By the first identity in D44, each $s(\mathcal C)\neq0$. By the second, $s(\mathfrak g\mathcal C)s_0(\mathfrak g\mathcal C)=-s(\mathcal C)$.
3. Reindex the product over classes by the bijection $\mathcal C\mapsto\mathfrak g\mathcal C$. Then $\prod s\cdot\prod s_0=\prod s(\mathfrak g\mathcal C)s_0(\mathfrak g\mathcal C)=\prod s\cdot(-1)^{|\mathrm{ClassGroup}|}$. Cancel $\prod s\neq0$.

## D47. `New.CMLattice.norm_disc_eq_one`

Hypotheses: $p$ prime (`Fact`), $d$, $C:\mathrm{CMLattice}\ d$ (explicit), `[PrimeSevenModEight d]`, and a ring homomorphism $\iota:\mathbb C\to\mathbb C_p$.

Conclusion: $\big\|\iota(C.a_1)^4-64\big\|=1$ in $\mathbb C_p$.

Proof:
1. By D42, write $C=D\,\mathcal C_0$ for a family $D$ with $(D\mathcal C).\mathrm{IsInClass}\ \mathcal C$ for all $\mathcal C$.
2. By D45, each factor $\|\iota((D\mathcal C).\mathrm{scaledDisc}((D\mathcal C).t))\|_+$ is at most $1$.
3. By D46 and multiplicativity of $\iota$ and of the norm, the product over $\mathcal C$ of these norms is $\|\iota((-1)^{|\mathrm{Cl}|})\|=1$.
4. A product of numbers at most $1$ that equals $1$ forces each factor to be $1$ (`prod_eq_one_iff_of_le_one`). So the factor at $\mathcal C_0$ is $1$.
5. By D33, $\mathrm{scaledDisc}\ t=a_1^4-64$ for $C=D\,\mathcal C_0$, which gives the claim.

## D48. `New.norm_lt_one_of_eq_mul_add_mul`

For $p$ prime, $x,y,u,v,z\in\mathbb C_p$ with $\|x\|\le1$, $\|y\|\le1$, $z=xu+yv$, $\|u\|<1$ and $\|v\|<1$: $\|z\|<1$.

Proof: by the ultrametric inequality, $\|z\|\le\max(\|xu\|,\|yv\|)$. Each term is $<1$: $\|xu\|=\|x\|\|u\|\le\|u\|<1$, and likewise $\|yv\|\le\|v\|<1$.
