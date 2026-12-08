---
module: "src/Lib/DiscreteSeries/Bruhat/FourierKernels.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d8ee9cba99e77a83eaa33ea82585141448d121a46f36e33ba733186eace99a53", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 23, "undecided": 14, "verified": 7, "wrong": 2}
---

# Account of the module `New.Floors` (Fourier square-norm estimates for solved measures)

## Setting

Everything lies in the namespace `New.Floors`. The ambient notation is as follows.
- $\|\cdot\|_e$ is the extended-real norm, with values in $[0,\infty]$.
- $\mu\otimes_m\kappa$ is the composition–product of a measure with a kernel, so that $\int^- F\,d(\mu\otimes_m\kappa)=\int^-\!\int^- F(w,z)\,d\kappa_w(z)\,d\mu(w)$.
- $\oplus$ between two functions on summand types means the "either-or" function (`Sum.elim`).
- $a\cdot b=\sum_i a_ib_i$ is the dot product, and $Jy$ is the matrix–vector product.
- $\bar v$ is the coordinatewise star of a vector $v$.
- For a set $R\subseteq A$ and a finite index type $\kappa$, write $\mathrm{Box}_\kappa(R)=\{x:\kappa\to A\mid x_i\in R\ \forall i\}$. This is `coordinateBox`.

Nothing is `noncomputable`.

**Section "Fibres" (D2–D5).**
- `W`, `Z` are arbitrary measurable spaces (any universe), with $\nu$ a measure on $W$ and $\zeta$ a kernel from $W$ to $Z$.
- Assumptions: $\nu$ is s-finite and $\zeta$ is an s-finite kernel.
- Also in scope are $V\subseteq Z$ and $M\in[0,\infty]$. Each lemma uses only the ones it mentions.

**Namespace `Place` (D6–D23).** The variables are as follows.
- $A$ lies in `Type` (not a higher universe). It is a commutative ring with a star-ring structure, a topological space, and a measure space. There is a place structure $P$ on $A$.
- $\kappa, n$ are in `Type`, finite.
- $J$ is a $\kappa\times\kappa$ matrix over $A$, and $\xi\in A$.
- $\rho',\rho$ are measures on $\kappa\to A$, $S',S\subseteq(\kappa\to A)$, and $C\in[0,\infty]$.
- Later variables: $\iota,B,B'$ are in `Type`, with $\iota$ and $B'$ finite. Further, $\mathrm{blk}:B\to\kappa$, $\mathrm{blk}':B'\to\kappa$, $\mathrm{inner}:\iota\to\kappa$, $R,R'\subseteq A$, $M,M'\in[0,\infty]$.
- Still later, $B$ is finite.

$\psi=P.\psi$ is the additive character of the place, with $|\psi(x)|=1$. The place also supplies `kernelBound`, `modulus` and `volume` (product volume on $\iota\to A$, etc.). A unit $\xi\in A^\times$ is coerced to $A$ when needed. "$\xi\,\bar v\cdot Jy$" means $\xi\cdot(\bar v\cdot(Jy))$.

---

## D1. `New.Floors.enorm_integral_sq_le`

**Statement.** Let $Y$ be a measurable space, $\mu$ a measure on it, $g:Y\to\mathbb C$, $S\subseteq Y$. Assume $g$ is a.e. strongly measurable, and $g(y)\neq0\Rightarrow y\in S$. Then
$$\Big\|\int g\,d\mu\Big\|_e^2\le\mu(S)\int^-_S\|g\|_e^2\,d\mu.$$

**Proof.**
1. The support of $\|g\|_e$ lies in $S$.
2. Cauchy–Schwarz for lower integrals (`New.sq_lintegral_le`) on the restricted measure, with the two factors $1$ and $\|g\|_e^2$ and the function $\|g\|_e$, gives $(\int^-_S\|g\|_e)^2\le(\int^-_S1)\int^-_S\|g\|_e^2$.
3. Chain: the enorm of an integral is at most the integral of the enorm; this equals the integral over $S$ by the support property; square and apply step 2; and finally $\int^-_S1=\mu(S)$.

## D2. `New.Floors.setLIntegral_comp_fst_le`

**Statement.** In the Fibres setting, let $B\subseteq W$ and $F:W\to[0,\infty]$. Assume $B$ and $V$ are measurable, $\zeta_w(V)\le M$ for all $w$, and $F$ is measurable. Then
$$\int^-_{B\times V}F(p_1)\,d(\nu\otimes_m\zeta)(p)\le M\int^-_BF\,d\nu.$$

**Proof.**
1. Rewrite the left side by the set version of the composition–product formula (`Measure.setLIntegral_compProd`). Move $M$ inside the right-hand integral.
2. Compare pointwise in $w$: $\int^-_VF(w)\,d\zeta_w=F(w)\zeta_w(V)\le F(w)M$ (after commuting factors).

## D3. `New.Floors.lintegral_enorm_integral_kernel_sq_le`

**Statement.** In the Fibres setting, let $f:W\times Z\to\mathbb C$ be measurable, with $f(p)\ne0\Rightarrow p_2\in V$, and $\zeta_w(V)\le M$ for all $w$. Then
$$\int^-\Big\|\int f(w,z)\,d\zeta_w(z)\Big\|_e^2d\nu(w)\le M\int^-\|f\|_e^2\,d(\nu\otimes_m\zeta).$$

**Proof.**
1. Expand the right side by the composition–product formula and absorb $M$ into the integral (the inner integral is measurable in $w$).
2. For each $w$, apply D1 to $z\mapsto f(w,z)$ with measure $\zeta_w$ and set $V$. This gives $\|\int f(w,\cdot)\|_e^2\le\zeta_w(V)\int^-_V\|f(w,\cdot)\|_e^2$.
3. Bound $\zeta_w(V)\le M$, and bound the set integral by the full lower integral.

## D4. `New.Floors.integrable_integral_kernel`

**Statement.** In the Fibres setting, if $f:W\times Z\to\mathbb C$ is measurable and integrable for $\nu\otimes_m\zeta$, then $w\mapsto\int f(w,z)\,d\zeta_w(z)$ is $\nu$-integrable.

**Proof.**
1. `Measure.integrable_compProd_iff` shows that $w\mapsto\int\|f(w,z)\|\,d\zeta_w$ is integrable.
2. The norm of the inner integral is at most this function (`norm_integral_le_integral_norm`).
3. The inner integral is a.e. strongly measurable because $f$ is measurable.
4. Conclude with `Integrable.mono'`.

## D5. `New.Floors.enorm_integral_prod_compProd_sq_le`

**Statement.** In the Fibres setting (only $\nu$ is used), let $Y$ be a measurable space with s-finite $\mu$, let $\eta$ be an s-finite kernel from $Y\times W$ to $Z$, let $f:(Y\times W)\times Z\to\mathbb C$, and let $S\subseteq Y$. Assume $f$ is measurable, $f$ is integrable for $(\mu\times\nu)\otimes_m\eta$, and $f(p)\neq0\Rightarrow p_{1,1}\in S$. Then
$$\Big\|\int f\,d\big((\mu\times\nu)\otimes_m\eta\big)\Big\|_e^2\le\mu(S)\int^-\Big\|\int_W\!\int_Zf((y,w),z)\,d\eta_{(y,w)}(z)\,d\nu(w)\Big\|_e^2d\mu(y).$$

**Proof.**
1. D4 shows $q\mapsto\int f(q,z)\,d\eta_q$ is integrable for $\mu\times\nu$.
2. If $\int_W\int_Zf((y,w),z)\neq0$, some $w$ and then some $z$ give a nonzero integrand, so $y\in S$.
3. Rewrite the integral by `Measure.integral_compProd`, then by Fubini (`integral_prod`), as $\int_Y(\int_W\int_Zf)\,d\mu$.
4. Apply D1 to $y\mapsto\int_W\int_Zf((y,w),z)$ with the set $S$.
5. Bound the set integral by the full lower integral.

---

## D6. `New.Floors.Place.FourierSqNormLe` (def, a proposition)

**Parameters (all explicit):** $J$ (a $\kappa\times\kappa$ matrix over $A$), $\xi\in A$, measures $\rho',\rho$ on $\kappa\to A$, sets $S',S\subseteq(\kappa\to A)$, and $C\in[0,\infty]$. It needs $\kappa$ finite.

**Meaning.** For every $\varphi:(\kappa\to A)\to\mathbb C$ that is measurable, $\rho$-integrable, and vanishes outside $S$,
$$\int^-_{v\in S'}\Big\|\int\psi(\xi\,\bar v\cdot Jy)\,\varphi(y)\,d\rho(y)\Big\|_e^2d\rho'(v)\le C\int^-\|\varphi\|_e^2\,d\rho.$$

## D7. `New.Floors.Place.FourierSqNormLe.mono`

**Statement.** If $\mathrm{FourierSqNormLe}(J,\xi,\rho',\rho,S',S,C)$ holds and $C\le C'$ (with $C'$ implicit), then the same holds with $C'$.

**Proof.** For a test function $\varphi$, apply the hypothesis, then enlarge the constant.

## D8. `New.Floors.Place.FourierSqNormLe.map`

**Statement.** Implicit data: a matrix $J_1$ over $A$ indexed by $n\times n$, $\xi_1\in A$, measurable-type maps $f',f:(\kappa\to A)\to(n\to A)$, and sets $U',U\subseteq(n\to A)$. Hypotheses, in order:
1. the property for $(J,\xi,\rho',\rho,S',S,C)$;
2. $f'$ is measurable;
3. $f$ is measurable;
4. for all $v,y$: $\xi_1\,\overline{f'(v)}\cdot J_1f(y)=\xi\,\bar v\cdot Jy$;
5. $U'$ is measurable;
6. $f'(v)\in U'\Rightarrow v\in S'$;
7. $f(y)\in U\Rightarrow y\in S$.

Conclusion: the property holds for $(J_1,\xi_1,\rho'\circ f'^{-1},\rho\circ f^{-1},U',U,C)$, i.e. for the pushforward measures.

**Proof.** Let $\varphi$ be a test function on $n\to A$.
1. By change of variables for pushforward integrals and the phase identity, for each $v$ the Fourier integral of $\varphi$ against $\rho\circ f^{-1}$ at $f'(v)$ equals the Fourier integral of $\varphi\circ f$ against $\rho$ at $v$.
2. Using `restrict_map` and `lintegral_map_le`, bound the outer integral over $U'$ against $\rho'\circ f'^{-1}$ by the integral over $S'$ against $\rho'$ of the transformed expression, using hypothesis 6 for monotonicity in the set.
3. Apply the hypothesis to $\varphi\circ f$. It is measurable, integrable (`integrable_comp_measurable`), and supported in $S$ by hypothesis 7.
4. Rewrite $\int^-\|\varphi\circ f\|_e^2\,d\rho$ as $\int^-\|\varphi\|_e^2\,d(\rho\circ f^{-1})$.

## D9. `New.Floors.Place.enorm_psi_mul`

**Statement.** For $x\in A$, $z\in\mathbb C$: $\|\psi(x)z\|_e=\|z\|_e$. (No finiteness of $\kappa,n$ is needed.)

**Proof.** From $\|\psi(x)\|=1$ by simplification.

## D10. `New.Floors.Place.lintegral_lintegral_fourier_le`

**Statement.** Assume $\iota$ has decidable equality, $Y$ is a measurable space in `Type` with s-finite $\mu$, $\xi\in A^\times$, and $g:Y\times(\iota\to A)\to\mathbb C$ is measurable and integrable for $\mu\times\mathrm{vol}$. Then
$$\int^-_{w'}\int^-_{y}\Big\|\int\psi(\xi\,\bar w'\cdot w)\,g(y,w)\,dw\Big\|_e^2d\mu\,dw'\le\Big(\tfrac{\mathrm{kernelBound}}{\mathrm{modulus}(\xi)}\Big)^{|\iota|}\int^-\|g\|_e^2\,d(\mu\times\mathrm{vol}).$$

**Proof.**
1. The integrand, as a function on $(\iota\to A)\times Y$, is measurable (parametric integral).
2. Swap the two lower integrals.
3. Write the right side as an iterated integral (`lintegral_prod`) and move the constant inside.
4. For a.e. $y$ (those with $g(y,\cdot)$ integrable) apply `plancherel_inequality` with $\eta=\xi$.

## D11. `New.Floors.Place.lintegral_lintegral_fourier_integral_kernel_le`

**Statement.** Assume $\iota$ has decidable equality; $Y,Z$ are measurable spaces in `Type`; $\mu$ is s-finite; $\zeta$ is an s-finite kernel from $Y\times(\iota\to A)$ to $Z$; $V\subseteq Z$; $M\in[0,\infty]$; $\xi\in A^\times$; $f:(Y\times(\iota\to A))\times Z\to\mathbb C$. Hypotheses:
- $f$ is measurable;
- $f$ is integrable for $(\mu\times\mathrm{vol})\otimes_m\zeta$;
- $f(p)\neq0\Rightarrow p_2\in V$;
- $\zeta_q(V)\le M$ for all $q$.

Conclusion:
$$\int^-_{w'}\int^-_y\Big\|\int\psi(\xi\bar w'\cdot w)\int f((y,w),z)\,d\zeta_{(y,w)}(z)\,dw\Big\|_e^2d\mu\,dw'\le\Big(\tfrac{\mathrm{kernelBound}}{\mathrm{modulus}(\xi)}\Big)^{|\iota|}\cdot M\int^-\|f\|_e^2\,d\big((\mu\times\mathrm{vol})\otimes_m\zeta\big).$$

**Proof.**
1. Apply D10 to $g(q)=\int f(q,z)\,d\zeta_q(z)$. It is measurable, and integrable by D4.
2. Bound $\int^-\|g\|_e^2$ by D3 (with $\nu=\mu\times\mathrm{vol}$).

## D12. `New.Floors.Place.blockChart` (def)

**Parameters:** $\eta$ implicit, in `Type`; explicit $e:(\eta\oplus\iota)\oplus B\simeq\kappa$ and $p\in((\eta\to A)\times(\iota\to A))\times(B\to A)$.

**Definition.** The vector in $\kappa\to A$ given by $((p_{1,1}\oplus p_{1,2})\oplus p_2)\circ e^{-1}$: the coordinate at $k$ is read from $p_{1,1}$, $p_{1,2}$ or $p_2$ according to which summand $e^{-1}(k)$ lies in.

## D13. `New.Floors.Place.preimage_blockChart_coordinateBox`

**Statement.** For $e:(\eta\oplus\iota)\oplus B\simeq\kappa$ and $R\subseteq A$ (only the types matter; no structure on $A$ is required):
$$\mathrm{blockChart}_e^{-1}(\mathrm{Box}_\kappa(R))=(\mathrm{Box}_\eta(R)\times\mathrm{Box}_\iota(R))\times\mathrm{Box}_B(R).$$

**Proof.** Extensionality and simplification, using surjectivity of $e$ to quantify over the summand types.

## D14. `New.Floors.Place.measurableSet_coordinateBox`

**Statement.** For finite $\kappa$ and measurable $R\subseteq A$, $\mathrm{Box}_\kappa(R)$ is measurable.

**Proof.** It equals the product set $\prod_{i\in\kappa}R$, measurable by `MeasurableSet.univ_pi`.

## D15. `New.Floors.Place.setLIntegral_le_of_le_comp_fst`

**Statement.** Assume $Y,Z$ measurable, volume on $\iota\to A$ s-finite, $\mu$ s-finite on $Y$, $\zeta$ an s-finite kernel from $Y\times(\iota\to A)$ to $Z$, sets $S\subseteq Y$, $U\subseteq(\iota\to A)$, $V\subseteq Z$, constants $M,K,D\in[0,\infty]$, functions $T:(Y\times(\iota\to A))\times Z\to[0,\infty]$ and $H:Y\times(\iota\to A)\to[0,\infty]$. Hypotheses:
- $S,U,V$ are measurable;
- $\zeta_q(V)\le M$ for all $q$;
- $H$ is measurable;
- $T(p)\le K\,H(p_1)$ for all $p$;
- $\int^-H(y,w)\,dw\le D$ for every $y$.

Then
$$\int^-_{(S\times U)\times V}T\,d\big((\mu\times\mathrm{vol})\otimes_m\zeta\big)\le K\,\big(M\,(D\,\mu(S))\big).$$

**Proof.**
1. Replace $T$ by $K\,H(p_1)$ and pull out $K$. Apply D2 with $\nu=\mu\times\mathrm{vol}$ and $B=S\times U$. Enlarge the set from $S\times U$ to $S\times$ everything. This bounds the left side by $K\big(M\int^-_{S\times\text{univ}}H\,d(\mu\times\mathrm{vol})\big)$.
2. Split the product restriction (`prod_restrict`, `restrict_univ`), apply `lintegral_prod`, bound the inner integral by $D$, and integrate the constant over $S$ to get $D\mu(S)$.

## D16. `New.Floors.Place.measurable_enorm_integral_fourier_sq`

**Statement.** If $\rho$ is s-finite, $\varphi$ is measurable, $J$ a matrix, $\xi\in A$ (both explicit), then $v\mapsto\|\int\psi(\xi\bar v\cdot Jy)\varphi(y)\,d\rho(y)\|_e^2$ is measurable.

**Proof.** The integrand is jointly measurable in $(v,y)$. `StronglyMeasurable.integral_prod_right` gives measurability of the parametric integral, then take enorm and square.

## D17. `New.Floors.Place.measurable_lintegral_fourier_integral_kernel`

**Statement.** Let $Y,Y',Z$ be measurable spaces, $\mu$ s-finite on $Y$, $\zeta$ an s-finite kernel from $Y\times(\iota\to A)$ to $Z$, $\xi\in A$, and $f:Y'\to(Y\times(\iota\to A))\times Z\to\mathbb C$ such that the uncurried $(y',p)\mapsto f(y')(p)$ is measurable. Then
$$q'\mapsto\int^-_y\Big\|\int\psi(\xi\,\overline{q'_2}\cdot w)\int f(q'_1)((y,w),z)\,d\zeta_{(y,w)}(z)\,dw\Big\|_e^2d\mu(y)$$
is measurable on $Y'\times(\iota\to A)$.

**Proof.**
1. Set $g(y',q)=\int f(y')(q,z)\,d\zeta_q(z)$.
2. $g$ is jointly measurable, by `StronglyMeasurable.integral_kernel_prod_right` for the kernel $\zeta$ with the extra parameter $Y'$ adjoined.
3. The $w$-integrand is measurable in all variables, so the $w$-integral is measurable.
4. Conclude with `Measurable.lintegral_prod_right`.

## D18. `New.Floors.Place.enorm_integral_fourier_sq_le`

**Statement.** Let $Y,Z$ be measurable, $\mu$ s-finite on $Y$, $\zeta$ an s-finite kernel from $Y\times(\iota\to A)$ to $Z$, and $x:(Y\times(\iota\to A))\times Z\to(\kappa\to A)$. With $\rho,J$ from the section, the hypotheses are:
- $x$ is measure preserving from $(\mu\times\mathrm{vol})\otimes_m\zeta$ to $\rho$;
- $\varphi$ is measurable and $\rho$-integrable;
- $S\subseteq Y$, with $\varphi(x(p))\ne0\Rightarrow p_{1,1}\in S$;
- $\xi\in A$, $v\in(\kappa\to A)$, $w'\in(\iota\to A)$, $b:Y\to A$, $a:(Y\times(\iota\to A))\times Z\to A$;
- for all $p$: $\bar v\cdot J\,x(p)=b(p_{1,1})+(\bar w'\cdot p_{1,2}+a(p))$.

Conclusion:
$$\Big\|\int\psi(\xi\bar v\cdot Jy)\varphi(y)\,d\rho\Big\|_e^2\le\mu(S)\int^-_y\Big\|\int\psi(\xi\bar w'\cdot w)\int\psi\big(\xi a((y,w),z)\big)\varphi\big(x((y,w),z)\big)\,d\zeta_{(y,w)}(z)\,dw\Big\|_e^2d\mu(y).$$

**Proof.**
1. Let $\mathrm{term}(p)=\psi(\xi\bar v\cdot Jx(p))\varphi(x(p))$. It is integrable on the source, since $\varphi\circ x$ is integrable and the character is bounded by 1.
2. Rewrite $\int\cdots d\rho$ as the integral of $\mathrm{term}$ over the source (using the pushforward identity of `h_chart` and change of variables).
3. Apply D5 to $\mathrm{term}$; the support hypothesis comes from the one on $\varphi\circ x$.
4. Substitute the phase identity and split $\psi$ of a sum into a product of $\psi$'s. Pull constants out of the integrals. The factor $\psi(\xi b(y))$ has modulus one and is removed by D9; the factor $\psi(\xi\,\bar w'\cdot w)$ stays.

## D19. `New.Floors.Place.exists_inl_inl_eq_of_injective`

**Statement.** Only types are involved. Let $e:(\eta\oplus\iota)\oplus B\simeq\kappa$ and $\mathrm{blk}':B'\to\kappa$. Assume the map $\iota\oplus(B'\oplus B)\to\kappa$ that sends the $\iota$-part by $k\mapsto e(\mathrm{inl}(\mathrm{inr}\,k))$, the $B'$-part by $\mathrm{blk}'$, and the $B$-part by $k\mapsto e(\mathrm{inr}\,k)$ is injective. Then for every $i\in B'$ there is $k\in\eta$ with $e(\mathrm{inl}(\mathrm{inl}\,k))=\mathrm{blk}'(i)$.

**Proof.** Take the $e$-preimage of $\mathrm{blk}'(i)$ and consider its three possible forms. The first form is the claim. The second would give, by injectivity, an equality between an $\iota$-summand element and a $B'$-summand element, which is impossible. The third would equate a $B$-summand element with a $B'$-summand element, also impossible.

## D20. `New.Floors.Place.star_blockChart_dotProduct_mulVec`

**Statement.** Assume $\kappa$ has decidable equality, $\eta,\eta'$ are types with $\eta'$ finite, $e:(\eta\oplus\iota)\oplus B\simeq\kappa$, $e':(\eta'\oplus\iota)\oplus B'\simeq\kappa$, $J$ a matrix, and $\mathrm{out}:B'\to\eta$. Let $m:\iota\oplus B'\to\kappa$ be the map given by $k\mapsto e(\mathrm{inl}(\mathrm{inr}\,k))$ on $\iota$ and $k\mapsto e'(\mathrm{inr}\,k)$ on $B'$. Hypotheses:
- $e'\circ\mathrm{inl}\circ\mathrm{inr}=e\circ\mathrm{inl}\circ\mathrm{inr}$ (the inner coordinates agree);
- $e(\mathrm{inl}(\mathrm{inl}(\mathrm{out}\,i)))=e'(\mathrm{inr}\,i)$ for each $i\in B'$;
- for each $i\in\iota\oplus B'$ and $k\in\kappa$: $J(m(i),k)=\mathbf 1(m(i),k)$, the identity matrix entry.

Then for $p'\in((\eta'\to A)\times(\iota\to A))\times(B'\to A)$ and $p\in((\eta\to A)\times(\iota\to A))\times(B\to A)$, writing $x=\mathrm{blockChart}_e(p)$:
$$\overline{\mathrm{blockChart}_{e'}(p')}\cdot Jx=\overline{p'_2}\cdot(p_{1,1}\circ\mathrm{out})+\Big(\overline{p'_{1,2}}\cdot p_{1,2}+\overline{p'_{1,1}}\cdot\big((Jx)\circ e'\circ\mathrm{inl}\circ\mathrm{inl}\big)\Big).$$

**Proof.**
1. By the third hypothesis, $(Jx)(m(i))=x(m(i))$ for every $i$.
2. Hence $(Jx)(e'(\mathrm{inl}(\mathrm{inr}\,i)))=p_{1,2}(i)$, using the first hypothesis and unfolding the chart.
3. Likewise $(Jx)(e'(\mathrm{inr}\,i))=p_{1,1}(\mathrm{out}\,i)$, using the second hypothesis.
4. Expand the dot product over $\kappa$, reindex by $e'$, and split the sum over $(\eta'\oplus\iota)\oplus B'$ into its three parts.

## D21. `New.Floors.Place.IsSolvedIn.exists_blockChart`

**Statement.** With $B$ finite, let $\rho$ be solved in $\mathrm{blk}$ for $(R,M)$ (the hypothesis `IsSolvedIn`), and let the map $\iota\oplus B\to\kappa$ given by $\mathrm{inner}$ and $\mathrm{blk}$ be injective. Then there exist a finite type $\eta$ (in `Type`), an equivalence $e:(\eta\oplus\iota)\oplus B\simeq\kappa$, and an s-finite kernel $\zeta$ from $(\eta\to A)\times(\iota\to A)$ to $B\to A$, such that:
- $e\circ\mathrm{inl}\circ\mathrm{inr}=\mathrm{inner}$ and $e\circ\mathrm{inr}=\mathrm{blk}$;
- $|\eta|=|\kappa|-|\iota|-|B|$ (natural subtraction);
- $\mathrm{blockChart}_e$ is measure preserving from $(\mathrm{vol}\times\mathrm{vol})\otimes_m\zeta$ to $\rho$;
- $\zeta_q(\mathrm{Box}_B(R))\le M$ for every $q$.

**Proof.**
1. Unpack the hypothesis: a finite $\eta_0$, $e_0:\eta_0\oplus B\simeq\kappa$ with $e_0\circ\mathrm{inr}=\mathrm{blk}$, a kernel $\zeta_0$, the measure-preserving property, and the mass bound.
2. By injectivity, each $\mathrm{inner}(i)$ is not in the image of the $B$-part, so it equals $e_0(\mathrm{inl}(j(i)))$ for some $j(i)\in\eta_0$. The map $j$ is injective.
3. By `exists_equiv_comp_inr_eq` there are $\eta$ and $f:\eta\oplus\iota\simeq\eta_0$ with $f\circ\mathrm{inr}=j$. Define $e$ as $f$ (extended by the identity on $B$) followed by $e_0$.
4. Let $\mathrm{join}(q)=(q_1\oplus q_2)\circ f^{-1}$. It is measure preserving from $\mathrm{vol}\times\mathrm{vol}$ to $\mathrm{vol}$ (`volume_measurePreserving_piCongrLeft` and `measurePreserving_sumElim`).
5. The product of $\mathrm{join}$ with the identity is measure preserving from $(\mathrm{vol}\times\mathrm{vol})\otimes_m(\zeta_0\text{ pulled back along join})$ to $\mathrm{vol}\otimes_m\zeta_0$. This is proved by comparing lower integrals (`ext_of_lintegral`) using the composition–product formula and the measure preservation of join.
6. Take the pulled-back kernel; its mass bound is the old one evaluated at $\mathrm{join}(q)$.
7. The cardinality identity follows from `card_congr` for $e$ and `card_sum`, then linear arithmetic.
8. Check that $\mathrm{blockChart}_e$ equals the old chart composed with the product map, by testing coordinates on $e_0$-images (two cases). Then compose the measure-preserving maps.

## D22. `New.Floors.Place.IsSolvedIn.setLIntegral_le`

**Statement.** With $B$ finite, let $\rho$ be solved in $\mathrm{blk}$ for $(R,M)$, $R$ measurable, the combined map from $\iota\oplus B$ injective, and $G:(\iota\to A)\to[0,\infty]$ measurable. Then
$$\int^-_{x\in\mathrm{Box}_\kappa(R)}G(x\circ\mathrm{inner})\,d\rho\le\mathrm{vol}(R)^{|\kappa|-|\iota|-|B|}\cdot M\cdot\int^-_{w\in\mathrm{Box}_\iota(R)}G(w)\,dw.$$

**Proof.**
1. Apply D21 and substitute $\mathrm{inner}=e\circ\mathrm{inl}\circ\mathrm{inr}$, $\mathrm{blk}=e\circ\mathrm{inr}$.
2. Transport the integral along the chart (`setLIntegral_comp_preimage`, with D14 for measurability and D13 for the preimage). The integrand becomes $G(p_{1,2})$ over the triple box for $(\mathrm{vol}\times\mathrm{vol})\otimes_m\zeta$.
3. Apply D2 with $F(q)=G(q_2)$, using the mass bound of D21.
4. Split the product restriction (`prod_restrict`, `lintegral_prod`). Evaluate the constant $\mathrm{vol}(\mathrm{Box}_\eta(R))=\mathrm{vol}(R)^{|\eta|}$ with `volume_coordinateBox` and the cardinality identity, and rearrange.

## D23. `New.Floors.Place.IsSolvedIn.fourierSqNormLe`

**Statement.** Assume $\iota$ and $\kappa$ have decidable equality (and $B,B'$ finite). Hypotheses, in order:
1. $\rho'$ is solved in $\mathrm{blk}'$ for $(R',M')$;
2. $\rho$ is solved in $\mathrm{blk}$ for $(R,M)$;
3. $R'$ is measurable;
4. the map $\iota\oplus(B'\oplus B)\to\kappa$ built from $\mathrm{inner},\mathrm{blk}',\mathrm{blk}$ is injective;
5. $J$ (implicit) satisfies $J(m'(i),k)=\mathbf 1(m'(i),k)$ for every $i\in\iota\oplus B'$ and $k$, where $m'$ is the map built from $\mathrm{inner}$ and $\mathrm{blk}'$;
6. $\xi\in A^\times$.

Conclusion: $\mathrm{FourierSqNormLe}(J,\xi,\rho',\rho,\mathrm{Box}_\kappa(R'),\mathrm{Box}_\kappa(R),C)$ with
$$C=\mathrm{vol}(R')^{|\kappa|-|\iota|-|B'|}M'\cdot\big(\mathrm{vol}(R)^{|\kappa|-|\iota|-|B|}M\big)\cdot\Big(\tfrac{\mathrm{kernelBound}}{\mathrm{modulus}(\xi)}\Big)^{|\iota|}.$$

**Proof.** Fix a test function $\varphi$ (measurable, $\rho$-integrable, vanishing outside $\mathrm{Box}_\kappa(R)$).
1. Restrict hypothesis 4 to get injectivity of the maps built from $\mathrm{inner},\mathrm{blk}'$ and from $\mathrm{inner},\mathrm{blk}$. Apply D21 to hypotheses 1 and 2. This gives charts $e',e$, types $\eta',\eta$, kernels $\zeta',\zeta$, the cardinalities $|\eta'|=|\kappa|-|\iota|-|B'|$ and $|\eta|=|\kappa|-|\iota|-|B|$, and the mass bounds $M',M$.
2. D19 gives $\mathrm{out}:B'\to\eta$ with $e(\mathrm{inl}(\mathrm{inl}(\mathrm{out}\,i)))=e'(\mathrm{inr}\,i)$.
3. Define:
   - $a(y',p)=\bar y'\cdot\big((J\,\mathrm{blockChart}_e(p))\circ e'\circ\mathrm{inl}\circ\mathrm{inl}\big)$;
   - $f_{y'}(p)=\psi(\xi a(y',p))\,\varphi(\mathrm{blockChart}_e(p))$;
   - $H(q')=\int^-_y\big\|\int\psi(\xi\overline{q'_2}\cdot w)\int f_{q'_1}((y,w),z)\,d\zeta_{(y,w)}(z)\,dw\big\|_e^2\,dy$;
   - $c=(\mathrm{kernelBound}/\mathrm{modulus}(\xi))^{|\iota|}$;
   - $T(v)=\|\int\psi(\xi\bar v\cdot Jy)\varphi(y)\,d\rho\|_e^2$.
4. Support: if $\varphi(\mathrm{blockChart}_e(p))\neq0$, then $p$ lies in the triple box, by D13.
5. $H$ is measurable by D17.
6. **Schwarz step.** $T(\mathrm{blockChart}_{e'}(p'))\le\mathrm{vol}(\mathrm{Box}_\eta(R))\cdot H(p'_1)$, by D18. It uses the chart $e$, the support in the $\eta$-coordinates, $b(y)=\overline{p'_2}\cdot(y\circ\mathrm{out})$, and the phase identity D20.
7. **Plancherel step.** For every $y'$, $\int^-_{w'}H(y',w')\,dw'\le c\cdot\big(M\int^-\|\varphi\|_e^2\,d\rho\big)$. This follows from D11 with $V=\mathrm{Box}_B(R)$ and the mass bound. $f_{y'}$ is integrable (because $\varphi\circ\mathrm{blockChart}_e$ is integrable and $\psi$ is bounded by 1), and supported in the $B$-box. Then pull back through the chart (lower integral invariance) and remove $\psi$-factors by D9.
8. $\rho$ is s-finite, being the image of an s-finite measure under the chart. $T$ is measurable by D16.
9. Chain:
   - Change variables along $e'$ on the box $\mathrm{Box}_\kappa(R')$ (`setLIntegral_comp_preimage`, D14, D13), so that the left side equals the integral of $T\circ\mathrm{blockChart}_{e'}$ over the triple box with respect to $(\mathrm{vol}\times\mathrm{vol})\otimes_m\zeta'$.
   - Apply D15 with $S=\mathrm{Box}_{\eta'}(R')$, $U=\mathrm{Box}_\iota(R')$, $V=\mathrm{Box}_{B'}(R')$, $K=\mathrm{vol}(\mathrm{Box}_\eta(R))$, mass bound $M'$, and $D=c\,M\int^-\|\varphi\|_e^2\,d\rho$, together with steps 6 and 7. The result is $\mathrm{vol}(\mathrm{Box}_\eta(R))\cdot\big(M'\cdot(D\cdot\mathrm{vol}(\mathrm{Box}_{\eta'}(R')))\big)$.
   - Rewrite the volumes with `volume_coordinateBox` and the cardinalities of $\eta,\eta'$. Rearrange by commutative-ring normalisation to $C\int^-\|\varphi\|_e^2\,d\rho$.
