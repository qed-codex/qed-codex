---
module: "src/Lib/General/Algebra/SeriesCongruences.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "eccd63def43930f46233faf51ea1497ed4db68a9bf09fb0c7c6428df5ba1c4db", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 4, "verified": 11, "wrong": 11}
---

# Setting

The module has three parts, all inside the namespace `New`.

**Part 1 (prime power series).**
- `PowerSeries` and `Finset` are open.
- Ambient implicit variables: a type `R` (any universe) with a commutative ring structure, a natural number `p` with the instance `Fact (p.Prime)`, and two sets `I, J ⊆ ℕ`.
- `R⟦X⟧` is the power series ring in one variable over `R`.
- D1 does not take the primality assumption on `p`, and D2 and D4 explicitly drop it.
- D1 is noncomputable. It uses classical decidability.
- D8 also uses classical decidability, for its indicator functions.

**Sums sub-section (D11–D13).**
- The product topology on power series (convergence coefficientwise) is in force.
- A topology on `R` is assumed, with no compatibility with the ring structure.

**Part 2 (series congruences).**
- `MvPowerSeries` and the product topology on power series are open.
- Variables: `R σ τ ι : Type*` with `R` a commutative ring.
- From D21 onward, a natural number `p` with `Fact (p.Prime)` is also in force.
- `valRingCp p` is the subring of `ℂ_[p]` of elements of norm at most 1. The field `ℂ_[p]` lives in `Type`.
- `C` is the constant-series embedding of the coefficient ring.
- `order` of a power series takes values in `ℕ∞`.

**Part 3 (one variable).** `PowerSeries` is open. Each statement carries its own type variables.

---

## D1. `New.primePowerSeries`

This is a noncomputable definition. Its explicit arguments are `R`, `p` and `I`, in that order, with the instance `CommRing R` (primality of `p` is not assumed). The result lies in `R⟦X⟧`:
$$\operatorname{primePowerSeries}(R,p,I)=\sum_{n\ge0}c_nX^n,\qquad c_n=\begin{cases}1 & \text{if } n=p^i \text{ for some } i\in I,\\ 0&\text{otherwise.}\end{cases}$$

## D2. `New.map_primePowerSeries`

Let `S` be a commutative ring (any universe) and `f : R →+* S` a ring homomorphism. Then applying `f` to every coefficient of `primePowerSeries R p I` gives `primePowerSeries S p I`. Primality of `p` is not needed.

Proof: compare the coefficients at each `n`. On the left this is `f` applied to a value that is either 1 or 0, chosen by a condition that does not involve `f`. Since `f(1)=1` and `f(0)=0`, it equals the coefficient on the right.

## D3. `New.primePowerSeries_even_pow`

Assume `R` has characteristic `p`. Write $P_E$ and $P_O$ for `primePowerSeries R p` of the even and the odd naturals. Then $P_E^{\,p}=P_O$.

Proof:
1. Since `p ≠ 0`, `MvPowerSeries.map_frobenius_expand` says that the Frobenius endomorphism, applied coefficientwise to the series obtained from $P_E$ by substituting $X\mapsto X^p$ (`expand`), equals $P_E^{\,p}$.
2. The coefficient of the expanded series at `n` is the coefficient of $P_E$ at $n/p$ if $p\mid n$, and 0 otherwise.
3. Auxiliary equivalence: ($p\mid n$ and $n/p=p^i$ for some even $i$) holds iff $n=p^i$ for some odd $i$.
   - Forward: write $n=pk$. Then $pk=p\cdot p^i=p^{i+1}$, and $i+1$ is odd.
   - Backward: for $i=2k+1$, $p$ divides $p^i$, and the quotient is $p^{2k}$ with $2k$ even.
4. Compare coefficients at each `n`. Rewrite with the auxiliary equivalence and use that Frobenius fixes 0 and 1.

## D4. `New.exists_eq_pow_add_pow_of_coeff_mul_ne_zero`

Primality of `p` is omitted here. Let `n : ℕ` be such that the coefficient of $X^n$ in $P_I\cdot P_J$ is nonzero, where $P_K=$ `primePowerSeries R p K`. Then there are $i\in I$ and $j\in J$ with $n=p^i+p^j$.

Proof:
1. A nonzero coefficient of $P_K$ at `a` forces $a=p^i$ with $i\in K$, since the coefficient is 0 otherwise by definition.
2. Write the coefficient of the product as a sum over pairs $(a,b)$ with $a+b=n$. A nonzero sum has a nonzero term for some pair.
3. Both factors of that term are nonzero. By step 1, $a=p^i$ with $i\in I$ and $b=p^j$ with $j\in J$.
4. The relation $a+b=n$ gives $n=p^i+p^j$.

## D5. `New.exists_pow_add_pow_eq`

For all natural numbers `p`, `i`, `i'` (explicit, no hypotheses) there are naturals `e`, `j` with
- ($e$ odd) ⟺ ($i+i'$ odd), and
- $p^i+p^{i'}=(p^e+1)\,p^j$.

Proof: by symmetry (commutativity of addition) assume $i'\le i$. Write $i=e+i'$ and take $j=i'$. Then $i+i'=e+2i'$ has the parity of $e$, and the identity $p^{e+i'}+p^{i'}=(p^e+1)p^{i'}$ is a ring identity.

## D6. `New.injective_pow_add_one_mul_pow`

Let `p` be prime (implicit) with $p\ne2$. The map $\mathbb N\times\mathbb N\to\mathbb N$, $(e,j)\mapsto(p^e+1)p^j$, is injective.

Proof:
1. $p\nmid p^e+1$ for every $e$.
   - For $e=0$ this says $p\nmid2$. This holds since $p$ is prime and $p\neq 2$.
   - For $e>0$, $p\mid p^e$. So $p\mid p^e+1$ would give $p\mid1$, which is impossible.
2. Hence the $p$-adic valuation of $(p^e+1)p^j$ is $j$.
3. Suppose $(p^e+1)p^j=(p^{e'}+1)p^{j'}$. Comparing valuations gives $j=j'$. Cancelling $p^j$ gives $p^e=p^{e'}$. Then $e=e'$ because $x\mapsto p^x$ is injective for $p\ge2$.

## D7. `New.pow_add_pow_eq_iff`

Assume $p\ne2$ and let $i,i',e,j$ be implicit naturals. Then
$$p^i+p^{i'}=(p^e+1)p^j\iff (i,i')=(e+j,\,j)\ \text{ or }\ (i,i')=(j,\,e+j).$$

Proof:
- (⇐) Each alternative is verified by a ring computation.
- (⇒) By symmetry assume $i'\le i$ and write $i=k+i'$. Then $(p^k+1)p^{i'}=(p^e+1)p^j$. D6 gives $(k,i')=(e,j)$, which is the first alternative. The case $i<i'$ follows by swapping the roles of $i,i'$, which exchanges the two alternatives.

## D8. `New.coeff_primePowerSeries_mul`

Assume $p\ne2$ and let $e,j$ be explicit naturals. With $P_K=$ `primePowerSeries R p K`, the coefficient of $X^{(p^e+1)p^j}$ in $P_I P_J$ is
$$\sum_{x\in\{(e+j,\,j),\,(j,\,e+j)\}}\mathbf 1[x_1\in I\ \wedge\ x_2\in J].$$
The sum runs over a two-element `Finset` of pairs, which collapses to one element when $e=0$.

Proof:
1. Expand the coefficient as a sum over pairs $(a,b)$ with $a+b=(p^e+1)p^j$.
2. By D7, the pair $(p^i,p^{i'})$ belongs to that antidiagonal iff $(i,i')$ belongs to the two-element finset.
3. The map $(i,i')\mapsto(p^i,p^{i'})$ is injective, because $x\mapsto p^x$ is. Use `sum_of_injOn` to reindex the antidiagonal sum over the finset.
4. Antidiagonal pairs outside the image contribute 0, because a nonzero coefficient of $P_K$ occurs only at a prime power (as in D4).
5. At a pair in the image, the product of the two coefficients equals the indicator that $i\in I$ and $i'\in J$.

## D9. `New.coeff_primePowerSeries_odd_mul_even`

Assume $p\ne2$, let $e$ be an odd natural (implicit) and let $j$ be any natural. Then the coefficient of $X^{(p^e+1)p^j}$ in $P_O\cdot P_E$ is $1$, where $P_O,P_E$ are `primePowerSeries R p` of the odd and the even naturals.

Proof: since $e>0$, the pairs $(e+j,j)$ and $(j,e+j)$ differ. Apply D8 and split the two-term sum.
- If $j$ is even, then $e+j$ is odd. The first pair satisfies the condition. The second fails, since $j$ is not odd.
- If $j$ is odd, then $e+j$ is even. The first pair fails, since $j$ is not even. The second satisfies the condition.

In either case exactly one term is 1 and the other is 0.

## D10. `New.coeff_primePowerSeries_univ_sq`

Assume $p\ne2$, and let $e,j$ be naturals. The coefficient of $X^{(p^e+1)p^j}$ in $(\texttt{primePowerSeries}\,R\,p\,\mathbb N)^2$ is $1$ if $e=0$ and $2$ otherwise.

Proof: write the square as a product and apply D8 with $I=J=\mathbb N$, so all indicators are 1. For $e=0$ the finset has one element and the sum is 1. Otherwise it has two elements and the sum is 2.

## D11. `New.hasSum_smul_X_pow_mul_X_pow`

Assume a topology on `R` and $p\ne2$. Implicit data: a set $S\subseteq\mathbb N$, a function $l:\mathbb N\to\mathbb N\to R$, and $f\in R⟦X⟧$. Hypotheses:
- (coefficients) for all $e\in S$ and all $j$, the coefficient of $X^{(p^e+1)p^j}$ in $f$ equals $l(e,j)$;
- (support) for every $n$ with nonzero coefficient of $X^n$ in $f$, there exist $e\in S$ and $j$ with $n=(p^e+1)p^j$.

Conclusion: in the product topology, the family indexed by $S\times\mathbb N$ (with $S$ regarded as a subtype),
$$(e,j)\longmapsto l(e,j)\cdot\big(X^{p^e}\cdot X\big)^{p^j},$$
has sum $f$.

Proof:
1. Put $\deg(e,j)=(p^e+1)p^j$. It is injective on $S\times\mathbb N$, by D6 composed with injectivity of the subtype inclusion.
2. For $n$ not in the range of $\deg$, the monomial $\operatorname{coeff}_n(f)\,X^n$ is zero. Otherwise the coefficient is nonzero, and the support hypothesis puts $n$ in the range.
3. Each term of the family equals the monomial $\operatorname{coeff}_{\deg x}(f)\,X^{\deg x}$. Use the coefficient hypothesis, then $(X^{p^e}X)^{p^j}=X^{(p^e+1)p^j}$, and then the fact that a monomial is a scalar multiple of a power of $X$.
4. `hasSum_of_monomials_self` states that $f$ is the sum of its monomials. Transfer this along the injective reindexing $\deg$ by `Function.Injective.hasSum_iff`, using step 2 for the vanishing off the range.

## D12. `New.hasSum_primePowerSeries_odd_mul_even`

Assume a topology on `R`, $p\ne2$ and $l\in R$. Over the index type (odd naturals)$\,\times\,\mathbb N$, the family $(e,j)\mapsto l\cdot(X^{p^e}X)^{p^j}$ has sum $l\cdot(P_OP_E)$.

Proof: apply D11 with $S$ the odd naturals, $l(e,j)=l$ constant, and $f=l\cdot P_OP_E$.
- Coefficients: by D9, $P_OP_E$ has coefficient 1 at $(p^e+1)p^j$ for odd $e$, so $f$ has coefficient $l$ there.
- Support: suppose $f$ has a nonzero coefficient at $n$. Then $P_OP_E$ does too. D4 gives $n=p^i+p^{i'}$ with $i$ odd and $i'$ even. D5 gives $e,j$ with $n=(p^e+1)p^j$ and ($e$ odd ⟺ $i+i'$ odd). Since $i+i'$ is odd, $e$ is odd.

## D13. `New.hasSum_primePowerSeries_univ_sq_sub`

Assume a topology on `R` and $p\ne2$. Let `half`$\in R$ be implicit with $2\cdot\text{half}=1$, and let $l\in R$. Over the index type (all naturals as a subtype)$\,\times\,\mathbb N$, the family
$$(e,j)\longmapsto c(e,j)\cdot(X^{p^e}X)^{p^j},\qquad c(e,j)=\begin{cases}l\cdot\text{half}&e=0,\ j=0,\\ l&e=0,\ j\ne0,\\ 2l&e\neq0,\end{cases}$$
has sum $l\cdot\big(\texttt{primePowerSeries}\,R\,p\,\mathbb N)^2-\text{half}\cdot X^2\big)$.

Proof: apply D11 with $S=\mathbb N$, weights $c$, and $f$ the series on the right.
- First, $(p^e+1)p^j=2\iff e=0\wedge j=0$. This is D6 applied to $(e,j)$ and $(0,0)$.
- Coefficients: by D10 and the coefficient formula for $X^2$, the coefficient of $f$ at $(p^e+1)p^j$ is as follows.
  - For $e=j=0$ it is $l(1-\text{half})$, which equals $l\cdot\text{half}$ because $2\,\text{half}=1$.
  - For $e=0,\ j\ne0$ it is $l$.
  - For $e\ne0$ it is $2l$.
- Support: if $n=2$, take $e=j=0$. Otherwise the $X^2$ term has coefficient 0 at $n$, so the square has a nonzero coefficient at $n$. D4 gives $n=p^i+p^{i'}$, and D5 rewrites it as $(p^e+1)p^j$.

## D14. `New.dvd_sum_pow_sub_sum`

Let `p` be a prime (implicit, with its `Fact` instance), $\pi\in R$ with $\pi\mid p$ in $R$, `t` a finite set of indices (`Finset ι`), $f:\iota\to R$, and $j\in\mathbb N$. Then
$$\pi\ \Big|\ \Big(\sum_{i\in t}f_i\Big)^{p^j}-\sum_{i\in t}f_i^{\,p^j}.$$

Proof:
1. Passing to $R/(\pi)$, the claim becomes equality of the two images.
2. If $R/(\pi)$ is trivial there is nothing to show.
3. Otherwise $p=0$ in $R/(\pi)$ since $\pi\mid p$, so the quotient has characteristic $p$.
4. In characteristic $p$, `sum_pow_char_pow` gives $(\sum f_i)^{p^j}=\sum f_i^{p^j}$. The quotient map commutes with sums and powers.

## D15. `New.C_dvd_iff_forall_dvd_coeff`

For $\pi\in R$ and $F\in R⟦X_s:s\in\sigma⟧$ (`MvPowerSeries σ R`):
$$C(\pi)\mid F\iff\text{for every exponent } d:\sigma\to_0\mathbb N,\ \pi\mid\operatorname{coeff}_d F.$$

Proof:
- (⇒) From $F=C(\pi)G$, the coefficient at $d$ is $\pi\cdot\operatorname{coeff}_dG$.
- (⇐) Choose $g_d$ with $\operatorname{coeff}_dF=\pi g_d$ for each $d$. The series $g=(g_d)_d$ satisfies $F=C(\pi)g$, by extensionality and the formula for coefficients of $C(\pi)g$.

## D16. `New.degree_le_order_prod_pow`

Let $Z:\sigma\to\texttt{MvPowerSeries}\ \tau\ R$ be a family with constant coefficient $0$ for each $Z_x$, and let $d:\sigma\to_0\mathbb N$. Then in $\mathbb N^\infty$,
$$\deg d\ \le\ \operatorname{order}\Big(\prod_{x\in\operatorname{supp}d}Z_x^{d(x)}\Big),$$
the product being the finitely supported product in the statement.

Proof, as a chain of inequalities:
1. $\deg d=\sum_{x\in\operatorname{supp}d}d(x)$.
2. Each $d(x)\le\operatorname{order}(Z_x^{d(x)})$, by `le_order_pow_of_constantCoeff_eq_zero` and the hypothesis on $Z_x$. Sum these.
3. The sum of orders is at most the order of the product, by `le_order_prod`.

## D17. `New.continuous_subst_of_constantCoeff_eq_zero`

Assume `σ` is finite, `R` has a topology making it a topological ring, and $Z:\sigma\to\texttt{MvPowerSeries}\ \tau\ R$ has $\operatorname{constantCoeff}(Z_x)=0$ for all $x$. Then $F\mapsto F.\text{subst}\,Z$ is continuous from `MvPowerSeries σ R` to `MvPowerSeries τ R` in the product topologies.

Proof:
1. The set $\{d:\deg d\le n\}$ is finite, by `Finsupp.finite_of_degree_le`.
2. For each $m:\tau\to_0\mathbb N$ and each $F$,
$$\operatorname{coeff}_m(F.\text{subst}\,Z)=\sum_{\deg d\le\deg m}\operatorname{coeff}_dF\cdot\operatorname{coeff}_m\Big(\prod_x Z_x^{d(x)}\Big).$$
   - Start from `coeff_subst`, where the substitution is admissible by `hasSubst_of_constantCoeff_zero`.
   - Terms with $\deg d>\deg m$ vanish. By D16 the order of the product is at least $\deg d>\deg m$, so its coefficient at $m$ is $0$ (`coeff_of_lt_order`).
   - So the finsum reduces to this finite sum.
3. Continuity into a product topology is coordinatewise. Each coordinate is, by step 2, a finite sum of terms (continuous coefficient map)×(constant), hence continuous.

## D18. `New.continuous_pderiv`

Assume `R` is a topological ring and let $y\in\sigma$. The partial derivative $\partial_y$ on `MvPowerSeries σ R` is continuous.

Proof: it suffices to check each coefficient. By `coeff_pderiv`, $\operatorname{coeff}_d(\partial_yF)$ is $\operatorname{coeff}_{d+e_y}F$ multiplied by a constant. This is continuous because coefficient maps are continuous.

## D19. `New.summable_of_finite_order_le`

Assume a topology on `R` and let $f:\iota\to\texttt{MvPowerSeries}\ \sigma\ R$. Suppose that for every $n\in\mathbb N$ the set $\{i:\operatorname{order}(f_i)\le n\}$ is finite. Then $f$ is summable.

Proof: by `summable_iff_summable_coeff` it is enough to show each coefficient family $i\mapsto\operatorname{coeff}_d(f_i)$ is summable. Its support is contained in $\{i:\operatorname{order}(f_i)\le\deg d\}$, because a nonzero coefficient at $d$ forces order at most $\deg d$ (`order_le`). That set is finite, so the family has finite support and is summable.

## D20. `New.summable_smul_pow_pow`

Assume a topology on `R`. Here `p` is a fresh implicit natural number, not assumed prime, with $1<p$. Let $G:\mathbb N\to\texttt{MvPowerSeries}\ \sigma\ R$ satisfy $p^e+1\le\operatorname{order}(G_e)$ in $\mathbb N^\infty$ for all $e$. Let $S\subseteq\mathbb N$ and $l:\mathbb N\to\mathbb N\to R$ (both explicit). Then the family indexed by $S\times\mathbb N$,
$$(e,j)\mapsto l(e,j)\cdot G_e^{\,p^j},$$
is summable.

Proof: apply D19. For each $n$, the set of indices with order at most $n$ is contained in $\{(e,j):e\le n,\ j\le n\}$. That set is finite, being a product of two finite sets (the first through the injective subtype inclusion). Now let $(e,j)$ be an index with $\operatorname{order}(l(e,j)G_e^{p^j})\le n$.
1. $\operatorname{order}(G_e^{p^j})\ge p^j\operatorname{order}(G_e)\ge p^j(p^e+1)$, by the hypothesis on $G$ and `le_order_pow`.
2. A scalar multiple has order at least that of the series (`le_order_smul`). Hence $p^j(p^e+1)\le n$.
3. Since $e<p^e$ and $j<p^j$ (`Nat.lt_pow_self`), a linear-arithmetic argument gives $e\le n$ and $j\le n$.

## D21. `New.dvd_iff_norm_le`

For $x,y$ in `valRingCp p` (the closed unit ball of $\mathbb C_p$ as a ring),
$$x\mid y\ \text{in that ring}\iff\|y\|\le\|x\|.$$

Proof:
- (⇒) If $y=xz$ with $\|z\|\le1$, then $\|y\|=\|x\|\|z\|\le\|x\|$.
- (⇐) If $x=0$ then $\|y\|\le0$, so $y=0$ and $x\mid y$. Otherwise $\|y/x\|\le1$, so $y/x$ lies in `valRingCp p`, and $y=x\cdot(y/x)$.

## D22. `New.dvd_of_hasSum`

Let $\pi,a\in$ `valRingCp p` and $f:\iota\to$ `valRingCp p`. Suppose $f$ has sum $a$ in the subtype topology and $\pi\mid f_i$ for all $i$. Then $\pi\mid a$.

Proof:
1. By D21, $\{y:\pi\mid y\}=\{y:\|y\|\le\|\pi\|\}$. This set is closed, by `isClosed_le` applied to the continuous norm and a constant.
2. Each finite partial sum lies in this set, since a finite sum of multiples of $\pi$ is a multiple of $\pi$.
3. A closed set contains the limit of a net that is eventually in it. Hence $a$ is in the set.

## D23. `New.C_dvd_of_hasSum`

Let $\pi\in$ `valRingCp p`, $F$ and $f_i$ (for $i\in\iota$) be multivariable power series over `valRingCp p`. Suppose $f$ has sum $F$ in the product topology and $C(\pi)\mid f_i$ for all $i$. Then $C(\pi)\mid F$.

Proof:
1. By D15 it suffices to show $\pi\mid\operatorname{coeff}_dF$ for each $d$.
2. From the sum hypothesis, `hasSum_iff_hasSum_coeff` gives that $i\mapsto\operatorname{coeff}_d(f_i)$ has sum $\operatorname{coeff}_dF$.
3. By D15, each $\operatorname{coeff}_d(f_i)$ is divisible by $\pi$.
4. Apply D22.

## D24. `New.C_dvd_iff_dvd_coeff`

For a commutative ring `R` (any universe), $\pi\in R$ and $F\in R⟦X⟧$:
$$C(\pi)\mid F\iff\forall n\in\mathbb N,\ \pi\mid\operatorname{coeff}_nF.$$

Proof: this is D15 with $\sigma$ the one-point type. Exponent functions on a single variable correspond to naturals. Forward, use the exponent that is $n$ at the single variable. Backward, use `coeff_def` to convert an arbitrary exponent to a natural.

## D25. `New.dvd_sub_smul_of_dvd_sub`

For a commutative ring `R`, $l\in R$ and $D,F,G,H\in R⟦X⟧$: if $D\mid F-l\cdot G$ and $D\mid G-H$, then $D\mid F-l\cdot H$.

Proof: $F-lH=(F-lG)+l(G-H)$. Rewrite the scalar multiple $l\cdot(G-H)$ as $C(l)\cdot(G-H)$. Then $D$ divides both summands, hence their sum.

## D26. `New.norm_sub_le_of_norm_one_sub_mul_sub_le`

Let `p` be prime and $\pi,t,x,a\in\mathbb C_p$ with $\|\pi\|<1$, $\|t\|\le\|\pi\|$, $\|a\|\le1$ and $\|(1-t)x-a\|\le\|\pi\|$. Then $\|x-a\|\le\|\pi\|$.

Proof:
1. $\|-t\|<1=\|1\|$, because $\|t\|\le\|\pi\|<1$.
2. Ultrametricity (`norm_add_eq_max_of_norm_ne_norm`) gives $\|1-t\|=\max(1,\|-t\|)=1$.
3. $\|ta\|\le\|t\|\|a\|\le\|\pi\|$.
4. Therefore
$$\|x-a\|=\|(1-t)(x-a)\|=\|((1-t)x-a)+ta\|\le\max\big(\|(1-t)x-a\|,\|ta\|\big)\le\|\pi\|.$$
The first equality uses step 2. The second is a ring identity. The inequalities are the ultrametric bound, the hypothesis on $x$, and step 3.
