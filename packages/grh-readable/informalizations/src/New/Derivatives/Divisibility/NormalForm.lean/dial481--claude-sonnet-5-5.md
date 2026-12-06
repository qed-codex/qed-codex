---
module: "src/New/Derivatives/Divisibility/NormalForm.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8984514da39bc176e7d65d9d78e325d58cda0f9ca876ddca40a23362a97b565b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 30, "undecided": 14, "verified": 15, "wrong": 1}
---

# Setting

The module lives in the namespace `New`, with `MvPowerSeries`, `WithPiTopology` and `IsLocalRing` opened.

Ambient variables:
- A natural number $p$ with the instance `Fact p.Prime`. It is implicit everywhere.
- Types $\Phi$ and $c$, both in `Type` (not in an arbitrary universe), each with a `Fintype` instance.
- Later, implicit variables $S:\text{Set }\mathbb N$, $pr:\mathbb N\to\Phi\to\Phi$, $\varpi\in\mathbb C_p$, $l:\mathbb N\to\mathbb N\to\mathcal O$ and $F\in\mathbb C_p[[\Phi\times c]]$.
- Before D20, the instances `DecidableEq Φ` and `DecidableEq c` are added. Declarations from D20 on that mention `partnerPowerSum` take them as instance arguments.

Notation used in this account:
- $\mathcal O$ is `valRingCp p`, the subring of $\mathbb C_p$ of elements of norm $\le 1$.
- $\mathcal O[[V]]$ is `MvPowerSeries V 𝒪`.
- Power series over $\mathcal O$ carry the pi (coefficientwise) topology, and $\mathcal O$ carries its subspace topology.
- $X_x$ are the variables.
- $\operatorname{rescale}(\alpha)$ is the substitution $X_x\mapsto \alpha X_x$, so the coefficient of $d$ is multiplied by $\alpha^{|d|}$. Rescaling by the constant family $\alpha$ is also written `rescale (fun _ ↦ α)`.
- `seriesToCp` is the coefficientwise inclusion $\mathcal O[[V]]\to\mathbb C_p[[V]]$.
- `expSubst g` is $\exp(g)$, the exponential series substituted at $g$.
- `residue` is the residue map $\mathcal O\to$ residue field of $\mathcal O$, a field of characteristic $p$.
- `C` is the constant power series.
- `pderiv y` is the partial derivative with respect to $y$.

In the lemmas of D4 and later, the auxiliary index types $\sigma,\tau$ lie in `Type`.

Definitions are noncomputable, except `HasNormalForm`, which is a plain `def` of a proposition. D20 uses classical decidability inside its body.

---

## D1. `New.coupling`

Definition, with $e$ and $pr$ explicit and $c$ implicit. Given $pr:\mathbb N\to\Phi\to\Phi$ and $e\in\mathbb N$, it is the element of $\mathcal O[[\Phi\times c]]$
$$\text{coupling}(pr,e)=\sum_{x\in\Phi\times c} X_x^{\,p^e}\,X_{(pr(e,x_1),\,x_2)}.$$

## D2. `New.couplingSum`

Definition. The arguments are $S:\text{Set }\mathbb N$, $pr:\mathbb N\to\Phi\to\Phi$ and $l:\mathbb N\to\mathbb N\to\mathcal O$, all explicit. The value lies in $\mathcal O[[\Phi\times c]]$:
$$\text{couplingSum}(S,pr,l)=\sum'_{(e,j)\in S\times\mathbb N} l(e,j)\cdot \text{coupling}(pr,e)^{p^j},$$
an unconditional (topological) sum, with $e$ coerced to $\mathbb N$.

## D3. `New.HasNormalForm`

Definition, a `Prop`. The arguments are $S$, $pr$, $\varpi\in\mathbb C_p$, $l$ and $F\in\mathbb C_p[[\Phi\times c]]$, all explicit. It states that there exists $W\in\mathcal O[[\Phi\times c]]$ with
$$F.\text{rescale}(\varpi)=\text{seriesToCp}(W)\cdot\exp\!\Big(\tfrac{\varpi^{p+1}}{p}\cdot \text{seriesToCp}(\text{couplingSum}(S,pr,l))\Big).$$
Here $\varpi^{p+1}/p\in\mathbb C_p$ acts as a scalar.

## D4. `New.subst_expSubst`

Hypotheses, in order:
- $g\in\mathbb C_p[[\sigma]]$ with constant coefficient $0$.
- $Z:\sigma\to\mathbb C_p[[\tau]]$ with `HasSubst Z`.

Conclusion: $(\exp g)\circ Z=\exp(g\circ Z)$, where $\circ Z$ denotes substitution.

Proof: apply the associativity of substitution, `subst_comp_subst_apply`. Its input is the `HasSubst` fact for the constant-series substitution $g$, obtained from $g(0)=0$ via `PowerSeries.HasSubst.of_constantCoeff_zero`, together with `hZ`.

## D5. `New.subst_coupling`

Hypotheses: $Z:\Phi\times c\to\mathcal O[[\tau]]$ with `HasSubst Z`, and $e\in\mathbb N$.

Conclusion: $\text{coupling}(pr,e)\circ Z=\sum_{x}Z_x^{p^e}\,Z_{(pr(e,x_1),x_2)}$.

Proof: express substitution as the algebra homomorphism `substAlgHom`, unfold `coupling`, and push the homomorphism through sums, products, powers and variables.

## D6. `New.rescale_coupling`

Hypotheses: $\alpha\in\mathcal O$ and $e\in\mathbb N$.

Conclusion: $\text{rescale}(\alpha)\,\text{coupling}(pr,e)=\alpha^{p^e+1}\cdot\text{coupling}(pr,e)$.

Proof: write rescale as substitution of $\alpha X$ and use D5. Then distribute the scalar over the sum and simplify each term: $(\alpha X_x)^{p^e}(\alpha X_{x'})=\alpha^{p^e+1}X_x^{p^e}X_{x'}$.

## D7. `New.le_order_coupling`

Conclusion: for every $e$, $p^e+1\le \operatorname{order}(\text{coupling}(pr,e))$ in $\mathbb N^\infty$.

Proof: use the criterion `le_order`, which says all coefficients in degree $<p^e+1$ vanish. Split into summands; each summand is a product with $X_x^{p^e}$ of order $\ge p^e$ and a variable of order $\ge 1$. Combine the order bounds for products and powers, using that variables have constant coefficient $0$.

## D8. `New.hasSum_couplingSum`

Conclusion: the family $(e,j)\mapsto l(e,j)\cdot\text{coupling}(pr,e)^{p^j}$ on $S\times\mathbb N$ has sum $\text{couplingSum}(S,pr,l)$.

Proof: `summable_smul_pow_pow`, applied with $1<p$, D7, $S$ and $l$, gives summability. Then `Summable.hasSum` gives the claim.

## D9. `New.constantCoeff_couplingSum`

Conclusion: $\text{constantCoeff}(\text{couplingSum}(S,pr,l))=0$.

Proof: map the sum of D8 through the continuous map `constantCoeff`. Uniqueness of sums then reduces the claim to every term having constant coefficient $0$. This holds by simplification, using the definition of `coupling` and $p\ne0$.

## D10. `New.hasSum_subst_couplingSum`

Hypotheses: $\tau$ and $Z:\Phi\times c\to\mathcal O[[\tau]]$ with every $Z_x$ having constant coefficient $0$.

Conclusion: the family $(e,j)\mapsto l(e,j)\cdot(\text{coupling}(pr,e)\circ Z)^{p^j}$ has sum $\text{couplingSum}(S,pr,l)\circ Z$.

Proof: `HasSubst Z` follows from the constant-coefficient hypothesis. Map the sum of D8 through `substAlgHom`, which is continuous by `continuous_subst_of_constantCoeff_eq_zero`. Then rewrite with `subst_smul` and `subst_pow`.

## D11. `New.rescale_couplingSum`

Hypothesis: $\alpha\in\mathcal O$.

Conclusion: $\text{rescale}(\alpha)\,\text{couplingSum}(S,pr,l)=\text{couplingSum}(S,pr,l')$, where $l'(e,j)=\alpha^{(p^e+1)p^j}\,l(e,j)$.

Proof: let $Z=\alpha X$.
- For each term, $l(e,j)(\text{coupling}\circ Z)^{p^j}=l'(e,j)\,\text{coupling}^{p^j}$. This follows from D6, `smul_pow`, and $(\alpha^{p^e+1})^{p^j}=\alpha^{(p^e+1)p^j}$.
- Express rescale as substitution and use D10 for the left side.
- Use D8 for $l'$ on the right side and apply uniqueness of sums.

## D12. `New.norm_coeff_expSubst_smul_le_one`

Hypotheses, in order:
- $a\in\mathbb C_p$ and $\pi\in\mathcal O$ with $\|a\pi\|\le p^{-1/(p-1)}$.
- $G\in\mathcal O[[\tau]]$ with constant coefficient $0$.
- $B\in\mathbb N$ with $\pi\mid\text{coeff}_d G$ for all $d$ with $\deg d\le B$.
- $m$ with $\deg m\le B$.

Conclusion: $\|\text{coeff}_m\exp(a\cdot\text{seriesToCp}(G))\|\le1$.

Proof: apply `norm_coeff_expSubst_le_one` to $g=a\cdot\text{seriesToCp}\,G$. Its constant coefficient is $0$. For each $d$ with $\deg d\le B$, the coefficient has norm $\|a\|\,\|\text{coeff}_dG\|$. Since $\pi\mid\text{coeff}_dG$, `dvd_iff_norm_le` gives $\|\text{coeff}_dG\|\le\|\pi\|$, so the norm is $\le\|a\pi\|\le p^{-1/(p-1)}$.

## D13. `New.HasNormalForm.of_dvd_sub`

Hypotheses, in order:
- $\pi\in\mathcal O$ with $\|\varpi^{p+1}/p\cdot\pi\|\le p^{-1/(p-1)}$.
- $W,\Xi\in\mathcal O[[\Phi\times c]]$ with constant coefficient of $\Xi$ equal to $0$.
- $C(\pi)\mid\Xi-\text{couplingSum}(S,pr,l)$.
- $F.\text{rescale}(\varpi)=\text{seriesToCp}(W)\cdot\exp\big(\tfrac{\varpi^{p+1}}p\,\text{seriesToCp}\,\Xi\big)$.

Conclusion: `HasNormalForm S pr ϖ l F`.

Proof: put $a=\varpi^{p+1}/p$ and $G=\Xi-\text{couplingSum}$.
1. $G$ has constant coefficient $0$, by D9.
2. By `C_dvd_iff_forall_dvd_coeff`, $\pi$ divides every coefficient of $G$. Hence D12 shows every coefficient of $\exp(a\,\text{seriesToCp}\,G)$ has norm $\le1$.
3. So there is $V\in\mathcal O[[\Phi\times c]]$ with $\text{seriesToCp}\,V=\exp(a\,\text{seriesToCp}\,G)$, taking the coefficients themselves as elements of $\mathcal O$.
4. Since $\Xi=G+\text{couplingSum}$, `expSubst_add` gives $\exp(a\,\text{seriesToCp}\,\Xi)=\text{seriesToCp}\,V\cdot\exp(a\,\text{seriesToCp}\,\text{couplingSum})$.
5. The witness $WV$ then works.

## D14. `New.HasNormalForm.exists_subst_eq_mul_expSubst`

Hypotheses: `HasNormalForm S pr ϖ l F`; $\tau$; $Z:\Phi\times c\to\mathcal O[[\tau]]$ with all constant coefficients $0$.

Conclusion: there is $W\in\mathcal O[[\tau]]$ with
$$F\circ(x\mapsto\varpi\cdot\text{seriesToCp}(Z_x))=\text{seriesToCp}(W)\cdot\exp\!\Big(\tfrac{\varpi^{p+1}}p\,\text{seriesToCp}(\text{couplingSum}\circ Z)\Big).$$

Proof: take $W_0$ from the hypothesis.
1. `HasSubst Z` and `HasSubst (seriesToCp ∘ Z)` hold.
2. $F\circ(\varpi\,\text{seriesToCp}\,Z)=(F.\text{rescale}\,\varpi)\circ\text{seriesToCp}\,Z$, by composing substitutions.
3. Apply the hypothesis, then `subst_mul`, D4 (using D9), `subst_smul`, and `map_subst`, which says seriesToCp commutes with substitution.
4. Take $W=W_0\circ Z$.

## D15. `New.HasNormalForm.rescale`

Hypotheses: `HasNormalForm S pr ϖ l F` and $\alpha\in\mathcal O$.

Conclusion: `HasNormalForm S pr ϖ l' (F.rescale α)`, where $l'(e,j)=\alpha^{(p^e+1)p^j}l(e,j)$ and $F.\text{rescale}\,\alpha$ rescales by the constant family $(\alpha:\mathbb C_p)$.

Proof: let $Z=\alpha X$.
1. Rescaling by $\varpi$ after rescaling by $\alpha$ equals $F\circ(\varpi\,\text{seriesToCp}\,Z)$ (`rescale_rescale`, rescale as substitution, commutativity).
2. By D11, $\text{couplingSum}(S,pr,l')=\text{rescale}(\alpha)\,\text{couplingSum}(S,pr,l)=\text{couplingSum}\circ Z$.
3. Apply D14 with this $Z$.

## D16. `New.HasNormalForm.exists_of_norm_eq`

Hypotheses: `HasNormalForm S pr ϖ l F`; $\varpi\ne0$; $\varpi'\in\mathbb C_p$ with $\|\varpi'\|=\|\varpi\|$.

Conclusion: there is $l':\mathbb N\to\mathbb N\to\mathcal O$ with `HasNormalForm S pr ϖ' l' F`.

Proof:
1. $\varpi'\ne0$, and $\alpha=\varpi'/\varpi$ and $\beta=\varpi/\varpi'$ lie in $\mathcal O$ because their norms are $1$.
2. Let $l_1(e,j)=\alpha^{(p^e+1)p^j}l(e,j)$ and take $l'(e,j)=\beta^{p+1}l_1(e,j)$.
3. By D15 there is $W$ with `HasNormalForm S pr ϖ l₁ (F.rescale α)` via $W$.
4. $\text{couplingSum}(S,pr,l')=\beta^{p+1}\cdot\text{couplingSum}(S,pr,l_1)$, using D8 and `HasSum.mul_left`.
5. $\varpi'^{p+1}/p\cdot\beta^{p+1}=\varpi^{p+1}/p$.
6. The constant family $\varpi'$ equals the family $\alpha$ times the family $\varpi$.
7. Combining these with `seriesToCp_smul` and `rescale_rescale`, $F.\text{rescale}\,\varpi'$ has the required form with the same $W$.

## D17. `New.le_order_subst_coupling_pow`

Hypotheses: $\tau$; $Z$ with all constant coefficients $0$; $e,j\in\mathbb N$.

Conclusion: $p^e+1\le\operatorname{order}\big((\text{coupling}(pr,e)\circ Z)^{p^j}\big)$.

Proof: a chain of three inequalities.
1. $p^e+1\le\operatorname{order}(\text{coupling})$ by D7.
2. $\operatorname{order}(\text{coupling})\le\operatorname{order}(\text{coupling}\circ Z)$, by `le_order_subst`, since each $Z_x$ has order $\ge1$.
3. $\operatorname{order}(\text{coupling}\circ Z)\le\operatorname{order}\big((\text{coupling}\circ Z)^{p^j}\big)$, by `le_order_pow` and $1\le p^j$.

## D18. `New.dvd_coeff_subst_couplingSum`

Hypotheses, in order:
- $\pi\in\mathcal O$, $\tau$, and $Z$ with all constant coefficients $0$.
- $B\in\mathbb N$.
- For all $e\in S$ with $e\le\lfloor\log_pB\rfloor$: $C(\pi)\mid\text{coupling}(pr,e)\circ Z$.
- $d$ with $\deg d\le B$.

Conclusion: $\pi\mid\text{coeff}_d(\text{couplingSum}(S,pr,l)\circ Z)$.

Proof: apply `dvd_of_hasSum` to the coefficientwise version of D10 at $d$. It remains to show $\pi$ divides the $d$-coefficient of each term; since $l(e,j)$ is a scalar factor, it suffices to show $\pi\mid\text{coeff}_d\big((\text{coupling}\circ Z)^{p^j}\big)$.
- If $e\le\log_pB$: $C(\pi)$ divides the power, hence, by `C_dvd_iff_forall_dvd_coeff`, every coefficient.
- Otherwise: $B<p^e$, so $\deg d<p^e+1$. By D17 the coefficient is $0$, which $\pi$ divides.

## D19. `New.HasNormalForm.norm_coeff_subst_le_one`

Hypotheses, in order:
- `HasNormalForm S pr ϖ l F`.
- $\pi\in\mathcal O$ with $\|\varpi^{p+1}/p\cdot\pi\|\le p^{-1/(p-1)}$.
- $\tau$, and $Z$ with all constant coefficients $0$.
- $B$, and the hypothesis of D18: for $e\in S$, $e\le\log_pB$ gives $C(\pi)\mid\text{coupling}(pr,e)\circ Z$.
- $m$ with $\deg m\le B$.

Conclusion: $\|\text{coeff}_m\big(F\circ(x\mapsto\varpi\,\text{seriesToCp}(Z_x))\big)\|\le1$.

Proof: let $\Xi=\text{couplingSum}\circ Z$.
1. Its constant coefficient is $0$, by `constantCoeff_subst_eq_zero` and D9.
2. By D12 and D18, coefficients of $\exp(\tfrac{\varpi^{p+1}}p\,\text{seriesToCp}\,\Xi)$ in degrees $\le B$ have norm $\le1$.
3. By D14, the series equals $\text{seriesToCp}(W)\cdot\exp(\dots)$.
4. Expand the coefficient of $m$ as a sum over antidiagonal pairs $(d_1,d_2)$. Each term is $\text{coeff}_{d_1}W\in\mathcal O$ times an exponential coefficient with $\deg d_2\le\deg m\le B$, so it lies in $\mathcal O$. Hence the sum lies in $\mathcal O$, i.e. has norm $\le1$.

## D20. `New.partnerPowerSum`

Definition, with $pr$, $e$ and $y\in\Phi\times c$ explicit, under the decidable-equality assumptions. It is defined using classical decidability for the filter:
$$\text{partnerPowerSum}(pr,e,y)=\sum_{x\in\Phi\times c,\ (pr(e,x_1),x_2)=y}X_x^{\,p^e}\in\mathcal O[[\Phi\times c]].$$

## D21. `New.dvd_pderiv_pow_pow`

Hypotheses: $\sigma$; $G\in\mathcal O[[\sigma]]$; $e\ne0$; $y\in\sigma$.

Conclusion: $C(p)\mid\partial_y(G^{p^e})$.

Proof: by the Leibniz rule for powers, $\partial_y(G^{n})=n\cdot G^{n-1}\partial_yG$ with $n=p^e$. Casting gives the factor $C(p)^e$, which is divisible by $C(p)$ because $e\ne0$.

## D22. `New.dvd_pderiv_coupling_sub`

Hypotheses: $e\ne0$, $y\in\Phi\times c$.

Conclusion: $C(p)\mid\partial_y\text{coupling}(pr,e)-\text{partnerPowerSum}(pr,e,y)$.

Proof: expand both as sums over $x$, turning the filtered sum into an `if`, and take the termwise difference. For each $x$, the Leibniz rule gives $\partial_y(X_x^{p^e}X_{x'})=X_x^{p^e}\partial_yX_{x'}+X_{x'}\partial_y(X_x^{p^e})$, where $x'=(pr(e,x_1),x_2)$. The first part equals $X_x^{p^e}$ if $x'=y$ and $0$ otherwise. Subtracting the matching term of the partner sum leaves $X_{x'}\,\partial_y(X_x^{p^e})$, which $C(p)$ divides by D21.

## D23. `New.coeff_partnerPowerSum_self`

Hypotheses: $e\in\mathbb N$, $x\in\Phi\times c$.

Conclusion: the coefficient of the monomial $x^{p^e}$ in $\text{partnerPowerSum}(pr,e,(pr(e,x_1),x_2))$ equals $1$.

Proof: expand the filtered sum. Each summand $X_{x'}^{p^e}$ contributes $1$ exactly when its monomial $x'^{p^e}$ equals $x^{p^e}$, and `Finsupp.single_left_inj` shows this happens only for $x'=x$, since $p^e\ne0$. The term $x'=x$ is in the filter.

## D24. `New.exists_single_of_coeff_partnerPowerSum_ne_zero`

Hypothesis: the coefficient of $d$ in $\text{partnerPowerSum}(pr,e,y)$ is nonzero.

Conclusion: there is $x$ with $(pr(e,x_1),x_2)=y$ and $d=x^{p^e}$, the monomial with exponent $p^e$ at $x$.

Proof: a sum with nonzero value has a nonzero summand, by `Finset.exists_ne_zero_of_sum_ne_zero`. That summand lies in the filter, which gives the first equation. Its coefficient $\text{coeff}_d(X_x^{p^e})\ne0$ forces $d$ to be that single monomial.

## D25. `New.le_order_partnerPowerSum`

Conclusion: $p^e\le\operatorname{order}(\text{partnerPowerSum}(pr,e,y))$.

Proof: use `le_order`. Suppose some coefficient with $\deg d<p^e$ were nonzero. By D24, $d=x^{p^e}$ has degree $p^e$, a contradiction.

## D26. `New.summable_smul_partnerPowerSum`

Conclusion: for every $y$, the family $e\mapsto l(e,0)\cdot\text{partnerPowerSum}(pr,e,y)$, $e\in S$, is summable in $\mathcal O[[\Phi\times c]]$.

Proof: use `summable_of_finite_order_le`. For each $n$, the set of $e\in S$ with order $\le n$ is contained in the preimage of $\{0,\dots,n\}$ under the injective coercion $S\to\mathbb N$, which is finite. Indeed, D25 and the order bound for scalar multiples give $p^e\le n$, and $e<p^e$ gives $e\le n$.

## D27. `New.dvd_pderiv_couplingSum_sub`

Hypotheses: $0\notin S$, $y\in\Phi\times c$.

Conclusion: $C(p)\mid\partial_y\text{couplingSum}(S,pr,l)-\sum'_{e\in S}l(e,0)\cdot\text{partnerPowerSum}(pr,e,y)$.

Proof:
1. Map the sum of D8 through $\partial_y$, viewed as a linear map. It is continuous by `continuous_pderiv`, so the family $\partial_y(l\cdot\text{coupling}^{p^j})$ has sum $\partial_y\text{couplingSum}$.
2. Show that the family on $S\times\mathbb N$ equal to $l(e,0)\cdot\text{partnerPowerSum}(pr,e,y)$ when $j=0$ and $0$ otherwise has sum the $\tau$-sum over $e\in S$. This uses the injective embedding $e\mapsto(e,0)$, with the family vanishing off its range, together with D26.
3. Apply `C_dvd_of_hasSum` to the difference of these two sums; it suffices to prove that each termwise difference is divisible by $C(p)$.
   - For $j=0$, the difference is $C(l(e,0))\cdot(\partial_y\text{coupling}(pr,e)-\text{partnerPowerSum}(pr,e,y))$. This is divisible by D22, since $e\ne0$ because $e\in S$ and $0\notin S$.
   - For $j+1$, the difference is $C(l)\cdot\partial_y(\text{coupling}^{p^{j+1}})$, divisible by D21.

## D28. `New.residue_coeff_pderiv_couplingSum_eq`

Hypotheses: $0\notin S$, $y\in\Phi\times c$, $d\in\Phi\times c\to_0\mathbb N$.

Conclusion, in the residue field of $\mathcal O$:
$$\operatorname{res}\big(\text{coeff}_d\,\partial_y\text{couplingSum}(S,pr,l)\big)=\operatorname{res}\Big(\sum'_{e\in S}l(e,0)\,\text{coeff}_d\,\text{partnerPowerSum}(pr,e,y)\Big).$$

Proof:
1. The sum of coefficients equals the coefficient of the sum, by D26 and `hasSum_iff_hasSum_coeff`.
2. Take the $d$-coefficient of D27, using `C_dvd_iff_forall_dvd_coeff`. This gives $p\mid(\text{coeff}_d\,\partial_y\text{couplingSum})-\sum'\dots$, so the left side equals the right plus $p\cdot a$ for some $a$.
3. The residue map kills $p$, because the residue field has characteristic $p$. Hence the two residues agree.

## D29. `New.residue_coeff_pderiv_couplingSum`

Hypotheses: $0\notin S$, $e\in S$, $x\in\Phi\times c$.

Conclusion: $\operatorname{res}\big(\text{coeff}_{x^{p^e}}\,\partial_{(pr(e,x_1),x_2)}\text{couplingSum}(S,pr,l)\big)=\operatorname{res}(l(e,0))$. Here $x^{p^e}$ denotes the monomial with exponent $p^e$ at $x$.

Proof: apply D28 with $y=(pr(e,x_1),x_2)$ and $d=x^{p^e}$.
- For $e'\in S$ with $e'\ne e$, the coefficient of $x^{p^e}$ in $\text{partnerPowerSum}(pr,e',y)$ is $0$. Otherwise D24 would give $x^{p^e}=x'^{p^{e'}}$ for some $x'$; comparing degrees gives $p^{e'}=p^e$, hence $e'=e$ by injectivity of $n\mapsto p^n$.
- Therefore the sum collapses to the single term $e$, by `tsum_eq_single`.
- That term is $l(e,0)\cdot1$ by D23.

## D30. `New.exists_eq_single_of_residue_coeff_pderiv_ne_zero`

Hypotheses: $0\notin S$, $y$, $d$, and $\operatorname{res}\big(\text{coeff}_d\,\partial_y\text{couplingSum}(S,pr,l)\big)\ne0$.

Conclusion: there exist $e\in S$ and $x\in\Phi\times c$ with $(pr(e,x_1),x_2)=y$ and $d=x^{p^e}$.

Proof: by contradiction. If no such $e,x$ existed, then by D24 every coefficient $\text{coeff}_d\,\text{partnerPowerSum}(pr,e,y)$, for $e\in S$, would be $0$. By D28 the residue would then be that of a zero sum, i.e. $0$, contradicting the hypothesis.
