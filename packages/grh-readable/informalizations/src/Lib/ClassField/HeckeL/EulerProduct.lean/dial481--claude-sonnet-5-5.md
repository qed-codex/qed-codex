---
module: "src/Lib/ClassField/HeckeL/EulerProduct.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3e2bb3bbba8f4c02d00551061ed6a05ff9c53e19a0156910da90d864e87cde4a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 24, "undecided": 18, "verified": 3, "wrong": 3}
---

# Setting

- The whole module sits inside a noncomputable section and the namespace `New`. The namespaces `NumberField`, `IsDedekindDomain.HeightOneSpectrum`, `Filter`, `Topology`, `Complex`, `Finset`, `Ideal`, `Module`, `ContinuousAt` and `Set` are open. `Real` is opened just before D18.
- Ambient variables: a field $K$ that is a number field. Its universe is arbitrary, since `Type*` is used and nothing is forced into `Type`. Also:
  - a character $\psi:(\mathbb A_f K)^\times\to\mathbb C^\times$ of the finite ideles;
  - a function $n$ from the infinite places of $K$ to $\mathbb Z$;
  - functions $a,b:\mathrm{FinPlace}\,K\to\mathbb C$;
  - an implicit real number $s$.
- After D5 (and before D6), $a$ and $b$ become implicit, and implicit complex numbers $l,l'$ are introduced. Hence $a$ is an explicit argument of D4 and D5, and $\psi$ is explicit in D1–D3.
- For a finite place $v$ (a nonzero prime ideal of $\mathcal O_K$), $q_v=\mathrm{absNorm}(v)$. It is a natural number with $q_v>1$, cast to $\mathbb R$ or $\mathbb C$ when needed. Complex powers $q_v^{-s}$ use the principal branch, and $\operatorname{Log}$ is the principal logarithm.
- "Near $1^+$" means the filter $\mathcal N_{>}(1)$ of real numbers tending to $1$ from the right. For a function $x$, "bounded near $1^+$" means $x=O(1)$ along this filter.
- Types in D20 and D24: `ι` and `L` are in an arbitrary universe, not `Type`.

---

## D1. `New.IsHeckeOfType`

A proposition. Parameters: $\psi$ (explicit), $n$ (explicit), and an instance of `PlaceEmbedding K`, which supplies the chosen embeddings $\Phi_w:K\to\mathbb C$.

It asserts two things.
1. $\ker\psi$ is an open subgroup of $(\mathbb A_fK)^\times$.
2. For every $x\in K^\times$,
$$\psi(\iota(x))\cdot\prod_{w}\Big(\frac{\Phi_w(x)}{|\Phi_w(x)|}\Big)^{n(w)}=1,$$
where $\iota$ is the diagonal embedding of $K^\times$ into the finite ideles (`principalIdele`), the product runs over all infinite places, and $\psi(\cdot)$ is viewed in $\mathbb C$.

## D2. `New.CharUnramifiedAt`

A proposition with explicit parameters $\psi$ and a finite place $v$. It says: for each unit $u$ of the completion $K_v$ whose valuation is $1$, one has $\psi(\mathrm{locIdele}_v(u))=1$.

## D3. `New.heckeCoeff`

Parameters: $\psi$ and a set $S$ of finite places, both explicit. It is a function $\mathrm{FinPlace}\,K\to\mathbb C$. It is the indicator function of the complement of $S$ applied to $v\mapsto\psi(\mathrm{locIdele}_v(\mathrm{uniformizer}_v))\in\mathbb C$. So it takes that value for $v\notin S$ and $0$ for $v\in S$.

## D4. `New.eulerProd`

Parameter: explicit $a$. It is a function $\mathbb R\to\mathbb C$. It is the extension (via `extendFrom`) from $(1,\infty)$ of
$$f(s)=\exp\Big(-\sum_v{}^{\!'}\operatorname{Log}\big(1-a(v)\,q_v^{-s}\big)\Big),$$
where the sum is an unconditional `tsum` over all finite places. It is $0$ if not summable. `extendFrom` takes the limit at points of the closure where the limit exists.

## D5. `New.HasPrimeDensity`

A proposition with explicit $a:\mathrm{FinPlace}\,K\to\mathbb C$ and $l\in\mathbb C$. It says that there is $x:\mathbb R\to\mathbb C$ such that:
1. $x$ is bounded near $1^+$;
2. for all $s$ sufficiently close to $1$ from the right, the family
$$v\mapsto \mathbf 1[q_v\text{ prime}]\;a(v)\,q_v^{-s}$$
has a `HasSum` equal to $x(s)-l\log(s-1)$.

## D6. `New.ncard_primesOver_le_finrank`

**Statement.** For a maximal ideal $p$ of $\mathbb Z$, the set of primes of $\mathcal O_K$ lying over $p$ has `ncard` at most $[K:\mathbb Q]$.

**Proof.** Write $[K:\mathbb Q]$ as the $\mathbb Z$-rank of $\mathcal O_K$. By `sum_ramification_inertia_eq_finrank`, this rank is $\sum_{P\mid p}e(P|p)f(P|p)$. The cardinality of the set is the sum of $1$ over the same index set. Compare termwise: each $e\cdot f$ is positive, by `ramificationIdx_pos` and `inertiaDeg_pos`, hence at least $1$.

## D7. `New.sum_inv_minFac_sq_le_finrank`

**Statement.** For every finite set $u$ of finite places,
$$\sum_{v\in u}\frac1{(\operatorname{minFac}q_v)^2}\le[K:\mathbb Q]\quad(\text{in }\mathbb R).$$

**Proof.**
1. For each $v$, $\operatorname{minFac}(q_v)$ equals the absolute norm of the contraction $v\cap\mathbb Z$. This uses `absNorm_pow_inertiaDeg` and the fact that the norm of a prime of $\mathbb Z$ is a prime power with the stated minimal prime factor.
2. For each $v$, the number of $w\in u$ with $\operatorname{minFac}q_w=\operatorname{minFac}q_v$ is at most $[K:\mathbb Q]$. Such $w$ inject, via `asIdeal`, into the primes over $v\cap\mathbb Z$, and D6 bounds that set. Membership is checked via the criterion for an integer to lie in an ideal.
3. Let $N=\max_{v\in u}(\operatorname{minFac}q_v+1)$. The image of $u$ under $v\mapsto\operatorname{minFac}q_v$ lies in the open integer interval $(1,N)$.
4. Regroup the sum by the value $p=\operatorname{minFac}q_v$ (`sum_comp`). Bound each fibre count by $[K:\mathbb Q]$. The sum is then at most $[K:\mathbb Q]\sum_{p\in(1,N)}p^{-2}$. By `sum_Ioo_inv_sq_le` this is at most $[K:\mathbb Q]\cdot\frac{2}{1+1}=[K:\mathbb Q]$.

## D8. `New.summable_absNorm_rpow`

**Statement.** For real $s>1$, the function $I\mapsto \mathrm{absNorm}(I)^{-s}$ on the ideals of $\mathcal O_K$ is summable over $\mathbb R$.

**Proof.**
1. The limit of $(t-1)\zeta_K(t)$ as $t\to1^+$ is nonzero (`tendsto_sub_one_mul_dedekindZeta_nhdsGT` and `dedekindZeta_residue_ne_zero`). So some $t\in(1,s]$ has $(t-1)\zeta_K(t)\ne0$.
2. The L-series with coefficients $n\mapsto\#\{I:\mathrm{absNorm}\,I=n\}$ is summable at $t$. Otherwise it would vanish (`eq_zero_of_not_LSeriesSummable`), forcing $\zeta_K(t)=0$. By `LSeriesSummable.of_re_le_re`, it is then summable at $s$.
3. Partition the ideals by their absolute norm (`summable_partition`). Each fibre is finite (`finite_setOfPred_absNorm_eq`), hence summable.
4. The fibre sum is (number of ideals of norm $n$)$\cdot n^{-s}$. This is the norm of the $n$-th L-series term, so these sums are summable. For $n=0$ the value is $0$ because $s>0$.

## D9. `New.norm_log_one_add_neg_mul_cpow_sub_ite_le_of_norm_le_one`

**Statement.** Assume $|a(v)|\le1$ for all $v$ and $1\le s$. Then for every finite place $v$, writing $z_v=-a(v)q_v^{-s}$,
$$\Big|\operatorname{Log}(1+z_v)-\varepsilon_v\Big|\le\frac{2}{(\operatorname{minFac}q_v)^2},$$
where $\varepsilon_v=z_v$ if $q_v$ is prime and $\varepsilon_v=0$ otherwise.

**Proof.**
- Two private helper lemmas give $|z_v|\le q_v^{-t}$ for $t\le s$. They use $|a(v)|\le1$, the bound for the norm of a complex power, and $q_v\ge1$. In particular $|z_v|\le 1/q_v\le1/2$.
- From `norm_log_one_add_half_le_self`, $|\operatorname{Log}(1+z)|\le 2|z|$.
- If $q_v$ is prime, `norm_log_one_add_sub_self_le` gives $|\operatorname{Log}(1+z)-z|\le\frac{(1/q_v)^2(1-1/2)^{-1}}{2}=q_v^{-2}$. Since $\operatorname{minFac}q_v=q_v$, this is at most $2/(\operatorname{minFac}q_v)^2$.
- If $q_v$ is not prime, the quantity is $|\operatorname{Log}(1+z)|\le2/q_v$. As $(\operatorname{minFac}q_v)^2\le q_v$ (`Nat.minFac_sq_le_self`), this is at most $2/(\operatorname{minFac}q_v)^2$.

## D10. `New.one_add_neg_mul_cpow_mem_slitPlane_of_norm_le_one`

**Statement.** If $|a(v)|\le1$ for all $v$ and $1\le s$, then for each $v$ the number $1-a(v)q_v^{-s}$ lies in the slit plane.

**Proof.** The helper bound gives $|a(v)q_v^{-s}|\le1/q_v<1$. Apply `mem_slitPlane_of_norm_lt_one`.

## D11. `New.norm_log_one_add_neg_mul_cpow_le_of_norm_le_one`

**Statement.** If $|a(v)|\le1$ for all $v$, and $\sigma$ is real with $1\le\sigma\le s$, then for every $v$,
$$|\operatorname{Log}(1-a(v)q_v^{-s})|\le 2\,q_v^{-\sigma}.$$

**Proof.** With $z=-a(v)q_v^{-s}$, one has $|z|\le1/q_v\le1/2$. So $|\operatorname{Log}(1+z)|\le2|z|$. The helper lemma with $t=\sigma$ gives $|z|\le q_v^{-\sigma}$.

## D12. `New.eulerProd_eq_exp` (a local simp lemma)

**Statement.** Assume $|a(v)|\le1$ for all $v$ and $s>1$. Put $\ell_t(v)=\operatorname{Log}(1-a(v)q_v^{-t})$. Then three statements hold:
1. $\mathrm{eulerProd}\,a\,s=\exp\big(-\sum'_v\ell_s(v)\big)$;
2. $v\mapsto\ell_s(v)$ is summable;
3. $t\mapsto-\sum'_v\ell_t(v)$ is continuous at $s$.

**Proof.**
- Choose $\sigma$ with $1<\sigma<s$.
- The family $v\mapsto2q_v^{-\sigma}$ is summable. This follows from D8 composed with the injective map $v\mapsto v.\mathrm{asIdeal}$, then multiplied by $2$.
- For $t\ge\sigma$, $|\ell_t(v)|\le2q_v^{-\sigma}$ by D11.
- Each $t\mapsto\ell_t(v)$ is continuous at $s$, because $\operatorname{Log}$ is continuous on the slit plane, to which the argument belongs by D10.
- Dominated convergence for series (`tendsto_tsum_of_dominated_convergence`) gives part 3.
- Part 2 comes from the bound at $t=s$.
- Part 1 comes from `extendFrom_eq`, since $s$ lies in the closure of $(1,\infty)$ and the exponential of the sum is continuous at $s$.

## D13. `New.eulerProd_eq_exp_neg_tsum_log_of_norm_le_one`

**Statement.** If $|a(v)|\le1$ for all $v$ and $s>1$, then $\mathrm{eulerProd}\,a\,s=\exp\big(-\sum'_v\operatorname{Log}(1-a(v)q_v^{-s})\big)$.

**Proof.** It is the first component of D12.

## D14. `New.summable_log_one_add_neg_mul_cpow_of_norm_le_one`

**Statement.** If $|a(v)|\le1$ for all $v$ and $s>1$, then $v\mapsto\operatorname{Log}(1-a(v)q_v^{-s})$ is summable.

**Proof.** It is the second component of D12.

## D15. `New.hasProd_eulerProd`

**Statement.** If $|a(v)|\le1$ for all $v$ and $s>1$, then the family $v\mapsto(1-a(v)q_v^{-s})^{-1}$ has an (unconditional) product `HasProd` equal to $\mathrm{eulerProd}\,a\,s$.

**Proof.**
- D14 gives a `HasSum` of the logarithms.
- By D13 and $\exp(-z)=(\exp z)^{-1}$, the target is the inverse of $\exp$ of that sum.
- By D10, each factor $1-a(v)q_v^{-s}$ is in the slit plane, hence nonzero. `hasProd_of_hasSum_log` gives a `HasProd` of those factors with value $\exp(\sum\log)$.
- Taking inverses (`HasProd.inv₀`, using $\exp\ne0$) gives the claim.

## D16. `New.eulerProd_erase`

**Statement.** Assume $|a(v)|\le1$ for all $v$, and let $Q$ be a finite set of finite places. Define, for complex $s$,
$$P(s)=\prod_{w\in Q}\big(1-a(w)q_w^{-s}\big).$$
Then:
1. $s\mapsto P(s)$, restricted to real $s$, is real-analytic at $1$;
2. $P(1)\ne0$;
3. for every real $s>1$, $\mathrm{eulerProd}(\mathbf 1_{Q^c}\,a)(s)=\mathrm{eulerProd}\,a\,(s)\cdot P(s)$. Here $\mathbf 1_{Q^c}a$ is $a$ with its values on $Q$ replaced by $0$.

**Proof.**
- For $t\ge1$, each factor $1-a(w)q_w^{-t}$ is nonzero, by D10 and `slitPlane_ne_zero`. Taking $t=1$ gives $P(1)\ne0$.
- $P$ is complex-analytic at $1$, being a finite product of analytic functions. Restrict scalars and compose with the real-to-complex inclusion to get part 1.
- For part 3, let $g(v)=(1-\mathbf 1_{Q^c}a(v)\,q_v^{-s})^{-1}$. Applying D15 to the modified coefficients, which still have norm at most 1, gives `HasProd` of $g$ with value $\mathrm{eulerProd}(\mathbf 1_{Q^c}a)(s)$.
- Applying D15 to $a$ and then `congr_cofinite₀` shows that $g$ also has the product
$$\mathrm{eulerProd}\,a\,(s)\cdot\frac{\prod_{Q}g(w)}{\prod_{Q}(1-a(w)q_w^{-s})^{-1}}.$$
 The families agree off $Q$, and the factors are nonzero.
- Uniqueness of the product identifies the two values. On $Q$, $g=1$. Inverting the product over $Q$ (`prod_inv_distrib`) gives $\mathrm{eulerProd}\,a\,(s)\cdot P(s)$.

## D17. `New.hasPrimeDensity_of_tendsto`

**Statement.** Assume $|a(v)|\le1$ for all $v$, and let $l,c\in\mathbb C$ with $c\ne0$. Suppose that
$$(s-1)^{l}\cdot\mathrm{eulerProd}\,a\,(s)\longrightarrow c\quad(s\to1^+),$$
where $(s-1)^l$ is the complex power. Then `HasPrimeDensity` $a\,l$ holds.

**Proof.**
- Put $L_s(v)=\operatorname{Log}(1-a(v)q_v^{-s})$ and $\Lambda(s)=\operatorname{Log}(s-1)\,l-\sum'_vL_s(v)$. For $s>1$, D13 and the definition of the complex power give $(s-1)^l\,\mathrm{eulerProd}\,a\,(s)=\exp\Lambda(s)$.
- Hence $\exp\Lambda(s)/c\to1$, and $1$ lies in the open slit plane. So there is $s_1>1$ with $\exp\Lambda(s)/c$ in the slit plane for all $s\in(1,s_1]$.
- $\Lambda$ is continuous on $(1,s_1]$, using the continuity clause of D12.
- The function $\Lambda(s)-\operatorname{Log}(\exp\Lambda(s)/c)$ is continuous on $(1,s_1]$ and has exponential equal to $c$ throughout. By the covering-map property of $\exp$ (`isCoveringMap_exp.constOn_of_comp`) on the connected interval, it is a constant $C$.
- The function $C+\operatorname{Log}(\exp\Lambda(s)/c)$ is bounded near $1^+$, since $\operatorname{Log}(\exp\Lambda(s)/c)\to\operatorname{Log}1$.
- Set $E_s(v)=L_s(v)-\varepsilon_v(s)$, where $\varepsilon_v(s)=-a(v)q_v^{-s}$ if $q_v$ is prime and $0$ otherwise. By D9, $|E_s(v)|\le2/(\operatorname{minFac}q_v)^2$. This bound is summable over $v$, because all its finite partial sums are at most $2[K:\mathbb Q]$ (D7, via `summable_of_sum_le`). So $\sum'_vE_s(v)$ is bounded for $s>1$.
- Take the witness $x(s)=\sum'_vE_s(v)+C+\operatorname{Log}(\exp\Lambda(s)/c)$. It is bounded near $1^+$.
- For $s\in(1,s_1]$, one has $x(s)-l\log(s-1)=\sum'E_s-\sum'L_s$. The terms $\mathbf 1[q_v\text{ prime}]a(v)q_v^{-s}$ equal $E_s(v)-L_s(v)$. Both $E_s$ and $L_s$ are summable (D9 and D14), so the family has sum $x(s)-l\log(s-1)$.

## D18. `New.eulerProd_ne_zero_and_abs_log_norm_le`

**Statement.** Assume $|a(v)|\le1$ for all $v$, and let $\sigma$ be real with $2\le\sigma\le s$. Then $\mathrm{eulerProd}\,a\,(s)\ne0$ and
$$\big|\log|\mathrm{eulerProd}\,a\,(s)|\big|\le2\,[K:\mathbb Q]\,2^{\,2-\sigma}.$$

**Proof.**
- Since $s\ge2>1$, D13 and D14 apply.
- Termwise: by D11,
$$|\operatorname{Log}(1-a(v)q_v^{-s})|\le2q_v^{-\sigma}=2q_v^{2-\sigma}q_v^{-2}\le2\cdot2^{2-\sigma}(\operatorname{minFac}q_v)^{-2}.$$
 This uses $q_v\ge2$, the fact that $x\mapsto x^{2-\sigma}$ is nonincreasing because $2-\sigma\le0$, and $\operatorname{minFac}q_v\le q_v$.
- Every finite partial sum of the logarithms has norm at most $2\cdot2^{2-\sigma}[K:\mathbb Q]$, by D7. Passing to the limit, the whole sum $z$ satisfies $|z|\le2[K:\mathbb Q]2^{2-\sigma}$.
- By D13, $\mathrm{eulerProd}\,a\,(s)=\exp(-z)\ne0$, and $|\log|\exp(-z)||=|\mathrm{Re}\,z|\le|z|$.

## D19. `New.hasSum_eulerProd`

**Statement.** Let $\chi$ be a monoid homomorphism from the ideals of $\mathcal O_K$ (under multiplication) to $\mathbb C$ with $|\chi(I)|\le1$ for all $I$, and let $s>1$. Then
$$\sum_I\chi(I)\,\mathrm{absNorm}(I)^{-s}=\mathrm{eulerProd}\big(v\mapsto\chi(v)\big)(s),$$
as a `HasSum` over all ideals. The proof is classical.

**Proof.**
- Put $t(I)=\chi(I)\,\mathrm{absNorm}(I)^{-s}$. Then $|t(I)|\le\mathrm{absNorm}(I)^{-s}$, so $t$ is summable by D8.
- For a finite set $T$ of places, let $\mathrm{sieved}_T(I)=t(I)$ if no $v\in T$ divides $I$, and $0$ otherwise.
- **Claim:** $\mathrm{sieved}_T$ has sum $\big(\sum'_It(I)\big)\prod_{v\in T}(1-t(v))$. Proof by induction on $T$.
  - The empty case is the summability of $t$.
  - Step: adding $v$, let $\mathrm{removed}(I)=\mathrm{sieved}_T(I)-\mathrm{sieved}_{T\cup\{v\}}(I)$. It vanishes off the multiples $vJ$. On them it equals $t(v)\,\mathrm{sieved}_T(J)$, by multiplicativity of $\chi$ and of the norm and since the other primes in $T$ divide $vJ$ iff they divide $J$.
  - Reindex along the injective map $J\mapsto vJ$ to get the sum of $\mathrm{removed}$. Subtract to finish.
- **Limit.** For each $I$, $\mathrm{sieved}_T(I)$ tends along finite sets $T$ to $1$ if $I=\top$ and to $0$ otherwise. For the second case, a proper ideal lies in some prime $v$, and once $v\in T$ the sieved value is $0$.
- Since $|\mathrm{sieved}_T(I)|\le|t(I)|$, dominated convergence gives $\big(\sum't\big)\prod_{v\in T}(1-t(v))\to1$.
- By D15 (taking inverses, using $\mathrm{eulerProd}\ne0$ from D13), $\prod_v(1-t(v))$ has product $\mathrm{eulerProd}^{-1}$. Uniqueness of limits gives $\big(\sum't\big)\cdot\mathrm{eulerProd}^{-1}=1$, so $\sum't=\mathrm{eulerProd}$. Since $t$ is summable, this is a `HasSum`.

## D20. `New.HasPrimeDensity.sum`

**Statement.** Let `ι` be a finite type (any universe) with a family $a_i:\mathrm{FinPlace}\,K\to\mathbb C$ and numbers $l_i$ (implicit), and explicit weights $w:\iota\to\mathbb C$. If `HasPrimeDensity` $(a_i)\,(l_i)$ holds for every $i$, then
$$\text{HasPrimeDensity}\Big(v\mapsto\sum_iw_ia_i(v)\Big)\Big(\sum_iw_il_i\Big).$$

**Proof.**
- For each $i$ choose the witness $x_i$.
- Take the witness $s\mapsto\sum_iw_ix_i(s)$. It is bounded as a finite combination of bounded functions.
- Eventually near $1^+$ all the `HasSum` statements hold simultaneously (`eventually_all`).
- For such $s$, multiply the $i$-th `HasSum` by $w_i$ and add (`hasSum_sum`). Termwise, $\mathbf 1[q_v\text{ prime}]\big(\sum_iw_ia_i(v)\big)q_v^{-s}=\sum_iw_i\big(\mathbf 1[q_v\text{ prime}]a_i(v)q_v^{-s}\big)$.
- The total value $\sum_iw_i(x_i(s)-l_i\log(s-1))$ equals $\sum_iw_ix_i(s)-\big(\sum_iw_il_i\big)\log(s-1)$.

## D21. `New.HasPrimeDensity.re_le_re`

**Statement.** If `HasPrimeDensity` $a\,l$ and `HasPrimeDensity` $b\,l'$ hold, and for all but finitely many $v$ (cofinite filter) we have "$q_v$ prime implies $\mathrm{Re}\,a(v)\le\mathrm{Re}\,b(v)$", then $\mathrm{Re}\,l\le\mathrm{Re}\,l'$.

**Proof.** By contradiction, assume $\mathrm{Re}\,l'<\mathrm{Re}\,l$.
- Take witnesses $x$ for $a$ and $y$ for $b$. Let $S$ be the finite set of places where the hypothesis fails. Put $d_s(v)=\mathbf 1[q_v\text{ prime}]\big(b(v)-a(v)\big)q_v^{-s}$.
- For $v\notin S$, $\mathrm{Re}\,d_s(v)\ge0$, because $q_v^{-s}$ is real and positive and the difference of real parts of the coefficients is nonnegative.
- For $s$ near $1^+$, subtract the two `HasSum` statements, take real parts, and use `sum_le_hasSum` for the sum over $S$ against nonnegative terms off $S$. Together with $\mathrm{Re}\le|\cdot|$ this gives
$$\sum_{v\in S}\mathrm{Re}\,d_s(v)+(\mathrm{Re}\,l'-\mathrm{Re}\,l)\log(s-1)\le|y(s)-x(s)|.$$
- The finite sum is continuous at $1$, and $\log(s-1)\to-\infty$. Since $\mathrm{Re}\,l'-\mathrm{Re}\,l<0$, the left side tends to $+\infty$.
- The right side is bounded near $1^+$ because $x$ and $y$ are. Contradiction.

## D22. `New.hasPrimeDensity_const`

**Statement.** For every $c\in\mathbb C$, `HasPrimeDensity` (constantly $c$) $c$ holds.

**Proof.**
- **Zeta as Euler product.** For real $s>1$, $\zeta_K(s)=\mathrm{eulerProd}(\text{constantly }1)(s)$. Apply D19 with $\chi$ trivial, and regroup the sum by absolute norm (`tsum_fiberwise`). Each fibre contributes (number of ideals of norm $n$)$\cdot n^{-s}$, which is the L-series term. The case $n=0$ is handled separately because $0^{-s}=0$.
- **Case $c=1$.** Apply D17 with $l=1$ and limit equal to the residue of $\zeta_K$ at $1$, which is nonzero. The hypothesis is `tendsto_sub_one_mul_dedekindZeta_nhdsGT`, rewritten via $x^1=x$ and the Euler product identity.
- **General $c$.** Apply D20 with the one-element index type and weight $c$.

## D23. `New.frequently_prime_q`

**Statement.** Infinitely many finite places $w$ have $q_w$ prime (the property holds frequently in the cofinite filter).

**Proof.** Suppose not. Then for all but finitely many $w$, $q_w$ is not prime. Apply D21 to `hasPrimeDensity_const` with $c=1$ and with $c=0$. The comparison hypothesis holds because its premise is eventually false. The conclusion is $\mathrm{Re}\,1\le\mathrm{Re}\,0$, which is false.

## D24. `New.hasPrimeDensity_card_degree_one`

**Statement.** Let $L$ be a number field (any universe) with a $K$-algebra structure, and let $c\in\mathbb C$. Then `HasPrimeDensity` holds for the coefficient function
$$v\mapsto c\cdot\#\{w\in\mathrm{FinPlace}\,L:\ w\text{ lies below... i.e. }w.\mathrm{below}\,K=v,\ q_w=q_v\}$$
with value $c$. The cardinality is `ncard`, cast to $\mathbb C$.

**Proof.**
- Take the witness $x$ and the eventual `HasSum` statement from D22 applied to $L$ and the constant $c$. The same $x$ serves here.
- For $s$ in the good range, group the sum over $\mathrm{FinPlace}\,L$ by the place of $K$ below (`tsum_fiberwise`). It remains to show that the fibre over $v$ equals the $v$-th term of the target family.
- **Fibre identity.** Let $S_v=\{w:w.\mathrm{below}\,K=v,\ q_w=q_v\}$. The fibre over $v$ of $\mathbf 1[q_w\text{ prime}]\,c\,q_w^{-s}$ has total $\mathbf 1[q_v\text{ prime}]\,c\,\#S_v\,q_v^{-s}$.
  - If $w$ lies over $v$ and $q_w$ is prime, then $w\in S_v$. By `absNorm_pow_inertiaDeg`, $q_v^{f}=q_w$ with $f$ the inertia degree, and `Nat.Prime.pow_eq_iff` forces $f=1$, i.e. $q_w=q_v$.
  - On $S_v$, each term equals $\mathbf 1[q_v\text{ prime}]\,c\,q_v^{-s}$, so the sum over $S_v$ is $\#S_v$ times this.
  - The support of the fibre family is contained in $S_v$, so terms outside $S_v$ are zero. Pass from the fibre to $S_v$ by `Function.Injective.tsum_eq`.
- Hence the family over $\mathrm{FinPlace}\,K$ has the same sum, namely $x(s)-c\log(s-1)$.
