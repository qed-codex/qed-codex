---
module: "src/Lib/DiscreteSeries/Character/WeylCharacterFormula.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a02975cb278bffd2f46a5ddcefef4cdf382e8020d1fea7ca0b5b86ed86201ee9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 48, "undecided": 31, "verified": 8, "wrong": 9}
---

# Account of the module: Laurent alternants, the Weyl character formula on K, and the Weyl dimension formula

## Setting

* The whole module is one noncomputable section. It has three parts.
  * `LaurentAlternants` and `WeylCharacterK` are two sections in the namespace `New.Orbital`.
  * `WeylDimension` is a section outside that namespace. It states the two results `New.HCParam.prod_prod_lowerCount_sub` and `New.weyl_dimension_formula`.
  * `WeylTrace` is a section in the namespace `New.Variety`.
* **Section `LaurentAlternants`.**
  * The ambient type is $n$, which lies in `Type` (not an arbitrary universe). It has `Fintype` and `DecidableEq` structure.
  * Several lemmas omit the `DecidableEq` assumption.
  * $\mathbb C[n\to\mathbb Z]$ is the monoid algebra of the additive monoid $n\to\mathbb Z$ over $\mathbb C$, i.e. Laurent polynomials in variables indexed by $n$.
    * For $P$ in it, $P.\mathrm{coeff}$ is the coefficient function $(n\to\mathbb Z)\to\mathbb C$.
    * $\mathrm{single}(\gamma)\,c$ is the monomial with exponent $\gamma$ and coefficient $c$.
  * `Circle` is the unit circle in $\mathbb C$.
  * `HCParam ε` (for $\varepsilon:n\to\mathbb Z^\times$) is by definition $n\to\mathbb Z$.
  * $\mathrm{Perm}(n)$ is the permutation group of $n$. $\operatorname{sign}(w)$ is regarded as $\pm1$, in $\mathbb Z$ or $\mathbb C$ as needed.
  * The symbols `Eq` and `Ne` denote the relations $=$ and $\ne$ on $\mathbb Z^\times$.
  * $e_a=\mathrm{Pi.single}\ a\ 1$ denotes the standard basis vector of $n\to\mathbb Z$. $u\cdot v$ is the dot product.
  * After the lemmas on $\mathrm{alternant}$ and $\mathrm{leadingMonomials}$, the variables are
    * $\varepsilon:n\to\mathbb Z^\times$ (implicit),
    * $l:\mathrm{HCParam}\ \varepsilon$,
    * a relation $r$ on $\mathbb Z^\times$ with decidable instances,
    * implicit $\nu:n\to\mathbb Z$ and $P,Q\in\mathbb C[n\to\mathbb Z]$,
    * $w\in\mathrm{Perm}(n)$.
* **Section `WeylCharacterK`.**
  * $n:\mathrm{Type}$ with `Fintype` and `DecidableEq`. Implicit $\varepsilon:n\to\mathbb Z^\times$ and implicit $l,\nu:\mathrm{HCParam}\ \varepsilon$.
  * For $\tau\in\mathbb Z^\times$, $n_\tau=\{i\in n:\varepsilon_i=\tau\}$ is the fibre, with $\rho_\tau=|n_\tau|$.
  * $A.\mathrm{toSquareBlock}\ \varepsilon$ is the family of diagonal blocks $A|_{n_\tau\times n_\tau}$ of a matrix $A$.
  * $K=\mathrm{maxCompactU}\ \varepsilon$ is the compact group of unitary matrices in $U(\mathrm{diag}\,\varepsilon)$. Its Haar probability measure is $\mathrm{haarK}\ \varepsilon$.
  * `diagTorusK` $x$ is the diagonal matrix $\mathrm{diag}(x)$, viewed in $K$.
* **Section `WeylTrace`.** $a:\mathbb N$ and a finite type $\iota$ in `Type`.
* In `New.weyl_dimension_formula`, sum, product and `univ` over finsets are sealed (made irreducible). This is an elaboration device only.

---

## Section LaurentAlternants

### D1. `New.Orbital.torusEval`

For $x:n\to\mathrm{Circle}$, `torusEval x` is a $\mathbb C$-algebra homomorphism $\mathbb C[n\to\mathbb Z]\to\mathbb C$. It is the universal extension, via the monoid-algebra lift, of the monoid homomorphism $\gamma\mapsto\prod_a x_a^{\gamma_a}$ (integer powers). Multiplicativity is $z^{\gamma+\gamma'}=z^\gamma z^{\gamma'}$ for $z\neq0$. So $\mathrm{single}(\gamma)\,c\mapsto c\prod_a x_a^{\gamma_a}$. The explicit argument is $x$.

### D2. `New.Orbital.torusEval_eq_sum`

For $x:n\to\mathrm{Circle}$ and $P$:
$$\mathrm{torusEval}\ x\ P=\sum_{\gamma\in\mathrm{supp}\,P}P.\mathrm{coeff}(\gamma)\prod_a x_a^{\gamma_a}.$$
Proof: unfold the definition and apply the lift's formula on elements of the monoid algebra, by simplification.

### D3. `New.Orbital.oppositePairs`

For explicit $\varepsilon:n\to\mathbb Z^\times$, $\mathrm{oppositePairs}\ \varepsilon\subset n\times n$ is the product $\{a:\varepsilon_a=1\}\times\{b:\varepsilon_b\ne1\}$ of two filtered copies of the universal finset.

### D4. `New.Orbital.mem_oppositePairs`

For $p\in n\times n$: $p\in\mathrm{oppositePairs}\ \varepsilon\iff\varepsilon_{p_1}=1\wedge\varepsilon_{p_2}\ne1$. Proof: unfold and simplify.

### D5. `New.Orbital.alternant`

For explicit $\varepsilon:n\to\mathbb Z^\times$ and $l:n\to\mathbb Z$:
$$\mathrm{alternant}\ \varepsilon\ l=\sum_{w\in\mathrm{Perm}(n),\ \varepsilon\circ w=\varepsilon}\operatorname{sign}(w)\cdot\mathrm{single}(l\circ w)\in\mathbb C[n\to\mathbb Z].$$
Permutations not preserving $\varepsilon$ contribute $0$.

### D6. `New.Orbital.IsWeylAntisymm`

For $\varepsilon$ and $t:(n\to\mathbb Z)\to\mathbb C$, this is the proposition: for all $w\in\mathrm{Perm}(n)$ with $\varepsilon\circ w=\varepsilon$ and all $\gamma$, $t(\gamma\circ w)=\operatorname{sign}(w)\,t(\gamma)$.

### D7. `New.Orbital.leadingMonomials`

For $l:n\to\mathbb Z$, this is a submonoid of $\mathrm{Multiplicative}(n\to\mathbb Z)\times\mathbb C[n\to\mathbb Z]$ with the componentwise product. Its carrier is the set of pairs $(m,P)$ such that

* $P.\mathrm{coeff}(\mathrm{toAdd}\,m)=1$, and
* for every $\gamma$ with $P.\mathrm{coeff}(\gamma)\neq0$: $\gamma\ge0$ coordinatewise, and either $\gamma=\mathrm{toAdd}\,m$ or $l\cdot\gamma<l\cdot\mathrm{toAdd}\,m$.

Closure under multiplication, proof sketch:

* The support of a product lies in the sums of supports.
* Sums of nonnegative vectors are nonnegative, and $l\cdot$ is additive.
* The top coefficient of the product is $1$, since the leading exponents are unique maximisers of $l\cdot$ (a unique-addition argument, `coeff_mul_add_of_uniqueAdd`).
* The case analysis is closed automatically.

The unit $(0,1)$ lies in it.

### D8. `New.Orbital.mem_leadingMonomials_iff`

For $l$, $a:n\to\mathbb Z$ and $P$:
$(\mathrm{ofAdd}\,a,P)\in\mathrm{leadingMonomials}\ l$ iff $P.\mathrm{coeff}(a)=1$ and every $\gamma$ with nonzero coefficient satisfies $0\le\gamma$ and ($\gamma=a$ or $l\cdot\gamma<l\cdot a$). This holds by definition.

### D9. `New.Orbital.single_sub_single_mem_leadingMonomials`

For $l:n\to\mathbb Z$ and $a,b\in n$ with $l_b<l_a$:
$$\big(\mathrm{ofAdd}(e_a),\ \mathrm{single}(e_a)\,1-\mathrm{single}(e_b)\,1\big)\in\mathrm{leadingMonomials}\ l.$$
Proof:

* From $l_b<l_a$ get $l\cdot e_b<l\cdot e_a$, so $e_a\ne e_b$.
* Apply D8. The coefficient at $e_a$ is $1$.
* Any $\gamma$ with nonzero coefficient is $e_a$ or $e_b$, both nonnegative. For $e_a$ use equality; for $e_b$ use the strict inequality.

### D10. `New.HCParam.rootProd`

For $l:\mathrm{HCParam}\ \varepsilon$ and a relation $r$ (explicit):
$$l.\mathrm{rootProd}\ r=\prod_{a\in n}\ \prod_{b:\ r(\varepsilon_a,\varepsilon_b)\wedge l_b<l_a}\big(\mathrm{single}(e_a)\,1-\mathrm{single}(e_b)\,1\big)\in\mathbb C[n\to\mathbb Z].$$

### D11. `New.HCParam.lowerCount`

For $a\in n$: $l.\mathrm{lowerCount}\ r\ a=\#\{b:\ r(\varepsilon_a,\varepsilon_b)\wedge l_b<l_a\}\in\mathbb Z$. As a function of $a$ it lies in $n\to\mathbb Z$.

### D12. `New.HCParam.lowerCount_nonneg`

$0\le l.\mathrm{lowerCount}\ r\ a$. This is nonnegativity of a natural-number cast.

### D13. `New.HCParam.lowerCount_le_card`

$l.\mathrm{lowerCount}\ r\ a\le|n|$. The filtered set has at most $|n|$ elements.

### D14. `New.Orbital.rootProd_mem_leadingMonomials`

Hypotheses: $o:n\to\mathbb Z$ and $\forall a,b:\ l_b<l_a\Rightarrow o_b<o_a$. Conclusion:
$(\mathrm{ofAdd}(l.\mathrm{lowerCount}\ r),\ l.\mathrm{rootProd}\ r)\in\mathrm{leadingMonomials}\ o$.

Proof:

* The vector $l.\mathrm{lowerCount}\ r$ equals $\sum_a\sum_{b:\ r\wedge l_b<l_a}e_a$.
* Write $\mathrm{ofAdd}$ of the sum as a product, and the pair of products as a product of pairs.
* The submonoid is closed under finite products. Each factor lies in it by D9 with $o$ in place of $l$.

### D15. `New.Orbital.torusEval_rootProd`

For $x:n\to\mathrm{Circle}$:
$\mathrm{torusEval}\ x\ (l.\mathrm{rootProd}\ r)=\prod_a\prod_{b:\ r(\varepsilon_a,\varepsilon_b)\wedge l_b<l_a}(x_a-x_b)$.
Proof: the evaluation is a ring homomorphism, and $e_a$ evaluates to $x_a$.

### D16. `New.Orbital.torusEval_rootProd_ne_zero`

If $x$ is injective then $\mathrm{torusEval}\ x\ (l.\mathrm{rootProd}\ r)\ne0$. Proof: by D15 it is a product of differences $x_a-x_b$. Each has $a\ne b$ because $l_b<l_a$. Each is nonzero because $x$ is injective and `Circle` embeds in $\mathbb C$.

### D17. `New.Orbital.alternant_apply`

$$(\mathrm{alternant}\ \varepsilon\ \nu).\mathrm{coeff}(\gamma)=\sum_{w:\ \varepsilon\circ w=\varepsilon\ \wedge\ \nu\circ w=\gamma}\operatorname{sign}(w).$$
Proof: unfold, then apply `ite_and`, the formula for the coefficient of a `single`, and a sum over a conditional.

### D18. `New.Orbital.torusEval_alternant`

$$\mathrm{torusEval}\ x\ (\mathrm{alternant}\ \varepsilon\ \nu)=\det M,\qquad M_{ab}=\begin{cases}x_a^{\nu_b}&\varepsilon_a=\varepsilon_b\\0&\text{otherwise.}\end{cases}$$
Proof:

* Evaluate termwise to get $\sum_{w:\ \varepsilon\circ w=\varepsilon}\operatorname{sign}(w)\prod_a x_a^{\nu(wa)}$.
* Put the indicator inside the product, as $\prod_a[\varepsilon_a=\varepsilon_{wa}]x_a^{\nu(wa)}$.
* This is the Leibniz formula for the transpose of $M$. Then use $\det M^{T}=\det M$.

### D19. `New.Orbital.continuous_torusEval`

For fixed $P$, $x\mapsto\mathrm{torusEval}\ x\ P$ is continuous on $n\to\mathrm{Circle}$. It is tagged for the `fun_prop` tactic. Proof: the `continuity` tactic.

### D20. `New.Orbital.eq_of_torusEval_eq`

If $\mathrm{torusEval}\ x\ P=\mathrm{torusEval}\ x\ Q$ for all $x$, then $P=Q$. Proof:

* The Fourier monomials on the unit torus $(\mathbb R/\mathbb Z)^n$ are orthonormal, hence linearly independent.
* For any $R$, the combination of Fourier monomials with coefficients $R.\mathrm{coeff}$, evaluated at $t$, equals `torusEval` $R$ at the corresponding point of $n\to\mathrm{Circle}$. This uses D2.
* So the combinations for $P$ and $Q$ are equal as continuous functions. By independence the coefficient functions agree.

### D21. `New.Orbital.denseRange_torusEval`

The map $P\mapsto(x\mapsto\mathrm{torusEval}\ x\ P)$ from $\mathbb C[n\to\mathbb Z]$ to $C(n\to\mathrm{Circle},\mathbb C)$ has dense range. Proof:

* Use the homeomorphism between the unit torus and $n\to\mathrm{Circle}$, and the induced homeomorphism of function spaces.
* The span of the Fourier monomials is dense. Transport this.
* Each finite linear combination of Fourier monomials is in the range, by D2.

### D22. `New.Orbital.torusEval_comp_perm`

For $w\in\mathrm{Perm}(n)$: $\mathrm{torusEval}\ (x\circ w)\ P=\mathrm{torusEval}\ x\ P'$. Here $P'$ is the Laurent polynomial with $P'.\mathrm{coeff}(\nu)=P.\mathrm{coeff}(\nu\circ w)$. Equivalently, its coefficient function is that of $P$ transported along the action of $w$ on exponents. Proof: by D2, with the reindexing $\prod_a x_{wa}^{\gamma_a}=\prod_a x_a^{\gamma(w^{-1}a)}$.

### D23. `New.Orbital.torusEval_comp_eq_mul_iff`

For $w$, $c\in\mathbb C$ and $P$: the following are equivalent.

* For all $x$, $\mathrm{torusEval}\ (x\circ w)\ P=c\cdot\mathrm{torusEval}\ x\ P$.
* For all $\nu$, $P.\mathrm{coeff}(\nu\circ w)=c\cdot P.\mathrm{coeff}(\nu)$.

Proof:

* With $P'$ as in D22, the first condition says $\mathrm{torusEval}\ x\ P'=\mathrm{torusEval}\ x\ (c\cdot P)$ for all $x$.
* By D20 this is $P'=cP$. Comparing coefficients gives the second condition.

### D24. `New.Orbital.isWeylAntisymm_alternant`

$(\mathrm{alternant}\ \varepsilon\ \nu).\mathrm{coeff}$ satisfies `IsWeylAntisymm ε`. Proof:

* Given $w$ with $\varepsilon\circ w=\varepsilon$, apply D23 with $c=\operatorname{sign}(w)$.
* Rewrite both sides by D18. The left matrix is a row permutation of the right one, so its determinant is multiplied by $\operatorname{sign}(w)$.
* The entries agree because $\varepsilon(wa)=\varepsilon(a)$.

### D25. `New.Orbital.apply_comp_perm_of_conj_invariant`

Hypotheses:

* $w\in\mathrm{Perm}(n)$ with $\varepsilon\circ w=\varepsilon$ and $x:n\to\mathrm{Circle}$;
* $d:K\to\mathbb C$ and $f:(n\to\mathrm{Circle})\to\mathbb C$ such that $d(y\cdot\mathrm{diagTorusK}(x')\cdot y^{-1})=f(x')$ for all $y\in K$ and all $x'$.

Conclusion: $f(x\circ w)=f(x)$. Proof:

* Let $g$ be the permutation matrix of $w$ in $GL_n(\mathbb C)$.
* From $\varepsilon\circ w=\varepsilon$ get $g^H\mathrm{diag}(\varepsilon)g=\mathrm{diag}(\varepsilon)$, and $g^Hg=1$. So $g$ gives an element $y\in K$.
* A direct computation gives $y\,\mathrm{diagTorusK}(x\circ w)\,y^{-1}=\mathrm{diagTorusK}(x)$.
* So $f(x\circ w)=d(y\,\mathrm{diagTorusK}(x\circ w)\,y^{-1})=d(\mathrm{diagTorusK}(x))=f(x)$. The last step is the hypothesis at $y=1$.

### D26. `New.Orbital.torusEval_rootProd_noncompact`

For $l$ injective and $x$:
$$\mathrm{torusEval}\ x\ (l.\mathrm{rootProd}\ \mathrm{Ne})=\Big(\prod_{p\in\mathrm{oppositePairs}\,\varepsilon}s_p\Big)\prod_{p\in\mathrm{oppositePairs}\,\varepsilon}(x_{p_1}-x_{p_2}),$$
where $s_p=1$ if $l_{p_2}<l_{p_1}$ and $s_p=-1$ otherwise.

Proof:

* By D15 the left side is $\prod_{p\in R}(x_{p_1}-x_{p_2})$. Here $R=\{p:\varepsilon_{p_1}\ne\varepsilon_{p_2},\ l_{p_2}<l_{p_1}\}$, and the double product is converted to a product over pairs.
* For $\pm1$-valued $\varepsilon$, $\varepsilon_a\ne\varepsilon_b$ holds iff exactly one of them equals $1$.
* Define a bijection from the opposite pairs to $R$. A pair is kept if $\varepsilon_{p_1}=1$ and swapped otherwise. Its inverse keeps $p$ if $l_{p_2}<l_{p_1}$ and swaps otherwise. Injectivity of $l$ is used.
* Under it, the factor attached to $p$ becomes $s_p(x_{p_1}-x_{p_2})$.
* Finally split the product.

### D27. `New.Orbital.torusEval_rootProd_noncompact_comp`

For $l$ injective, $w\in\mathrm{Perm}(n)$ with $\varepsilon\circ w=\varepsilon$, and $x$:
$\mathrm{torusEval}\ (x\circ w)\ (l.\mathrm{rootProd}\ \mathrm{Ne})=\mathrm{torusEval}\ x\ (l.\mathrm{rootProd}\ \mathrm{Ne})$.
Proof: apply D26 to both sides. The sign factors coincide. The product of differences is unchanged, because $w\times w$ permutes the opposite pairs (as $\varepsilon\circ w=\varepsilon$).

### D28. `New.Orbital.alternant_coeff_of_isKDominant`

Hypotheses: $l$ injective, and $\nu,\nu'$ both K-dominant in the sense `IsKDominant ε (-l)`. Put $\delta=l.\mathrm{lowerCount}\ \mathrm{Eq}$. Conclusion:
$$(\mathrm{alternant}\ \varepsilon\ (\nu+\delta)).\mathrm{coeff}(\nu'+\delta)=\begin{cases}1&\nu'=\nu\\0&\text{otherwise.}\end{cases}$$
Proof:

* **Strictness claim.** For K-dominant $\mu$ and $\varepsilon_i=\varepsilon_j$, $l_j<l_i$, we have $(\mu+\delta)_j<(\mu+\delta)_i$.
  * K-dominance gives $\mu_j\le\mu_i$.
  * The set counted by $\delta_j$ is a proper subset of the set counted by $\delta_i$, since it omits $j$.
* By D17 the sum over $w$ collapses to $w=1$, which contributes $1$ exactly when $\nu=\nu'$.
* Any $w\ne1$ with $\varepsilon\circ w=\varepsilon$ and $(\nu+\delta)\circ w=\nu'+\delta$ yields a contradiction.
  * Pick $i$ in the support of $w$ with maximal $l$, and $j$ with $wj=i$. Then $l(wi)<l(i)$ and $l(j)<l(i)$.
  * Apply the strictness claim twice:
    $(\nu'+\delta)_i=(\nu+\delta)_{wi}<(\nu+\delta)_i=(\nu'+\delta)_j<(\nu'+\delta)_i$, which is absurd.

### D29. `New.Orbital.exists_perm_comp_eq_and_apply_le_apply`

For injective $l$ and $\gamma:n\to\mathbb Z$ there is $w\in\mathrm{Perm}(n)$ with $\varepsilon\circ w=\varepsilon$ such that $\gamma(wa)\le\gamma(wb)$ whenever $\varepsilon_a=\varepsilon_b$ and $l_a\le l_b$. Proof:

* Order $n$ by $l$.
* Among the (finitely many) $\varepsilon$-preserving permutations choose $w$ minimising $\gamma\circ w$ lexicographically.
* If the property failed for $a,b$, then $w\cdot\mathrm{swap}(a,b)$ would still preserve $\varepsilon$ and be lexicographically smaller. This contradicts minimality.

### D30. `New.Orbital.isKDominant_sub_lowerCount`

Hypotheses: $l$ injective, $\gamma:n\to\mathbb Z$, and $\varepsilon_a=\varepsilon_b\wedge l_a<l_b\Rightarrow\gamma_a<\gamma_b$. Conclusion: $\gamma-l.\mathrm{lowerCount}\ \mathrm{Eq}$ is K-dominant for $-l$. Proof:

* For $\varepsilon_i=\varepsilon_j$ and $l_j<l_i$, put $\mathrm{below}(a)=\{b:\varepsilon_a=\varepsilon_b,\ l_b<l_a\}$. The goal is $\gamma_j-\#\mathrm{below}(j)\le\gamma_i-\#\mathrm{below}(i)$.
* The map $\gamma$ sends $\mathrm{below}(i)\setminus\mathrm{below}(j)$ injectively into the integer interval $[\gamma_j,\gamma_i)$.
* Hence $\#\mathrm{below}(i)-\#\mathrm{below}(j)\le\gamma_i-\gamma_j$.

### D31. `New.Orbital.exists_sign_isKDominant`

For $l$ injective and $\gamma:n\to\mathbb Z$ there are $s\in\mathbb Z$ and $\nu$, K-dominant for $-l$, such that every $t$ with `IsWeylAntisymm ε t` satisfies $t(\gamma)=s\cdot t(\nu+l.\mathrm{lowerCount}\ \mathrm{Eq})$. Proof by cases:

* If some $i\ne j$ have $\varepsilon_i=\varepsilon_j$ and $\gamma_i=\gamma_j$, take $s=0$ and $\nu=0$.
  * The transposition $(i\,j)$ preserves $\varepsilon$ and $\gamma$.
  * Antisymmetry gives $t\gamma=-t\gamma$, so $t\gamma=0$.
* Otherwise take $w$ from D29.
  * Within each $\varepsilon$-class, $\gamma\circ w$ is strictly increasing in $l$, since monotone and injective on classes.
  * Put $s=\operatorname{sign}(w)$ and $\nu=\gamma\circ w-\delta$, with $\delta=l.\mathrm{lowerCount}\ \mathrm{Eq}$. K-dominance is D30.
  * Antisymmetry gives $t(\gamma\circ w)=\operatorname{sign}(w)\,t(\gamma)$, and $\operatorname{sign}(w)^2=1$.

---

## Section WeylCharacterK

### D32. `New.HCParam.kTypeChar`

A noncomputable definition. For explicit $\nu:\mathrm{HCParam}\ \varepsilon$, it is a continuous map $K\to\mathbb C$:
$$g\mapsto\frac{1}{\nu.\mathrm{kTypeNormSq}}\int_K\mathrm{weightMinors}\ \nu\ (y^{-1}gy)\ d\,\mathrm{haarK}(y).$$
Continuity:

* Use continuity of parametric integrals over a compact space.
* Use continuity of `weightMinors` on invertible matrices.
* Then divide by a constant.

### D33. `New.Orbital.exists_maxCompactU_of_blocks`

Hypotheses: for each $\tau\in\mathbb Z^\times$ a complex square matrix $g_\tau$ indexed by $n_\tau$ with $g_\tau^Hg_\tau=1$. Conclusion: there is $y\in K$ whose matrix is the block-diagonal matrix of the $g_\tau$, reindexed from $\sqcup_\tau n_\tau$ to $n$ by the canonical bijection. Moreover its family of diagonal blocks is $(g_\tau)$.

Proof:

* Let $y$ be that matrix. It is block diagonal for $\varepsilon$, so it lies in `blockDiagAlg ε`.
* $y^Hy=1$ by multiplicativity of block-diagonal matrices.
* $y$ commutes with $\mathrm{diag}(\varepsilon)$, so $y^H\mathrm{diag}(\varepsilon)y=\mathrm{diag}(\varepsilon)$.
* Hence $y$ defines an element of $U(\mathrm{diag}\,\varepsilon)$, and it lies in the maximal compact subgroup by `mem_maxCompactU`.
* The blocks are recovered by simplification.

### D34. `New.Orbital.exists_eq_const_add_partition`

Hypotheses:

* $\nu$ is K-dominant for $-l$;
* for each $\tau$, a bijection $q_\tau:\{0,\dots,\rho_\tau-1\}\to n_\tau$;
* $l(q_\tau a)<l(q_\tau b)\iff a<b$.

Conclusion: there exist $\kappa:\mathbb Z^\times\to\mathbb N\to\mathbb N$ and $e:\mathbb Z^\times\to\mathbb Z$ with
$$\nu\big(q_\tau(\rho_\tau-1-k)\big)=e_\tau+D_\kappa(\tau,k)\qquad(\tau\in\mathbb Z^\times,\ 0\le k<\rho_\tau).$$
Here $D_\kappa=\mathrm{diagramWeight}$ computed for the bounds $\tau\mapsto\rho_\tau$ and the multiplicities $\kappa$. The `DecidableEq` assumption is omitted.

Proof:

* Let $g_\tau(k)=\nu(q_\tau(\rho_\tau-1-k))$, extended by $0$ beyond $\rho_\tau$.
* Put $\kappa_\tau(k)=\max(g_\tau(k-1)-g_\tau(k),0)$ and $e_\tau=g_\tau(0)-D_\kappa(\tau,0)$.
* Induct on $k$. The case $k=0$ is by construction.
* For the step:
  * Consecutive indices lie in the same fibre.
  * The next index has smaller $l$.
  * K-dominance gives $g_\tau(k+1)\le g_\tau(k)$.
  * The recursion `GL.diagramWeight_eq_succ_add` gives $D_\kappa(\tau,k)=D_\kappa(\tau,k+1)+\kappa_\tau(k+1)$.
  * Hence $D_\kappa(\tau,k)=D_\kappa(\tau,k+1)+g_\tau(k)-g_\tau(k+1)$. Linear arithmetic completes the induction.

### D35. `New.Orbital.prod_weightMinors_toSquareBlock`

For $k\in K$ and the variable $\nu$:
$$\prod_{\tau}\mathrm{weightMinors}\ (\nu|_{n_\tau})\ (k_\tau)=\mathrm{weightMinors}\ \nu\ k,$$
where $k_\tau$ is the $\tau$-diagonal block of the matrix of $k$.

Proof, writing $A$ for the matrix of $k$:

* $A$ is block triangular for $\varepsilon$, since it lies in `blockDiagAlg`. So $\det A=\prod_\tau\det k_\tau$, and every block determinant is nonzero.
* For each integer $t$, the principal minor of $A$ on $\{\nu\ge t\}$ is the product over $\tau$ of the corresponding block minors.
  * Write it with `principalMinor_eq_det`.
  * The matrix involved is block triangular, so its determinant factors.
* Let $N=\sum_j|\nu_j|$, so $-N\le\nu_i\le N$. Apply `weightMinors_eq_det_zpow_mul_prod` to each block and to $A$ with these bounds. Distribute products and interchange them.

### D36. `New.Orbital.kTypeChar_diagTorusK_eq_trace_schur`

Hypotheses:

* $\kappa:\mathbb Z^\times\to\mathbb N\to\mathbb N$, $e:\mathbb Z^\times\to\mathbb Z$;
* for each $\tau$ a bijection $p_\tau:n_\tau\to\{0,\dots,\rho_\tau-1\}$;
* $\nu_i=e_\tau+D_\kappa(\tau,p_\tau(i))$ for every $\tau$ and every $i\in n_\tau$;
* a point $x:n\to\mathrm{Circle}$.

Conclusion:
$$\nu.\mathrm{kTypeChar}(\mathrm{diagTorusK}\ x)=\Big(\prod_\tau\prod_{a\in n_\tau}x_a^{e_\tau}\Big)\cdot\mathrm{tr}\ S_\kappa\big((\mathrm{diag}(x_a)_{a\in n_\tau})_\tau\big).$$
Here $S_\kappa$ is `New.schur`.

Proof outline:

* Let $R:K\to\mathrm{Mat}$ be `weylRep κ e` composed with the map sending $k$ to the tuple of its diagonal blocks, via `blockHom` and the inclusion of $K$ into the parabolic subgroup.
* By `weylRep_coeff_eq_prod_weightMinors` and D35, there are vectors $v,w$ with $w\cdot R(k)v=\mathrm{weightMinors}\ \nu\ k$ for all $k$.
  * $v$ is the `weylEval` of the permutation array.
  * $w$ is $v$ multiplied by the Gram matrix.
* $R$ is continuous.
* Apply `exists_intertwining_mean` for the Haar measure, with $R$ on both sides and the rank-one matrix $vw^T$. It yields a matrix $A$ with $A R(y)=R(y)A$, and $\int L(R(g)vw^TR(g)^{-1})=L(A)$ for every linear form $L$.
* Every unitary block tuple comes from an element of $K$ by D33. So $A$ commutes with all $S_\kappa$ of unitary tuples, and by `mem_range_scalar_of_commute_schur` it is a scalar $z$.
* $w\cdot v=1$ (evaluate at $k=1$).
* Pair with the trace form to get $\int\mathrm{weightMinors}\ \nu(g^{-1}kg)\,dg=z\,\mathrm{tr}\,R(k)$.
* Pair instead with $\xi\mapsto w\cdot\xi v$.
  * Use $\mathrm{weightMinors}\ \nu(g^{-1})=\overline{\mathrm{weightMinors}\ \nu(g)}$ on the unitary group.
  * This gives $z=\nu.\mathrm{kTypeNormSq}$.
* So $\nu.\mathrm{kTypeChar}\ k=\mathrm{tr}\,R(k)$.
* For $k=\mathrm{diagTorusK}\ x$ the blocks are the diagonal matrices of the $x_a$. Unfolding `weylRep` gives the determinant factor and the Schur trace.

### D37. `New.Orbital.filter_lt_eq_map_Iio`

With $q,\ l$ as in D34 and $j<\rho_\tau$:
$$\{b\in n:\ \tau=\varepsilon_b\wedge l_b<l(q_\tau j)\}=q_\tau\big(\{i:i<j\}\big)\quad\text{(image under the embedding }q_\tau).$$
The `DecidableEq` assumption is omitted. Proof by extensionality:

* Given $b$ with $\varepsilon_b=\tau$ and $l_b<l(q_\tau j)$, take $i=q_{\varepsilon_b}^{-1}(b)$. Then $i<j$ by the order-compatibility hypothesis.
* Conversely $q_\tau i$ with $i<j$ has sign $\tau$ and smaller $l$.

### D38. `New.Orbital.torusEval_rootProd_eq_prod_vandermonde`

With $q$ as in D34 and $x:n\to\mathrm{Circle}$:
$$\mathrm{torusEval}\ x\ (l.\mathrm{rootProd}\ \mathrm{Eq})=\prod_\tau\det\mathrm{vandermonde}\big((x_a)_{a\in n_\tau}\circ q_\tau\big).$$
Proof:

* Use D15 and split the product over $n$ into the fibres of $\varepsilon$.
* For fixed $\tau$, reindex by $q_\tau$ and convert the inner product via D37, so it runs over $\{i<j\}$.
* Swap the double product and recognise `det_vandermonde`.

### D39. `New.Orbital.exists_kTypeChar_diagTorusK_eq_trace_schur`

Hypotheses: $l$ injective and $\nu$ K-dominant for $-l$. Conclusion: there are $q$, $\kappa$, $e$ such that

1. for all $\tau$ and $a,b<\rho_\tau$: $l(q_\tau a)<l(q_\tau b)\iff a<b$;
2. for all $\tau$ and $j<\rho_\tau$: $\nu(q_\tau j)=e_\tau+D_\kappa(\tau,\rho_\tau-1-j)$;
3. for all $x$: the identity of D36, i.e. $\nu.\mathrm{kTypeChar}(\mathrm{diagTorusK}\ x)=(\prod_\tau\prod_ax_a^{e_\tau})\cdot\mathrm{tr}\ S_\kappa(\mathrm{diag}\ x)$.

Proof:

* Choose order-preserving enumerations $q_\tau$ with `exists_equiv_fin_lt_iff`, using injectivity of $l$.
* Obtain $\kappa,e$ from D34, applied at the reversed index. Reversal is an involution.
* Apply D36 with $p_\tau=q_\tau^{-1}$ followed by the reversal permutation.

### D40. `New.Orbital.exists_kTypeChar_diagTorusK_eq_torusEval`

Same hypotheses as D39. There is $P\in\mathbb C[n\to\mathbb Z]$ with $\nu.\mathrm{kTypeChar}(\mathrm{diagTorusK}\ x)=\mathrm{torusEval}\ x\ P$ for all $x$. Proof:

* Take $\kappa,e$ from D39. Let
  $$P=\sum_{i}\ \prod_\tau\prod_{a\in n_\tau}\mathrm{single}\big((e_\tau+\mathrm{tableauWeight}\ i\ \tau\ a)\,e_a\big)\,1,$$
  with $i$ running over `WeylIndexFamily`.
* The evaluation of $\mathrm{single}(c\,e_a)\,1$ at $x$ is $x_a^c$. So $\mathrm{torusEval}\ x\ P=\sum_i\prod_\tau\prod_ax_a^{e_\tau+\mathrm{tableauWeight}\ i\ \tau\ a}$.
* By `schur_diagonal` and `trace_diagonal`, the Schur trace at a diagonal tuple is $\sum_i\prod_\tau\prod_ax_a^{\mathrm{tableauWeight}\ i\ \tau\ a}$.
* Combine with the factor $\prod x_a^{e_\tau}$ using `zpow_add₀`.

### D41. `New.Orbital.torusEval_rootProd_mul_kTypeChar_eq_alternant`

Hypotheses: $l$ injective, $\nu$ K-dominant for $-l$, $x:n\to\mathrm{Circle}$. With $\delta=l.\mathrm{lowerCount}\ \mathrm{Eq}$:
$$\mathrm{torusEval}\ x\ (l.\mathrm{rootProd}\ \mathrm{Eq})\cdot\nu.\mathrm{kTypeChar}(\mathrm{diagTorusK}\ x)=\mathrm{torusEval}\ x\ (\mathrm{alternant}\ \varepsilon\ (\nu+\delta)).$$
Proof:

* Take $q,\kappa,e$ from D39. Let $Z_{ab}=x_a^{(\nu+\delta)_b}$ if $\varepsilon_a=\varepsilon_b$, else $0$. It is block triangular for $\varepsilon$.
* By D18 and block triangularity, the right side is $\prod_\tau\det(Z_\tau)$, where $Z_\tau$ is the $\tau$-block.
* Rewrite the left side using D38 and D39(3). Apply `New.weyl_character` to $q$. It converts (Schur trace)$\times$(Vandermonde) into a determinant of powers. Combine products.
* Block by block, reindex by $q_\tau$ and pull the common factor $\prod x^{e_\tau}$ out of the columns.
* Use $\delta(q_\tau j)=j$, from D37, and D39(2). The matrix entries then agree.

### D42. `New.Orbital.weyl_character_kTypeChar`

Hypotheses: $l$ injective, $\nu$ K-dominant for $-l$. Conclusion: the conjunction of

* (D40) $\nu.\mathrm{kTypeChar}\circ\mathrm{diagTorusK}$ is of the form $x\mapsto\mathrm{torusEval}\ x\ P$ for some $P$;
* (D41) the identity $\mathrm{torusEval}\ x\ (l.\mathrm{rootProd}\ \mathrm{Eq})\cdot\nu.\mathrm{kTypeChar}(\mathrm{diagTorusK}\ x)=\mathrm{torusEval}\ x\ (\mathrm{alternant}\ \varepsilon\ (\nu+l.\mathrm{lowerCount}\ \mathrm{Eq}))$ for all $x$.

The proof is the pair of D40 and D41.

### D43. `New.Orbital.weyl_denominator`

For $l$ injective: $l.\mathrm{rootProd}\ \mathrm{Eq}=\mathrm{alternant}\ \varepsilon\ (l.\mathrm{lowerCount}\ \mathrm{Eq})$. Proof:

* By D20, compare `torusEval` at every $x$.
* The character of the zero parameter is identically $1$. Every weight-minor factor is $1$, so the integral is the normalising constant `kTypeNormSq`.
* Apply D41 with $\nu=0$, which is trivially K-dominant. Then $0+\delta=\delta$ and the character factor is $1$.

### D44. `New.Orbital.exists_conj_diagTorusK`

For every $k\in K$ there are $y\in K$ and $x:n\to\mathrm{Circle}$ with $y\cdot\mathrm{diagTorusK}\ x\cdot y^{-1}=k$. Proof:

* By `exists_expU_eq_maxCompactU`, write $k=\exp X$ with $X$ in `blockDiagAlg ε` and $X^H\mathrm{diag}(\varepsilon)+\mathrm{diag}(\varepsilon)X=0$.
* Put $H=-iX$. Each $\tau$-block of $H$ is Hermitian, by the relation above restricted to a fibre.
* Apply the spectral theorem in each block. This gives unitary eigenvector matrices $U_\tau$ and real eigenvalues. By D33 the block-diagonal unitary comes from some $y\in K$.
* Let $\theta_i$ be the eigenvalue attached to the index $i$ within its block.
* $X$ is block diagonal, so $H$ is recovered from its blocks. Hence $H=y\,\mathrm{diag}(\theta)\,y^{-1}$ and $X=y\,\mathrm{diag}(i\theta)\,y^{-1}$.
* The matrix exponential commutes with conjugation and acts entrywise on diagonal matrices. So $k=y\,\mathrm{diag}(e^{i\theta})\,y^{-1}$. Take $x_i=\mathrm{Circle.exp}(\theta_i)$.

---

## Section WeylDimension

### D45. `New.HCParam.prod_prod_lowerCount_sub`

For $n$ in `Type` with `Fintype` and `DecidableEq`, and injective $l:\mathrm{HCParam}\ (1:n\to\mathbb Z^\times)$, put $\delta=l.\mathrm{lowerCount}\ \mathrm{Eq}$. Then in $\mathbb C$:
$$\prod_{i\in n}\ \prod_{j:\ l_j<l_i}(\delta_i-\delta_j)=\prod_{i<|n|}i!.$$
Proof:

* Take an order-preserving enumeration $e:\{0,\dots,|n|-1\}\to n$.
* The set $\{b:l_b<l(ea)\}$ is the image of $\{i<a\}$ under $e$. So $\delta(ea)=a$.
* Reindex by $e$. The product becomes $\prod_a\prod_{k<a}(a-k)$.
* Each inner product equals $a!$ (`prod_range_natCast_sub`, `descFactorial_self`).
* Convert the product over `Fin` to a product over `range`.

### D46. `New.weyl_dimension_formula`

For $l:\mathrm{HCParam}\ (1:n\to\mathbb Z^\times)$ and $h\in\mathbb N$ with `l.HasGap h`:
$$\big(l.\mathrm{lowestKType}.\mathrm{kTypeNormSq}\big)^{-1}=\mathrm{weylDimensionPoly}\ l\quad(\text{reals}).$$

Notation:

* $\Lambda=l.\mathrm{lowestKType}$ and $\delta=l.\mathrm{lowerCount}\ \mathrm{Eq}$.
* $x(a,t)_i=\mathrm{Circle.exp}(t)^{a_i}$ for $a:n\to\mathbb Z$ and $t\in\mathbb R$.
* $\chi_\nu(y)=\nu.\mathrm{kTypeChar}(\mathrm{diagTorusK}\ y)$.
* $\Delta(a)=\prod_i\prod_{j:\ l_j<l_i}(a_i-a_j)$.

Proof:

1. By D15, $\mathrm{torusEval}\ y\ (l.\mathrm{rootProd}\ \mathrm{Eq})=\Delta(y)$.
2. $\Delta(x(\Lambda+\delta,t))=\Delta(x(\delta,t))\cdot\chi_\Lambda(x(\delta,t))$.
   * The gap gives injectivity of $l$ and K-dominance of $\Lambda$ (`HasGap.isKDominant_lowestKType`).
   * Use D41, D43 and D18, and transpose the determinant.
3. For every $a$, as $t\to0$ with $t\ne0$: $\big(\prod_it^{\#\{j:l_j<l_i\}}\big)^{-1}\Delta(x(a,t))\to\big(\prod_iI^{\#\{j:l_j<l_i\}}\big)\Delta(a)$.
   * Each slope $t^{-1}(x(a,t)_i-x(a,t)_j)\to I(a_i-a_j)$, by differentiating $t\mapsto e^{c\,tI}$ at $0$.
   * Finite products of limits converge.
4. $t\mapsto\chi_\Lambda(x(\delta,t))$ is continuous, with value $1/\Lambda.\mathrm{kTypeNormSq}$ at $t=0$. Uniqueness of limits, applied to step 3 for $a=\delta$ together with step 2 and step 3 for $a=\Lambda+\delta$, gives $\Delta(\delta)\cdot(\Lambda.\mathrm{kTypeNormSq})^{-1}=\Delta(\Lambda+\delta)$.
5. $2(\Lambda+\delta)_i+1=l_i+|n|$.
   * Use `two_mul_lowestKType`.
   * Use $\#\{l_j<l_i\}+\#\{l_i<l_j\}+1=|n|$ (`card_lt_add_card_gt_add_one`).
6. Unfold `weylDimensionPoly` and pass to $\mathbb C$.
   * By D45, $\Delta(\delta)=\prod i!$.
   * By step 4 it remains to check $(\Lambda+\delta)_i-(\Lambda+\delta)_j=(l_i-l_j)/2$ factor by factor. This follows from step 5.

---

## Section WeylTrace (namespace `New.Variety`)

### D47. `New.Variety.det_zpow_add`

Variables: $a\in\mathbb N$, $r:\mathrm{Fin}\,a\to\mathbb C$ with all $r_i\ne0$, $d\in\mathbb Z$, $k:\mathrm{Fin}\,a\to\mathbb Z$. Conclusion:
$$\det\big(r_i^{\,d+k_j}\big)_{i,j}=\Big(\prod_ir_i\Big)^{d}\cdot\det\big(r_i^{\,k_j}\big)_{i,j}.$$
Proof: split $r_i^{d+k_j}=r_i^dr_i^{k_j}$ and write $\prod_ir_i^d=(\prod r_i)^d$. Then pull the common row factor out of the determinant (`det_mul_column`).

### D48. `New.Variety.trace_weylRep`

Variables:

* $a\in\mathbb N$ and a finite type $\iota$ with `DecidableEq`;
* $\kappa:\iota\to\mathbb N\to\mathbb N$ and $e:\iota\to\mathbb Z$;
* $g_v\in GL_a(\mathbb C)$ for $v\in\iota$;
* injective sequences $x_v:\mathrm{Fin}\,a\hookrightarrow\mathbb C$;
* the hypothesis that each $x_{v,i}$ is a root of the characteristic polynomial of $g_v$.

Conclusion, with all row types equal to $\mathrm{Fin}\,a$ and $D_\kappa$ the diagram weight for the constant bound $a$:
$$\mathrm{tr}\big(\mathrm{weylRep}\ \kappa\ e\ g\big)\cdot\prod_v\det\mathrm{vandermonde}(x_v)=\prod_v\det\Big(x_{v,i}^{\,e_v+\big(D_\kappa(v,\ a-1-j)+j\big)}\Big)_{i,j}.$$
The inner exponent is the natural number $D_\kappa(v,a-1-j)+j$, cast to $\mathbb Z$ and added to $e_v$.

Proof:

* For each $v$, `isConj_diagonal_of_isRoot_charpoly` gives $h_v\in GL_a(\mathbb C)$ with $h_v\,\mathrm{diag}(x_v)=g_vh_v$. This works because the $x_{v,i}$ are distinct roots of the characteristic polynomial.
* Trace is conjugation invariant. Replace $g$ by $h^{-1}gh$, whose $v$-th matrix is $\mathrm{diag}(x_v)$.
* Unfolding `weylRep`: $\mathrm{tr}(\mathrm{weylRep}\ \kappa\ e\ g)=\prod_v(\prod_ix_{v,i})^{e_v}\cdot\mathrm{tr}\,S_\kappa(\mathrm{diag}\ x_v)$.
* Apply `New.weyl_character` with identity enumerations. It gives $\mathrm{tr}\,S_\kappa(\mathrm{diag}\ x)\cdot\prod_v\det\mathrm{vandermonde}(x_v)=\prod_v\det\big(x_{v,i}^{D_\kappa(v,a-1-j)+j}\big)$.
* Combine products. For each $v$ apply D47 with $d=e_v$. Nonvanishing of the $x_{v,i}$ holds because each root of the characteristic polynomial of an invertible matrix lies in its spectrum, hence is nonzero (`spectrum.ne_zero_of_mem_of_unit`, `mem_spectrum_of_isRoot_charpoly`).
* Finally push the natural-number cast through the exponent.
