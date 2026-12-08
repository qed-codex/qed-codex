---
module: "Minimal/Lemma2Split.lean"
declarations: []
author: "dial481"
writer: "gpt-6.2-astra"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "6bb031d7ecd6f25331359cd20e5d4333f389da9b"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e5959b258a8c245344384f5cb3f86a032169876b7d12c5b05ddb3bd6f50ef155", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 1, "verified": 25, "wrong": 0}
---

# Setting

Use complex continuous endomorphisms with their operator norm and multiplication by composition. In D1–D4 the underlying implicit small $E$ has a normed additive commutative group and a complex normed space structure. In the slot constructions use an implicit small $K$ with normed additive commutative group and complex inner product space, and implicit natural $d$ unless explicitly passed. Write $I=\mathrm{Fin}(d+1)$, $l$ for its last index, $P=\mathrm{Pw}(d,K)$, $x=\mathrm{lift}(d,t)$, $y=\mathrm{yOp}(t,u,\eta)$, and $p(S)$ for complex polynomial evaluation. The imported coordinate operator acts by the specified family on the respective slots. Finite dimensionality is available in the later theorems where indicated.

The imported module is Minimal.Lemma2Setup.

## D1. `IspMinimal.norm_mul_le_of_le`

For implicit endomorphisms $A,B$ of $E$ and implicit reals $a,b$, given bounds $\|A\|\le a$ and $\|B\|\le b$, obtain $\|AB\|\le ab$ by submultiplicativity and monotonicity on nonnegative factors.

Apply norm_mul_le to $A,B$. Multiply the two upper bounds using nonnegativity of $\|B\|$ and of $a$, the latter following from $\|A\|\le a$.

## D2. `IspMinimal.norm_smul_half`

For an explicit endomorphism $A$ of $E$, scalar multiplication by the complex number $1/2$ gives $\|(1/2)\cdot A\|=\|A\|/2$.

Factor the norm into the modulus of the complex scalar times the operator norm. The modulus of the reciprocal of the positive numeral two is $1/2$.

## D3. `IspMinimal.norm_W_sub_aux`

Take endomorphisms $y,Z,S,x$ of $E$, $e\in\mathbb C$, $\|e\|=1$, real $\tau$, and the five hypotheses $\|y\|\le2$, $\|Z\|\le1$, $\|S\|\le1$, $\|y-Z\|\le2\tau$, $\|S-x\|\le\tau$. The norm of $(1/2)\cdot(yy+e\cdot(Sy))-(1/2)\cdot(ZZ+e\cdot(xZ))$ is at most $(6\tau+3\tau)/2$. Put $D=y-Z$ and $F=S-x$. The first product difference is $yD+DZ$, and the second is $SD+FZ$, then bound by D1 and D2.

For the square difference the separate summands cost $2(2\tau)$ and $(2\tau)1$. For the mixed difference the costs are $1(2\tau)$ and $\tau\cdot1$. Distribute scalar multiplication across subtraction to extract the common half. Norm of multiplication by $e$ preserves the mixed-term norm since its modulus is one. Add the bounds then divide by two.

## D4. `IspMinimal.norm_mul_sub_mul_le`

For endomorphisms $A,B,W,W'$ of $E$ and implicit reals $a,c,w,\delta$, assume in order $\|A\|\le a$, $\|A-B\|\le c$, $\|W-W'\|\le\delta$, $\|W'\|\le w$. Then $\|AW-BW'\|\le a\delta+cw$. Insert $AW'$ between the two terms.

Subtract and add $AW'$, keeping both factors on their given sides. Apply D1 first with the pair $A,W-W'$ and then with $A-B,W'$. The triangle inequality adds their bounds.

## D5. `IspMinimal.sigma`

Given explicit natural $d$ and $j\in I$, define a complex number $\sigma_j$ by testing first if $j=l$ and returning one, then if $j=0$ and returning negative one, otherwise returning zero.

The natural $d$ is explicit and this scalar-valued definition has no space parameter. The priority of the last-slot test makes the unique entry positive one when $d=0$.

## D6. `IspMinimal.Zop`

Given explicit $d$ and an endomorphism $t$ of $K$, define $Z$ as the coordinate endomorphism of $P$ whose $j$ component is $\sigma_j\cdot t$.

Use coord with $d$ inferred from its family and with $t$ a continuous endomorphism, so that scalar multiplication here acts on maps. No finite-dimensional instance is needed for this definition.

## D7. `IspMinimal.x2E`

Given explicit $d,t,s$ with $s\in I$, define $F_s$ as the coordinate operator with component $tt$ if $j=s$ and zero otherwise.

Form the square as the operator product of $t$ with itself, and take zero in the same endomorphism space in the other branch. The output is a single coordinate operator on the full product.

## D8. `IspMinimal.Wop`

Given endomorphisms $y,S$ of $P$ in that order and a complex scalar $e$, define $W(y,S,e)=(1/2)\cdot(yy+e\cdot(Sy))$, an endomorphism of $P$.

The two maps have the same product-space domain as codomain. The half is complex and multiplies the whole sum. The second summand uses the left factor $S$.

## D9. `IspMinimal.sigma_last`

For implicit $d$, $\sigma_l=1$ by the first test.

Evaluate the outer equality test at the last slot. Its truth is reflexive even if the dimension index is zero.

## D10. `IspMinimal.sigma_zero`

Given $1\le d$, $\sigma_0=-1$ since zero and last are distinct.

Use zero_ne_last with the dimension bound to pass the first test, then reflexivity for the second.

## D11. `IspMinimal.sigma_other`

For implicit $j\in I$, given $j\ne l$ followed by $j\ne0$, $\sigma_j=0$.

Given the two inequalities in last-then-zero order, each test takes its false branch.

## D12. `IspMinimal.Zop_eq`

Given $1\le d$ and an endomorphism $t$ of $K$, $Z=x(E_+-E_-)$ where $E_+,E_-$ are the imported endpoint projections with parameters $d,K$. Compare separately at last, zero and remaining slots.

Expand the two endpoint selectors and the lift as coordinate operators. Apply coord_sub and coord_mul to bring all operations inside one family, then coord_congr. The last slot gives $t$ times the identity, the first gives its negative and a remaining slot gives zero. Use zero_ne_last in the first two cases.

## D13. `IspMinimal.norm_sigma_le_one`

For $j\in I$, $\|\sigma_j\|\le1$ by its three possible values.

Test last first, then zero. The three resulting complex moduli are respectively one, one and zero.

## D14. `IspMinimal.sigma_rel_plus`

For $1\le d$ and $j\in I$, $\sigma_j^2+1\cdot\sigma_j$ equals two if $j=l$ and zero otherwise, by the three cases.

Separate last, then zero, then neither. At last the left side is $1+1$; at zero the two terms cancel; both vanish elsewhere. Use zero_ne_last to discharge the conditional on distinct endpoints.

## D15. `IspMinimal.sigma_rel_minus`

For $1\le d$ and $j\in I$, $\sigma_j^2+(-1)\sigma_j$ equals two if $j=0$ and zero otherwise.

With the same cases the left side is respectively zero, two and zero. The selector on the right now tests the first slot.

## D16. `IspMinimal.Z_sq_add_smul_xZ`

Take $t$, $e\in\mathbb C$, $s\in I$ and the hypothesis that for each $j$, $\sigma_j^2+e\sigma_j$ equals two at $s$ and zero elsewhere. Then $ZZ+e\cdot(xZ)=2\cdot F_s$ with complex scalar two. Evaluate slotwise and factor the scalar coefficient of $tt$.

Apply coord_mul twice, bring the scalar through coord_smul, then use coord_add and coord_congr. In a slot $j$, the coefficient of $t t$ is $\sigma_j\sigma_j+e\sigma_j$ by compatibility of operator multiplication with scalar multiplication. Rewrite by the given relation and split $j=s$.

## D17. `IspMinimal.norm_Zop_le`

Given $t$ and $\|t\|\le1$, one has $\|Z\|\le1$. Use the uniform bound on the component norms from D13.

Use norm_coord_le with bound one, bound each component by $\|\sigma_j\|\|t\|$, and multiply the two contraction bounds.

## D18. `IspMinimal.norm_x2E_le`

Given $t$, $\|t\|\le1$ and $s\in I$, $\|F_s\|\le1$ by the product norm bound in the single occupied slot.

For the family norm bound split $j=s$. Apply D1 to two copies of $t$ in that branch. In the other branch the norm is zero.

## D19. `IspMinimal.norm_yDiag_le`

Given $t$, $\|t\|\le1$, $u:I\to\mathbb C$ and $\|u(j)\|\le1$ for every $j$, the norm of the diagonal yDiag of $t,u$ is at most one by the family bound.

Use norm_coord_le once. At each slot the norm equals the modulus of $u(j)$ times the norm of $t$, each at most one.

## D20. `IspMinimal.norm_yOp_le_two`

For the same $t$, contraction bound, $u$ and pointwise bound, followed by $\eta\in\mathbb C$ and $\|\eta\|\le1$, one has $\|y\|\le2$. Add the diagonal bound to the bound on $\eta$ times the contractive shift. The source section includes the complex finite-dimensional instance on $K$ here.

Expand the definition of yOp. Use D19 for the diagonal, norm_shift_le for the shift, and the assumed scalar bound in the norm inequality for a scalar multiple. The two terms contribute at most one each.

## D21. `IspMinimal.norm_y_sub_Z_le`

Given $1\le d$, $t$, $\|t\|\le1$, $u:I\to\mathbb C$, $u(0)=-1$, $u(l)=1$, real $\tau$, a bound $\|u(j)\|\le\tau$ for each $j\ne0$ distinct from $l$, then $\eta$ and $\|\eta\|\le\tau$, one has $\|y-Z\|\le2\tau$. In the residual diagonal the endpoint entries vanish and all others have norm at most $\tau$. The weighted shift adds at most $\tau$. Use the finite-dimensional section instances.

Rewrite the difference as a coordinate family with entries $(u(j)-\sigma_j)t$ plus the weighted shift. This follows by subtraction of coordinate families and linearity in the scalar. The difference of coefficients vanishes at both endpoints by their given equations and D9–D10. Elsewhere D11 and the interior hypothesis give the bound $\tau$. The shift part costs at most $\|\eta\|$. Nonnegativity of $\tau$ follows from the same scalar bound.

## D22. `IspMinimal.Wop_mem`

For implicit endomorphisms $S,y$ of $P$, implicit natural $q$, proof $1\le q$, implicit complex $\varepsilon$, proof $\varepsilon\ne0$, equation $S^q=\varepsilon\cdot y$, and explicit scalar $e$, the operator $W(y,S,e)$ belongs to Alg2 of $S$. Substitute $y=\varepsilon^{-1}S^q$. Both powers $2q$ and $q+1$ are at least two, so their scalar combination belongs to the ideal. Use the finite-dimensional section instances.

Multiply the power relation by the reciprocal scalar to solve for $y$. Write $q=r+1$, so $yy$ is a scalar multiple of $S^{2r+2}$, and $Sy$ is a scalar multiple of $S^{r+2}$. Apply pow_mem_Alg2 to $2r$ and $r$ respectively, then smul_mem_Alg2, add_mem_Alg2 and smul_mem_Alg2 again for the outer half.

## D23. `IspMinimal.x2E_eq`

For $t,e,s$ and the pointwise scalar hypothesis of D16, $F_s=(1/2)\cdot(ZZ+e\cdot(xZ))$. Multiply D16 by the complex half. D12, D16–D19 and this identity do not require finite dimensionality.

Replace the parenthesized sum by D16. Combine the two scalar actions and use $(1/2)\,2=1$ in the complex field.

## D24. `IspMinimal.norm_W_sub_le`

Assume $K$ finite dimensional over the complex numbers. Take, in order, $1\le d$, $t$, $\|t\|\le1$, $u:I\to\mathbb C$, $u(0)=-1$, $u(l)=1$, a real $\tau$, $\tau\le1$, the bound $\|u(j)\|\le\tau$ for every $j\ne0$ with $j\ne l$, a complex $\eta$, $\|\eta\|\le\tau$, an endomorphism $S$ of $P$, $\|S-x\|\le\tau$, $\|S\|\le1$, $e\in\mathbb C$, $\|e\|=1$, $s\in I$, and the D16 scalar relation for all $j$. Then $\|W(y,S,e)-F_s\|\le(6\tau+3\tau)/2$. The endpoint and interior hypotheses imply the uniform bound one on $u$. Apply D3 after rewriting $F_s$ by D23 and using D17, D20 and D21.

In establishing the global bound on the scalar family, split zero, last, and interior. The endpoint moduli equal one, and the interior bound is at most one by $\tau\le1$. D20 now gives the first of the five norm hypotheses of D3. The other four follow in order from D17, the assumed contraction bound on $S$, D21, and the assumed distance from the lift.

## D25. `IspMinimal.split_one_sign`

Use the same finite-dimensional assumptions and ordered parameters of D24 through $S$ and its two bounds. Insert implicit $q$, $1\le q$, implicit $\varepsilon$, $\varepsilon\ne0$, $S^q=\varepsilon\cdot y$. Next take $e$, $\|e\|=1$, $s$, and the D16 scalar relation, then a real $L$, complex polynomial $p$, $\mathrm{l1}(p)+\mathrm{ell}(p)\le L$, endomorphism $A$ of $K$ and $A=(X^2p)(t)$. Then $p(S)W(y,S,e)$ belongs to Alg2 of $S$ and its distance in operator norm from the coordinate operator equal to $A$ at $s$ and zero elsewhere is at most $(9/2+1)L\tau$. Ideal membership follows by D22 and polynomial multiplication. Express the target as $p(x)F_s$ and apply D4 with the imported coefficient bounds on evaluation and its difference at two contractions, together with D18 and D24.

Put $W'=F_s$. Since the lift respects algebraic evaluation, $p(x)W'$ is the coordinate operator with $p(t) t^2=A$ in slot $s$ and zero in every other slot. Here commute the two polynomial factors before evaluation. For the norm invoke D4 with $A=p(S)$, $B=p(x)$ and the two selectors $W,W'$. The four bounds are $L$, $L\|S-x\|$, $(6\tau+3\tau)/2$, and one. Their sum of products is bounded by the stated constant because $L\ge0$. This follows from nonnegativity of the coefficient weights.

## D26. `IspMinimal.split`

Use the ordered parameters and assumptions of D25 up to and including $S^q=\varepsilon\cdot y$. Take real $L$, a proof of CoeffBound for $t,L$, endomorphisms $A_p,A_m$ of $K$, and their respective memberships in I1 of $t$. There exists $G$ in I1 of $S$ satisfying $\|G-\mathrm{sepOp}(d,A_p,A_m)\|\le24L\tau$. Choose a coefficient-bounded polynomial representative for each endpoint and apply D25 first with sign one and last slot, then with sign minus one and slot zero. Their sum $G_0$ is in the ideal, and differs from the separated contraction by at most $\beta=12L\tau$. Dividing $G_0$ by $1+\beta$ makes it contractive and keeps it in the ideal. Its distance from the separated contraction is at most $2\beta$, as required.

Write $C$ for the separated target. Since the endpoints are distinct, it is the sum of the two single-slot targets. Apply D25 twice with D14 and D15 to obtain $G_p,G_m$. The triangle inequality bounds $\|G_p+G_m-C\|$ by $11L\tau\le\beta$. The import norm_sepOp_le gives $\|C\|\le1$. Set $c=(1+\beta)^{-1}$ in the reals and scale $G_p+G_m$ by its complex embedding. Its norm is at most one because the unscaled norm is at most $1+\beta$. For the final error use $c(G_p+G_m)-C=c((G_p+G_m-C)-\beta C)$, since $c+c\beta=1$. The last norm is at most $2c\beta\le2\beta$, using $L\ge1$ and $\tau\ge0$.
