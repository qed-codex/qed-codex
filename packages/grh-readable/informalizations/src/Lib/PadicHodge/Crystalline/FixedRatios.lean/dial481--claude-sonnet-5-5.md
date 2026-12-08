---
module: "src/Lib/PadicHodge/Crystalline/FixedRatios.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "bb5ad351d24599ee830b4e23b1985563d8e43ff3dc4084a14a1db731bb3338f6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 7, "verified": 3, "wrong": 0}
---

# Setting

The module has two parts.

**Part 1: namespace `New.Period`.**
- The opened namespaces are `Algebra`, `IsScalarTower`, `IsLocalization.Away`, `algebraMap` and `Function`.
- Variables: a natural number $p$ and an instance of `ThePrime p`, so $p$ is a fixed prime. Both are implicit.
- All declarations are lemmas, so nothing here is noncomputable data.
- Rings used: $A_{\inf}$ (`Ainf`), $B^+$ (`BPlus`), $B=B_{\max}$ (`Bmax`), $B_{dR}^+$ (`BdRPlus`) and $B_{dR}$ (`BdR`).
- Casts between these rings are the canonical algebra maps.
- `FrobGal` is $\mathbb N\times G_p$. The element $(\mathrm{ofAdd}\,n,1)$ acts on a ring as $\varphi^n$, the $n$-th iterate of `frobEnd`.
- `hodgeFil k` ($k\in\mathbb Z$) is the $B_{dR}^+$-submodule $t^kB_{dR}^+$ of $B_{dR}$.

**Part 2: namespace `New`.**
- The opened namespaces are `Period`, `BPlus`, `BdRPlus`, `Lift`, `Polynomial`, `IsLocalization`, `IsScalarTower`, `Algebra`, `IsSeparable` and `algebraMap`.
- Variables:
  - $p$ with `ThePrime p`, as before.
  - $\Gamma$, which lies in `Type` (not an arbitrary universe), with a group structure.
  - An instance $\mathcal J$ of `OverGp Γ p`. Its homomorphism $j=$ `toGp` $:\Gamma\to G_p$ has open image.
  - An implicit `Lift.Chart` $c$.
- `localFieldOf Γ` is the subfield of $\overline{\mathbb Q}_p$ fixed by $j(\Gamma)$.
- `c.IsChartOf j` says that every $g\in G_p$ fixing $\Lambda=W(\mathbb F_{p^f})$ pointwise and fixing $\theta(z)$ lies in $j(\Gamma)$.

---

## D1. `New.Period.pow_smul_mem_range_BPlus`

**Statement.** Let $y\in B$, $a\in\mathbb N$ and $\nu\in A_{\inf}$, with $\mu\mid\nu$ in $A_{\inf}$. Assume that for every $n\in\mathbb N$ the image in $B_{dR}$ of $\varphi^n y$ lies in `hodgeFil(-a)`. Here $\varphi^n y$ means $(\mathrm{ofAdd}\,n,1)\cdot y$. Then there is $c\in B^+$ whose image in $B$ equals $\nu^a\cdot y$ (the $A_{\inf}$-scalar action on $B$).

**Proof.**
1. Write $\nu=\mu s$.
2. Since $B$ is the localisation of $B^+$ at powers of $\mu$, pick $N$ and $c\in B^+$ with $\nu^a y\,\mu^N=c$ in $B$.
3. Induct on $N$, generalising $c$. For $N=0$ the statement is immediate.
4. For the step $N+1$, first show $\mu\mid c$ in $B^+$. Use `BPlus.dvd_of_thetaBPlus_frobEnd_eq_zero` with the sequence $s_j=j$ and `mu_dvd_of_theta_frobEnd`. It suffices to show $\theta_{B^+}(\varphi^n c)=0$ for all $n$. Via `thetaBdR_algebraMap_BPlus` and `algebraMap_mem_hodgeFil_one_iff`, this means the image of $\varphi^n c$ lies in `hodgeFil 1`.
5. Apply $\varphi^n$ to $\nu^a y\mu^{N+1}=c$. In $B_{dR}$ this gives $\varphi^n c=\varphi^n y\cdot w$, where $w=\varphi^n(s)^a\,\varphi^n(\mu)^{a+N+1}$.
6. By `theta_iterate_frobEnd_mu` and `theta_eq_zero_iff_xi_dvd`, $\xi\mid\varphi^n\mu$. Hence $\xi^{a+N+1}\mid w$, so $w\in$ `hodgeFil(a+N+1)` by `algebraMap_mem_hodgeFil_iff_xi_pow_dvd`.
7. Then `mul_mem_hodgeFil` puts $\varphi^n y\cdot w$ in `hodgeFil(-a+(a+N+1))`. By antitonicity (`hodgeFil_anti`) this lies in `hodgeFil 1`.
8. Now write $c=\mu d$. Cancel the unit $\mu$ (a unit in $B$) to get $\nu^ay\mu^N=d$ in $B$, and apply the induction hypothesis to $d$.

---

## D2. `New.Period.Bmax.exists_padic_eq_of_frobEnd_fixed`

**Statement.** Let $y\in B$ with `frobEnd y = y`. Let $x\in B_{dR}^+$ with $(y:B_{dR})=(x:B_{dR})$. Then there is $a\in\mathbb Q_p$ whose image in $B$ equals $y$.

**Proof.**
1. All $\varphi^ny=y$ has image in `hodgeFil 0`, because it equals the image of $x$.
2. Apply D1 with $a=0$ and $\nu=\mu$ (using `dvd_rfl`). This gives $c\in B^+$ with image $y$. Since $B^+\to B$ is injective (`injective_BPlus_Bmax`), `frobEnd c = c`.
3. By `BPlus.exists_p_pow_mul_eq_amax`, choose $m$ and $w\in A_{\max}$ with $p^mc=w$ in $B^+$. The singleton $\{p^mc\}$ lies in `amaxImage`.
4. It satisfies the contraction hypothesis with $n=0$ and $u=1$, since $\varphi c=c$.
5. `exists_Ainf_eq_of_contraction` gives $a'\in A_{\inf}$ whose image is $p\cdot p^mc$. Using `frobEnd_algebraMap` and the injectivity of the map to $B^+$, `frobEnd a' = a'`.
6. By `exists_algebraMap_eq_of_frobenius_eq` (with `frobEnd_eq_frobenius`), $a'$ is the image of some $b\in\mathbb Z_p$.
7. The required element is $b/(p\cdot p^m)\in\mathbb Q_p$. Its image in $B_{dR}$ equals that of $y$, which one checks by clearing denominators, using $p\ne0$. Injectivity of $B\to B_{dR}$ (`coe_inj`) finishes the proof.

---

## D3. `New.exists_pow_dvd_sub_of_separable`

**Statement.** The types $K,T,R$ lie in arbitrary universes.
- $K$ is a field; $T$ and $R$ are commutative rings.
- Algebra structures $K\to T$, $K\to R$, $T\to R$ are given, with `IsScalarTower K T R`.
- Let $P\in K[X]$ be separable.
- Let $x,\pi\in R$ with $P(x)=0$ under $\mathrm{aeval}$ in $R$.
- Let $t\in T$ with $\pi\mid \mathrm{algebraMap}(t)-x$ in $R$.
- Let $m\in\mathbb N$.

Then there exists $s\in T$ with $\pi^m\mid\mathrm{algebraMap}(s)-x$.

**Proof (Newton iteration).**
1. Separability gives a Bézout identity $f_0P+gP'=1$ in $K[X]$. Put $F=X-gP$. Evaluating the identity at $x$ and using $P(x)=0$ gives $g(x)P'(x)=1$.
2. It suffices to show $\forall n\ \exists s\in T,\ \pi^{2^n}\mid \mathrm{algebraMap}(s)-x$. Then $m<2^m$ gives the claim.
3. The case $n=0$ is the hypothesis, with $s=t$.
4. For the step, take $s$ for $n$. The binomial expansion of $F$ (mapped to $R$) at $x$ with increment $\mathrm{algebraMap}(s)-x$ yields $r$ with $\mathrm{algebraMap}(\mathrm{aeval}_s F)-x=r\,(\mathrm{algebraMap}(s)-x)^2$. Hence $\pi^{2^{n+1}}$ divides it, and the new element is $\mathrm{aeval}_sF\in T$.

---

## D4. `New.Lift.Chart.IsChartOf.dvd_extendToBPlus`

**Statement.** Let $c$ be a chart with `c.IsChartOf 𝒥.toGp`. Let $\iota$ be a finite type (`Fintype`, in any universe). Let $a:\iota\to\overline{\mathbb Q}_p$ with every $a_l\in$ `localFieldOf Γ`. Let $f:A_{\inf}\to A_{\inf}$ be $c.S$-linear, and $y:\iota\to B^+$. Then in $B_{dR}^+$
$$\sum_l a_l\cdot \overline{y_l}\ \Big|\ \sum_l a_l\cdot \overline{\mathrm{extendToBPlus}_c(f)(y_l)}.$$
Here $a_l$ is viewed in $B_{dR}^+$ via the algebra structure, and bars denote images in $B_{dR}^+$.

**Proof.**
1. Scalars of $\mathbb Q_p$ in $B^+$ lie in `c.bicommutant`. This is checked through `mem_bicommutant_iff`, using that a $c.S$-linear map is automatically $\mathbb Q_p$-compatible by localisation. So $T:=$ `c.bicommutant` is a $\mathbb Q_p$-subalgebra of $B^+$.
2. Approximation: for each $m$ and $l$ there is $t\in T$ with $\xi^m\mid t-a_l$ in $B_{dR}^+$.
   - First show $a_l\in\theta_{B^+}(T)$ using `c.mem_of_fixed_thetaPhiInvS` with $K=\theta_{B^+}(T)$.
   - Let $g\in G_p$ fix every element of the range of $\mathrm{thetaPhiInvS}_n$ that lies in $K$. Taking $n=0$ and $s\in c.S$, $\mathrm{ainfToBPlus}(s)\in T$ by `ainfToBPlus_mem_bicommutant`, so $g$ fixes $\theta(s)$.
   - Therefore $g$ fixes $\Lambda$ (via `smul_algebraMap_wittFq_eq_iff`, `thetaPhiInv`, `coe_wittToQpBar`) and fixes $\theta(z)$.
   - By the chart hypothesis $g\in j(\Gamma)$, so $g$ fixes $a_l\in$ `localFieldOf Γ`.
   - Hence there is $t\in T$ with $\theta(t)=a_l$, so $\xi\mid t-a_l$ in $B_{dR}^+$ by `thetaBdR_eq_zero_iff`.
   - Now apply D3 with $K=\mathbb Q_p$, the ring $T$, $R=B_{dR}^+$, $P$ the minimal polynomial of $a_l$ (separable by `isSeparable`), $x=a_l$ and $\pi=\xi$. This yields the $t$ with divisibility by $\xi^m$.
   - Choose such $t_{m,l}$.
3. Equivalence: for all $m$ and $y$,
   $$\mathrm{ainfToBPlus}(E)^m\mid\sum_l t_{m,l}y_l \iff \xi^m\mid\sum_l a_l\overline{y_l}\ \text{ in } B_{dR}^+.$$
   - The first step uses that $E$ is associated to $\xi$ (`associated_E_xi`).
   - The second uses `xi_pow_dvd_iff`.
   - The third uses that the two sums differ by $\sum(t_{m,l}-a_l)\overline{y_l}$, which is divisible by $\xi^m$.
4. Transfer: if $\xi^m\mid\sum a_l\overline{y_l}$, write $\sum t_{m,l}y_l=E^mu$ via step 3. Apply $G=$ `extendToBPlus f`. By `extendToBPlus_mul`, $G$ is linear over the bicommutant, which contains $t_{m,l}$ and $E^m$. So $\sum t_{m,l}G(y_l)=E^mG(u)$. By step 3 again, $\xi^m\mid\sum a_l\overline{G(y_l)}$.
5. Since $B_{dR}^+$ is a discrete valuation ring with prime $\xi$ (`prime_xi.irreducible`), divisibility by every $\xi^m$ gives divisibility, by comparing additive valuations.

---

## D5. `New.isUnit_of_isIntegral_eq_mul`

**Statement.** The types $K,R,L$ lie in arbitrary universes.
- $K$ and $L$ are fields; $R$ is a commutative ring.
- The algebras $K\to R$, $R\to L$, $K\to L$ are given, with `IsScalarTower K R L` and `FaithfulSMul R L`.
- Let $x,v\in L$ and $z\in R$.
- Assume $x$ is integral over $K$, $x\ne0$, and $v$ is integral over $R$.
- Assume $x=\mathrm{algebraMap}(z)\cdot v$.

Then $z$ is a unit of $R$.

**Proof.**
1. $R\to$ `integralClosure R L` is faithful, since $R\to L$ is.
2. $x^{-1}$ is integral over $K$ (`hx.inv`), hence over $R$ (`tower_top`). With $v$ integral over $R$, the product $x^{-1}v$ lies in the integral closure.
3. From $x=zv$ and $x\ne0$ we get $z\cdot(x^{-1}v)=1$ in the integral closure. So $z$ is a unit there.
4. Pull back along the injective map from $R$ (`IsUnit.of_map`).

---

## D6. `New.Lift.Chart.IsChartOf.extendedCoord_eq_mul_of_eq_mul`

**Statement.** Let `c.IsChartOf 𝒥.toGp`. Let $a\in\overline{\mathbb Q}_p$ with $a\in$ `localFieldOf Γ`. Let $B,C\in B^+$ with $\overline B=\bar a\cdot\overline C$ in $B_{dR}$. Let $i$ be an index of `c.adicBasis`. Then in $B_{dR}$
$$\overline{\mathrm{extendedCoord}_i(B)}=\bar a\cdot\overline{\mathrm{extendedCoord}_i(C)}.$$

**Proof.**
1. Apply D4 with $\iota=\mathrm{Fin}\,2$, coefficients $(1,-a)$, $f=$ (inclusion $c.S\to A_{\inf}$)$\circ$(coordinate $i$), and $y=(B,C)$. This gives $q\in B_{dR}^+$ with
   $$\mathrm{ext}_i(B)-a\,\mathrm{ext}_i(C)=(B-aC)\,q$$
   in $B_{dR}$.
2. By hypothesis $B-aC=0$ in $B_{dR}$, so the right side vanishes.

---

## D7. `New.Period.exists_pow_mul_eq_wittFq_mul_of_mul_eq`

**Statement.** Let $f\in\mathbb N^+$, $b,b'\in B$ and $\alpha\in B_{dR}$ with $\bar b=\alpha\,\bar b'$ in $B_{dR}$. Let $w_0,w_1\in\Lambda=$ `WittFq f` with $w_1\ne0$, and assume $\alpha\cdot\overline{w_1}=\overline{w_0}$ in $B_{dR}$. Here $\overline{w}$ is the image of $w$ in $B_{dR}$ via $A_{\inf}$. Then there are $r\in\mathbb N$ and $w\in\Lambda$ with $p^r b=w\,b'$ in $B$, where $w$ is viewed in $A_{\inf}$ and then $B$.

**Proof.**
1. Write $w_1=p^ru$ with $u\in\Lambda^\times$ (`exists_eq_pow_p_mul'`).
2. In $B_{dR}$, $p^r\alpha$ equals the image of $u^{-1}w_0$. This follows by multiplying $h_{mul}$ by $u^{-1}$ and using $u^{-1}u=1$.
3. Multiply $\bar b=\alpha\bar b'$ by $p^r$ to get $p^r\bar b=\overline{u^{-1}w_0}\,\bar b'$ in $B_{dR}$.
4. Injectivity of $B\to B_{dR}$ (`coe_inj`) gives the claim with $w=u^{-1}w_0$.

---

## D8. `New.Lift.Chart.exists_wittFq_mul_eq_of_eq_mul`

**Statement.** Let $c$ be a chart (implicit). Let $a\in\overline{\mathbb Q}_p$ and $\gamma:\mathrm{Fin}\,2\to B^+$. Assume:
- each $\gamma_l\in$ `c.bicommutant`;
- the constant vector $(\mathrm{ainfToBPlus}(z),\mathrm{ainfToBPlus}(z))$ does not divide $\gamma$ in $B^+\times B^+$, i.e. it is not the case that $\gamma=z\cdot u$ for some $u:\mathrm{Fin}\,2\to B^+$;
- $\overline{\gamma_0}=\bar a\,\overline{\gamma_1}$ in $B_{dR}$.

Then there exist $w_0,w_1\in$ `WittFq c.f` with $w_1\ne0$ and $\bar a\cdot\overline{w_1}=\overline{w_0}$ in $B_{dR}$.

**Proof.**
1. By `eventually_exists_pow_mul_eq_add_z_mul` for each $l$, combined with `Filter.eventually_all` for two indices, there is a common $m$ and, for each $l$, $w_l\in\Lambda$ and $u_l\in$ `c.bicommutant` with $p^m\gamma_l=w_l+z\,u_l$ in $B^+$.
2. Integrality over $\mathbb Q_p$:
   - Images of $\Lambda$ in $B_{dR}$ are integral, since $\Lambda$ is finite over $\mathbb Z_p$.
   - $a$ is integral, being algebraic.
3. Claim $a\,w_1=w_0$ in $B_{dR}$. Suppose not.
   - In $B_{dR}$, $a w_1-w_0=z(u_0-u_1a)$. This is a linear combination of the two decompositions and the relation $\gamma_0=a\gamma_1$.
   - The left side is nonzero and integral over $\mathbb Q_p$.
   - $u_0-u_1a$ is integral over $B^+$.
   - By D5, with $K=\mathbb Q_p$, $R=B^+$, $L=B_{dR}$, $z$ is a unit of $B^+$.
   - Then $z$ divides $\gamma$, contradicting the hypothesis.
4. Take $w_0,w_1$ from the decompositions. If $w_1=0$ then $w_0=0$ and $p^m\gamma=zu$. As $p$ is a unit of $B^+$ (`isUnit_p`), $z\mid\gamma$, contradiction. So $w_1\ne0$.

---

## D9. `New.Period.exists_pow_mul_eq_wittFq_mul_of_isChartOf`

**Statement.** Let `c.IsChartOf 𝒥.toGp`. Let $b,b'\in B$ with $b'\ne0$. Assume that for all $g\in\Gamma$, $b'\cdot(j(g)\cdot b)=(j(g)\cdot b')\cdot b$. Then there are $m\in\mathbb N$ and $w\in$ `WittFq c.f` with $p^mb=w\,b'$ in $B$.

**Proof.**
1. *Ratio in the local field.*
   - $b/b'\in B_{dR}$ is fixed by $j(g)$ for all $g$, since $j(g)b'\ne0$. So $j(g)(b/b')-b/b'\in\bot$.
   - `BdR.exists_sub_mem_of_smul_sub_mem` with $S=\bot$ gives $a\in$ `localFieldOf Γ` with $\bar b=\bar a\,\bar b'$ in $B_{dR}$.
2. *Clearing denominators.* Using that $B$ is a localisation (`surj₂`), pick $d$ a power of $\mu$ and $B,C\in B^+$ with $bd=B$ and $b'd=C$ in $B$. Then $\overline B=\bar a\,\overline C$ in $B_{dR}$.
3. *A nonzero coordinate.* There is an index $i$ with $\mathrm{extendedCoord}_i(C)\ne0$.
   - Otherwise `eventually_approx_sum_extendedCoord` shows $C$ is, for every $m$, in $p^m\cdot$`amaxImage`.
   - `eq_zero_of_p_pow_amaxImage` then gives $C=0$, so $b'd=0$ and $b'=0$ (as $d$ is a unit), contradiction.
4. *Factoring out powers of $z$.*
   - Apply `exists_eq_pow_mul_of_not_forall_dvd` with $\pi=\mathrm{ainfToBPlus}(z)$ and the vector $(\mathrm{ext}_i B,\mathrm{ext}_i C)$.
   - Its hypothesis holds: if $z^n$ divided $\mathrm{ext}_iC$ for all $n$, then $\mathrm{ext}_iC=0$ by `eq_zero_of_z_pow_dvd`.
   - This gives $n$ and $\gamma:\mathrm{Fin}\,2\to B^+$ with $\mathrm{ext}_i(\text{vector})=z^n\gamma$ and $z\nmid\gamma$.
   - Also $z^n\ne0$.
   - Each $\gamma_l\in$ `c.bicommutant`, by `mem_bicommutant_of_mul` and `extendedCoord_mem_bicommutant`.
5. *Relation between the $\gamma$'s.*
   - D6 gives $z^n\gamma_0=a\,z^n\gamma_1$ in $B_{dR}$.
   - Cancel $z^n$ to get $\gamma_0=a\gamma_1$.
6. *Conclusion.* D8 yields $w_0,w_1$ with $w_1\ne0$ and $a\,\overline{w_1}=\overline{w_0}$. D7, applied to $\bar b=\bar a\,\bar b'$, gives the desired $m$ and $w$.

---

## D10. `New.Period.Bmax.exists_witt_ratio`

**Statement.** Let $a,b\in B$ with $b\ne0$. Assume that for $g$ in a neighbourhood of $1$ in $G_p$, i.e. eventually along `nhds 1`, $b\cdot(g\cdot a)=(g\cdot b)\cdot a$. Then there exist $f\in\mathbb N^+$, $n\in\mathbb N$ and $w\in$ `WittFq f` with $p^na=w\,b$ in $B$.

**Proof.**
1. $G_p$ is nonarchimedean (`NonarchimedeanGroup`, via `QZChar.instNonarchimedeanGroup`). So the neighbourhood contains an open subgroup $U\subseteq G_p$ on which $b\,(g a)=(g b)\,a$ holds.
2. Regard $U$ as a group over $G_p$ via its inclusion, whose image is open.
3. `exists_kummerChart` gives a Kummer chart $k$ for $U$.
4. Apply D9 to $k$, using `k.chart_isChartOf`, with the roles $b\mapsto a$ and $b'\mapsto b$. The ratio hypothesis holds for every $g\in U$ by step 1, and $b\ne0$ is the nonvanishing hypothesis. The conclusion is exactly the claim, with $f=k.f$.
